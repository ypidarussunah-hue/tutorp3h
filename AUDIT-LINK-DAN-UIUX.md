# Audit Link & UI/UX — Portal Tutor P3H LP3H Darussunah

**Berkas yang diaudit:** `index.html` (2.064 baris), `css/style.css` (1.219 baris), `js/main.js` (281 baris), `js/kbli.js` (115 baris), `404.html`
**Tanggal audit:** 29 November 2026
**Paket hasil perbaikan:** `tutorp3h-main-revisi.zip`

---

## 1. Ringkasan Hasil Audit

| Kategori temuan | Jumlah | Status |
|---|---|---|
| Tautan mati `href="#"` (kartu layanan, template database, menu profil) | 10 | ✅ Diperbaiki |
| URL placeholder / halaman tidak ada (`tutorp3hdarussunah.netlify.app/kbli-search`, `/rpu-search`) | 2 | ✅ Diganti URL resmi |
| Tautan eksternal `target="_blank"` tanpa `rel="noopener noreferrer"` | 15 | ✅ Diperbaiki |
| Elemen klik tanpa `href` yang tidak bisa diakses keyboard (menu cepat, "Lihat Semua", Email Generator) | 16 | ✅ Diperbaiki |
| Struktur HTML tidak valid (dua elemen `<main>` bersarang, satu tidak tertutup) | 2 | ✅ Diperbaiki |
| Sisa tautan placeholder yang butuh keputusan pemilik konten | 2 | ⚠️ Dilaporkan (lihat §3) |

Total tautan `<a>` di halaman: **53**. Setelah perbaikan: **0** tautan `href="#"`, **0** tautan `href=""`, **0** tautan `target="_blank"` tanpa `rel`.

---

## 2. Tabel Koreksi Link

### 2.1 Tautan pencarian data (URL resmi baru)

| Nama Tombol/Menu | Status Link Saat Ini | Lokasi Baris/File | Rekomendasi / Tindakan |
|---|---|---|---|
| Cari No. KBLI (sidebar, General Tools) | ✅ `https://lp3h-darussunah-cari-produk.workspace-340491.chatgpt.site/`<br><small>(sebelumnya: `.../netlify.app/kbli-search` — halaman tidak ada)</small> | `index.html:108` | Terpasang, `target="_blank" rel="noopener noreferrer"`, `aria-label` ditambahkan |
| Cari RPU & RPA (sidebar, General Tools) | ✅ `https://cari-rpu-rpa.netlify.app/`<br><small>(sebelumnya: `.../netlify.app/rpu-search` — halaman tidak ada)</small> | `index.html:109` | Terpasang, `target="_blank" rel="noopener noreferrer"`, `aria-label` ditambahkan |

### 2.2 Lima kartu layanan → WhatsApp Pak Budi (081386108624)

Semua kartu kini `<a>` utuh (bisa diklik di mana saja), membuka tab baru, dan pesan otomatis sudah ter-*URL-encode*.

| Nama Tombol/Menu | Status Link Saat Ini | Lokasi Baris/File | Rekomendasi / Tindakan |
|---|---|---|---|
| Ajukan ID Card (kartu biru) | ✅ `wa.me/6281386108624?text=Assalamualaikum%20Pak%20Budi,…ID%20Card%20P3H%20Darussunah.` | `index.html:232` | Terpasang + `aria-label` |
| Buat surat (Surat Tugas & Kolaborasi) | ✅ `wa.me/6281386108624?text=…Surat%20Tugas%20%2F%20Surat%20Kolaborasi%20P3H.` | `index.html:240` | Terpasang + `aria-label` |
| Unduh slide (Materi PPT) | ✅ `wa.me/6281386108624?text=…Materi%20Standar%20Presentasi%20(PPT)%20sosialisasi%20halal.` | `index.html:247` | Terpasang + `aria-label` |
| Baca tips (Tips & Trik P3H) | ✅ `wa.me/6281386108624?text=…Tips%20%26%20Trik%20pendampingan%20P3H%20di%20lapangan.` | `index.html:254` | Terpasang + `aria-label` |
| Gabung diskusi (Link Diskusi P3H) | ✅ `wa.me/6281386108624?text=…bergabung%20ke%20grup%20diskusi%20P3H%20Darussunah.` | `index.html:261` | Terpasang + `aria-label` |

Kelima URL di atas diuji dengan pencocokan string **persis** terhadap teks yang Anda berikan — semuanya cocok karakter per karakter.

### 2.3 Tautan kosong lain yang ditemukan (di luar daftar resmi)

| Nama Tombol/Menu | Status Link Saat Ini | Lokasi Baris/File | Rekomendasi Perbaikan |
|---|---|---|---|
| Template Database PU (tab Unduh Dokumen) | ✅ Diarahkan ke WhatsApp: minta Template Database Pelaku Usaha | `index.html:993` | Karena belum ada file/URL resmi, dipakai pola yang sama dengan 5 kartu. **Ganti ke link Google Drive asli bila sudah ada.** |
| Template Database (panel "Link Akses Cepat") | ✅ Sama seperti di atas | `index.html:1230` | Idem — satu sumber kebenaran agar tidak dobel |
| Data Pribadi (dropdown profil) | ✅ Kini label non-link bertanda **Segera** (bukan tautan mati) | `index.html:157` | Belum ada sistem akun/login. Bila nanti ada halaman profil, ubah kembali jadi `<a href>` asli |
| Pengaturan Akun (dropdown profil) | ✅ Label non-link **Segera** | `index.html:158` | Idem |
| Keluar (dropdown profil) | ✅ Label non-link **Segera** | `index.html:160` | Idem — "Keluar" hanya bermakna kalau ada sesi login |
| 12 kartu Menu Cepat (`qc-card`) | ✅ Berfungsi (pindah tab internal) | `index.html:275–330` | Ditambah `role="button"`, `tabindex="0"`, dukungan tombol Enter/Spasi |
| "Lihat Semua" ×2 (Menu Cepat & Informasi Terbaru) | ✅ Berfungsi (`showTab` / `expandAllGroups`) | `index.html:272, 339` | Idem |
| Email Generator ×2 (Link Akses Cepat & Unduh Dokumen) | ✅ Berfungsi (`showTab('generator')`) | `index.html:990, 1226` | Idem |
| Item berita "Informasi Terbaru" (`div` + `onclick`) | ✅ Berfungsi | `index.html:342–365` | Diberi `role="button"` + `tabindex` agar bisa dijangkau keyboard |

### 2.4 Tautan eksternal yang dirapikan (rel ditambahkan)

| Tautan | Lokasi | Tindakan |
|---|---|---|
| `wa.me` Help Desk (sidebar, kartu bantuan, tombol mengambang) | `index.html:111, 138, 2047` | Pesan konsultasi dipertahankan, `rel="noopener noreferrer"` |
| `ptsp.halal.go.id` (SIHALAL), `oss.go.id`, kanal YouTube `@lp3hdarussunah` | beberapa baris | `rel="noopener noreferrer"` |
| 6 video YouTube + 2 unduhan alur/KBLI Google Drive + berkas unduhan lain | beberapa baris | `rel="noopener noreferrer"` |

### 2.5 Catatan tambahan (belum diubah, butuh keputusan Anda)

1. `sitemap.xml` masih memakai domain contoh `https://tutorp3hdarussunah.example.com/` → ganti dengan domain final setelah hosting.
2. `og:url` / `og:image` di `index.html:24,27` masih mengarah ke `tutorp3hdarussunah.netlify.app` (hosting lama/tutorial). Perbarui ke domain produksi agar pratinjau WhatsApp rapi.
3. Nomor helpdesk BPJPH `1500-110` pada tab Troubleshooting masih teks biasa, belum `tel:`/tautan — bisa dibuatklik bila diinginkan.
4. Gambar galeri/video masih memuat *thumbnail* dari Google Drive; bila file dipindah/dihapus, gambar akan jatuh ke `placehold.co` (sudah ada fallback, aman).

---

## 3. Kode Perbaikan yang Diterapkan

### 3.1 Sidebar — link pencarian resmi

```html
<a class="side-link" href="https://lp3h-darussunah-cari-produk.workspace-340491.chatgpt.site/"
   target="_blank" rel="noopener noreferrer"
   aria-label="Cari No. KBLI / Produk (buka di tab baru)">
  <i class="fas fa-search"></i> Cari No. KBLI
  <i class="fas fa-arrow-up-right-from-square side-ext" aria-hidden="true"></i>
</a>

<a class="side-link" href="https://cari-rpu-rpa.netlify.app/"
   target="_blank" rel="noopener noreferrer"
   aria-label="Cari RPU dan RPA Nasional (buka di tab baru)">
  <i class="fas fa-search"></i> Cari RPU &amp; RPA
  <i class="fas fa-arrow-up-right-from-square side-ext" aria-hidden="true"></i>
</a>
```

### 3.2 Kartu layanan — pola baku (contoh kartu ID Card)

```html
<a class="svc-card svc-id"
   href="https://wa.me/6281386108624?text=Assalamualaikum%20Pak%20Budi,%20saya%20ingin%20mengajukan%20pembuatan%20ID%20Card%20P3H%20Darussunah."
   target="_blank" rel="noopener noreferrer"
   aria-label="Ajukan ID Card P3H via WhatsApp Pak Budi (buka di tab baru)">
  <div class="svc-ico" aria-hidden="true"><i class="fas fa-id-card"></i></div>
  <h4>Permintaan ID Card</h4>
  <p>Tampil resmi di setiap kunjungan. Ajukan kartu identitas P3H Darussunah dan bangun kepercayaan pelaku usaha sejak salam pertama.</p>
  <div class="svc-badge" aria-hidden="true"><b>P3H Darussunah</b><div><i>👤</i><em></em></div></div>
  <span class="svc-cta">Ajukan ID Card <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></span>
</a>
```

Atribut `data-ganti-url` dan skrip penahan klik `a[data-ganti-url][href="#"]` sudah dihapus karena tidak lagi diperlukan.

### 3.3 Dropdown profil — tidak ada lagi tautan mati

```html
<div class="profile-dropdown" id="profileDropdown">
  <span class="dd-item" aria-disabled="true"><i class="fas fa-id-badge" aria-hidden="true"></i> Data Pribadi <em class="dd-soon">Segera</em></span>
  <span class="dd-item" aria-disabled="true"><i class="fas fa-gear" aria-hidden="true"></i> Pengaturan Akun <em class="dd-soon">Segera</em></span>
  <hr>
  <span class="dd-item" aria-disabled="true"><i class="fas fa-arrow-right-from-bracket" aria-hidden="true"></i> Keluar <em class="dd-soon">Segera</em></span>
</div>
```

```css
.dd-item{display:flex;align-items:center;gap:9px;padding:9px 10px;border-radius:8px;
  font-size:12.5px;font-weight:600;color:var(--gray-400);cursor:default;}
.dd-item i{width:14px;color:var(--gray-400);font-size:12px;}
.dd-soon{margin-left:auto;font-size:10px;font-weight:700;font-style:normal;letter-spacing:.3px;
  text-transform:uppercase;color:var(--gold-dark);background:var(--gold-light);
  padding:2px 6px;border-radius:99px;}
[role="button"]{cursor:pointer;}
[role="button"]:focus-visible{outline:3px solid var(--gold);outline-offset:2px;}
```

### 3.4 `js/main.js` — dukungan keyboard untuk elemen klik non-tautan

```js
/* ── AKSESIBILITAS: elemen klik tanpa href tetap bisa dioperasikan via keyboard ── */
document.querySelectorAll('a[onclick]:not([href]), .qc-card, .news-item').forEach(el => {
  if (!el.hasAttribute('role')) el.setAttribute('role', 'button');
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
  el.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
  });
});
```

### 3.5 Struktur HTML — dua `<main>` bersarang

Isi tab Tabel KBLI masih memakai `<main>` (sisa halaman mandiri), sehingga halaman punya dua `<main>` dan pembungkus luar tidak pernah ditutup. Diperbaiki menjadi `<div class="kbli-groups">` + `</main>` penutup sebelum `</div><!-- /content-col -->`, dan selector CSS `#kbliRoot main` → `#kbliRoot .kbli-groups` (tampilan tidak berubah).

---

## 4. Evaluasi UI/UX & Responsivitas Kartu Layanan

### 4.1 Yang sudah baik
- Hierarki jelas: satu kartu *hero* (ID Card, biru) + empat kartu pendukung berkode warna per fungsi.
- Setiap kartu punya ikon, judul, deskripsi 2–3 baris, dan CTA di dasar kartu — pola konsisten.
- Hover `translateY(-4px)` + shadow, ikon berputar halus, dan **sudah menghormati `prefers-reduced-motion`**.
- Gambar/ikon dekoratif kartu kini `aria-hidden`, ada cincin fokus emas, dan kartu bisa dibuka via keyboard.

### 4.2 Kontras terukur (WCAG AA: teks normal ≥ 4.5:1)

| Kartu | Judul | Body | CTA |
|---|---|---|---|
| Permintaan ID Card | 11,27 | 9,47 | 11,27 |
| Surat Tugas & Kolaborasi | **6,40** (dinaikkan dari 4,50) | 6,78 | 6,40 |
| Materi Standar Presentasi (PPT) | 4,84 | 6,82 | 4,84 |
| Tips & Trik P3H | 6,11 | 6,50 | 6,11 |
| Link Diskusi P3H | 4,73 | 6,67 | 4,73 |

Semua lolos AA. Hijau kartu surat digelapkan dari `#15803d` → `#166534` karena 4,50:1 terlalu mepet untuk dibaca di layar HP di bawah sinar matahari.

### 4.3 Perbaikan konsistensi yang dilakukan
| Aspek | Sebelum | Sesudah |
|---|---|---|
| Ukuran teks body kartu | 13px (kartu kecil) vs 14px (hero) | **14px** semua, `line-height 1.55` |
| Tinggi baris grid | tidak seragam (293px vs 272px pada layar sempit) | `grid-auto-rows:1fr` → tinggi kartu per baris seragam |
| Jarak CTA ke tepi bawah | `padding-top:10px` | `padding-top:12px` + `letter-spacing` tipis |
| Margin badge ID Card | dua deklarasi `margin` bertumpuk | satu deklarasi `margin:auto 0 0 auto` |
| Judul kartu | rawan *widow* 1 kata | `text-wrap:balance` |
| Paragraf hero | `#dbe5f7` | `#e3ecfb` + `line-height 1.6` (lebih terang & lega) |
| Tablet 561–900px | kartu pendek tidak sejajar | `min-height:150px` untuk kartu non-hero |

### 4.4 Responsif (diuji di browser)
- **Desktop 1440px:** 3 kolom (1,15fr 1fr 1fr), 2 baris; tinggi 471 / 228 px — rapi tanpa ruang kosong aneh.
- **≤900px:** 2 kolom, kartu ID Card melebar penuh di atas — urutan baca tetap logis.
- **≤560px (390px iPhone):** 1 kolom, lebar kartu 351px, **tidak ada scroll horizontal** (scrollWidth 375 = viewport).

### 4.5 Saran lanjutan (belum dikerjakan, di luar cakupan audit link)
1. Tombol WhatsApp mengambang di kanan bawah menutupi sebagian CTA kartu saat digulir di layar kecil — pertimbangkan `margin-bottom` pada `.svc-board` di mobile atau FAB yang mengecil saat di-scroll.
2. Teks kartu PPT "Unduh slide" saat ini membuka WhatsApp, bukan unduhan langsung — pertimbangkan ganti label menjadi **"Minta slide"** agar tidak menimbulkan ekspektasi salah.
3. Bila berkas PPT/ID Card sudah punya URL Google Drive tetap, ganti `wa.me` pada kartu terkait menjadi tautan langsung.
4. `index.html` menyimpan CSS kartu dalam `<style>` inline (± 30 baris) — bisa dipindah ke `css/style.css` agar satu sumber perawatan.

---

## 5. Pengujian yang Dilakukan

| Pemeriksaan | Hasil |
|---|---|
| Sintaks JS (`node --check` main.js & kbli.js) | Lolos |
| Validasi struktur HTML (parser) | 0 tag tidak tertutup, 1 `<main>` |
| Pencocokan 5 URL WhatsApp terhadap teks permintaan Anda | 5/5 cocok persis |
| `href="#"` / `href=""` tersisa | 0 |
| `target="_blank"` tanpa `noopener noreferrer` | 0 |
| Render kartu desktop 1440px & mobile 390px | Diperiksa lewat tangkapan layar; tanpa error konsol, tanpa overflow horizontal |
| Klik nyata ke WhatsApp / video YouTube | **Tidak diuji** (butuh nomor & akun); URL sudah diverifikasi secara struktur |

![Grid kartu layanan — hasil akhir desktop](board-desktop.png)
![Grid kartu layanan — tampilan mobile 390px](board-mobile.png)
