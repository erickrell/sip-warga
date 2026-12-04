const STORAGE_KEYS = {
    PENGUMUMAN: 'sip_rt50_pengumuman',
    AGENDA: 'sip_rt50_agenda',
    SURAT: 'sip_rt50_surat',
    ADMIN_AUTH: 'sip_rt50_admin_auth'
};

const initialPengumuman = [
    {
        id: 1,
        judul: 'Kerja Bakti Pembersihan Saluran Air Lingkungan RT 50',
        kategori: 'Kerja Bakti',
        isi: 'Diharapkan seluruh warga RT 50 / RW 10 hadir pada hari Minggu pukul 07.00 WIB membawa peralatan kebersihan masing-masing.',
        penting: true,
        tanggal: '04 Des 2026'
    },
    {
        id: 2,
        judul: 'Jadwal Penyaluran Bantuan Pangan Warga',
        kategori: 'Bantuan Sosial',
        isi: 'Penyaluran bantuan beras bertempat di Balai Warga RT 50 dengan membawa fotokopi KK dan KTP asli untuk verifikasi.',
        penting: true,
        tanggal: '03 Des 2026'
    },
    {
        id: 3,
        judul: 'Pelayanan Posyandu Balita & Lansia RW 10',
        kategori: 'Posyandu',
        isi: 'Pemeriksaan kesehatan rutin, penimbangan balita, dan pemberian vitamin dilaksanakan mulai pukul 08.30 WIB.',
        penting: false,
        tanggal: '01 Des 2026'
    }
];

const initialAgenda = [
    {
        id: 1,
        nama: 'Rapat Koordinasi Keamanan Siskamling RT 50',
        waktu: 'Minggu, 06 Des 2026 • 19.30 WIB',
        lokasi: 'Pos Kamling Utama RT 50 / RW 10',
        hadir: 24
    },
    {
        id: 2,
        nama: 'Senam Sehat & Gotong Royong Wilayah RW 10',
        waktu: 'Minggu, 13 Des 2026 • 06.30 WIB',
        lokasi: 'Lapangan Serbaguna RT 50',
        hadir: 38
    }
];

const initialSurat = [
    {
        resi: 'REG-2026-5010',
        nama: 'Ahmad Fauzi',
        nikMasked: '1671********0050',
        wa: '081234567890',
        jenis: 'Surat Keterangan Domisili',
        keperluan: 'Persyaratan administrasi melamar pekerjaan',
        status: 'Selesai'
    }
];

let state = {
    pengumuman: JSON.parse(localStorage.getItem(STORAGE_KEYS.PENGUMUMAN)) || initialPengumuman,
    agenda: JSON.parse(localStorage.getItem(STORAGE_KEYS.AGENDA)) || initialAgenda,
    surat: JSON.parse(localStorage.getItem(STORAGE_KEYS.SURAT)) || initialSurat,
    isAdminAuthenticated: sessionStorage.getItem(STORAGE_KEYS.ADMIN_AUTH) === 'true'
};

function saveState() {
    localStorage.setItem(STORAGE_KEYS.PENGUMUMAN, JSON.stringify(state.pengumuman));
    localStorage.setItem(STORAGE_KEYS.AGENDA, JSON.stringify(state.agenda));
    localStorage.setItem(STORAGE_KEYS.SURAT, JSON.stringify(state.surat));
    updateStats();
}

function updateStats() {
    document.getElementById('stat-pengumuman').innerText = `${state.pengumuman.length} Informasi`;
    document.getElementById('stat-agenda').innerText = `${state.agenda.length} Kegiatan`;
    document.getElementById('stat-surat').innerText = `${state.surat.length} Permohonan`;
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const colors = {
        success: 'bg-emerald-800 text-white',
        error: 'bg-rose-600 text-white',
        info: 'bg-slate-800 text-white'
    };
    const toast = document.createElement('div');
    toast.className = `${colors[type] || colors.info} px-4 py-3 rounded-xl shadow-lg text-sm font-medium transition-all`;
    toast.innerText = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
}

function switchTab(tabName) {
    document.querySelectorAll('.tab-pane').forEach(el => el.classList.add('hidden'));
    document.getElementById(`tab-${tabName}`).classList.remove('hidden');

    document.querySelectorAll('.nav-btn').forEach(btn => {
        if (btn.id !== 'nav-admin') {
            btn.classList.remove('bg-white', 'text-emerald-800', 'shadow-sm');
            btn.classList.add('text-emerald-100');
        }
    });

    const activeBtn = document.getElementById(`nav-${tabName}`);
    if (activeBtn && tabName !== 'admin') {
        activeBtn.classList.remove('text-emerald-100');
        activeBtn.classList.add('bg-white', 'text-emerald-800', 'shadow-sm');
    }

    if (tabName === 'admin') {
        updateAdminView();
    }
    lucide.createIcons();
}

function renderPengumuman() {
    const keyword = document.getElementById('search-pengumuman').value.toLowerCase();
    const kategori = document.getElementById('filter-kategori').value;

    const filtered = state.pengumuman.filter(item => {
        const matchKat = kategori === 'Semua' || item.kategori === kategori;
        const matchKey = item.judul.toLowerCase().includes(keyword) || item.isi.toLowerCase().includes(keyword);
        return matchKat && matchKey;
    });

    const container = document.getElementById('list-pengumuman');
    if (!filtered.length) {
        container.innerHTML = `<div class="p-6 text-center text-sm text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-300">Tidak ada pengumuman yang sesuai dengan pencarian.</div>`;
        return;
    }

    container.innerHTML = filtered.map(item => `
        <article class="p-4 rounded-xl border ${item.penting ? 'bg-rose-50/60 border-rose-200' : 'bg-slate-50 border-slate-200'} transition hover:shadow-sm">
            <div class="flex flex-wrap items-center gap-2 mb-2">
                ${item.penting ? '<span class="px-2.5 py-0.5 text-[11px] font-bold bg-rose-600 text-white rounded-full">PENTING</span>' : ''}
                <span class="px-2.5 py-0.5 text-[11px] font-semibold bg-emerald-100 text-emerald-800 rounded-full">${item.kategori}</span>
                <span class="text-xs text-slate-400 ml-auto">${item.tanggal}</span>
            </div>
            <h3 class="font-bold text-slate-800 text-base mb-1">${item.judul}</h3>
            <p class="text-sm text-slate-600 leading-relaxed">${item.isi}</p>
        </article>
    `).join('');
}

function renderAgenda() {
    const container = document.getElementById('list-agenda');
    container.innerHTML = state.agenda.map(item => `
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
            <h3 class="font-bold text-slate-800 text-sm leading-snug">${item.nama}</h3>
            <div class="text-xs text-slate-600 space-y-1">
                <p class="flex items-center gap-1.5"><i data-lucide="clock" class="w-3.5 h-3.5 text-teal-600"></i> ${item.waktu}</p>
                <p class="flex items-center gap-1.5"><i data-lucide="map-pin" class="w-3.5 h-3.5 text-teal-600"></i> ${item.lokasi}</p>
            </div>
            <div class="pt-2 border-t border-slate-200 flex items-center justify-between">
                <span class="text-xs font-semibold text-emerald-700">${item.hadir} warga hadir</span>
                <button type="button" onclick="konfirmasiHadir(${item.id})" class="bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition">
                    Konfirmasi Hadir
                </button>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

function konfirmasiHadir(id) {
    const agenda = state.agenda.find(a => a.id === id);
    if (agenda) {
        agenda.hadir += 1;
        saveState();
        renderAgenda();
        showToast('Kehadiran Anda pada agenda RT 50 telah tercatat.', 'success');
    }
}

function handleSuratSubmit(e) {
    e.preventDefault();
    const nik = document.getElementById('input-nik').value.trim();
    const nikMasked = nik.substring(0, 4) + '********' + nik.substring(12, 16);
    const resi = 'REG-2026-' + Math.floor(1000 + Math.random() * 9000);

    const newSurat = {
        resi,
        nama: document.getElementById('input-nama').value.trim(),
        nikMasked,
        wa: document.getElementById('input-wa').value.trim(),
        jenis: document.getElementById('input-jenis').value,
        keperluan: document.getElementById('input-keperluan').value.trim(),
        status: 'Menunggu Verifikasi'
    };

    state.surat.unshift(newSurat);
    saveState();
    renderAdminSurat();

    const box = document.getElementById('box-hasil-resi');
    box.classList.remove('hidden');
    box.innerHTML = `
        <p class="font-bold text-sm mb-1">Permohonan Surat Berhasil Dikirim ke Ketua RT 50!</p>
        <p class="text-xs">Kode Resi Anda: <span class="font-mono font-bold text-base bg-white px-2 py-0.5 rounded border border-emerald-300">${resi}</span></p>
        <p class="text-xs mt-1 text-emerald-800">NIK tersimpan aman (${nikMasked}). Simpan kode resi ini untuk melacak atau mencetak surat.</p>
    `;
    e.target.reset();
    showToast(`Permohonan terkirim! Kode Resi: ${resi}`, 'success');
}

function handleLacakSurat() {
    const resi = document.getElementById('input-cari-resi').value.trim().toUpperCase();
    const container = document.getElementById('hasil-lacak-container');
    container.classList.remove('hidden');

    const surat = state.surat.find(s => s.resi === resi);
    if (!surat) {
        container.innerHTML = `<div class="p-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-sm">Kode resi <strong>${resi || '-'}</strong> tidak ditemukan dalam database RT 50 / RW 10.</div>`;
        return;
    }

    const badgeColor = surat.status === 'Selesai'
        ? 'bg-emerald-100 text-emerald-800'
        : surat.status === 'Ditolak'
            ? 'bg-rose-100 text-rose-800'
            : 'bg-amber-100 text-amber-800';

    container.innerHTML = `
        <div class="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="font-mono font-bold text-sm text-emerald-800">${surat.resi}</span>
                <span class="px-3 py-1 rounded-full text-xs font-bold ${badgeColor}">${surat.status}</span>
            </div>
            <div>
                <h3 class="font-bold text-slate-800">${surat.jenis}</h3>
                <p class="text-xs text-slate-600 mt-1">Pemohon: <strong>${surat.nama}</strong> (${surat.nikMasked})</p>
                <p class="text-xs text-slate-600">Keperluan: ${surat.keperluan}</p>
            </div>
            <button type="button" onclick="bukaModalSurat('${surat.resi}')" class="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold px-4 py-2 rounded-xl transition inline-flex items-center gap-2">
                <i data-lucide="file-text" class="w-4 h-4"></i> Pratinjau & Cetak Draf Surat Resmi
            </button>
        </div>
    `;
    lucide.createIcons();
}

function bukaModalSurat(resi) {
    const surat = state.surat.find(s => s.resi === resi);
    if (!surat) return;

    document.getElementById('cetak-judul').innerText = surat.jenis.toUpperCase();
    document.getElementById('cetak-resi').innerText = surat.resi;
    document.getElementById('cetak-nama').innerText = surat.nama;
    document.getElementById('cetak-nik').innerText = surat.nikMasked;
    document.getElementById('cetak-keperluan').innerText = surat.keperluan;
    document.getElementById('cetak-status').innerText = surat.status;
    document.getElementById('cetak-qr').innerText = `SIG-RT50-${surat.resi}`;
    document.getElementById('cetak-tanggal').innerText = new Date().toLocaleDateString('id-ID', {
        day: 'numeric', month: 'long', year: 'numeric'
    });

    const modal = document.getElementById('modal-surat');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    lucide.createIcons();
}

function tutupModalSurat() {
    const modal = document.getElementById('modal-surat');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function handleAdminLogin(e) {
    e.preventDefault();
    const pin = document.getElementById('admin-pin-input').value.trim();
    if (pin === '1234') {
        state.isAdminAuthenticated = true;
        sessionStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, 'true');
        document.getElementById('admin-pin-input').value = '';
        updateAdminView();
        showToast('Berhasil masuk ke Panel Pengurus RT 50 (Bapak Jaya Kelana).', 'success');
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
    const loginBox = document.getElementById('admin-login-box');
    const dashBox = document.getElementById('admin-dashboard-box');
    if (state.isAdminAuthenticated) {
        loginBox.classList.add('hidden');
        dashBox.classList.remove('hidden');
        renderAdminSurat();
    } else {
        loginBox.classList.remove('hidden');
        dashBox.classList.add('hidden');
    }
}

function handleTambahPengumuman(e) {
    e.preventDefault();
    const newInfo = {
        id: Date.now(),
        judul: document.getElementById('admin-judul-info').value.trim(),
        kategori: document.getElementById('admin-kategori-info').value,
        isi: document.getElementById('admin-isi-info').value.trim(),
        penting: document.getElementById('admin-penting-info').checked,
        tanggal: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
    };

    state.pengumuman.unshift(newInfo);
    saveState();
    renderPengumuman();
    e.target.reset();
    showToast('Pengumuman baru RT 50 berhasil diterbitkan!', 'success');
}

function renderAdminSurat() {
    const container = document.getElementById('admin-list-surat');
    container.innerHTML = state.surat.map(s => `
        <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2 text-xs">
            <div class="flex justify-between items-center">
                <span class="font-mono font-bold text-emerald-800">${s.resi}</span>
                <span class="font-semibold px-2 py-0.5 rounded bg-white border border-slate-200">${s.status}</span>
            </div>
            <p class="font-bold text-slate-800 text-sm">${s.nama} <span class="font-normal text-slate-500">(${s.nikMasked})</span></p>
            <p class="text-slate-600">${s.jenis} • WA: ${s.wa}</p>
            <p class="text-slate-500 italic">"${s.keperluan}"</p>
            <div class="pt-2 flex gap-2">
                <button type="button" onclick="ubahStatusSurat('${s.resi}', 'Selesai')" class="bg-emerald-700 hover:bg-emerald-800 text-white px-3 py-1.5 rounded-lg font-semibold transition">
                    Setujui (Selesai)
                </button>
                <button type="button" onclick="ubahStatusSurat('${s.resi}', 'Ditolak')" class="bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 rounded-lg font-semibold transition">
                    Tolak
                </button>
            </div>
        </div>
    `).join('');
}

function ubahStatusSurat(resi, statusBaru) {
    const surat = state.surat.find(s => s.resi === resi);
    if (surat) {
        surat.status = statusBaru;
        saveState();
        renderAdminSurat();
        showToast(`Status ${resi} diperbarui menjadi ${statusBaru}.`, 'info');
    }
}

// Inisialisasi saat halaman pertama kali dibuka
renderPengumuman();
renderAgenda();
updateStats();
lucide.createIcons();
