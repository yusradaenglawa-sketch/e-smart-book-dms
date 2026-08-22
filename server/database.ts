import fs from 'node:fs';
import path from 'node:path';

export interface DatabaseConfiguration {
  databasePath: string | null;
  databaseUrl: string;
}

function resolveFileDatabaseUrl(databaseUrl: string): DatabaseConfiguration {
  if (!databaseUrl.startsWith('file:')) {
    throw new Error('DATABASE_URL harus menggunakan SQLite dengan format file:/path/absolut/app.db.');
  }

  const fileLocation = databaseUrl.slice('file:'.length);
  const queryIndex = fileLocation.indexOf('?');
  const rawPath = queryIndex >= 0 ? fileLocation.slice(0, queryIndex) : fileLocation;
  const query = queryIndex >= 0 ? fileLocation.slice(queryIndex) : '';

  if (rawPath === ':memory:') {
    return { databasePath: null, databaseUrl: `file:${rawPath}${query}` };
  }

  if (!rawPath.trim()) {
    throw new Error('DATABASE_URL SQLite tidak memiliki path database.');
  }

  const databasePath = path.resolve(rawPath);
  const databaseDirectory = path.dirname(databasePath);
  fs.mkdirSync(databaseDirectory, { recursive: true, mode: 0o750 });
  fs.accessSync(databaseDirectory, fs.constants.W_OK);

  return {
    databasePath,
    databaseUrl: `file:${databasePath}${query}`,
  };
}

export function configureDatabase(): DatabaseConfiguration {
  const configuredUrl = process.env.DATABASE_URL?.trim();
  const configuredPath = process.env.DATABASE_PATH?.trim();

  const candidateUrl = configuredUrl
    || `file:${path.resolve(configuredPath || path.join(process.cwd(), 'data', 'app.db'))}`;

  const configuration = resolveFileDatabaseUrl(candidateUrl);
  process.env.DATABASE_URL = configuration.databaseUrl;
  return configuration;
}
