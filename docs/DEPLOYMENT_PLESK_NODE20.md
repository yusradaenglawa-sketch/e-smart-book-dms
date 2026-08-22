# Deployment Plesk Node.js 20.20.2

Panduan ini menargetkan Plesk Obsidian di Linux dengan Node.js Toolkit dan Passenger.

## Arsitektur deployment

| Komponen | Nilai |
|---|---|
| Node.js | `20.20.2` |
| Package manager | npm |
| Application root | root checkout yang berisi `package.json` |
| Document root | `dist/client` |
| Application mode | `Production` |
| Plesk startup file | `_passenger.cjs` |
| Backend aktual | `dist/server/server.cjs` |
| SQLite | satu file pada path persisten absolut |

Plesk mensyaratkan startup file berada di application root. Karena bundle backend sengaja berada di `dist/server`, `_passenger.cjs` hanya memuat bundle tersebut. Plesk/Passenger menyediakan port dinamis; aplikasi membaca `process.env.PORT`, sehingga jangan mencoba menetapkan port publik sendiri.

Referensi resmi:

- [Plesk: Hosting Node.js Applications](https://docs.plesk.com/en-US/obsidian/administrator-guide/website-management/nodejs-support.76652/)
- [Plesk: Node.js port under Passenger](https://support.plesk.com/hc/en-us/articles/12377014316823-Is-it-possible-to-change-Node-js-application-port-in-Plesk)

## 1. Persiapan server

1. Pilih Node.js `20.20.2` dan npm pada halaman Node.js Plesk.
2. Gunakan satu proses aplikasi. SQLite tidak ditujukan untuk beberapa worker yang menulis bersamaan.
3. Buat direktori data di luar `dist/` dan sebaiknya di luar checkout Git, misalnya:

   ```text
   /var/www/vhosts/example.com/private/e-smart-book-dms/
   ```

4. Pastikan user subscription/Passenger memiliki direktori tersebut. Gunakan permission direktori `0750`; jangan memakai `0777`.
5. Untuk upgrade dari deployment lama, hentikan aplikasi dan buat backup database beserta WAL/SHM sebelum melanjutkan.

## 2. Environment variables

Tambahkan melalui **Custom Environment Variables** Plesk:

```text
NODE_ENV=production
DATABASE_PATH=/var/www/vhosts/example.com/private/e-smart-book-dms/app.db
TRUST_PROXY=loopback
```

Jangan menetapkan `PORT` secara manual di Plesk. Fallback `3000` hanya untuk menjalankan aplikasi secara langsung di luar Passenger.

`DATABASE_URL=file:/path/absolut/app.db` dapat digunakan sebagai alternatif dan memiliki prioritas lebih tinggi daripada `DATABASE_PATH`.

## 3. Fresh deployment

Jalankan dari application root:

```bash
npm ci
npm run lint
npm run build
npm run prisma:deploy
```

Bootstrap admin pertama dengan secret unik minimal 12 karakter yang memiliki huruf besar, huruf kecil, angka, dan simbol:

```bash
SEED_ADMIN_USERNAME='admin-yang-unik' \
SEED_ADMIN_PASSWORD='SECRET_DARI_PASSWORD_MANAGER' \
npm run db:seed:prod
```

Untuk Plesk Run Script, masukkan kedua variable seed sementara melalui panel, jalankan `db:seed:prod`, kemudian hapus `SEED_ADMIN_PASSWORD` dari panel. Seed tidak mereset admin yang sudah ada dan tidak memuat submission/link demo kecuali `SEED_DEMO_DATA=true` diberikan secara eksplisit.

Konfigurasikan Plesk menggunakan tabel arsitektur di atas, klik **Enable Node.js** atau **Restart App**, lalu jalankan UAT.

## 4. Migrasi database lama tanpa kehilangan data

Repository lama menyimpan `prisma/dev.db`, WAL, dan SHM di Git. Jangan menjalankan migration awal langsung terhadap database itu sebelum baseline.

1. Hentikan aplikasi lama.
2. Backup `dev.db`, `dev.db-wal`, dan `dev.db-shm` sebagai satu set. Jika `sqlite3` tersedia, metode yang lebih aman adalah:

   ```bash
   sqlite3 prisma/dev.db ".backup '/path/persisten/app.db'"
   ```

3. Arahkan `DATABASE_PATH` ke hasil backup.
4. Build branch baru, lalu bersihkan nilai plaintext legacy:

   ```bash
   npm run db:sanitize-legacy
   ```

5. Tandai migration awal sebagai baseline karena tabel existing sudah setara:

   ```bash
   node scripts/run-prisma.mjs migrate resolve --applied 20260822100000_init
   npm run prisma:status
   ```

6. Login menggunakan akun yang sah, reset seluruh credential yang pernah berada di seed/repository publik, lalu hapus variable seed dari Plesk.

Script sanitasi mengosongkan kolom plaintext legacy bila kolom itu masih ada. Prisma schema baru tidak lagi membaca atau menulis kolom tersebut.

## 5. Urutan update berikutnya

```bash
git pull --ff-only
npm ci
npm run lint
npm run build
npm run prisma:deploy
npm run uat:production
```

Setelah semua berhasil, klik **Restart App**. Jangan menukar urutan backup/migration dan jangan menghapus database saat troubleshooting.

## 6. Rollback

1. Hentikan aplikasi.
2. Simpan database gagal sebagai evidence; jangan overwrite.
3. Kembalikan backup SQLite dan release aplikasi sebelumnya.
4. Pastikan `DATABASE_PATH` tetap menunjuk file hasil restore.
5. Restart dan verifikasi `/api/health` serta login.

Migration dalam branch ini merupakan baseline awal. Rollback kode tidak otomatis membalikkan perubahan database.

## 7. Security gate sebelum Internet go-live

`POST /api/submissions` tetap public karena alur driver saat ini tidak memiliki login dan menyimpan progress dengan upsert NIK. Branch infrastructure-hardening ini melindungi pembacaan data submission, tetapi tidak mengarang kontrak invitation-token baru yang belum disepakati produk.

Sebelum akses Internet dibuka penuh, owner produk/security harus memilih dan menguji minimal:

- token undangan acak yang terikat ke Operation Lead, driver, dan masa berlaku;
- rate limit/WAF untuk login serta submission;
- aturan apakah NIK existing boleh di-update dari link public;
- audit log untuk create/update submission.

Tanpa keputusan dan evidence tersebut, status yang jujur adalah **Plesk infrastructure ready, public-submission security gate open**—bukan full Internet production PASS.
