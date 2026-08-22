# UAT Plesk

## Automated pre-deployment UAT

Jalankan dari application root:

```bash
npm ci
npm run lint
npm run build
npm audit
npm run uat:production
```

`uat:production` memakai database dan port sementara, lalu membersihkannya. Pemeriksaan otomatis mencakup:

- migration fresh SQLite;
- seed admin dari environment tanpa plaintext;
- startup melalui `_passenger.cjs` ke `dist/server/server.cjs`;
- `process.env.PORT` dinamis;
- health check dan frontend SPA;
- penolakan `/api/users` tanpa autentikasi;
- perlindungan data pribadi `/api/submissions` dari request tanpa autentikasi;
- login admin dan respons user tanpa field password;
- bundle backend tidak tersaji oleh static server.

UAT lokal harus dijalankan lagi menggunakan Node.js `20.20.2`. PASS pada versi Node lain bukan bukti kompatibilitas target.

## UAT setelah deploy ke Plesk

Catat timestamp, domain, commit SHA, Node version, dan path database yang sudah disamarkan. Jangan menyalin secret ke evidence.

### Runtime

- [ ] Plesk menampilkan Node.js `20.20.2` dan mode `Production`.
- [ ] Startup file adalah `_passenger.cjs`.
- [ ] `GET /api/health` mengembalikan HTTP 200 dan `status: ok`.
- [ ] Halaman utama dan route SPA dapat dibuka tanpa 404.
- [ ] Restart App berhasil dan data tetap tersedia setelah restart.

### Authentication dan credential

- [ ] Admin valid dapat login; password salah ditolak tanpa stack trace.
- [ ] Request `/api/users` tanpa token mendapat 401.
- [ ] Daftar user admin tidak menampilkan atau mengembalikan password.
- [ ] Create/reset user menampilkan password hanya pada modal satu-kali.
- [ ] Operation Lead dapat mengubah password sendiri dengan password lama.
- [ ] Credential seed lama sudah dirotasi.

### Persistence

- [ ] `DATABASE_PATH` merupakan path absolut di luar `dist/`.
- [ ] File database dimiliki user aplikasi dan tidak world-writable.
- [ ] Buat satu data uji terkontrol, restart aplikasi, lalu pastikan data tetap ada.
- [ ] Simulasikan path database tidak writable pada environment non-production: startup harus gagal tanpa menghapus database.
- [ ] Backup dan prosedur restore telah dicoba pada salinan, bukan database live.

### Build isolation

- [ ] `dist/client/index.html` tersedia.
- [ ] `dist/server/server.cjs` tersedia.
- [ ] URL `/server/server.cjs` tidak mengembalikan source backend.
- [ ] Production berjalan setelah devDependencies di-prune hanya jika build dan migration sudah selesai.

## Kriteria PASS

PASS hanya jika semua pemeriksaan wajib memiliki evidence. Build/lint lokal tidak menggantikan UAT Plesk target. Jika versi Node, identity server, database path, atau restart persistence tidak dapat dibuktikan, statusnya **BLOCKED/NOT RUN**, bukan PASS.

Selain checklist ini, full Internet production PASS memerlukan penutupan security gate `POST /api/submissions` yang dijelaskan pada dokumentasi deployment. Endpoint baca sudah membutuhkan autentikasi, tetapi endpoint tulis public masih memerlukan keputusan invitation-token, rate limit, dan kebijakan upsert NIK.
