// -----------------------------------------------------------------------
// 1. INITIAL MOCK DATA & LOCALSTORAGE KEYS
// -----------------------------------------------------------------------
const STORAGE_KEYS = {
  ANNOUNCEMENTS: 'sipwarga_announcements_v1',
  AGENDA: 'sipwarga_agenda_v1',
  LETTERS: 'sipwarga_letters_v1',
  ADMIN_AUTH: 'sipwarga_admin_auth_v1'
};

const defaultAnnouncements = [
  {
    id: 'ANN-001',
    title: 'Kerja Bakti Pembersihan Saluran Air & Fogging Lingkungan',
    category: 'Kerja Bakti',
    priority: 'Penting',
    date: '05 Desember 2026',
    author: 'Ketua RT 04',
    content: 'Diharapkan kehadiran seluruh kepala keluarga pada hari Minggu pukul 07.00 WIB di Lapangan Blok B untuk pembersihan drainase menjelang musim hujan. Mohon membawa peralatan kebersihan masing-masing.'
  },
  {
    id: 'ANN-002',
    title: 'Jadwal Penyaluran Bantuan Sosial Pangan Tahap IV',
    category: 'Bantuan Sosial',
    priority: 'Penting',
    date: '03 Desember 2026',
    author: 'Sekretaris RT',
    content: 'Warga penerima manfaat Bantuan Pangan Non-Tunai (BPNT) harap mengambil surat undangan di Sekretariat RT 04 pada pukul 16.00 - 19.00 WIB dengan membawa fotokopi KTP dan KK.'
  },
  {
    id: 'ANN-003',
    title: 'Pembaruan Jadwal Ronda Malam & Aktivasi Portal Gerbang Utama',
    category: 'Keamanan/Ronda',
    priority: 'Normal',
    date: '01 Desember 2026',
    author: 'Koordinator Keamanan',
    content: 'Mulai bulan Desember 2026, gerbang utama Blok C akan ditutup pukul 23.30 WIB. Warga yang pulang larut malam dapat menghubungi petugas jaga Pos Kamling RT 04.'
  },
  {
    id: 'ANN-004',
    title: 'Posyandu Balita, Ibu Hamil & Cek Tekanan Darah Lansia',
    category: 'Posyandu',
    priority: 'Normal',
    date: '29 November 2026',
    author: 'Kader Posyandu Melati',
    content: 'Pelayanan penimbangan balita, pemberian vitamin, serta pemeriksaan kesehatan lansia gratis akan dilaksanakan di Balai Warga RT 04 mulai pukul 08.30 WIB.'
  }
];

const defaultAgenda = [
  {
    id: 'AGD-01',
    title: 'Kerja Bakti Massal & Perbaikan Lampu Jalan',
    date: 'Minggu, 06 Des 2026',
    time: '07.00 - 10.30 WIB',
    location: 'Titik Kumpul: Balai Warga RT 04',
    category: 'Kerja Bakti',
    attendeesCount: 28,
    userJoined: false
  },
  {
    id: 'AGD-02',
    title: 'Posyandu Melati & Penyuluhan Gizi Anak',
    date: 'Rabu, 09 Des 2026',
    time: '08.30 - 11.30 WIB',
    location: 'Balai Warga RT 04 / RW 02',
    category: 'Posyandu',
    attendeesCount: 19,
    userJoined: false
  },
  {
    id: 'AGD-03',
    title: 'Rapat Koordinasi Keamanan Akhir Tahun & Tahun Baru',
    date: 'Sabtu, 12 Des 2026',
    time: '19.30 - 21.30 WIB',
    location: 'Pos Kamling Utama Blok A',
    category: 'Keamanan/Ronda',
    attendeesCount: 15,
    userJoined: false
  },
  {
    id: 'AGD-04',
    title: 'Distribusi Paket Sembako Peduli Lansia RT 04',
    date: 'Minggu, 20 Des 2026',
    time: '09.00 - 12.00 WIB',
    location: 'Sekretariat RT 04',
    category: 'Bantuan Sosial',
    attendeesCount: 22,
    userJoined: false
  }
];

const defaultLetters = [
  {
    resi: 'REG-2026-1042',
    jenis: 'Surat Keterangan Domisili',
    nik: '3174091205940004',
    nama: 'Rina Marlina',
    wa: '081345678910',
    alamat: 'Jl. Melati Blok B1 No. 08, RT 04/RW 02',
    keperluan: 'Persyaratan administrasi pendaftaran sekolah anak dan pembukaan rekening bank.',
    status: 'Selesai/Siap Diambil',
    createdAt: '01 Desember 2026, 09:15 WIB'
  },
  {
    resi: 'REG-2026-1089',
    jenis: 'Surat Keterangan Usaha (SKU)',
    nik: '3174092408880012',
    nama: 'Dedi Kurniawan',
    wa: '085712349876',
    alamat: 'Jl. Melati Blok D3 No. 02, RT 04/RW 02',
    keperluan: 'Pengajuan permodalan UMKM Kuliner Rumahan.',
    status: 'Diproses Ketua RT',
    createdAt: '02 Desember 2026, 11:40 WIB'
  },
  {
    resi: 'REG-2026-1105',
    jenis: 'Surat Pengantar KTP / KK',
    nik: '3174090511010007',
    nama: 'Siti Rahmawati',
    wa: '082199887766',
    alamat: 'Jl. Melati Blok A2 No. 11, RT 04/RW 02',
    keperluan: 'Pembaruan kartu keluarga setelah pernikahan.',
    status: 'Menunggu Verifikasi',
    createdAt: '02 Desember 2026, 15:20 WIB'
  }
];

// App State
let state = {
  announcements: [],
  agenda: [],
  letters: [],
  selectedCategory: 'Semua',
  isAdminAuthenticated: false
};

// -----------------------------------------------------------------------
// 2. INITIALIZATION & STORAGE HELPERS
// -----------------------------------------------------------------------
function loadState() {
  try {
    const savedAnn = localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS);
    const savedAgd = localStorage.getItem(STORAGE_KEYS.AGENDA);
    const savedLet = localStorage.getItem(STORAGE_KEYS.LETTERS);
    const savedAuth = sessionStorage.getItem(STORAGE_KEYS.ADMIN_AUTH);

    state.announcements = savedAnn ? JSON.parse(savedAnn) : [...defaultAnnouncements];
    state.agenda = savedAgd ? JSON.parse(savedAgd) : [...defaultAgenda];
    state.letters = savedLet ? JSON.parse(savedLet) : [...defaultLetters];
    state.isAdminAuthenticated = savedAuth === 'true';

    if (!savedAnn) saveAnnouncements();
    if (!savedAgd) saveAgenda();
    if (!savedLet) saveLetters();
  } catch (err) {
    console.error('Gagal memuat state dari localStorage:', err);
    state.announcements = [...defaultAnnouncements];
    state.agenda = [...defaultAgenda];
    state.letters = [...defaultLetters];
  }
}

function saveAnnouncements() {
  localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(state.announcements));
}

function saveAgenda() {
  localStorage.setItem(STORAGE_KEYS.AGENDA, JSON.stringify(state.agenda));
}

function saveLetters() {
  localStorage.setItem(STORAGE_KEYS.LETTERS, JSON.stringify(state.letters));
}

function resetDemoData() {
  state.announcements = [...defaultAnnouncements];
  state.agenda = [...defaultAgenda];
  state.letters = [...defaultLetters];
  saveAnnouncements();
  saveAgenda();
  saveLetters();
  refreshAllUI();
  showToast('Data simulasi berhasil dikembalikan ke pengaturan awal.', 'info');
}

// -----------------------------------------------------------------------
// 3. UTILITY FUNCTIONS (MASKING, TOAST, NAVIGATION)
// -----------------------------------------------------------------------
function maskNIK(nik) {
  if (!nik || nik.length < 8) return '••••••••••••••••';
  return nik.slice(0, 4) + '••••••••' + nik.slice(-4);
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  const colors = {
    success: 'bg-emerald-900 text-white border-emerald-700',
    error: 'bg-rose-900 text-white border-rose-700',
    info: 'bg-slate-900 text-white border-slate-700'
  };
  const iconName = type === 'success' ? 'check-circle-2' : type === 'error' ? 'alert-circle' : 'info';

  toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3.5 rounded-2xl border shadow-xl text-xs sm:text-sm font-medium transition-all duration-300 transform translate-y-2 opacity-0 ${colors[type] || colors.info}`;
  toast.innerHTML = `
    <i data-lucide="${iconName}" class="w-5 h-5 shrink-0 text-emerald-400"></i>
    <span class="leading-snug">${message}</span>
  `;
  container.appendChild(toast);
  if (window.lucide) lucide.createIcons();

  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-2', 'opacity-0');
  });

  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

function switchTab(tabName) {
  // Hide all sections
  document.querySelectorAll('.tab-section').forEach(sec => sec.classList.add('hidden'));
  const target = document.getElementById(`section-${tabName}`);
  if (target) target.classList.remove('hidden');

  // Update Desktop Nav styles
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('bg-white', 'text-emerald-700', 'shadow-sm');
    btn.classList.add('text-slate-600');
  });

  const activeBtn = document.getElementById(`nav-${tabName}`);
  if (activeBtn && tabName !== 'admin') {
    activeBtn.classList.add('bg-white', 'text-emerald-700', 'shadow-sm');
    activeBtn.classList.remove('text-slate-600');
  }

  if (tabName === 'admin') {
    updateAdminView();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  menu.classList.toggle('hidden');
}

// -----------------------------------------------------------------------
// 4. FEATURE 1: BERANDA & PENGUMUMAN
// -----------------------------------------------------------------------
function setAnnouncementCategory(category) {
  state.selectedCategory = category;
  document.querySelectorAll('.cat-pill').forEach(pill => {
    if (pill.dataset.cat === category) {
      pill.className = 'cat-pill px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-600 text-white shadow-sm whitespace-nowrap transition-all';
    } else {
      pill.className = 'cat-pill px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 whitespace-nowrap transition-all';
    }
  });
  renderAnnouncements();
}

function getCategoryBadgeStyle(cat) {
  switch (cat) {
    case 'Kerja Bakti': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'Bantuan Sosial': return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'Keamanan/Ronda': return 'bg-slate-100 text-slate-700 border-slate-300';
    case 'Posyandu': return 'bg-sky-50 text-sky-700 border-sky-200';
    default: return 'bg-slate-100 text-slate-700 border-slate-200';
  }
}

function renderAnnouncements() {
  const grid = document.getElementById('announcements-grid');
  const query = (document.getElementById('search-pengumuman')?.value || '').toLowerCase().trim();

  const filtered = state.announcements.filter(item => {
    const matchCat = state.selectedCategory === 'Semua' || item.category === state.selectedCategory;
    const matchQuery = item.title.toLowerCase().includes(query) || item.content.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  document.getElementById('stat-total-pengumuman').textContent = state.announcements.length;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
        <i data-lucide="search-x" class="w-10 h-10 text-slate-300 mx-auto"></i>
        <p class="font-display font-bold text-slate-700">Tidak ada pengumuman yang sesuai</p>
        <p class="text-xs text-slate-500">Coba ubah kata kunci pencarian atau pilih kategori "Semua Kategori".</p>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <article class="bg-white rounded-2xl border ${item.priority === 'Penting' ? 'border-rose-200 ring-1 ring-rose-100' : 'border-slate-200'} p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <span class="px-2.5 py-1 rounded-lg border text-xs font-semibold ${getCategoryBadgeStyle(item.category)}">
            ${item.category}
          </span>
          ${item.priority === 'Penting' ? `
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-600 text-white text-[11px] font-bold shadow-sm">
              <i data-lucide="alert-triangle" class="w-3 h-3"></i> Penting
            </span>
          ` : ''}
        </div>

        <h3 class="font-display font-bold text-base sm:text-lg text-slate-900 leading-snug">
          ${item.title}
        </h3>

        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
          ${item.content}
        </p>
      </div>

      <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
        <span class="flex items-center gap-1.5">
          <i data-lucide="calendar" class="w-3.5 h-3.5"></i> ${item.date}
        </span>
        <span class="font-medium text-slate-500">${item.author}</span>
      </div>
    </article>
  `).join('');

  if (window.lucide) lucide.createIcons();
}

// -----------------------------------------------------------------------
// 5. FEATURE 2: AGENDA KEGIATAN WARGA
// -----------------------------------------------------------------------
function toggleAgendaRSVP(agendaId) {
  const idx = state.agenda.findIndex(a => a.id === agendaId);
  if (idx === -1) return;

  const item = state.agenda[idx];
  item.userJoined = !item.userJoined;
  item.attendeesCount += item.userJoined ? 1 : -1;

  saveAgenda();
  renderAgenda();

  if (item.userJoined) {
    showToast(`Konfirmasi hadir dicatat untuk "${item.title}". Pengingat diaktifkan!`, 'success');
  } else {
    showToast(`Konfirmasi kehadiran dibatalkan.`, 'info');
  }
}

function renderAgenda() {
  const list = document.getElementById('agenda-list');
  const joinedCount = state.agenda.filter(a => a.userJoined).length;
  document.getElementById('rsvp-user-count').textContent = joinedCount;

  list.innerHTML = state.agenda.map(item => `
    <div class="bg-white rounded-2xl border ${item.userJoined ? 'border-emerald-400 ring-1 ring-emerald-100' : 'border-slate-200'} p-6 shadow-sm flex flex-col justify-between gap-5 transition-all">
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2">
          <span class="px-2.5 py-1 rounded-lg border text-xs font-semibold ${getCategoryBadgeStyle(item.category)}">
            ${item.category}
          </span>
          <span class="text-xs font-semibold text-slate-500 flex items-center gap-1">
            <i data-lucide="users" class="w-3.5 h-3.5 text-emerald-600"></i> ${item.attendeesCount} Warga Hadir
          </span>
        </div>

        <h3 class="font-display font-bold text-lg text-slate-900">${item.title}</h3>

        <div class="space-y-1.5 text-xs sm:text-sm text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
          <p class="flex items-center gap-2">
            <i data-lucide="calendar" class="w-4 h-4 text-emerald-600 shrink-0"></i>
            <span><strong>Tanggal:</strong> ${item.date}</span>
          </p>
          <p class="flex items-center gap-2">
            <i data-lucide="clock" class="w-4 h-4 text-emerald-600 shrink-0"></i>
            <span><strong>Waktu:</strong> ${item.time}</span>
          </p>
          <p class="flex items-center gap-2">
            <i data-lucide="map-pin" class="w-4 h-4 text-emerald-600 shrink-0"></i>
            <span><strong>Lokasi:</strong> ${item.location}</span>
          </p>
        </div>
      </div>

      <button type="button" onclick="toggleAgendaRSVP('${item.id}')" class="w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
        item.userJoined
          ? 'bg-emerald-50 text-emerald-800 border border-emerald-300 hover:bg-emerald-100'
          : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm'
      }">
        <i data-lucide="${item.userJoined ? 'bell-ring' : 'calendar-check'}" class="w-4 h-4"></i>
        ${item.userJoined ? 'Terkonfirmasi Hadir • Pengingat Aktif' : 'Ingatkan Saya / Konfirmasi Hadir'}
      </button>
    </div>
  `).join('');

  if (window.lucide) lucide.createIcons();
}

// -----------------------------------------------------------------------
// 6. FEATURE 3: LAYANAN ADMINISTRASI SURAT ONLINE
// -----------------------------------------------------------------------
function validateNikInput(input) {
  input.value = input.value.replace(/\D/g, '').slice(0, 16);
  const helper = document.getElementById('nik-helper');
  if (input.value.length === 16) {
    helper.textContent = '✓ Format 16 digit NIK valid.';
    helper.className = 'text-xs text-emerald-600 font-medium mt-1';
  } else {
    helper.textContent = `Terisi ${input.value.length}/16 digit angka (disamarkan demi privasi).`;
    helper.className = 'text-xs text-slate-500 mt-1';
  }
}

function toggleNikVisibility() {
  const input = document.getElementById('input-nik');
  const label = document.getElementById('nik-eye-label');
  const icon = document.getElementById('nik-eye-icon');
  if (input.type === 'password') {
    input.type = 'text';
    label.textContent = 'Sembunyikan';
    icon.setAttribute('data-lucide', 'eye-off');
  } else {
    input.type = 'password';
    label.textContent = 'Tampilkan';
    icon.setAttribute('data-lucide', 'eye');
  }
  if (window.lucide) lucide.createIcons();
}

function generateReceiptNumber() {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `REG-2026-${randomNum}`;
}

function handleLetterSubmit(e) {
  e.preventDefault();
  const jenis = document.getElementById('jenis-surat').value;
  const nik = document.getElementById('input-nik').value.trim();
  const nama = document.getElementById('input-nama').value.trim();
  const wa = document.getElementById('input-wa').value.trim();
  const alamat = document.getElementById('input-alamat').value.trim();
  const keperluan = document.getElementById('input-keperluan').value.trim();

  if (nik.length !== 16) {
    showToast('NIK harus terdiri dari tepat 16 digit angka.', 'error');
    return;
  }

  const now = new Date();
  const formattedDate = now.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  }) + ', ' + now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';

  const newLetter = {
    resi: generateReceiptNumber(),
    jenis,
    nik,
    nama,
    wa,
    alamat,
    keperluan,
    status: 'Menunggu Verifikasi',
    createdAt: formattedDate
  };

  state.letters.unshift(newLetter);
  saveLetters();
  refreshAllUI();

  e.target.reset();
  document.getElementById('nik-helper').textContent = 'Wajib 16 digit angka (otomatis disamarkan demi privasi).';
  document.getElementById('nik-helper').className = 'text-xs text-slate-500 mt-1';

  showToast(`Pengajuan berhasil! Nomor Resi Anda: ${newLetter.resi}`, 'success');
  document.getElementById('input-cari-resi').value = newLetter.resi;
  switchTab('lacak');
}

// -----------------------------------------------------------------------
// 7. FEATURE 4: LACAK STATUS & PREVIEW DRAF SURAT DIGITAL
// -----------------------------------------------------------------------
function getStatusBadgeHTML(status) {
  switch (status) {
    case 'Menunggu Verifikasi':
      return `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold"><span class="w-2 h-2 rounded-full bg-amber-500"></span> Menunggu Verifikasi</span>`;
    case 'Diproses Ketua RT':
      return `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold"><span class="w-2 h-2 rounded-full bg-sky-500 animate-pulse"></span> Diproses Ketua RT</span>`;
    case 'Selesai/Siap Diambil':
      return `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold"><span class="w-2 h-2 rounded-full bg-emerald-600"></span> Selesai / Siap Diambil</span>`;
    case 'Ditolak':
      return `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold"><span class="w-2 h-2 rounded-full bg-rose-600"></span> Perlu Perbaikan / Ditolak</span>`;
    default:
      return `<span class="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">${status}</span>`;
  }
}

function renderLetterList() {
  const container = document.getElementById('letters-list-container');
  const query = (document.getElementById('input-cari-resi')?.value || '').toLowerCase().trim();

  document.getElementById('badge-lacak-count').textContent = state.letters.length;
  document.getElementById('stat-total-surat').textContent = state.letters.length;

  const filtered = state.letters.filter(item =>
    item.resi.toLowerCase().includes(query) ||
    item.nama.toLowerCase().includes(query) ||
    item.jenis.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
        <i data-lucide="file-search" class="w-10 h-10 text-slate-300 mx-auto"></i>
        <p class="font-display font-bold text-slate-700">Data pengajuan tidak ditemukan</p>
        <p class="text-xs text-slate-500">Periksa kembali nomor resi Anda atau ajukan surat baru pada menu Ajukan Surat.</p>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
    return;
  }

  container.innerHTML = filtered.map(item => `
    <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm hover:border-emerald-300 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-5">
      <div class="space-y-2.5">
        <div class="flex flex-wrap items-center gap-2.5">
          <span class="px-3 py-1 rounded-lg bg-slate-900 text-emerald-400 font-mono text-xs font-bold tracking-wider">
            ${item.resi}
          </span>
          ${getStatusBadgeHTML(item.status)}
          <span class="text-xs text-slate-400">• Diajukan: ${item.createdAt}</span>
        </div>

        <h3 class="font-display font-bold text-lg text-slate-900">${item.jenis}</h3>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 text-xs sm:text-sm text-slate-600">
          <p><span class="text-slate-400">Pemohon:</span> <strong>${item.nama}</strong></p>
          <p><span class="text-slate-400">NIK (Disamarkan):</span> <code class="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-700">${maskNIK(item.nik)}</code></p>
          <p class="sm:col-span-2"><span class="text-slate-400">Keperluan:</span> ${item.keperluan}</p>
        </div>
      </div>

      <div class="flex items-center gap-3 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100">
        <button type="button" onclick="openLetterModal('${item.resi}')" class="w-full sm:w-auto px-4 py-2.5 rounded-xl ${
          item.status === 'Selesai/Siap Diambil'
            ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
            : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
        } text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2">
          <i data-lucide="file-badge" class="w-4 h-4"></i>
          ${item.status === 'Selesai/Siap Diambil' ? 'Lihat & Cetak Surat Resmi' : 'Lihat Pratinjau Draf'}
        </button>
      </div>
    </div>
  `).join('');

  if (window.lucide) lucide.createIcons();
}

function openLetterModal(resi) {
  const letter = state.letters.find(l => l.resi === resi);
  if (!letter) return;

  document.getElementById('doc-jenis-surat').textContent = letter.jenis.toUpperCase();
  document.getElementById('doc-nomor-resi').textContent = letter.resi;
  document.getElementById('doc-nama').textContent = letter.nama;
  document.getElementById('doc-nik').textContent = maskNIK(letter.nik);
  document.getElementById('doc-alamat').textContent = letter.alamat;
  document.getElementById('doc-keperluan').textContent = letter.keperluan;

  const statusBadge = document.getElementById('doc-status-badge');
  if (letter.status === 'Selesai/Siap Diambil') {
    statusBadge.textContent = 'SAH / DISETUJUI KETUA RT 04';
    statusBadge.className = 'px-2.5 py-0.5 rounded text-xs font-bold bg-emerald-100 text-emerald-800';
  } else {
    statusBadge.textContent = `DRAF (${letter.status.toUpperCase()})`;
    statusBadge.className = 'px-2.5 py-0.5 rounded text-xs font-bold bg-amber-100 text-amber-800';
  }

  document.getElementById('doc-hash').textContent = `VERIF: ${letter.resi.replace(/-/g, '')}RT04`;
  document.getElementById('modal-letter-preview').classList.remove('hidden');
  if (window.lucide) lucide.createIcons();
}

function closeLetterModal() {
  document.getElementById('modal-letter-preview').classList.add('hidden');
}

// -----------------------------------------------------------------------
// 8. FEATURE 5: PANEL ADMIN KETUA RT / SEKRETARIS
// -----------------------------------------------------------------------
function handleAdminLogin(e) {
  e.preventDefault();
  const pin = document.getElementById('admin-pin-input').value.trim();
  if (pin === '1234') {
    state.isAdminAuthenticated = true;
    sessionStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, 'true');
    document.getElementById('admin-pin-input').value = '';
    updateAdminView();
    showToast('Berhasil masuk ke Panel Pengurus RT 04.', 'success');
  } else {
    showToast('PIN salah! Gunakan PIN simulasi: 1234', 'error');
  }
}

function handleAdminLogout() {
  state.isAdminAuthenticated = false;
  sessionStorage.removeItem(STORAGE_KEYS.ADMIN_AUTH);
  updateAdminView();
  showToast('Anda telah keluar dari Mode Pengurus RT.', 'info');
  switchTab('beranda');
}

function updateAdminView() {
  const gate = document.getElementById('admin-login-gate');
  const dashboard = document.getElementById('admin-dashboard-content');
  const lockIcon = document.getElementById('admin-lock-icon');
  const btnLabel = document.getElementById('admin-btn-label');

  if (state.isAdminAuthenticated) {
    gate.classList.add('hidden');
    dashboard.classList.remove('hidden');
    lockIcon.setAttribute('data-lucide', 'unlock');
    btnLabel.textContent = 'Dashboard Pengurus';
    renderAdminLetters();
  } else {
    gate.classList.remove('hidden');
    dashboard.classList.add('hidden');
    lockIcon.setAttribute('data-lucide', 'lock');
    btnLabel.textContent = 'Mode Pengurus RT';
  }
  if (window.lucide) lucide.createIcons();
}

function updateLetterStatus(resi, newStatus) {
  const idx = state.letters.findIndex(l => l.resi === resi);
  if (idx === -1) return;

  state.letters[idx].status = newStatus;
  saveLetters();
  refreshAllUI();
  showToast(`Status ${resi} diperbarui menjadi "${newStatus}".`, 'success');
}

function renderAdminLetters() {
  const container = document.getElementById('admin-letters-list');
  const pendingCount = state.letters.filter(l => l.status !== 'Selesai/Siap Diambil' && l.status !== 'Ditolak').length;
  document.getElementById('admin-pending-badge').textContent = `${pendingCount} Perlu Tindakan`;

  container.innerHTML = state.letters.map(item => `
    <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">${item.resi}</span>
          <span class="text-sm font-bold text-slate-900 ml-2">${item.nama}</span>
        </div>
        ${getStatusBadgeHTML(item.status)}
      </div>

      <div class="text-xs text-slate-600 space-y-1">
        <p><strong>Jenis:</strong> ${item.jenis} • <strong>NIK:</strong> <span class="font-mono">${maskNIK(item.nik)}</span></p>
        <p><strong>Keperluan:</strong> ${item.keperluan}</p>
      </div>

      <div class="pt-2 flex flex-wrap items-center gap-2">
        <button type="button" onclick="updateLetterStatus('${item.resi}', 'Diproses Ketua RT')" class="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold transition-all">
          Proses Ketua RT
        </button>
        <button type="button" onclick="updateLetterStatus('${item.resi}', 'Selesai/Siap Diambil')" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-all">
          ✓ Setujui & Selesai
        </button>
        <button type="button" onclick="updateLetterStatus('${item.resi}', 'Ditolak')" class="px-3 py-1.5 rounded-lg bg-white hover:bg-rose-50 text-rose-600 border border-rose-200 text-xs font-semibold transition-all">
          Tolak
        </button>
      </div>
    </div>
  `).join('');
}

function handleAddAnnouncement(e) {
  e.preventDefault();
  const title = document.getElementById('admin-ann-title').value.trim();
  const category = document.getElementById('admin-ann-cat').value;
  const priority = document.getElementById('admin-ann-priority').value;
  const content = document.getElementById('admin-ann-content').value.trim();

  const now = new Date();
  const dateStr = now.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  const newAnn = {
    id: 'ANN-' + Date.now(),
    title,
    category,
    priority,
    date: dateStr,
    author: 'Ketua RT 04',
    content
  };

  state.announcements.unshift(newAnn);
  saveAnnouncements();
  refreshAllUI();
  e.target.reset();

  showToast('Pengumuman baru berhasil diterbitkan ke Beranda!', 'success');
}

// -----------------------------------------------------------------------
// 9. BOOTSTRAP APPLICATION & GLOBAL BINDINGS
// -----------------------------------------------------------------------
function refreshAllUI() {
  renderAnnouncements();
  renderAgenda();
  renderLetterList();
  if (state.isAdminAuthenticated) {
    renderAdminLetters();
  }
}

// Ekspos semua fungsi event handler ke window agar atribut onclick/oninput/onsubmit selalu terbaca
window.switchTab = switchTab;
window.toggleMobileMenu = toggleMobileMenu;
window.setAnnouncementCategory = setAnnouncementCategory;
window.renderAnnouncements = renderAnnouncements;
window.toggleAgendaRSVP = toggleAgendaRSVP;
window.validateNikInput = validateNikInput;
window.toggleNikVisibility = toggleNikVisibility;
window.handleLetterSubmit = handleLetterSubmit;
window.renderLetterList = renderLetterList;
window.openLetterModal = openLetterModal;
window.closeLetterModal = closeLetterModal;
window.handleAdminLogin = handleAdminLogin;
window.handleAdminLogout = handleAdminLogout;
window.updateLetterStatus = updateLetterStatus;
window.handleAddAnnouncement = handleAddAnnouncement;
window.resetDemoData = resetDemoData;

window.addEventListener('DOMContentLoaded', () => {
  loadState();
  refreshAllUI();
  updateAdminView();
  if (window.lucide) lucide.createIcons();
});