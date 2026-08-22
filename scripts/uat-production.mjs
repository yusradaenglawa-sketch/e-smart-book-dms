import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:net';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';

const projectRoot = path.resolve(import.meta.dirname, '..');
const pleskEntry = path.join(projectRoot, '_passenger.cjs');
const serverEntry = path.join(projectRoot, 'dist', 'server', 'server.cjs');
const seedEntry = path.join(projectRoot, 'dist', 'server', 'seed.cjs');
const clientIndex = path.join(projectRoot, 'dist', 'client', 'index.html');

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function run(command, args, env) {
  const result = spawnSync(command, args, {
    cwd: projectRoot,
    env,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(' ')} gagal.\n${result.stdout}\n${result.stderr}`);
  }
  return result.stdout;
}

async function reserveFreePort() {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const address = probe.address();
      const port = typeof address === 'object' && address ? address.port : null;
      probe.close((error) => error ? reject(error) : resolve(port));
    });
  });
}

async function waitForServer(baseUrl, child, getLogs) {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    if (child.exitCode !== null) {
      throw new Error(`Server berhenti sebelum siap.\n${getLogs()}`);
    }
    try {
      const response = await fetch(`${baseUrl}/api/health`);
      if (response.ok) return;
    } catch {
      // Expected while the server is starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  throw new Error(`Timeout menunggu server production.\n${getLogs()}`);
}

async function stopServer(child) {
  if (child.exitCode !== null) return;
  child.kill('SIGTERM');
  await Promise.race([
    new Promise((resolve) => child.once('exit', resolve)),
    new Promise((_, reject) => setTimeout(() => reject(new Error('Server tidak berhenti setelah SIGTERM.')), 5000)),
  ]);
}

async function main() {
  assert(existsSync(serverEntry), 'dist/server/server.cjs tidak ditemukan. Jalankan npm run build.');
  assert(existsSync(pleskEntry), '_passenger.cjs tidak ditemukan.');
  assert(existsSync(seedEntry), 'dist/server/seed.cjs tidak ditemukan.');
  assert(existsSync(clientIndex), 'dist/client/index.html tidak ditemukan.');
  assert(!readFileSync(clientIndex, 'utf8').includes('server.cjs'), 'Frontend tidak boleh mereferensikan bundle server.');

  const uatRoot = path.join(projectRoot, 'work');
  mkdirSync(uatRoot, { recursive: true });
  const uatDirectory = mkdtempSync(path.join(uatRoot, 'uat-'));
  const databasePath = path.join(uatDirectory, 'uat.db');
  const databaseUrl = `file:${databasePath}`;
  const adminUsername = 'uat-admin';
  const adminPassword = `Uat!${randomBytes(18).toString('hex')}A9`;
  const port = await reserveFreePort();
  assert(port, 'Tidak dapat memperoleh port UAT.');

  const uatEnvironment = {
    ...process.env,
    NODE_ENV: 'production',
    PORT: String(port),
    DATABASE_PATH: databasePath,
    DATABASE_URL: databaseUrl,
    SEED_ADMIN_USERNAME: adminUsername,
    SEED_ADMIN_PASSWORD: adminPassword,
    SEED_ADMIN_DISPLAY_NAME: 'UAT Admin',
    SEED_DEMO_DATA: 'false',
  };

  let serverProcess;
  let serverLogs = '';
  try {
    run(process.execPath, ['scripts/run-prisma.mjs', 'migrate', 'deploy'], uatEnvironment);
    run(process.execPath, [seedEntry], uatEnvironment);

    serverProcess = spawn(process.execPath, [pleskEntry], {
      cwd: projectRoot,
      env: uatEnvironment,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    serverProcess.stdout.on('data', (chunk) => { serverLogs += chunk.toString(); });
    serverProcess.stderr.on('data', (chunk) => { serverLogs += chunk.toString(); });

    const baseUrl = `http://127.0.0.1:${port}`;
    await waitForServer(baseUrl, serverProcess, () => serverLogs);

    const healthResponse = await fetch(`${baseUrl}/api/health`);
    const health = await healthResponse.json();
    assert(healthResponse.ok && health.success && health.status === 'ok', 'Health check gagal.');

    const indexResponse = await fetch(`${baseUrl}/`);
    const indexBody = await indexResponse.text();
    assert(indexResponse.ok && indexBody.includes('id="root"'), 'Frontend production tidak tersaji.');

    const usersWithoutAuth = await fetch(`${baseUrl}/api/users`);
    assert(usersWithoutAuth.status === 401, 'GET /api/users harus menolak request tanpa autentikasi.');
    const submissionsWithoutAuth = await fetch(`${baseUrl}/api/submissions`);
    assert(submissionsWithoutAuth.status === 401, 'GET /api/submissions harus melindungi data pribadi driver.');

    const loginResponse = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: adminUsername, password: adminPassword }),
    });
    const login = await loginResponse.json();
    assert(loginResponse.ok && login.data?.token, 'Login admin UAT gagal.');

    const opLeadUsername = 'uat-oplead';
    const opLeadPassword = `Op!${randomBytes(18).toString('hex')}A8`;
    const createUserResponse = await fetch(`${baseUrl}/api/users`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${login.data.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'UAT Operation Lead',
        username: opLeadUsername,
        password: opLeadPassword,
        cabang: 'UAT Branch',
        status: 'Aktif',
      }),
    });
    const createdUser = await createUserResponse.json();
    assert(createUserResponse.ok && createdUser.data?.id, 'Create Operation Lead UAT gagal.');
    assert(!/plainPassword|"password"/i.test(JSON.stringify(createdUser)), 'Create user mengekspos password.');

    const usersResponse = await fetch(`${baseUrl}/api/users`, {
      headers: { Authorization: `Bearer ${login.data.token}` },
    });
    const users = await usersResponse.json();
    assert(usersResponse.ok, 'Admin terautentikasi gagal membaca daftar user.');
    assert(!/plainPassword|"password"/i.test(JSON.stringify(users)), 'Respons user masih mengekspos password.');
    assert(users.data?.some((user) => user.username === opLeadUsername), 'User UAT tidak ditemukan dalam daftar admin.');

    const resetPassword = `Reset!${randomBytes(18).toString('hex')}B7`;
    const resetResponse = await fetch(`${baseUrl}/api/users/${createdUser.data.id}/reset-password`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${login.data.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ newPassword: resetPassword }),
    });
    assert(resetResponse.ok, 'Reset password Operation Lead UAT gagal.');

    const opLeadLoginResponse = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: opLeadUsername, password: resetPassword }),
    });
    const opLeadLogin = await opLeadLoginResponse.json();
    assert(opLeadLoginResponse.ok && opLeadLogin.data?.token, 'Login Operation Lead setelah reset gagal.');

    const changedPassword = `Changed!${randomBytes(18).toString('hex')}C6`;
    const changeOwnResponse = await fetch(`${baseUrl}/api/auth/change-password`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${opLeadLogin.data.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ currentPass: resetPassword, newPass: changedPassword }),
    });
    assert(changeOwnResponse.ok, 'Operation Lead gagal mengganti password sendiri.');

    const changedLoginResponse = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: opLeadUsername, password: changedPassword }),
    });
    assert(changedLoginResponse.ok, 'Login Operation Lead dengan password baru gagal.');

    const serverArtifactResponse = await fetch(`${baseUrl}/server/server.cjs`);
    const serverArtifactBody = await serverArtifactResponse.text();
    assert(
      serverArtifactResponse.headers.get('content-type')?.includes('text/html')
        && !serverArtifactBody.includes('PrismaClient'),
      'Bundle backend terpapar melalui static hosting.',
    );

    console.log(`PASS production UAT on dynamic PORT ${port}: migration, seed, health, SPA, admin/user auth, one-way passwords, self-service reset, and dist isolation.`);
  } finally {
    try {
      if (serverProcess) await stopServer(serverProcess);
    } finally {
      rmSync(uatDirectory, { recursive: true, force: true });
    }
  }
}

main().catch((error) => {
  console.error('FAIL production UAT:', error);
  process.exitCode = 1;
});
