import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { configureDatabase } from '../server/database';

configureDatabase();
const prisma = new PrismaClient();

async function main(): Promise<void> {
  const columns = await prisma.$queryRawUnsafe<Array<{ name: string }>>('PRAGMA table_info("User")');
  if (!columns.some((column) => column.name === 'plainPassword')) {
    console.log('Legacy plaintext password column is not present; no cleanup needed.');
    return;
  }

  const changedRows = await prisma.$executeRawUnsafe(
    'UPDATE "User" SET "plainPassword" = NULL WHERE "plainPassword" IS NOT NULL',
  );
  console.log(`Legacy plaintext credentials cleared from ${changedRows} user row(s).`);
}

main()
  .catch((error) => {
    console.error('Legacy credential cleanup failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
