# Troubleshooting Plesk

Jangan pernah memperbaiki error dengan menghapus `.db`, `-wal`, atau `-shm`. Simpan log, hentikan aplikasi bila integritas data diragukan, dan bekerja pada backup.

## Application Startup File does not exist

- Application root harus merupakan root checkout.
- Startup file Plesk harus `_passenger.cjs`, bukan path yang berada di subdirektori.
- Pastikan `npm run build` menghasilkan `dist/server/server.cjs`.

Plesk mendokumentasikan bahwa startup file harus berada di application root: [Hosting Node.js Applications](https://docs.plesk.com/en-US/obsidian/administrator-guide/website-management/nodejs-support.76652/).

## HTTP 502/503 atau startup gagal

1. Periksa log domain dan Passenger.
2. Jalankan `node --version`; target wajib `20.20.2`.
3. Jalankan `npm run build` dan `npm start` dari application root.
4. Pastikan `NODE_ENV=production` dan `dist/client/index.html` ada.
5. Periksa `DATABASE_PATH` serta ownership direktori.

Pesan startup sengaja menghentikan proses bila frontend, port, migration, atau database tidak valid. Ini lebih aman daripada memulai aplikasi dengan state parsial.

## Port/EADDRINUSE

Di Plesk Passenger, port bukan konfigurasi publik yang dapat dipilih. Jangan hard-code atau menambahkan custom `PORT`; aplikasi menggunakan nilai dinamis `process.env.PORT` dari Passenger. Lihat [penjelasan resmi Plesk](https://support.plesk.com/hc/en-us/articles/12377014316823-Is-it-possible-to-change-Node-js-application-port-in-Plesk).

Fallback port `3000` hanya dipakai ketika aplikasi dijalankan langsung di luar Plesk.

## Database tidak dapat dibuka

Periksa:

```bash
npm run prisma:status
```

- path harus absolut;
- parent directory harus ada dan writable oleh user aplikasi;
- directory sebaiknya `0750`, database `0600` atau permission minimum yang diperlukan;
- jangan meletakkan database di `dist/`, karena build membersihkan direktori tersebut;
- jangan menjalankan beberapa worker penulis terhadap satu SQLite database.

Jika database fresh, jalankan `npm run prisma:deploy`. Untuk database legacy, ikuti prosedur baseline di dokumentasi deployment; menjalankan migration initial secara langsung terhadap tabel existing akan gagal.

## Admin belum tersedia

Jalankan `db:seed:prod` dengan `SEED_ADMIN_USERNAME` dan `SEED_ADMIN_PASSWORD` sementara. Password harus minimal 12 karakter dengan kombinasi lengkap. Seed tidak akan menimpa admin yang sudah ada dan tidak mencetak password.

## Frontend 404 atau halaman putih

- Pastikan Document Root Plesk adalah `dist/client`.
- Jalankan full `npm run build`, bukan hanya `build:server`.
- Periksa tab Network browser untuk asset yang hilang.
- Pastikan request API tetap menuju domain yang sama dan `/api/health` merespons.

## Dependency audit gagal

Jalankan `npm audit`. Jangan memakai `npm audit fix --force` tanpa review karena dapat melakukan upgrade mayor. Branch hardening mengganti library `xlsx` rentan dengan ekspor CSV yang dapat dibuka Excel dan menetralkan formula injection.

## Restart setelah deployment

Gunakan **Restart App** pada halaman Node.js Plesk setelah build/migration selesai. Jangan mengandalkan perubahan file source untuk otomatis me-restart proses production.
