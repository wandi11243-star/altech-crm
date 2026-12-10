# ALTECH CRM

Demo lokal Laravel 13 berdasarkan ALTECH_CRM.html. Jalankan dengan PHP 8.4, Composer, dan SQLite. Tampilan prototipe menggunakan Tailwind CDN dan Google Fonts.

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

## Status migrasi

- Tahap 0 dan 1: proyek Laravel, database lokal, akun demo, login Laravel, dan tampilan dari prototipe tersedia. Demo di komputer ini memakai MySQL 8.4 Laragon pada database altech_crm. Instalasi baru dapat memakai SQLite dengan pengaturan bawaan. Git lokal siap untuk menampung perubahan.
- Tahap 2 sampai 7: modul prototipe tersedia untuk dicoba, dengan penyimpanan berupa dokumen JSON berversi untuk modul lama. Katalog SKU membaca tabel crm_products melalui API terpaginasikan. Form Sales Order dan Penawaran meminta maksimal 10 saran SKU saat pengguna mengetik, lalu mengambil satu produk saat SKU dipilih atau dipindai. Daftar Pelanggan membaca tabel crm_customers melalui API terpaginasikan dan hasil untuk Sales dibatasi menurut penugasan PIC. Pemuatan awal masih menyertakan daftar pelanggan dan produk untuk kompatibilitas dengan form dan laporan lama, sedangkan simpan tanpa perubahan produk hanya mengirim data modul. Aturan akses per modul dan aturan bisnis masih dijalankan di browser. Halaman tim memakai akun dari seeder. Sales Order, Invoice, dan Pembayaran memakai tabel sendiri dengan API terpaginasikan. Angka dashboard (Owner, Admin, Sales) dan Laporan Keuangan dihitung di server. Sisa tagihan dihitung server dari pembayaran yang sudah diverifikasi. Reminder dan badge menu untuk order, invoice, dan pembayaran diambil dari /demo/alerts. Target & Bonus dan Analisa Bisnis dihitung di server per tab. Pemuatan awal tidak lagi membawa order, invoice, dan pembayaran: stok, pengiriman, kunjungan, detail order, dan form mengambilnya dari /demo/records saat dibuka. Saat menyimpan, browser hanya mengirim order, invoice, dan pembayaran yang berubah, dan server tidak menghapus data yang tidak disebut.
- Alur pengiriman membutuhkan akun dengan peran checker dan supir. Lima akun demo hanya berperan Owner dan Sales, sehingga surat jalan baru belum bisa disiapkan untuk dimuat.
- Berikutnya: pindahkan master data ke tabel relasional, lalu migrasikan alur penjualan, gudang, pengiriman, keuangan, dan laporan. Terapkan otorisasi dan validasi per tindakan di server serta pengujian tiap alur.
- Tahap 8: verifikasi platform PHP dan MySQL di cPanel, lalu siapkan deployment ke crm.altechkreasindo.id setelah migrasi backend selesai. Route demo hanya tersedia dengan APP_ENV=local atau testing.

Nama kedua Owner masih sementara. Pilihan nama repo, nama Owner, penyimpanan foto, dan data asli dapat ditetapkan saat revisi.
