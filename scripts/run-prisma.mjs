import { closeSync, existsSync, mkdirSync, openSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const prismaCli = path.join(projectRoot, 'node_modules', 'prisma', 'build', 'index.js');
const prismaArguments = process.argv.slice(2);
const configuredUrl = process.env.DATABASE_URL?.trim();
if (configuredUrl && !configuredUrl.startsWith('file:')) {
  throw new Error('DATABASE_URL harus menggunakan SQLite dengan format file:/path/absolut/app.db.');
}

const configuredUrlPath = configuredUrl
  ? configuredUrl.slice('file:'.length).split('?')[0]
  : null;
const databasePath = path.resolve(
  configuredUrlPath && configuredUrlPath !== ':memory:'
    ? configuredUrlPath
    : process.env.DATABASE_PATH || path.join(projectRoot, 'data', 'app.db'),
);

const needsDatabaseFile = prismaArguments[0] !== 'generate'
  && !(prismaArguments[0] === 'migrate' && prismaArguments[1] === 'diff');
if (needsDatabaseFile && configuredUrlPath !== ':memory:') {
  mkdirSync(path.dirname(databasePath), { recursive: true, mode: 0o750 });
  if (!existsSync(databasePath)) {
    closeSync(openSync(databasePath, 'a', 0o600));
  }
}

const result = spawnSync(process.execPath, [prismaCli, ...prismaArguments], {
  cwd: projectRoot,
  env: {
    ...process.env,
    DATABASE_URL: configuredUrlPath === ':memory:' ? 'file::memory:' : `file:${databasePath}`,
  },
  stdio: 'inherit',
});

if (result.error) {
  console.error('Gagal menjalankan Prisma CLI:', result.error.message);
  process.exitCode = 1;
} else {
  process.exitCode = result.status ?? 1;
}
