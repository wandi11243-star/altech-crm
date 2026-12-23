# ALTECH CRM

Demo lokal Laravel 13 berdasarkan ALTECH_CRM.html. Jalankan dengan PHP 8.4, Composer, Node.js, dan SQLite atau MySQL. Tailwind dan font dibuild lokal dengan Vite, tanpa CDN.

## Jalankan demo

1. Jalankan `composer install`, lalu `npm ci` dan `npm run build` (Tailwind dan font dibuild lokal, tidak memakai CDN).
2. Salin `.env.example` ke `.env` dan jalankan `php artisan key:generate`.
3. Buat file kosong `database/database.sqlite` jika belum ada.
4. Jalankan `php artisan migrate --seed`.
5. Jalankan `php artisan serve --host=127.0.0.1 --port=8180` dan buka http://127.0.0.1:8180.

| Nama | Username | Peran |
| --- | --- | --- |
| Owner 1 | owner1 | Owner |
| Owner 2 | owner2 | Owner |
| Ricky | ricky | Sales |
| Erpis | erpis | Sales |
| Derrick | derrick | Sales |

Masukkan username dan password secara manual. Password demo kelima akun adalah `AltechDemo123!`.

Seeder dapat dijalankan kembali tanpa mereset perubahan. Gunakan `php artisan test` untuk menguji login, pemisahan sesi, persistensi lintas akun, konflik penyimpanan, dan API data per layar.

## Hak akses (RBAC)

Owner mengatur hak akses di **Pengaturan → Hak Akses**: tabel peran × halaman dengan pilihan *Tidak ada*, *Lihat*, atau *Edit*. Owner selalu punya akses penuh. Bawaan sama dengan menu prototipe.

- Setiap API memeriksa hak lihat halamannya. Penyimpanan ditolak (403) bila bagian data yang berubah butuh hak *Edit* yang tidak dimiliki peran itu. Mengubah harga juga butuh izin harga di Pengaturan.
- Data klaim, barang masuk, mutasi stok, dan target tidak dikirim ke peran yang tidak boleh melihat halamannya.
- Menu dan tombol di browser menyesuaikan, tetapi server tetap menjadi pemeriksa utama.
- Belum ada pembatasan per baris di dalam halaman yang diizinkan, kecuali data Sales yang dibatasi ke pelanggannya sendiri.

## Tampilan dan aplikasi ponsel

- Rupiah selalu ditulis penuh, misalnya `Rp 12.500.000`.
- Dashboard punya grafik omzet Terkini (30 hari), Bulan (12 bulan), dan Tahun (5 tahun) yang dihitung di server.
- Sidebar bisa diciutkan dan logo kembali ke Dashboard. Di ponsel, menu pindah ke bar bawah, tabel tampil sebagai kartu, dan dialog muncul dari bawah.
- Aplikasi bisa dipasang (PWA) dari menu browser "Instal aplikasi" atau "Tambahkan ke Layar Utama". PWA butuh HTTPS di server. Service worker hanya menyimpan aset statis, tidak pernah menyimpan data CRM. Ikon ada di `public/pwa/`; jangan pakai nama folder `icons`, karena Apache dan cPanel sudah memakainya sebagai alias.

## Follow-up & notifikasi

- Setiap pelanggan punya piala: Platinum (setiap hari), Gold (7 hari), Silver (14 hari), Bronze (30 hari). Jaraknya diubah di **Pengaturan → Piala & Notif**. Setiap perubahan piala dicatat.
- Jadwal berikutnya = check-in terakhir + jarak piala. Tanggal janji, bila diisi, menggantikan jadwal itu sampai check-in berikutnya.
- Check-in WhatsApp, telepon, dan email dicatat di menu **Follow-up Pelanggan**. Kunjungan tetap lewat check-in foto + GPS, dan tercatat sebagai follow-up saat check-out.
- Rekomendasi langganan lama dihitung dari Sales Order (`App\Support\FollowUp::recommendations`).
- Sales yang membuka aplikasi lewat HP wajib mengaktifkan notifikasi. Di iPhone, aplikasi harus dipasang ke Layar Utama dulu (iOS 16.4 ke atas).

Notifikasi HP dikirim setiap pukul 08.00 WIB oleh `php artisan crm:notify-followups`. Server perlu **satu cron** (cPanel → Cron Jobs, setiap 5 menit):

```
*/5 * * * * cd /home/altechkr/altech-crm/current && php artisan schedule:run >/dev/null 2>&1
```

Ganti `php` dengan nilai `PHP_BIN` bila PHP bawaan server bukan 8.4. Tanpa cron, lonceng di website tetap terisi, tetapi notifikasi HP tidak terkirim. Kunci notifikasi (VAPID) dibuat otomatis dan dienkripsi dengan `APP_KEY`.

Di Windows, pembuatan kunci butuh `OPENSSL_CONF` yang menunjuk ke `extras/ssl/openssl.cnf` di folder PHP.

## Pemeriksaan keamanan

Hasil terakhir (11 Des 2026) sudah memasukkan perbaikan dari pemindaian sebelumnya:

| Alat | Hasil |
| --- | --- |
| Trivy 0.77 (`fs`: vuln, secret, misconfig) | 0 temuan di composer.lock dan package-lock.json |
| `composer audit` dan `npm audit` | 0 kerentanan; dua advisory Laravel diabaikan di composer.json karena rentang versinya salah tulis dan versi terpasang tidak terdampak |
| SonarQube Community | Quality Gate lulus: 0 bug, 0 kerentanan, 0 security hotspot, 0 code smell; coverage PHP 97,6% |
| OWASP ZAP baseline | 0 FAIL dan tidak ada risiko High/Medium; sisa temuan Low/Informational dijelaskan di bawah |

Langkah pengamanan yang sudah diterapkan:
- CSP dengan nonce per permintaan, tanpa script inline.
- Header keamanan juga terpasang di halaman error.
- Cookie hanya HttpOnly; token CSRF dikirim lewat meta tag.
- `X-Powered-By` dihapus.
- `.htaccess` menambah header keamanan untuk file statis dan menolak akses ke `.env`, `composer.*`, dan `package*.json`.

Dua sisa temuan ZAP perlu dicatat:
- Temuan Low pada file statis hanya muncul di server bawaan PHP, karena server itu tidak membaca `.htaccess`. Aturannya sudah dicek di Apache.
- "Session Management Response" adalah cookie sesi biasa.

Hasil ini mengurangi risiko, tetapi tidak menjamin aplikasi 100% aman. Jalankan ulang pemindaian setiap kali ada perubahan besar.

Cara menjalankan dengan Docker:
1. Trivy: `docker run --rm -v "<folder proyek>:/src:ro" aquasec/trivy fs --scanners vuln,secret,misconfig --skip-dirs /src/node_modules /src`
2. Coverage PHP (butuh pcov): `php -d pcov.enabled=1 vendor/bin/phpunit --coverage-clover storage/coverage/clover.xml`
3. SonarQube: jalankan `sonarqube:community` di port 9000, buat token, lalu `docker run --rm -e SONAR_HOST_URL=http://host.docker.internal:9000 -e SONAR_TOKEN=<token> -v "<folder proyek>:/usr/src" sonarsource/sonar-scanner-cli`. Pengaturan ada di `sonar-project.properties`. Frontend diuji dengan tes browser, jadi dikecualikan dari hitungan coverage saja; frontend tetap dianalisis.
4. OWASP ZAP: `docker run --rm -t ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t <url aplikasi>`

Untuk produksi:
- Set `APP_ENV=production`, `APP_DEBUG=false`, `SESSION_SECURE_COOKIE=true`, dan `CRM_ENABLED=true`. Tanpa `CRM_ENABLED=true`, route aplikasi hanya aktif di local dan testing.
- Aktifkan HTTPS. Header HSTS dikirim otomatis bila permintaan memakai HTTPS.
- Jalankan `npm run build` sebelum upload, karena `public/build` tidak masuk git. Workflow deploy sudah melakukannya.

## Deploy ke cPanel (GitHub Actions)

Workflow `.github/workflows/deploy.yml` menjalankan tes setiap push ke `main`, tetapi **tidak** mengirim ke server. Deploy hanya jalan manual: **Actions → Test & Deploy → Run workflow**, setelah perubahan dicek di lokal. Langkah deploy dilewati selama variabel `SSH_HOST` belum diisi.

Susunan di server:

```
/home/altechkr/altech-crm/
  releases/<commit>/      3 rilis terakhir
  shared/.env             ditulis workflow dari secrets
  shared/storage/         log, sesi, cache (tetap antar rilis)
  current -> releases/<commit>
/home/altechkr/public_html/crm.altechkreasindo.id -> altech-crm/current/public
```

Isi lama document root dipindah ke `~/backup-docroot-<waktu>` saat deploy pertama, tidak dihapus.

Setelan di GitHub (Settings → Secrets and variables → Actions):

| Nama | Jenis | Isi |
| --- | --- | --- |
| `SSH_HOST` | variable | host SSH cPanel |
| `SSH_PORT` | variable | port SSH (bawaan 22) |
| `SSH_USER` | variable | `altechkr` |
| `DEPLOY_PATH` | variable | `/home/altechkr/altech-crm` |
| `DOCROOT` | variable | `/home/altechkr/public_html/crm.altechkreasindo.id` |
| `APP_URL` | variable | `https://crm.altechkreasindo.id` |
| `DB_DATABASE`, `DB_USERNAME` | variable | database MySQL dari cPanel |
| `DB_HOST` | variable | opsional, bawaan `localhost` |
| `PHP_BIN` | variable | opsional, mis. `/opt/cpanel/ea-php84/root/usr/bin/php` bila `php` di SSH bukan 8.4 |
| `SSH_PRIVATE_KEY` | secret | kunci deploy (pasangannya diotorisasi di cPanel → SSH Access) |
| `SSH_KNOWN_HOSTS` | secret | opsional, sidik jari server; tanpa ini dipakai `ssh-keyscan` |
| `APP_KEY` | secret | kunci enkripsi Laravel, jangan diganti setelah dipakai |
| `DB_PASSWORD` | secret | kata sandi database (tanpa tanda petik tunggal) |
| `CRM_INITIAL_PASSWORD` | secret | kata sandi awal semua akun, minimal 12 karakter |

Data awal: `php artisan crm:install` mengisi akun dan data dari `database/seeders/demo.json` hanya bila database masih kosong, dengan kata sandi dari `CRM_INITIAL_PASSWORD`. Deploy berikutnya tidak mengubah data. Seeder demo (`AltechDemo123!`) ditolak di produksi.

Hosting harus memakai PHP 8.4 karena beberapa paket membutuhkannya.

## Status migrasi

- Tahap 0 dan 1: proyek Laravel, database lokal, akun demo, login Laravel, dan tampilan dari prototipe tersedia. Demo di komputer ini memakai MySQL 8.4 Laragon pada database altech_crm. Instalasi baru dapat memakai SQLite dengan pengaturan bawaan. Git lokal siap untuk menampung perubahan.
- Tahap 2 sampai 7: modul prototipe tersedia untuk dicoba, dengan penyimpanan berupa dokumen JSON berversi untuk modul lama. Katalog SKU membaca tabel crm_products melalui API terpaginasikan. Form Sales Order dan Penawaran meminta maksimal 10 saran SKU saat pengguna mengetik, lalu mengambil satu produk saat SKU dipilih atau dipindai. Daftar Pelanggan membaca tabel crm_customers melalui API terpaginasikan dan hasil untuk Sales dibatasi menurut penugasan PIC. Pemuatan awal masih menyertakan daftar pelanggan dan produk untuk kompatibilitas dengan form dan laporan lama, sedangkan simpan tanpa perubahan produk hanya mengirim data modul. Aturan bisnis masih dijalankan di browser; hak akses per halaman diperiksa di server (lihat Hak akses). Halaman tim memakai akun dari seeder. Sales Order, Invoice, dan Pembayaran memakai tabel sendiri dengan API terpaginasikan. Angka dashboard (Owner, Admin, Sales) dan Laporan Keuangan dihitung di server. Sisa tagihan dihitung server dari pembayaran yang sudah diverifikasi. Reminder dan badge menu untuk order, invoice, dan pembayaran diambil dari /demo/alerts. Target & Bonus dan Analisa Bisnis dihitung di server per tab. Pemuatan awal tidak lagi membawa order, invoice, dan pembayaran: stok, pengiriman, kunjungan, detail order, dan form mengambilnya dari /demo/records saat dibuka. Saat menyimpan, browser hanya mengirim order, invoice, dan pembayaran yang berubah, dan server tidak menghapus data yang tidak disebut.
- Alur pengiriman membutuhkan akun dengan peran checker dan supir. Lima akun demo hanya berperan Owner dan Sales, sehingga surat jalan baru belum bisa disiapkan untuk dimuat.
- Berikutnya: pindahkan master data ke tabel relasional, lalu migrasikan alur penjualan, gudang, pengiriman, keuangan, dan laporan. Terapkan otorisasi dan validasi per tindakan di server serta pengujian tiap alur.
- Tahap 8: deployment ke crm.altechkreasindo.id lewat GitHub Actions (lihat Deploy ke cPanel). Di server route aplikasi aktif karena `CRM_ENABLED=true`.

Nama kedua Owner masih sementara. Pilihan nama repo, nama Owner, penyimpanan foto, dan data asli dapat ditetapkan saat revisi.
