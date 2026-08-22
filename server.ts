import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import { execSync } from 'child_process';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import { createServer as createViteServer } from 'vite';

// Delete any invalid external DATABASE_URL and ensure SQLite path is used
delete process.env.DATABASE_URL;
const prismaDir = path.join(process.cwd(), 'prisma');
const dbFilePath = path.join(prismaDir, 'dev.db');
process.env.DATABASE_URL = `file:${dbFilePath}`;

const prisma = new PrismaClient();
const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Extend Express Request type for authenticated user
interface AuthRequest extends Request {
  user?: {
    id: string;
    username: string;
    role: string;
    displayName: string;
  };
  token?: string;
}

// Authentication Middleware
function requireAuth(allowedRoles: string[]) {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: 'Akses ditolak. Sesi login tidak ditemukan.' });
      }

      const token = authHeader.substring(7);
      const session = await prisma.session.findUnique({
        where: { token },
        include: { user: true },
      });

      if (!session) {
        return res.status(401).json({ success: false, message: 'Sesi login tidak valid atau telah berakhir.' });
      }

      if (new Date() > session.expiresAt) {
        await prisma.session.delete({ where: { id: session.id } }).catch(() => {});
        return res.status(401).json({ success: false, message: 'Sesi login telah kadaluarsa. Silakan login kembali.' });
      }

      if (!allowedRoles.includes(session.user.role)) {
        return res.status(403).json({ success: false, message: 'Hak akses tidak mencukupi untuk tindakan ini.' });
      }

      req.user = session.user;
      req.token = token;
      next();
    } catch (error) {
      console.error('Auth middleware error:', error);
      res.status(500).json({ success: false, message: 'Terjadi kesalahan pada validasi autentikasi.' });
    }
  };
}

// Clean expired sessions periodically (every 1 hour)
setInterval(async () => {
  try {
    await prisma.session.deleteMany({
      where: { expiresAt: { lt: new Date() } },
    });
  } catch (err) {
    console.error('Error cleaning expired sessions:', err);
  }
}, 60 * 60 * 1000);

// --- API ROUTES ---

// Health check endpoint
app.get('/api/health', async (_req: Request, res: Response) => {
  try {
    const userCount = await prisma.user.count();
    res.json({ success: true, status: 'ok', userCount });
  } catch (err: any) {
    res.status(500).json({ success: false, status: 'error', message: err?.message });
  }
});

// 1. Auth API
app.post('/api/auth/login', async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body || {};
    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username dan password wajib diisi.' });
    }

    const inputUsername = String(username).trim();
    const cleanUsername = inputUsername.toLowerCase();

    // Check user with case-insensitive / trimmed match
    let user = await prisma.user.findFirst({
      where: {
        OR: [
          { username: inputUsername },
          { username: cleanUsername },
        ],
      },
    });

    if (!user) {
      return res.status(401).json({ success: false, message: 'Username atau password salah.' });
    }

    if (user.status === 'Nonaktif') {
      return res.status(403).json({ success: false, message: 'Akun Anda telah dinonaktifkan oleh Admin Head Office.' });
    }

    const isMatch = await bcrypt.compare(String(password), user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Username atau password salah.' });
    }

    // Generate token & create session (expires in 8 hours)
    const token = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 8 * 60 * 60 * 1000);

    await prisma.session.create({
      data: {
        token,
        userId: user.id,
        expiresAt,
      },
    });

    return res.json({
      success: true,
      message: 'Login berhasil.',
      data: {
        token,
        user: {
          username: user.username,
          role: user.role,
          displayName: user.displayName,
        },
        expiresAt: expiresAt.getTime(),
      },
    });
  } catch (error: any) {
    console.error('Login error:', error);
    if (String(error?.message).includes('malformed') || String(error?.message).includes('SqliteError')) {
      try {
        console.log('🔄 Attempting database recovery during login...');
        await initDatabase();
        const inputUsername = String(req.body?.username).trim();
        const cleanUsername = inputUsername.toLowerCase();
        const user = await prisma.user.findFirst({
          where: { OR: [{ username: inputUsername }, { username: cleanUsername }] },
        });
        if (user && (await bcrypt.compare(String(req.body?.password), user.passwordHash))) {
          const token = crypto.randomUUID();
          const expiresAt = new Date(Date.now() + 8 * 60 * 60 * 1000);
          await prisma.session.create({ data: { token, userId: user.id, expiresAt } });
          return res.json({
            success: true,
            message: 'Login berhasil.',
            data: {
              token,
              user: { username: user.username, role: user.role, displayName: user.displayName },
              expiresAt: expiresAt.getTime(),
            },
          });
        }
      } catch (retryErr) {
        console.error('Retry after DB recovery failed:', retryErr);
      }
    }
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server saat login.',
      error: error?.message,
      stack: error?.stack,
    });
  }
});

app.post('/api/auth/logout', async (req: AuthRequest, res: Response) => {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      await prisma.session.deleteMany({ where: { token } }).catch(() => {});
    }
    return res.json({ success: true, message: 'Logout berhasil.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Gagal logout.' });
  }
});

// 2. Material Modules API
app.get('/api/materials', async (req: Request, res: Response) => {
  try {
    const modules = await prisma.materialModule.findMany({
      orderBy: { title: 'asc' },
    });
    const parsed = modules.map((m) => ({
      ...m,
      driverTypes: typeof m.driverTypes === 'string' ? JSON.parse(m.driverTypes || '[]') : m.driverTypes,
      pages: typeof m.pages === 'string' ? JSON.parse(m.pages || '[]') : m.pages,
    }));
    return res.json({ success: true, data: parsed });
  } catch (error) {
    console.error('Fetch materials error:', error);
    res.status(500).json({ success: false, message: 'Gagal mengambil data modul materi.' });
  }
});

app.put('/api/materials', requireAuth(['ADMIN_HEAD_OFFICE']), async (req: AuthRequest, res: Response) => {
  try {
    const { modules } = req.body || {};
    if (!Array.isArray(modules)) {
      return res.status(400).json({ success: false, message: 'Format data modul tidak valid.' });
    }

    // Transaction replace-all
    await prisma.$transaction(async (tx) => {
      await tx.materialModule.deleteMany({});
      for (const mod of modules) {
        await tx.materialModule.create({
          data: {
            id: mod.id || undefined,
            title: mod.title || 'Modul Tanpa Judul',
            description: mod.description || '',
            driverTypes: JSON.stringify(mod.driverTypes || ['ALL']),
            externalLinkUrl: mod.externalLinkUrl || null,
            externalLinkLabel: mod.externalLinkLabel || null,
            pages: JSON.stringify(mod.pages || []),
            updatedBy: req.user?.displayName || 'Admin HO',
          },
        });
      }
    });

    const updated = await prisma.materialModule.findMany({
      orderBy: { title: 'asc' },
    });

    const parsed = updated.map((m) => ({
      ...m,
      driverTypes: typeof m.driverTypes === 'string' ? JSON.parse(m.driverTypes || '[]') : m.driverTypes,
      pages: typeof m.pages === 'string' ? JSON.parse(m.pages || '[]') : m.pages,
    }));

    return res.json({ success: true, message: 'Modul materi berhasil diperbarui.', data: parsed });
  } catch (error) {
    console.error('Update materials error:', error);
    res.status(500).json({ success: false, message: 'Gagal menyimpan modul materi.' });
  }
});

// 3. Driver Submissions API
app.get('/api/submissions', async (req: Request, res: Response) => {
  try {
    const { cabang, driverType, search } = req.query;

    const whereClause: any = {};

    if (cabang && cabang !== 'ALL' && cabang !== 'all') {
      whereClause.cabangHub = { equals: String(cabang) };
    }

    if (driverType && driverType !== 'ALL' && driverType !== 'all') {
      whereClause.driverType = { equals: String(driverType) };
    }

    if (search) {
      const q = String(search).trim();
      whereClause.OR = [
        { driverName: { contains: q } },
        { nikKtp: { contains: q } },
        { refCode: { contains: q } },
        { noHp: { contains: q } },
      ];
    }

    const submissions = await prisma.driverSubmission.findMany({
      where: whereClause,
      orderBy: { startedAt: 'desc' },
    });

    const parsed = submissions.map((s) => ({
      ...s,
      suratPernyataanData: s.suratPernyataanData ? JSON.parse(s.suratPernyataanData) : null,
    }));

    return res.json({ success: true, data: parsed });
  } catch (error) {
    console.error('Fetch submissions error:', error);
    res.status(500).json({ success: false, message: 'Gagal mengambil data submission driver.' });
  }
});

app.post('/api/submissions', async (req: Request, res: Response) => {
  try {
    const data = req.body || {};
    if (!data.nikKtp || !data.driverName) {
      return res.status(400).json({ success: false, message: 'Nama Driver dan NIK KTP wajib diisi.' });
    }

    const refCode = data.refCode || `ESB-${(data.driverType || 'GEN').substring(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const submission = await prisma.driverSubmission.upsert({
      where: { nikKtp: String(data.nikKtp).trim() },
      update: {
        driverName: data.driverName,
        noHp: data.noHp || '-',
        driverType: data.driverType || 'passenger',
        cabangHub: data.cabangHub || 'Pusat',
        tanggalLahir: data.tanggalLahir || null,
        alamatLengkap: data.alamatLengkap || null,
        jabatan: data.jabatan || null,
        kotaPenempatan: data.kotaPenempatan || null,
        operationLeadName: data.operationLeadName || null,
        progressPercent: typeof data.progressPercent === 'number' ? data.progressPercent : 0,
        currentPageIndex: typeof data.currentPageIndex === 'number' ? data.currentPageIndex : 0,
        totalPages: typeof data.totalPages === 'number' ? data.totalPages : 5,
        isCompleted: Boolean(data.isCompleted),
        isSigned: Boolean(data.isSigned),
        signedAt: data.signedAt || null,
        signatureUrl: data.signatureUrl || null,
        completedAt: data.completedAt || null,
        readingDurationMinutes: data.readingDurationMinutes || null,
        suratPernyataanData: data.suratPernyataanData ? JSON.stringify(data.suratPernyataanData) : undefined,
      },
      create: {
        refCode,
        driverName: data.driverName,
        nikKtp: String(data.nikKtp).trim(),
        noHp: data.noHp || '-',
        driverType: data.driverType || 'passenger',
        cabangHub: data.cabangHub || 'Pusat',
        tanggalLahir: data.tanggalLahir || null,
        alamatLengkap: data.alamatLengkap || null,
        jabatan: data.jabatan || null,
        kotaPenempatan: data.kotaPenempatan || null,
        operationLeadName: data.operationLeadName || null,
        progressPercent: typeof data.progressPercent === 'number' ? data.progressPercent : 0,
        currentPageIndex: typeof data.currentPageIndex === 'number' ? data.currentPageIndex : 0,
        totalPages: typeof data.totalPages === 'number' ? data.totalPages : 5,
        isCompleted: Boolean(data.isCompleted),
        isSigned: Boolean(data.isSigned),
        signedAt: data.signedAt || null,
        signatureUrl: data.signatureUrl || null,
        startedAt: data.startedAt || new Date().toISOString(),
        completedAt: data.completedAt || null,
        readingDurationMinutes: data.readingDurationMinutes || null,
        suratPernyataanData: data.suratPernyataanData ? JSON.stringify(data.suratPernyataanData) : undefined,
      },
    });

    return res.json({
      success: true,
      message: 'Data submission berhasil disimpan.',
      data: {
        ...submission,
        suratPernyataanData: submission.suratPernyataanData ? JSON.parse(submission.suratPernyataanData) : null,
      },
    });
  } catch (error) {
    console.error('Save submission error:', error);
    res.status(500).json({ success: false, message: 'Gagal menyimpan data submission driver.' });
  }
});

// 4. Operation Lead Links API
app.get('/api/links', async (req: Request, res: Response) => {
  try {
    const links = await prisma.operationLeadLink.findMany({
      orderBy: { createdAt: 'desc' },
    });
    const parsed = links.map((l) => ({
      ...l,
      selectedModuleIds: l.selectedModuleIds ? JSON.parse(l.selectedModuleIds) : [],
      selectedModuleTitles: l.selectedModuleTitles ? JSON.parse(l.selectedModuleTitles) : [],
    }));
    return res.json({ success: true, data: parsed });
  } catch (error) {
    console.error('Fetch links error:', error);
    res.status(500).json({ success: false, message: 'Gagal mengambil data link onboarding.' });
  }
});

app.post('/api/links', requireAuth(['OPERATION_LEAD', 'ADMIN_HEAD_OFFICE']), async (req: AuthRequest, res: Response) => {
  try {
    const { cabangHub, driverType, selectedModuleIds, selectedModuleTitles, targetDriverName, targetDriverHp } = req.body || {};

    const cleanCabang = (cabangHub || 'GEN').replace(/[^a-zA-Z]/g, '').substring(0, 3).toUpperCase() || 'HUB';
    const randSuffix = Math.floor(1000 + Math.random() * 9000);
    const token = `OL-${cleanCabang}-${randSuffix}`;

    const link = await prisma.operationLeadLink.create({
      data: {
        token,
        operationLeadName: req.user?.displayName || 'OpLead',
        cabangHub: cabangHub || 'Pusat',
        driverType: driverType || 'passenger',
        selectedModuleIds: selectedModuleIds ? JSON.stringify(selectedModuleIds) : null,
        selectedModuleTitles: selectedModuleTitles ? JSON.stringify(selectedModuleTitles) : null,
        targetDriverName: targetDriverName || null,
        targetDriverHp: targetDriverHp || null,
        status: 'Active',
      },
    });

    return res.json({
      success: true,
      message: 'Link onboarding berhasil dibuat.',
      data: {
        ...link,
        selectedModuleIds: link.selectedModuleIds ? JSON.parse(link.selectedModuleIds) : [],
        selectedModuleTitles: link.selectedModuleTitles ? JSON.parse(link.selectedModuleTitles) : [],
      },
    });
  } catch (error) {
    console.error('Create link error:', error);
    res.status(500).json({ success: false, message: 'Gagal membuat link onboarding.' });
  }
});

// 5. Analytics KPI API
app.get('/api/analytics', async (req: Request, res: Response) => {
  try {
    const totalSubmissions = await prisma.driverSubmission.count();
    const completedSubmissions = await prisma.driverSubmission.count({ where: { isCompleted: true } });
    const signedSubmissions = await prisma.driverSubmission.count({ where: { isSigned: true } });
    const inProgressSubmissions = await prisma.driverSubmission.count({ where: { isCompleted: false } });
    const totalLinks = await prisma.operationLeadLink.count();

    return res.json({
      success: true,
      data: {
        totalSubmissions,
        completedSubmissions,
        signedSubmissions,
        inProgressSubmissions,
        totalLinks,
        completionRatePercent: totalSubmissions > 0 ? Math.round((completedSubmissions / totalSubmissions) * 100) : 0,
      },
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ success: false, message: 'Gagal menghitung statistik KPI.' });
  }
});

// 6. User Management API
app.get('/api/users', async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      where: { role: 'OPERATION_LEAD' },
      orderBy: { createdAt: 'desc' },
    });

    const mapped = users.map((u) => ({
      id: u.id,
      name: u.displayName,
      username: u.username,
      password: u.plainPassword || 'GantiSaya123!',
      cabang: u.cabang || 'Head Office Jakarta',
      status: (u.status as 'Aktif' | 'Nonaktif') || 'Aktif',
      createdAt: u.createdAt ? new Date(u.createdAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) : '-',
    }));

    return res.json({ success: true, data: mapped });
  } catch (error) {
    console.error('Fetch users error:', error);
    res.status(500).json({ success: false, message: 'Gagal mengambil data user dari database.' });
  }
});

app.post('/api/users', requireAuth(['ADMIN_HEAD_OFFICE']), async (req: AuthRequest, res: Response) => {
  try {
    const { id, name, username, password, cabang, status } = req.body || {};

    if (!name || !String(name).trim() || !username || !String(username).trim() || !password || !String(password).trim()) {
      return res.status(400).json({ success: false, message: 'Nama lengkap, username, dan password wajib diisi.' });
    }

    // Clean username: remove leading @, replace whitespace with ., keep clean alphanumeric + dot
    const cleanUsername = String(username).trim().toLowerCase().replace(/^@+/, '').replace(/\s+/g, '.').replace(/[^a-z0-9._-]/g, '');

    if (!cleanUsername) {
      return res.status(400).json({ success: false, message: 'Format username tidak valid.' });
    }

    const passwordHash = await bcrypt.hash(String(password).trim(), 10);

    // Check if updating existing DB user
    let existingUser = null;
    if (id && !id.startsWith('op-temp') && !id.startsWith('op-')) {
      existingUser = await prisma.user.findUnique({ where: { id } });
    }

    if (existingUser) {
      // Check if another user has the same username
      const conflictUser = await prisma.user.findFirst({
        where: {
          username: cleanUsername,
          NOT: { id: existingUser.id },
        },
      });

      if (conflictUser) {
        return res.status(400).json({ success: false, message: `Username @${cleanUsername} sudah digunakan oleh akun lain.` });
      }

      // Update existing user
      const updated = await prisma.user.update({
        where: { id: existingUser.id },
        data: {
          displayName: String(name).trim(),
          username: cleanUsername,
          passwordHash,
          plainPassword: String(password).trim(),
          cabang: String(cabang || 'Head Office Jakarta').trim(),
          status: status || 'Aktif',
        },
      });

      return res.json({
        success: true,
        message: 'Master User OpLead berhasil diperbarui.',
        data: {
          id: updated.id,
          name: updated.displayName,
          username: updated.username,
          password: updated.plainPassword,
          cabang: updated.cabang,
          status: updated.status,
          createdAt: new Date(updated.createdAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
        },
      });
    } else {
      // Check if username already exists in database
      const conflictUser = await prisma.user.findUnique({
        where: { username: cleanUsername },
      });

      if (conflictUser) {
        return res.status(400).json({ success: false, message: `Username @${cleanUsername} sudah digunakan. Silakan gunakan username lain.` });
      }

      // Create new Operation Lead user
      const created = await prisma.user.create({
        data: {
          displayName: String(name).trim(),
          username: cleanUsername,
          passwordHash,
          plainPassword: String(password).trim(),
          role: 'OPERATION_LEAD',
          cabang: String(cabang || 'Head Office Jakarta').trim(),
          status: status || 'Aktif',
        },
      });

      return res.json({
        success: true,
        message: 'Master User OpLead baru berhasil dibuat dan disimpan ke database.',
        data: {
          id: created.id,
          name: created.displayName,
          username: created.username,
          password: created.plainPassword,
          cabang: created.cabang,
          status: created.status,
          createdAt: new Date(created.createdAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
        },
      });
    }
  } catch (error: any) {
    console.error('Save user error:', error);
    if (error?.code === 'P2002') {
      return res.status(400).json({ success: false, message: 'Username sudah digunakan oleh akun lain.' });
    }
    res.status(500).json({ success: false, message: error?.message || 'Gagal menyimpan data user ke database.' });
  }
});

app.delete('/api/users/:id', requireAuth(['ADMIN_HEAD_OFFICE']), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.findUnique({ where: { id } });
    if (user) {
      await prisma.user.delete({ where: { id } });
    }
    return res.json({ success: true, message: 'User berhasil dihapus dari database.' });
  } catch (error: any) {
    console.error('Delete user error:', error);
    res.status(500).json({ success: false, message: error?.message || 'Gagal menghapus user dari database.' });
  }
});

app.patch('/api/users/:id/reset-password', requireAuth(['ADMIN_HEAD_OFFICE']), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { newPassword } = req.body || {};

    if (!newPassword || !String(newPassword).trim()) {
      return res.status(400).json({ success: false, message: 'Password baru wajib diisi.' });
    }

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      return res.status(404).json({ success: false, message: 'Akun user tidak ditemukan di database.' });
    }

    const passwordHash = await bcrypt.hash(String(newPassword).trim(), 10);
    const updated = await prisma.user.update({
      where: { id },
      data: {
        passwordHash,
        plainPassword: String(newPassword).trim(),
      },
    });

    return res.json({
      success: true,
      message: 'Password user berhasil diperbarui di database.',
      data: { id: updated.id, username: updated.username },
    });
  } catch (error: any) {
    console.error('Reset password error:', error);
    res.status(500).json({ success: false, message: error?.message || 'Gagal mereset password user.' });
  }
});

app.post('/api/users/change-admin-password', requireAuth(['ADMIN_HEAD_OFFICE']), async (req: AuthRequest, res: Response) => {
  try {
    const { currentPass, newPass } = req.body || {};
    if (!currentPass || !newPass) {
      return res.status(400).json({ success: false, message: 'Password saat ini dan password baru wajib diisi.' });
    }

    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Tidak terautentikasi.' });
    }

    const admin = await prisma.user.findUnique({ where: { id: userId } });
    if (!admin) {
      return res.status(404).json({ success: false, message: 'User admin tidak ditemukan.' });
    }

    const isMatch = await bcrypt.compare(String(currentPass), admin.passwordHash);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Password saat ini tidak sesuai.' });
    }

    const newPasswordHash = await bcrypt.hash(String(newPass).trim(), 10);
    await prisma.user.update({
      where: { id: userId },
      data: {
        passwordHash: newPasswordHash,
        plainPassword: String(newPass).trim(),
      },
    });

    return res.json({ success: true, message: 'Password Admin Head Office berhasil diperbarui.' });
  } catch (error) {
    console.error('Change admin pass error:', error);
    res.status(500).json({ success: false, message: 'Gagal mengubah password Admin.' });
  }
});

// Database initialization & health check with robust self-healing and permission fix
async function initDatabase() {
  const prismaDir = path.join(process.cwd(), 'prisma');
  const dbPath = path.join(prismaDir, 'dev.db');

  const fixPermissions = () => {
    try {
      if (fs.existsSync(prismaDir)) fs.chmodSync(prismaDir, 0o777);
      if (fs.existsSync(dbPath)) fs.chmodSync(dbPath, 0o666);
      const walPath = path.join(prismaDir, 'dev.db-wal');
      if (fs.existsSync(walPath)) fs.chmodSync(walPath, 0o666);
      const shmPath = path.join(prismaDir, 'dev.db-shm');
      if (fs.existsSync(shmPath)) fs.chmodSync(shmPath, 0o666);
    } catch (_) {}
  };

  fixPermissions();

  try {
    await prisma.$queryRawUnsafe('PRAGMA journal_mode = WAL;');
    await prisma.$queryRawUnsafe('PRAGMA busy_timeout = 10000;');
    await prisma.$queryRawUnsafe('PRAGMA synchronous = NORMAL;');
    const userCount = await prisma.user.count();
    fixPermissions();
    console.log(`✅ SQLite Database connected & verified (WAL journal mode, total users: ${userCount}).`);

    if (userCount === 0) {
      console.log('ℹ️ No users found, auto-seeding database...');
      execSync('npx tsx prisma/seed.ts', { stdio: 'inherit' });
      fixPermissions();
    }
  } catch (err: any) {
    console.error('⚠️ Database check error or corrupted disk, auto-repairing:', err?.message);
    try {
      const walPath = path.join(prismaDir, 'dev.db-wal');
      const shmPath = path.join(prismaDir, 'dev.db-shm');

      await prisma.$disconnect();

      if (fs.existsSync(dbPath)) fs.unlinkSync(dbPath);
      if (fs.existsSync(walPath)) fs.unlinkSync(walPath);
      if (fs.existsSync(shmPath)) fs.unlinkSync(shmPath);

      execSync('npx prisma db push --skip-generate', { stdio: 'inherit' });
      execSync('npx tsx prisma/seed.ts', { stdio: 'inherit' });
      fixPermissions();

      await prisma.$queryRawUnsafe('PRAGMA journal_mode = WAL;');
      await prisma.$queryRawUnsafe('PRAGMA busy_timeout = 10000;');
      console.log('✅ SQLite Database successfully auto-repaired and seeded.');
    } catch (repairErr) {
      console.error('❌ Failed to auto-repair database:', repairErr);
    }
  }
}

// Start Express + Vite Middleware
async function startServer() {
  // Initialize and verify DB first
  await initDatabase();

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
