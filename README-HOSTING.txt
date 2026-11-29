==================================================
 PANDUAN HOSTING — TUTOR P3H DSN
==================================================

Paket ini adalah static site (HTML/CSS/JS murni, tanpa server/database).
Bisa di-hosting di mana saja yang mendukung file statis.

OPSI 1 — GITHUB PAGES (rekomendasi, gratis)
------------------------------------------------
Cara paling cepat (tanpa Git):
1. Buat repository baru di github.com, misal "tutorp3h-main"
2. Buka repo > Add file > Upload files > seret SELURUH ISI folder ini
   (bukan file zip-nya, bukan foldernya) > Commit changes
3. Settings > Pages > Source: "Deploy from a branch"
4. Branch: main, folder: / (root) > Save
5. Tunggu 1-2 menit, alamat portal muncul:
   https://<username>.github.io/tutorp3h-main/

Pakai Git di komputer:
  git init
  git add .
  git commit -m "Portal Tutor P3H Darussunah"
  git branch -M main
  git remote add origin https://github.com/<username>/tutorp3h-main.git
  git push -u origin main

Catatan: file "_headers" TIDAK didukung GitHub Pages (abaikan, tidak wajib).
File ".nojekyll" sudah disertakan supaya GitHub Pages tidak memproses
folder ini dengan Jekyll.

OPSI 2 — NETLIFY (drag & drop)
------------------------------------------------
1. Buka https://app.netlify.com/drop
2. Drag seluruh folder ini (bukan file zip-nya) ke halaman tsb
3. Netlify otomatis baca file "_headers" untuk setting cache & keamanan
4. Selesai — dapat link *.netlify.app, bisa disambungkan ke domain sendiri

OPSI 3 — CLOUDFLARE PAGES
------------------------------------------------
1. Buat akun di https://pages.cloudflare.com
2. Upload folder ini sebagai project baru (opsi "Direct Upload")
3. File "_headers" otomatis kebaca sama seperti di Netlify

OPSI 4 — HOSTING CPANEL / SHARED HOSTING BIASA
------------------------------------------------
1. Login ke cPanel > File Manager (atau pakai FTP/FileZilla)
2. Upload seluruh ISI folder ini (bukan foldernya) ke folder public_html
3. Pastikan struktur di server jadi: public_html/index.html, public_html/css/, dst.
4. Buka domain Anda di browser, portal langsung aktif

SEBELUM DI-PUBLISH KE DOMAIN ASLI, CEK DULU:
------------------------------------------------
[ ] Ganti alamat domain lama "https://tutorp3hdarussunah.netlify.app" di 4 tempat:
      index.html  -> meta og:url
      index.html  -> meta og:image (tambahkan /preview.jpg)
      sitemap.xml -> isi <loc>
      robots.txt  -> baris Sitemap
    Contoh untuk GitHub Pages: https://username.github.io/tutorp3h-main/
[ ] Cek semua foto Google Drive di tab "Galeri Edukasi" sudah share "Anyone with the link"
[ ] Update angka statistik di Dashboard (Target P3H, Dokumen, dll) kalau datanya berubah
[ ] Tes buka di HP (mode sidebar otomatis jadi menu geser/hamburger di layar kecil)
