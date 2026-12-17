/* =====================================================================
   TUTOR P3H DARUSSUNAH — MAIN SCRIPT (v2027.4)
   Perubahan v2027.1:
   - Fix XSS & regex crash di runSearch() + ganti indeks KBLI lama ke URL baru
   - Fix isValidGmail() agar menerima email Gmail bertitik valid
   - Fix generateDotVariations() pakai BigInt agar aman untuk username >31 karakter
   - Tambah fallback clipboard & URL.revokeObjectURL pada Generator Email
   - Ganti alert() notifikasi menjadi panel popover interaktif
   - Tambah global Escape & keyboard accessibility untuk FAQ & kartu Dialog
   - Tambah Lightbox Viewer proporsional + zoom + progres belajar Dialog Lapangan
   ===================================================================== */

/* ── HELPER KEAMANAN ── */
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
}
function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/* ── SEARCH ENGINE DATA ── */
const SEARCH_INDEX = [
  {tab:'sihalal',tabName:'Panduan SIHALAL',text:'Login ptsp.halal.go.id buat akun NIB email registrasi verifikasi OTP'},
  {tab:'sihalal',tabName:'Panduan SIHALAL',text:'Pilih skema Self Declare omzet 500 juta UMK produk tidak berisiko tinggi'},
  {tab:'sihalal',tabName:'Panduan SIHALAL',text:'Input data pelaku usaha nama usaha NIB KBLI alamat produksi'},
  {tab:'sihalal',tabName:'Panduan SIHALAL',text:'Input data produk nama produk jenis kategori merek brand foto kemasan'},
  {tab:'sihalal',tabName:'Panduan SIHALAL',text:'Input data bahan sertifikat halal bahan tidak kritis bahan alam dari hewan'},
  {tab:'sihalal',tabName:'Panduan SIHALAL',text:'Upload dokumen KTP NIB foto proses produksi foto produk kemasan'},
  {tab:'sihalal',tabName:'Panduan SIHALAL',text:'Pakta integritas submit nomor permohonan tracking status'},
  {tab:'sihalal',tabName:'Panduan SIHALAL',text:'Monitoring status permohonan diajukan diverifikasi revisi terbit sertifikat'},
  {tab:'faq',tabName:'FAQ Lapangan',text:'Pelaku usaha belum punya NIB cara daftar OSS gratis KTP NPWP KBLI'},
  {tab:'faq',tabName:'FAQ Lapangan',text:'KBLI tidak sesuai produk cara ubah OSS tambah KBLI'},
  {tab:'faq',tabName:'FAQ Lapangan',text:'NIB tidak ditemukan SIHALAL data tidak ditemukan sinkron 24 jam'},
  {tab:'faq',tabName:'FAQ Lapangan',text:'Pelaku usaha tidak punya email generator alias Gmail dot trick LP3H'},
  {tab:'faq',tabName:'FAQ Lapangan',text:'Upload dokumen gagal ukuran file besar kompres JPEG Chrome browser'},
  {tab:'faq',tabName:'FAQ Lapangan',text:'Bahan tidak ditemukan database SIHALAL bahan tidak kritis bahan alam'},
  {tab:'faq',tabName:'FAQ Lapangan',text:'Bahan impor tanpa label halal lembaga halal diakui BPJPH MUI'},
  {tab:'faq',tabName:'FAQ Lapangan',text:'Permohonan lebih dari satu bulan status diajukan antrian BPJPH call center'},
  {tab:'faq',tabName:'FAQ Lapangan',text:'Status revisi cara perbaiki kirim ulang data catatan verifikator'},
  {tab:'faq',tabName:'FAQ Lapangan',text:'Sertifikat terbit unduh PDF QR Code logo halal kemasan 4 tahun perpanjang'},
  {tab:'alur',tabName:'Alur Proses',text:'Alur sertifikasi halal mulai rekrut pelaku usaha temukan'},
  {tab:'alur',tabName:'Alur Proses',text:'Kelengkapan dokumen awal KTP NIB daftar produk bahan foto produksi'},
  {tab:'alur',tabName:'Alur Proses',text:'Verifikasi kelayakan self declare kriteria omzet tidak berisiko tinggi bahan'},
  {tab:'alur',tabName:'Alur Proses',text:'Input data SIHALAL ptsp halal go id submit permohonan nomor'},
  {tab:'alur',tabName:'Alur Proses',text:'Verifikasi validasi BPJPH 7 14 hari kerja pantau status'},
  {tab:'alur',tabName:'Alur Proses',text:'Revisi perbaikan data 3 hari kerja kirim ulang'},
  {tab:'alur',tabName:'Alur Proses',text:'Penetapan kehalalan produk keputusan BPJPH sidang'},
  {tab:'alur',tabName:'Alur Proses',text:'Sertifikat terbit 21 45 hari kerja unduh cetak dokumentasi kinerja P3H'},
  {tab:'troubleshoot',tabName:'Troubleshooting',text:'NIB tidak ditemukan SIHALAL ERROR 01 sinkron 24 jam KBLI helpdesk'},
  {tab:'troubleshoot',tabName:'Troubleshooting',text:'Gagal upload dokumen ERROR 02 ukuran file besar kompres format JPG PNG PDF Chrome'},
  {tab:'troubleshoot',tabName:'Troubleshooting',text:'Nama produk ditolak sudah terdaftar ERROR 03 tambah merek brand varian'},
  {tab:'troubleshoot',tabName:'Troubleshooting',text:'Akun terkunci tidak bisa login ERROR 04 lupa password reset email spam'},
  {tab:'troubleshoot',tabName:'Troubleshooting',text:'Bahan tidak ada database ERROR 05 nama generik nomor sertifikat bahan tidak kritis'},
  {tab:'troubleshoot',tabName:'Troubleshooting',text:'Sistem tidak bisa diakses ERROR 06 maintenance server cache cookies browser refresh'},
  {tab:'troubleshoot',tabName:'Troubleshooting',text:'Kontak helpdesk BPJPH 1500-110 call center Twitter email website'},
  {tab:'dialog',tabName:'Dialog Lapangan',text:'Dialog lapangan infografis cara menyapa pelaku usaha warteg roti bakar minta KTP dengan benar'},
  {tab:'persuasi',tabName:'Teknik Persuasi',text:'Teknik persuasi 6 strategi lapangan keberatan umum sibuk biaya usaha kecil sudah halal karena muslim prinsip emas P3H'},
  {tab:'generator',tabName:'Generator Email',text:'Generator email alias Gmail dot trick LP3H OSS SIHALAL akun pendaftaran CSV unduh'},
  {tab:'syarat',tabName:'Syarat & Pakta',text:'Syarat pendampingan pakta integritas P3H ketentuan sertifikasi halal'},
  {url:'https://lp3h-darussunah-cari-produk.workspace-340491.chatgpt.site/',tabName:'Cari No. KBLI ↗',text:'Cari nomor KBLI kode klasifikasi baku lapangan usaha self declare kategori produk BPJPH 146 2025'},
  {url:'https://cari-rpu-rpa.netlify.app/',tabName:'Cari RPU & RPA ↗',text:'Cari RPU RPA RPH rumah potong unggas hewan bersertifikat halal nasional'}
];

function openSearch() {
  document.getElementById('searchOverlay').classList.add('open');
  setTimeout(() => document.getElementById('searchInput').focus(), 100);
}
function closeSearch() {
  document.getElementById('searchOverlay').classList.remove('open');
  document.getElementById('searchInput').value = '';
  document.getElementById('searchResults').innerHTML = '<div class="search-empty"><i class="fas fa-search" style="font-size:28px;display:block;margin-bottom:10px;opacity:.3;"></i>Ketik kata kunci untuk mulai mencari</div>';
}
function runSearch(q) {
  const el = document.getElementById('searchResults');
  if (!q || q.trim().length < 2) {
    el.innerHTML = '<div class="search-empty"><i class="fas fa-search" style="font-size:28px;display:block;margin-bottom:10px;opacity:.3;"></i>Ketik kata kunci untuk mulai mencari</div>';
    return;
  }
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = SEARCH_INDEX.filter(item => words.some(w => item.text.toLowerCase().includes(w)));
  if (!results.length) {
    el.innerHTML = '<div class="search-empty">Tidak ditemukan hasil untuk "<strong>' + escapeHtml(q.trim()) + '</strong>"<br><span style="font-size:12px;">Coba kata kunci lain</span></div>';
    return;
  }
  const seen = new Set();
  const safePattern = new RegExp('(' + words.map(escapeRegex).join('|') + ')', 'gi');
  let html = '';
  results.slice(0, 8).forEach(r => {
    const key = (r.tab || r.url) + r.text.slice(0, 30);
    if (seen.has(key)) return;
    seen.add(key);
    const highlight = escapeHtml(r.text).replace(safePattern, '<mark>$1</mark>');
    if (r.url) {
      html += `<a class="search-result-item" style="display:block;text-decoration:none;" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" onclick="closeSearch()"><div class="search-result-tab">${escapeHtml(r.tabName)}</div><div class="search-result-text">${highlight}</div></a>`;
    } else {
      html += `<div class="search-result-item" role="button" tabindex="0" onclick="goSearchResult('${escapeHtml(r.tab)}');closeSearch()"><div class="search-result-tab">${escapeHtml(r.tabName)}</div><div class="search-result-text">${highlight}</div></div>`;
    }
  });
  el.innerHTML = html;
}
function goSearchResult(tabId) {
  showTab(tabId);
}

/* ── FAQ INTERAKTIF ── */
function toggleFaq(el) {
  const isOpen = el.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(f => {
    f.classList.remove('open');
    f.setAttribute('aria-expanded', 'false');
  });
  if (!isOpen) {
    el.classList.add('open');
    el.setAttribute('aria-expanded', 'true');
  }
}
function filterFaq(cat, btn) {
  document.querySelectorAll('.faq-filter').forEach(b => {
    b.style.background = 'white'; b.style.color = 'var(--gray-600)'; b.style.borderColor = 'var(--gray-200)';
  });
  btn.style.background = 'var(--emerald)'; btn.style.color = 'white'; btn.style.borderColor = 'var(--emerald)';
  const items = document.querySelectorAll('.faq-item');
  let anyVisible = false;
  items.forEach(item => {
    const show = cat === 'all' || item.dataset.cat === cat;
    item.style.display = show ? 'block' : 'none';
    if (show) anyVisible = true;
  });
  document.getElementById('faqEmpty').style.display = anyVisible ? 'none' : 'block';
}

/* ── NAVIGASI TAB ── */
function showTab(tabId) {
  const target = document.getElementById('tab-' + tabId);
  if (!target) return;
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.side-link').forEach(b => b.classList.remove('active'));
  target.classList.add('active');
  const link = document.querySelector(`.side-link[data-tab="${tabId}"]`);
  if (link) {
    link.classList.add('active');
    const group = link.closest('.side-group');
    if (group) group.classList.add('open');
  } else {
    document.querySelector('.side-link.dashboard-link')?.classList.add('active');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeSidebar();
}

/* ── SIDEBAR: GRUP KOLAPS & MOBILE ── */
function toggleGroup(headerEl) {
  headerEl.closest('.side-group').classList.toggle('open');
}
function expandAllGroups() {
  document.querySelectorAll('.side-group').forEach(g => g.classList.add('open'));
}
function openSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebarOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('open');
  if (!document.getElementById('dialogModal')?.classList.contains('open')) {
    document.body.style.overflow = '';
  }
}

/* ── TOPBAR: PROFIL & NOTIFIKASI POPOVER ── */
function toggleProfile(e) {
  if (e) e.stopPropagation();
  closeNotif();
  document.getElementById('profileDropdown')?.classList.toggle('open');
}
function toggleNotif(e) {
  if (e) e.stopPropagation();
  document.getElementById('profileDropdown')?.classList.remove('open');
  const dd = document.getElementById('notifDropdown');
  const btn = document.getElementById('notifBtn');
  if (!dd) return;
  const willOpen = !dd.classList.contains('open');
  dd.classList.toggle('open', willOpen);
  if (btn) btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  if (willOpen) {
    const dot = document.getElementById('notifDot');
    if (dot) dot.style.display = 'none';
  }
}
function closeNotif() {
  const dd = document.getElementById('notifDropdown');
  const btn = document.getElementById('notifBtn');
  if (dd) dd.classList.remove('open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.profile-chip')) {
    document.getElementById('profileDropdown')?.classList.remove('open');
  }
  if (!e.target.closest('.notif-wrap')) {
    closeNotif();
  }
});

/* ── LIGHTBOX INFOGRAFIS PROPORSIONAL + PROGRES BELAJAR (DIALOG & PERSUASI) ── */
const MEDIA_COLLECTIONS = {
  dialog: {
    storageKey: 'lp3h_dialog_done_v1',
    unitLabel: 'sesi',
    completeLabel: 'Siap Turun Lapangan ✓',
    textId: 'dialogProgressText',
    fillId: 'dialogProgressFill',
    badgeId: 'dialogProgressBadge',
    pillPrefix: 'dialogDonePill-',
    cardSelector: idx => `.dialog-card[data-dialog-idx="${idx}"]`,
    items: [
      {
        sesi: 'Sesi 1 / 4',
        title: 'Cara Menyapa Pelaku Usaha',
        src: 'images/dialog/sesi-1-menyapa-hd.jpg?v=2027.4',
        file: 'Dialog-P3H-Sesi-1-Menyapa-PU.jpg'
      },
      {
        sesi: 'Sesi 2 / 4',
        title: 'Mendampingi Warteg',
        src: 'images/dialog/sesi-2-warteg-hd.jpg?v=2027.4',
        file: 'Dialog-P3H-Sesi-2-Warteg.jpg'
      },
      {
        sesi: 'Sesi 3 / 4',
        title: 'Ngobrol di Lapak Roti Bakar',
        src: 'images/dialog/sesi-3-roti-bakar-hd.jpg?v=2027.4',
        file: 'Dialog-P3H-Sesi-3-Roti-Bakar.jpg'
      },
      {
        sesi: 'Sesi 4 / 4',
        title: 'Minta KTP dengan Benar',
        src: 'images/dialog/sesi-4-minta-ktp-hd.jpg?v=2027.4',
        file: 'Dialog-P3H-Sesi-4-Minta-KTP.jpg'
      }
    ]
  },
  persuasi: {
    storageKey: 'lp3h_persuasi_done_v1',
    unitLabel: 'bagian',
    completeLabel: 'Persuasi Dikuasai ✓',
    textId: 'persuasiProgressText',
    fillId: 'persuasiProgressFill',
    badgeId: 'persuasiProgressBadge',
    pillPrefix: 'persuasiDonePill-',
    cardSelector: idx => `.dialog-card[data-collection="persuasi"][data-idx="${idx}"]`,
    items: [
      {
        sesi: 'Bagian 1 / 3',
        title: '6 Strategi Persuasi Lapangan',
        src: 'images/persuasi/persuasi-1-strategi-hd.jpg?v=2027.4',
        file: 'Persuasi-P3H-Bagian-1-6-Strategi.jpg'
      },
      {
        sesi: 'Bagian 2 / 3',
        title: 'Jawaban Atas Keberatan Umum',
        src: 'images/persuasi/persuasi-2-keberatan-hd.jpg?v=2027.4',
        file: 'Persuasi-P3H-Bagian-2-Keberatan-Umum.jpg'
      },
      {
        sesi: 'Bagian 3 / 3',
        title: 'Menjawab: "Sudah Halal karena Muslim"',
        src: 'images/persuasi/persuasi-3-sudah-halal-hd.jpg?v=2027.4',
        file: 'Persuasi-P3H-Bagian-3-Sudah-Halal.jpg'
      }
    ]
  }
};

let currentCollectionKey = 'dialog';
let currentDialogIdx = 0;
let currentDialogZoom = 1;
const BASE_STAGE_WIDTH = 680;

function getCollection(key) {
  return MEDIA_COLLECTIONS[key] || MEDIA_COLLECTIONS.dialog;
}

function getCollectionDoneSet(key) {
  const col = getCollection(key);
  try {
    const raw = localStorage.getItem(col.storageKey);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch (e) {
    return new Set();
  }
}

function saveCollectionDoneSet(key, set) {
  const col = getCollection(key);
  try {
    localStorage.setItem(col.storageKey, JSON.stringify(Array.from(set)));
  } catch (e) {
    // Abaikan jika storage penuh / mode privat
  }
}

function syncCollectionProgressUI(key) {
  const col = getCollection(key);
  const doneSet = getCollectionDoneSet(key);
  const total = col.items.length;
  const count = doneSet.size;
  const pct = Math.round((count / total) * 100);

  const textEl = document.getElementById(col.textId);
  const fillEl = document.getElementById(col.fillId);
  const badgeEl = document.getElementById(col.badgeId);
  if (textEl) textEl.textContent = `${count} dari ${total} ${col.unitLabel} dipahami (${pct}%)`;
  if (fillEl) fillEl.style.width = `${pct}%`;
  if (badgeEl) {
    if (count === total) {
      badgeEl.textContent = col.completeLabel;
      badgeEl.classList.add('complete');
    } else if (count > 0) {
      badgeEl.textContent = 'Sedang Belajar';
      badgeEl.classList.remove('complete');
    } else {
      badgeEl.textContent = 'Mulai Belajar';
      badgeEl.classList.remove('complete');
    }
  }

  col.items.forEach((_, idx) => {
    const pill = document.getElementById(col.pillPrefix + idx);
    const card = document.querySelector(col.cardSelector(idx));
    const isDone = doneSet.has(idx);
    if (pill) pill.hidden = !isDone;
    if (card) card.classList.toggle('is-done', isDone);
  });

  if (currentCollectionKey === key) {
    syncDialogModalDoneBtn();
  }
}

function syncDialogProgressUI() {
  Object.keys(MEDIA_COLLECTIONS).forEach(syncCollectionProgressUI);
}

function syncDialogModalDoneBtn() {
  const btn = document.getElementById('dialogDoneBtn');
  if (!btn) return;
  const isDone = getCollectionDoneSet(currentCollectionKey).has(currentDialogIdx);
  btn.classList.toggle('is-done', isDone);
  btn.innerHTML = isDone
    ? '<i class="fas fa-check-circle" aria-hidden="true"></i> Sudah Dipahami'
    : '<i class="far fa-check-circle" aria-hidden="true"></i> Tandai Dipahami';
}

function renderDialogModal() {
  const col = getCollection(currentCollectionKey);
  const item = col.items[currentDialogIdx];
  if (!item) return;
  const imgEl = document.getElementById('dialogModalImg');
  const titleEl = document.getElementById('dialogModalTitle');
  const badgeEl = document.getElementById('dialogModalBadge');
  const dlBtn = document.getElementById('dialogDownloadBtn');
  const prevBtn = document.getElementById('dialogPrevBtn');
  const nextBtn = document.getElementById('dialogNextBtn');
  const viewport = document.getElementById('dialogViewport');

  if (badgeEl) badgeEl.textContent = item.sesi;
  if (titleEl) titleEl.textContent = item.title;
  if (imgEl) {
    imgEl.src = item.src;
    imgEl.alt = `Infografis ${item.sesi}: ${item.title}`;
  }
  if (dlBtn) {
    dlBtn.href = item.src;
    dlBtn.setAttribute('download', item.file);
  }
  if (prevBtn) prevBtn.disabled = currentDialogIdx === 0;
  if (nextBtn) nextBtn.disabled = currentDialogIdx === col.items.length - 1;
  if (viewport) viewport.scrollTop = 0;

  applyDialogZoom();
  syncDialogModalDoneBtn();
}

function openMediaModal(collectionKey, index) {
  currentCollectionKey = MEDIA_COLLECTIONS[collectionKey] ? collectionKey : 'dialog';
  const col = getCollection(currentCollectionKey);
  currentDialogIdx = Math.max(0, Math.min(index, col.items.length - 1));
  currentDialogZoom = 1;
  renderDialogModal();
  const modal = document.getElementById('dialogModal');
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function openDialogModal(index) {
  openMediaModal('dialog', index);
}

function closeDialogModal() {
  const modal = document.getElementById('dialogModal');
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
}

function navigateDialog(step) {
  const col = getCollection(currentCollectionKey);
  const next = currentDialogIdx + step;
  if (next < 0 || next >= col.items.length) return;
  currentDialogIdx = next;
  renderDialogModal();
}

function applyDialogZoom() {
  const stage = document.getElementById('dialogStage');
  const label = document.getElementById('dialogZoomLabel');
  if (stage) {
    stage.style.maxWidth = Math.round(BASE_STAGE_WIDTH * currentDialogZoom) + 'px';
  }
  if (label) {
    label.textContent = Math.round(currentDialogZoom * 100) + '%';
  }
}

function zoomDialog(delta) {
  currentDialogZoom = Math.max(0.75, Math.min(1.6, +(currentDialogZoom + delta).toFixed(2)));
  applyDialogZoom();
}

function resetDialogZoom() {
  currentDialogZoom = 1;
  applyDialogZoom();
}

function toggleDialogDoneCurrent() {
  const col = getCollection(currentCollectionKey);
  const doneSet = getCollectionDoneSet(currentCollectionKey);
  if (doneSet.has(currentDialogIdx)) {
    doneSet.delete(currentDialogIdx);
    gShowToast(`Status ${col.unitLabel} diubah ke belum dipahami`);
  } else {
    doneSet.add(currentDialogIdx);
    gShowToast(`✓ ${col.items[currentDialogIdx].title} ditandai selesai`);
  }
  saveCollectionDoneSet(currentCollectionKey, doneSet);
  syncCollectionProgressUI(currentCollectionKey);
}

/* ── KEYBOARD GLOBAL (ESC & NAVIGASI MODAL) ── */
document.addEventListener('keydown', (e) => {
  const dialogOpen = document.getElementById('dialogModal')?.classList.contains('open');
  if (e.key === 'Escape') {
    if (dialogOpen) closeDialogModal();
    if (document.getElementById('searchOverlay')?.classList.contains('open')) closeSearch();
    document.getElementById('profileDropdown')?.classList.remove('open');
    closeNotif();
    closeSidebar();
  } else if (dialogOpen) {
    if (e.key === 'ArrowRight') navigateDialog(1);
    else if (e.key === 'ArrowLeft') navigateDialog(-1);
  }
});

// Menu box click handler
document.querySelectorAll('.menu-box, .qc-card').forEach(box => {
  box.style.cursor = 'pointer';
});

/* ── GENERATOR EMAIL ALIAS ── */
let generatedEmails = [];
let toastTimeout = null;

function gShowToast(msg) {
  const t = document.getElementById('gToast');
  const m = document.getElementById('gToastMsg');
  if (!t || !m) return;
  m.textContent = msg;
  t.style.display = 'flex';
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { t.style.display = 'none'; }, 2400);
}

function copyTextSafe(text, onSuccess) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(onSuccess).catch(() => fallbackCopyText(text, onSuccess));
  } else {
    fallbackCopyText(text, onSuccess);
  }
}

function fallbackCopyText(text, onSuccess) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    if (onSuccess) onSuccess();
  } catch (err) {
    gShowToast('Gagal menyalin — salin manual dari daftar');
  }
  document.body.removeChild(ta);
}

// Izinkan huruf, angka, dan titik yang sah (tidak di awal/akhir/berturut-turut)
function isValidGmail(email) {
  return /^[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)*@gmail\.com$/i.test(email.trim());
}

function generateDotVariations(username, maxCount) {
  const clean = username.replace(/\./g, '').toLowerCase();
  const n = clean.length;
  if (n < 2) return [clean + '@gmail.com'];
  const totalPossible = 1n << BigInt(n - 1);
  const limit = totalPossible < BigInt(maxCount) ? Number(totalPossible) : maxCount;
  const results = [];
  for (let i = 0n; i < totalPossible && results.length < limit; i++) {
    let result = clean[0];
    for (let j = 1; j < n; j++) {
      if ((i & (1n << BigInt(j - 1))) !== 0n) result += '.';
      result += clean[j];
    }
    results.push(result + '@gmail.com');
  }
  return results;
}

function generatorRun() {
  const raw = document.getElementById('emailInput').value.trim().toLowerCase();
  const count = parseInt(document.getElementById('countSelect').value, 10);
  const warn = document.getElementById('warnBox');
  const btn = document.getElementById('genBtn');
  warn.style.display = 'none';
  if (!raw) {
    warn.textContent = '⚠ Harap masukkan alamat email Gmail LP3H.';
    warn.style.display = 'block';
    return;
  }
  if (!isValidGmail(raw)) {
    warn.textContent = '⚠ Format tidak valid. Gunakan alamat @gmail.com yang sah (huruf, angka, dan titik tunggal di tengah).';
    warn.style.display = 'block';
    return;
  }
  btn.disabled = true;
  btn.innerHTML = '<i class="ti ti-refresh" style="display:inline-block;animation:g-spin 1s linear infinite;"></i> Memproses...';
  setTimeout(() => {
    const [username] = raw.split('@');
    const clean = username.replace(/\./g, '');
    const totalPossibleBig = clean.length > 1 ? (1n << BigInt(clean.length - 1)) : 1n;
    generatedEmails = generateDotVariations(username, count);
    if (generatedEmails.length < count) {
      warn.innerHTML = `⚠ Username "<strong>${escapeHtml(clean)}</strong>" hanya menghasilkan <strong>${generatedEmails.length}</strong> variasi dari ${count} yang diminta.<br>Untuk lebih banyak alias, gunakan email Gmail berbeda (misal: <em>lp3h.darussunah2@gmail.com</em>).`;
      warn.style.display = 'block';
    }
    document.getElementById('statTotal').textContent = generatedEmails.length;
    document.getElementById('statUsername').textContent = clean;
    document.getElementById('statMax').textContent = totalPossibleBig > 999999n
      ? '1.000.000+'
      : Number(totalPossibleBig).toLocaleString('id-ID');
    gRenderList();
    document.getElementById('resultSection').style.display = 'block';
    document.getElementById('emptyState').style.display = 'none';
    btn.disabled = false;
    btn.innerHTML = '<i class="ti ti-bolt"></i> Generate';
    gShowToast(`✓ ${generatedEmails.length} email alias berhasil dibuat`);
  }, 400);
}

function gRenderList() {
  const list = document.getElementById('emailList');
  list.innerHTML = '';
  const frag = document.createDocumentFragment();
  generatedEmails.forEach((email, i) => {
    const row = document.createElement('div');
    row.className = 'email-row';
    row.innerHTML = `<span class="g-num-badge">${i + 1}</span><span class="email-addr">${escapeHtml(email)}</span><button type="button" class="copy-single" aria-label="Salin ${escapeHtml(email)}">Salin</button>`;
    row.querySelector('.copy-single').addEventListener('click', function () {
      gCopySingle(email, this);
    });
    frag.appendChild(row);
  });
  list.appendChild(frag);
}

function gCopySingle(email, btn) {
  copyTextSafe(email, () => {
    const orig = btn.textContent;
    btn.textContent = '✓';
    setTimeout(() => { btn.textContent = orig; }, 1200);
    gShowToast('Disalin: ' + email);
  });
}

function gCopyAll() {
  if (!generatedEmails.length) return;
  copyTextSafe(generatedEmails.join('\n'), () => {
    gShowToast(`✓ ${generatedEmails.length} email disalin ke clipboard`);
  });
}

function gDownloadTxt() {
  if (!generatedEmails.length) return;
  const tgl = new Date().toLocaleDateString('id-ID');
  const content = `DAFTAR EMAIL ALIAS — LP3H DARUSSUNAH\nDihasilkan: ${tgl}\nJumlah: ${generatedEmails.length} email\n${'='.repeat(45)}\n\n` + generatedEmails.join('\n');
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `lp3h-alias-${Date.now()}.txt`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  gShowToast('File TXT berhasil diunduh');
}

function gDownloadCsv() {
  if (!generatedEmails.length) return;
  const rows = [['No', 'Email Alias', 'Nama Pelaku Usaha', 'Jenis Usaha', 'No WA', 'Keterangan']];
  generatedEmails.forEach((e, i) => rows.push([i + 1, e, '', '', '', '']));
  const csv = rows.map(r => r.join(',')).join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `lp3h-alias-${Date.now()}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  gShowToast('File CSV berhasil diunduh — siap isi data pelaku usaha');
}

/* ── INISIALISASI & AKSESIBILITAS ── */
document.addEventListener('DOMContentLoaded', () => {
  const emailEl = document.getElementById('emailInput');
  if (emailEl) {
    emailEl.addEventListener('keydown', e => {
      if (e.key === 'Enter') generatorRun();
    });
  }

  // Dukungan keyboard untuk elemen klik non-tautan & FAQ
  document.querySelectorAll('a[onclick]:not([href]), .qc-card:not([href]), .news-item:not([href]), .dialog-card, .faq-item').forEach(el => {
    if (!el.hasAttribute('role')) el.setAttribute('role', 'button');
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
    if (el.classList.contains('faq-item') && !el.hasAttribute('aria-expanded')) {
      el.setAttribute('aria-expanded', 'false');
    }
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.click();
      }
    });
  });

  // Sinkronisasi progres belajar Dialog Lapangan
  syncDialogProgressUI();
});
