import { PrismaClient } from '@prisma/client';
import { INITIAL_MATERIAL_MODULES } from '../src/data/initialData';

const prisma = new PrismaClient();

async function syncMaterials() {
  console.log('🔄 Syncing materials to database...');
  for (const mod of INITIAL_MATERIAL_MODULES) {
    const existing = await prisma.materialModule.findUnique({
      where: { id: mod.id },
    });

    if (existing) {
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
      console.log(`✅ Updated module: ${mod.id} (${mod.title}) with ${mod.pages.length} pages and images`);
    } else {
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
      console.log(`✅ Created module: ${mod.id}`);
    }
  }
  console.log('✨ All material modules updated in database successfully!');
}

syncMaterials()
  .catch((err) => {
    console.error('❌ Sync error:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
