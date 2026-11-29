# Tutor P3H Darussunah

Portal edukasi & pendampingan **Pendamping Proses Produk Halal (P3H)** — LP3H Darussunah, Yayasan Pendidikan Islam Darussunah (Noreg 2603000004).

Situs statis murni: HTML + CSS + JavaScript. Tidak butuh server, database, atau proses build. Cukup unggah isi folder ini dan portal langsung jalan.

---

## Cara deploy ke GitHub Pages (paling cepat)

1. Buat repository baru di GitHub, misalnya `tutorp3h-main` (boleh **Public**, boleh **Private** dengan GitHub Pages pada paket berbayar).
2. Unggah **seluruh isi folder ini** ke repository (bukan file zip-nya, bukan foldernya). Cara paling gampang:
   - Buka repository → tombol **Add file** → **Upload files** → seret semua isi folder ini → **Commit changes**.
3. Masuk **Settings** → menu kiri **Pages**.
4. Pada **Build and deployment** → **Source** pilih `Deploy from a branch`.
5. **Branch** pilih `main`, folder pilih `/ (root)` → **Save**.
6. Tunggu 1–2 menit. Alamat portal muncul di halaman yang sama, bentuknya:
   `https://<username-github>.github.io/tutorp3h-main/`

Selesai. Setiap kali Anda mengganti file di repo, GitHub Pages otomatis memperbarui portal dalam ±1 menit.

### Kalau pakai Git di komputer

```bash
git init
git add .
git commit -m "Portal Tutor P3H Darussunah"
git branch -M main
git remote add origin https://github.com/<username>/tutorp3h-main.git
git push -u origin main
```

---

## Satu hal yang perlu diganti setelah pindah domain

Alamat domain saat ini masih memakai alamat lama (`https://tutorp3hdarussunah.netlify.app`). Kalau portal dipindah ke GitHub Pages atau domain sendiri, ganti di **4 tempat** ini supaya preview WhatsApp/Facebook dan mesin pencari menunjuk ke alamat yang benar:

| Berkas | Yang diganti |
|---|---|
| `index.html` | baris `<meta property="og:url">` |
| `index.html` | baris `<meta property="og:image">` (tambahkan `/preview.jpg` di belakang domain) |
| `sitemap.xml` | isi `<loc>` |
| `robots.txt` | baris `Sitemap:` |

Contoh untuk GitHub Pages:

```
https://username.github.io/tutorp3h-main/
https://username.github.io/tutorp3h-main/preview.jpg
```

---

## Isi paket

```
index.html            Halaman utama (dashboard + 12 menu tools)
404.html              Halaman error 404
css/style.css         Semua styling (termasuk CSS kartu layanan & widget KBLI)
js/main.js            Logic utama: navigasi sidebar, tab, pencarian, FAQ, generator email
js/kbli.js            Logic widget Tabel KBLI
images/               Logo LP3H & aset KBLI
preview.jpg           Gambar preview saat link dibagikan (WhatsApp/Facebook)
robots.txt            Instruksi crawler mesin pencari
sitemap.xml           Peta situs untuk SEO
site.webmanifest      Manifest PWA
_headers              Header keamanan & caching (khusus Netlify / Cloudflare Pages)
.nojekyll             Penanda agar GitHub Pages tidak memproses folder ini dengan Jekyll
README.md             Berkas ini
README-HOSTING.txt    Panduan hosting alternatif (Netlify, Cloudflare Pages, cPanel)
AUDIT-LINK-DAN-UIUX.md      Laporan audit link & UI/UX
AUDIT-DAN-REKOMENDASI.md    Catatan audit desain sebelumnya
```

---

## Catatan penting

- **GitHub Pages mengabaikan `_headers`.** Tidak masalah — berkas itu hanya dipakai Netlify/Cloudflare Pages. Kalau pindah ke sana, `_headers` langsung terbaca otomatis.
- **Foto Galeri Edukasi dimuat dari Google Drive.** Kalau ada foto kotak kosong, buka file di Drive → klik kanan → Share → ubah ke **Anyone with the link (Viewer)**.
- **Font & ikon dari CDN** (Google Fonts, Font Awesome, Tabler Icons). Butuh koneksi internet; tanpa internet, tampilan tetap terbaca tetapi ikon tidak muncul.
- **Tautan WhatsApp** pada 5 kartu layanan mengarah ke Pak Budi (0813-8610-8624) dengan pesan otomatis yang sudah terisi.

---

## Kontak

LP3H Darussunah — Yayasan Pendidikan Islam Darussunah (Noreg 2603000004)
Email: ypidarussunah@gmail.com · WhatsApp Help Desk: 0813-8610-8624
