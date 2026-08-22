# e-Smart Book DMS

React + Express application dengan Prisma/SQLite yang disiapkan untuk Plesk Node.js `20.20.2`.

## Production layout

- Frontend statis: `dist/client/`
- Backend CommonJS: `dist/server/server.cjs`
- Plesk startup shim: `_passenger.cjs`
- Database: path persisten absolut melalui `DATABASE_PATH`

Backend tidak menggunakan `tsx` saat production. Migration, seed, dan sanitasi database dijalankan sebagai langkah deployment eksplisit; startup tidak pernah menghapus atau membuat ulang database.

## Perintah utama

```bash
npm ci
npm run lint
npm run build
npm run prisma:deploy
npm run db:seed:prod
npm run uat:production
npm start
```

`db:seed:prod` memerlukan `SEED_ADMIN_USERNAME` dan `SEED_ADMIN_PASSWORD` hanya ketika admin pertama perlu dibuat. Password tidak dicetak atau disimpan dalam plaintext.

## Dokumentasi

- [Deployment Plesk](docs/DEPLOYMENT_PLESK_NODE20.md)
- [UAT](docs/UAT_PLESK.md)
- [Troubleshooting](docs/TROUBLESHOOTING_PLESK.md)

Jangan commit file `.env`, database SQLite, WAL, SHM, atau credential. Credential yang pernah berada di riwayat repository harus dirotasi; menghapus file pada commit baru tidak membersihkan riwayat lama.
