# Changelog

## Unreleased

### Production hardening

- Pin runtime contract to Node.js `20.20.2`.
- Read dynamic Passenger port from `process.env.PORT`.
- Split frontend and backend output into `dist/client` and `dist/server`.
- Add root Passenger CommonJS shim loading `dist/server/server.cjs`.
- Move SQLite to configurable persistent storage and add an initial Prisma migration.
- Remove automatic database deletion, permission widening, and startup reseeding.
- Remove plaintext password storage/exposure and protect user management endpoints.
- Replace hard-coded seed credentials with one-time environment bootstrap.
- Stop tracking SQLite/WAL/SHM and expand `.gitignore`.
- Replace vulnerable `xlsx` export with formula-safe CSV export.
- Add automated production UAT and Plesk deployment/troubleshooting guides.
