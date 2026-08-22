import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { INITIAL_MATERIAL_MODULES, INITIAL_SUBMISSIONS, INITIAL_LINKS } from '../src/data/initialData';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Default initial password (WAJIB DIGANTI SETELAH LOGIN PERTAMA)
  const defaultPassword = 'GantiSaya123!';
  const passwordHash = await bcrypt.hash(defaultPassword, 10);

  // 1. Seed Initial Users
  const usersToSeed = [
    {
      username: 'opslead1',
      displayName: 'Andi Prasetyo (OpLead JKT)',
      role: 'OPERATION_LEAD',
      cabang: 'Head Office Jakarta',
      status: 'Aktif',
      password: 'GantiSaya123!',
    },
    {
      username: 'admin1',
      displayName: 'Super Admin Head Office',
      role: 'ADMIN_HEAD_OFFICE',
      cabang: 'Head Office Jakarta',
      status: 'Aktif',
      password: 'GantiSaya123!',
    },
    {
      username: 'andi.prasetyo',
      displayName: 'Andi Prasetyo',
      role: 'OPERATION_LEAD',
      cabang: 'Head Office Jakarta & Site Balikpapan',
      status: 'Aktif',
      password: 'OpLead#2026!Andi',
    },
    {
      username: 'rina.hartati',
      displayName: 'Rina Hartati',
      role: 'OPERATION_LEAD',
      cabang: 'Cabang Surabaya & Semarang',
      status: 'Aktif',
      password: 'OpLead#2026!Rina',
    },
    {
      username: 'bambang.sugianto',
      displayName: 'Bambang Sugianto',
      role: 'OPERATION_LEAD',
      cabang: 'Cabang Bandung & Medan',
      status: 'Aktif',
      password: 'OpLead#2026!Bambang',
    },
  ];

  for (const u of usersToSeed) {
    const existing = await prisma.user.findUnique({
      where: { username: u.username },
    });

    const userPass = u.password || defaultPassword;
    const userPassHash = await bcrypt.hash(userPass, 10);

    if (!existing) {
      await prisma.user.create({
        data: {
          username: u.username,
          displayName: u.displayName,
          role: u.role,
          passwordHash: userPassHash,
          plainPassword: userPass,
          cabang: u.cabang,
          status: u.status,
        },
      });
      console.log(`✅ Created initial user: ${u.username} (${u.role}) [Password: ${userPass}]`);
    } else {
      console.log(`ℹ️ User ${u.username} already exists, skipping.`);
    }
  }

  // 2. Seed / Sync Initial Material Modules
  console.log('📦 Syncing initial material modules with authentic ASSA visuals...');
  for (const mod of INITIAL_MATERIAL_MODULES) {
    const existing = await prisma.materialModule.findUnique({ where: { id: mod.id } });
    if (!existing) {
      await prisma.materialModule.create({
        data: {
          id: mod.id,
          title: mod.title,
          description: mod.description,
          driverTypes: JSON.stringify(mod.driverTypes),
          externalLinkUrl: mod.externalLinkUrl,
          externalLinkLabel: mod.externalLinkLabel,
          pages: JSON.stringify(mod.pages),
          updatedBy: mod.updatedBy,
        },
      });
    } else {
      await prisma.materialModule.update({
        where: { id: mod.id },
        data: {
          title: mod.title,
          description: mod.description,
          driverTypes: JSON.stringify(mod.driverTypes),
          externalLinkUrl: mod.externalLinkUrl,
          externalLinkLabel: mod.externalLinkLabel,
          pages: JSON.stringify(mod.pages),
          updatedBy: mod.updatedBy,
        },
      });
    }
  }
  console.log(`✅ Synced ${INITIAL_MATERIAL_MODULES.length} material modules with authentic ASSA graphics.`);

  // 3. Seed Initial Driver Submissions (Idempotent)
  const existingSubmissionsCount = await prisma.driverSubmission.count();
  if (existingSubmissionsCount === 0) {
    console.log('📝 Seeding initial driver submissions...');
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
    console.log(`✅ Seeded ${INITIAL_SUBMISSIONS.length} initial driver submissions.`);
  }

  // 4. Seed Initial Operation Lead Links (Idempotent)
  const existingLinksCount = await prisma.operationLeadLink.count();
  if (existingLinksCount === 0) {
    console.log('🔗 Seeding initial operation lead links...');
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
    console.log(`✅ Seeded ${INITIAL_LINKS.length} initial operation lead links.`);
  }

  console.log('🎉 Seed process completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during database seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
