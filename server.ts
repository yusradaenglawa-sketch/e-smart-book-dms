import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import { configureDatabase } from './server/database';

const databaseConfiguration = configureDatabase();
const prisma = new PrismaClient();
const app = express();
const parsedPort = Number.parseInt(process.env.PORT || '3000', 10);

if (!Number.isInteger(parsedPort) || parsedPort < 1 || parsedPort > 65535) {
  throw new Error(`PORT tidak valid: ${process.env.PORT ?? ''}`);
}

const PORT = parsedPort;

app.disable('x-powered-by');
app.set('trust proxy', process.env.TRUST_PROXY || 'loopback');
app.use(express.json({ limit: '10mb' }));
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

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

function validatePasswordStrength(password: string): string | null {
  if (password.length < 12) return 'Password minimal 12 karakter.';
  if (!/[a-z]/.test(password)) return 'Password harus memiliki huruf kecil.';
  if (!/[A-Z]/.test(password)) return 'Password harus memiliki huruf besar.';
  if (!/[0-9]/.test(password)) return 'Password harus memiliki angka.';
  if (!/[^A-Za-z0-9]/.test(password)) return 'Password harus memiliki simbol.';
  return null;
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
const expiredSessionTimer = setInterval(async () => {
  try {
    await prisma.session.deleteMany({
      where: { expiresAt: { lt: new Date() } },
    });
  } catch (err) {
    console.error('Error cleaning expired sessions:', err);
  }
}, 60 * 60 * 1000);
expiredSessionTimer.unref();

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
          id: user.id,
          username: user.username,
          role: user.role,
          displayName: user.displayName,
          cabang: user.cabang,
        },
        expiresAt: expiresAt.getTime(),
      },
    });
  } catch (error: any) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server saat login.',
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
app.get('/api/submissions', requireAuth(['OPERATION_LEAD', 'ADMIN_HEAD_OFFICE']), async (req: AuthRequest, res: Response) => {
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
app.get('/api/links', requireAuth(['OPERATION_LEAD', 'ADMIN_HEAD_OFFICE']), async (_req: AuthRequest, res: Response) => {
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
app.get('/api/analytics', requireAuth(['OPERATION_LEAD', 'ADMIN_HEAD_OFFICE']), async (_req: AuthRequest, res: Response) => {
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
app.get('/api/users', requireAuth(['ADMIN_HEAD_OFFICE']), async (_req: AuthRequest, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      where: { role: 'OPERATION_LEAD' },
      orderBy: { createdAt: 'desc' },
    });

    const mapped = users.map((u) => ({
      id: u.id,
      name: u.displayName,
      username: u.username,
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

    if (!name || !String(name).trim() || !username || !String(username).trim()) {
      return res.status(400).json({ success: false, message: 'Nama lengkap dan username wajib diisi.' });
    }

    const cleanUsername = String(username).trim().toLowerCase().replace(/^@+/, '').replace(/\s+/g, '.').replace(/[^a-z0-9._-]/g, '');
    if (!cleanUsername) {
      return res.status(400).json({ success: false, message: 'Format username tidak valid.' });
    }

    const isUpdate = typeof id === 'string' && id.trim().length > 0;
    const existingUser = isUpdate ? await prisma.user.findUnique({ where: { id: String(id) } }) : null;
    if (isUpdate && !existingUser) {
      return res.status(404).json({ success: false, message: 'User yang akan diperbarui tidak ditemukan.' });
    }

    const passwordValue = typeof password === 'string' ? password.trim() : '';
    if (!existingUser && !passwordValue) {
      return res.status(400).json({ success: false, message: 'Password wajib diisi untuk user baru.' });
    }
    if (passwordValue) {
      const passwordError = validatePasswordStrength(passwordValue);
      if (passwordError) {
        return res.status(400).json({ success: false, message: passwordError });
      }
    }

    const passwordHash = passwordValue ? await bcrypt.hash(passwordValue, 12) : null;
    const normalizedStatus = status === 'Nonaktif' ? 'Nonaktif' : 'Aktif';

    if (existingUser) {
      const conflictUser = await prisma.user.findFirst({
        where: {
          username: cleanUsername,
          NOT: { id: existingUser.id },
        },
      });

      if (conflictUser) {
        return res.status(400).json({ success: false, message: `Username @${cleanUsername} sudah digunakan oleh akun lain.` });
      }

      const updated = await prisma.user.update({
        where: { id: existingUser.id },
        data: {
          displayName: String(name).trim(),
          username: cleanUsername,
          ...(passwordHash ? { passwordHash } : {}),
          cabang: String(cabang || 'Head Office Jakarta').trim(),
          status: normalizedStatus,
        },
      });

      return res.json({
        success: true,
        message: 'Master User OpLead berhasil diperbarui.',
        data: {
          id: updated.id,
          name: updated.displayName,
          username: updated.username,
          cabang: updated.cabang,
          status: updated.status,
          createdAt: new Date(updated.createdAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
        },
      });
    } else {
      const conflictUser = await prisma.user.findUnique({
        where: { username: cleanUsername },
      });

      if (conflictUser) {
        return res.status(400).json({ success: false, message: `Username @${cleanUsername} sudah digunakan. Silakan gunakan username lain.` });
      }

      const created = await prisma.user.create({
        data: {
          displayName: String(name).trim(),
          username: cleanUsername,
          passwordHash: passwordHash!,
          role: 'OPERATION_LEAD',
          cabang: String(cabang || 'Head Office Jakarta').trim(),
          status: normalizedStatus,
        },
      });

      return res.json({
        success: true,
        message: 'Master User OpLead baru berhasil dibuat dan disimpan ke database.',
        data: {
          id: created.id,
          name: created.displayName,
          username: created.username,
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
    res.status(500).json({ success: false, message: 'Gagal menyimpan data user ke database.' });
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
    res.status(500).json({ success: false, message: 'Gagal menghapus user dari database.' });
  }
});

app.patch('/api/users/:id/reset-password', requireAuth(['ADMIN_HEAD_OFFICE']), async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { newPassword } = req.body || {};

    const newPasswordValue = typeof newPassword === 'string' ? newPassword.trim() : '';
    if (!newPasswordValue) {
      return res.status(400).json({ success: false, message: 'Password baru wajib diisi.' });
    }
    const passwordError = validatePasswordStrength(newPasswordValue);
    if (passwordError) {
      return res.status(400).json({ success: false, message: passwordError });
    }

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      return res.status(404).json({ success: false, message: 'Akun user tidak ditemukan di database.' });
    }

    const passwordHash = await bcrypt.hash(newPasswordValue, 12);
    const updated = await prisma.user.update({
      where: { id },
      data: { passwordHash },
    });

    return res.json({
      success: true,
      message: 'Password user berhasil diperbarui di database.',
      data: { id: updated.id, username: updated.username },
    });
  } catch (error: any) {
    console.error('Reset password error:', error);
    res.status(500).json({ success: false, message: 'Gagal mereset password user.' });
  }
});

async function changeOwnPassword(req: AuthRequest, res: Response) {
  try {
    const { currentPass, newPass } = req.body || {};
    if (!currentPass || !newPass) {
      return res.status(400).json({ success: false, message: 'Password saat ini dan password baru wajib diisi.' });
    }

    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Tidak terautentikasi.' });
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User tidak ditemukan.' });
    }

    const isMatch = await bcrypt.compare(String(currentPass), user.passwordHash);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Password saat ini tidak sesuai.' });
    }

    const newPasswordValue = String(newPass).trim();
    const passwordError = validatePasswordStrength(newPasswordValue);
    if (passwordError) {
      return res.status(400).json({ success: false, message: passwordError });
    }

    const newPasswordHash = await bcrypt.hash(newPasswordValue, 12);
    await prisma.user.update({
      where: { id: userId },
      data: { passwordHash: newPasswordHash },
    });

    return res.json({ success: true, message: 'Password berhasil diperbarui.' });
  } catch (error) {
    console.error('Change own password error:', error);
    return res.status(500).json({ success: false, message: 'Gagal mengubah password.' });
  }
}

app.post('/api/auth/change-password', requireAuth(['OPERATION_LEAD', 'ADMIN_HEAD_OFFICE']), changeOwnPassword);
app.post('/api/users/change-admin-password', requireAuth(['ADMIN_HEAD_OFFICE']), changeOwnPassword);

// Database initialization is deliberately non-destructive. Migration and seeding
// are explicit deployment steps so a transient startup error can never erase data.
async function initDatabase() {
  await prisma.$connect();
  await prisma.$queryRawUnsafe('PRAGMA journal_mode = WAL;');
  await prisma.$queryRawUnsafe('PRAGMA busy_timeout = 10000;');
  await prisma.$queryRawUnsafe('PRAGMA synchronous = NORMAL;');
  const userCount = await prisma.user.count();
  console.log(`SQLite database ready (${databaseConfiguration.databasePath || 'in-memory'}, users: ${userCount}).`);
}

async function startServer() {
  await initDatabase();

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const clientDistPath = path.resolve(process.env.CLIENT_DIST_PATH || path.join(process.cwd(), 'dist', 'client'));
    const indexPath = path.join(clientDistPath, 'index.html');
    if (!fs.existsSync(indexPath)) {
      throw new Error(`Frontend production tidak ditemukan: ${indexPath}. Jalankan npm run build.`);
    }

    app.use(express.static(clientDistPath));
    app.get('*', (_req, res) => {
      res.sendFile(indexPath);
    });
  }

  const httpServer = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on 0.0.0.0:${PORT} (${process.env.NODE_ENV || 'development'}).`);
  });

  let shuttingDown = false;
  const shutdown = (signal: string) => {
    if (shuttingDown) return;
    shuttingDown = true;
    console.log(`${signal} received; closing HTTP server and database connection.`);
    clearInterval(expiredSessionTimer);
    httpServer.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
  };

  process.once('SIGTERM', () => shutdown('SIGTERM'));
  process.once('SIGINT', () => shutdown('SIGINT'));
}

startServer().catch(async (error) => {
  console.error('Server startup failed:', error);
  await prisma.$disconnect().catch(() => {});
  process.exit(1);
});
