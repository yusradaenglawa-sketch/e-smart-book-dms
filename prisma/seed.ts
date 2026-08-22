import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { INITIAL_MATERIAL_MODULES, INITIAL_SUBMISSIONS, INITIAL_LINKS } from '../src/data/initialData';
import { configureDatabase } from '../server/database';

configureDatabase();
const prisma = new PrismaClient();

function isEnabled(name: string): boolean {
  return process.env[name]?.trim().toLowerCase() === 'true';
}

function validateSeedPassword(password: string): void {
  const valid = password.length >= 12
    && /[a-z]/.test(password)
    && /[A-Z]/.test(password)
    && /[0-9]/.test(password)
    && /[^A-Za-z0-9]/.test(password);

  if (!valid) {
    throw new Error('SEED_ADMIN_PASSWORD minimal 12 karakter dan wajib memiliki huruf besar, huruf kecil, angka, serta simbol.');
  }
}

async function seedInitialAdmin(): Promise<void> {
  const username = process.env.SEED_ADMIN_USERNAME?.trim().toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD?.trim();

  if (!username && !password) {
    console.log('Initial admin skipped: SEED_ADMIN_USERNAME dan SEED_ADMIN_PASSWORD tidak disetel.');
    return;
  }
  if (!username || !password) {
    throw new Error('SEED_ADMIN_USERNAME dan SEED_ADMIN_PASSWORD harus disetel bersama.');
  }
  if (!/^[a-z0-9._-]+$/.test(username)) {
    throw new Error('SEED_ADMIN_USERNAME hanya boleh berisi huruf kecil, angka, titik, underscore, atau tanda hubung.');
  }

  validateSeedPassword(password);

  const existingAdmin = await prisma.user.findFirst({
    where: { role: 'ADMIN_HEAD_OFFICE' },
    select: { username: true },
  });
  if (existingAdmin) {
    console.log(`Initial admin skipped: akun admin @${existingAdmin.username} sudah tersedia.`);
    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.user.create({
    data: {
      username,
      displayName: process.env.SEED_ADMIN_DISPLAY_NAME?.trim() || 'Admin Head Office',
      role: 'ADMIN_HEAD_OFFICE',
      passwordHash,
      cabang: process.env.SEED_ADMIN_CABANG?.trim() || 'Head Office Jakarta',
      status: 'Aktif',
    },
  });
  console.log(`Initial admin @${username} created. Password was not logged or stored in plaintext.`);
}

async function seedMaterialModules(): Promise<void> {
  const allowUpdate = isEnabled('SEED_SYNC_MATERIALS');
  let created = 0;
  let updated = 0;

  for (const mod of INITIAL_MATERIAL_MODULES) {
    const data = {
      title: mod.title,
      description: mod.description,
      driverTypes: JSON.stringify(mod.driverTypes),
      externalLinkUrl: mod.externalLinkUrl,
      externalLinkLabel: mod.externalLinkLabel,
      pages: JSON.stringify(mod.pages),
      updatedBy: mod.updatedBy,
    };
    const existing = await prisma.materialModule.findUnique({ where: { id: mod.id } });
    if (!existing) {
      await prisma.materialModule.create({ data: { id: mod.id, ...data } });
      created += 1;
    } else if (allowUpdate) {
      await prisma.materialModule.update({ where: { id: mod.id }, data });
      updated += 1;
    }
  }

  console.log(`Material seed complete: ${created} created, ${updated} explicitly updated.`);
}

async function seedDemoData(): Promise<void> {
  if (!isEnabled('SEED_DEMO_DATA')) {
    console.log('Demo submissions and links skipped (SEED_DEMO_DATA is not true).');
    return;
  }

  if (await prisma.driverSubmission.count() === 0) {
    for (const sub of INITIAL_SUBMISSIONS) {
      await prisma.driverSubmission.create({
        data: {
          refCode: sub.refCode,
          driverName: sub.driverName,
          nikKtp: sub.nikKtp,
          noHp: sub.noHp,
          driverType: sub.driverType,
          cabangHub: sub.cabangHub,
          tanggalLahir: sub.tanggalLahir,
          alamatLengkap: sub.alamatLengkap,
          jabatan: sub.jabatan,
          kotaPenempatan: sub.kotaPenempatan,
          operationLeadName: sub.operationLeadName,
          progressPercent: sub.progressPercent,
          currentPageIndex: sub.currentPageIndex,
          totalPages: sub.totalPages,
          isCompleted: sub.isCompleted,
          isSigned: sub.isSigned,
          signedAt: sub.signedAt,
          signatureUrl: sub.signatureUrl,
          startedAt: sub.startedAt,
          completedAt: sub.completedAt,
          readingDurationMinutes: sub.readingDurationMinutes,
          suratPernyataanData: sub.suratPernyataanData ? JSON.stringify(sub.suratPernyataanData) : undefined,
        },
      });
    }
  }

  if (await prisma.operationLeadLink.count() === 0) {
    for (const link of INITIAL_LINKS) {
      await prisma.operationLeadLink.create({
        data: {
          token: link.token,
          operationLeadName: link.operationLeadName,
          cabangHub: link.cabangHub,
          driverType: link.driverType,
          selectedModuleIds: link.selectedModuleIds ? JSON.stringify(link.selectedModuleIds) : undefined,
          selectedModuleTitles: link.selectedModuleTitles ? JSON.stringify(link.selectedModuleTitles) : undefined,
          targetDriverName: link.targetDriverName,
          targetDriverHp: link.targetDriverHp,
          createdAt: new Date(link.createdAt),
          status: link.status,
          submissionCount: link.submissionCount,
        },
      });
    }
  }

  console.log('Demo submissions and links seeded by explicit opt-in.');
}

async function main(): Promise<void> {
  console.log('Starting non-destructive database seed.');
  await seedInitialAdmin();
  await seedMaterialModules();
  await seedDemoData();
  console.log('Seed completed successfully.');
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
