const defaultPengumuman = [
    { id: 1, judul: 'Kerja Bakti Pembersihan Saluran Air', kategori: 'Kerja Bakti', isi: 'Diharapkan seluruh warga hadir Minggu pukul 07.00 WIB membawa peralatan kebersihan.', penting: true, tanggal: '04/12/2026' },
    { id: 2, judul: 'Jadwal Penyaluran Bantuan Pangan', kategori: 'Bantuan Sosial', isi: 'Penyaluran beras 10kg di Balai Warga RT 04 dengan membawa fotokopi KK dan KTP asli.', penting: true, tanggal: '03/12/2026' },
    { id: 3, judul: 'Jadwal Posyandu Balita & Lansia', kategori: 'Posyandu', isi: 'Pemeriksaan rutin dan pemberian vitamin dilaksanakan di Posyandu Melati.', penting: false, tanggal: '01/12/2026' }
];

const defaultAgenda = [
    { id: 1, nama: 'Rapat Koordinasi Keamanan Siskamling', waktu: 'Minggu, 06 Des 2026 - 19.30 WIB', lokasi: 'Pos Kamling Utama RT 04', hadir: 18 },
    { id: 2, nama: 'Senam Sehat & Kerja Bakti Lingkungan', waktu: 'Minggu, 13 Des 2026 - 06.30 WIB', lokasi: 'Lapangan Voli RT 04', hadir: 32 }
];

const defaultSurat = [
    { resi: 'REG-2026-1001', nama: 'Ahmad Fauzi', nikMasked: '1671********0004', wa: '081234567890', jenis: 'Surat Keterangan Domisili', keperluan: 'Persyaratan administrasi pekerjaan', status: 'Selesai' }
];

let dataPengumuman = JSON.parse(localStorage.getItem('sip_pengumuman')) || defaultPengumuman;
let dataAgenda = JSON.parse(localStorage.getItem('sip_agenda')) || defaultAgenda;
let dataSurat = JSON.parse(localStorage.getItem('sip_surat')) || defaultSurat;

function simpanData() {
    localStorage.setItem('sip_pengumuman', JSON.stringify(dataPengumuman));
    localStorage.setItem('sip_agenda', JSON.stringify(dataAgenda));
    localStorage.setItem('sip_surat', JSON.stringify(dataSurat));
}

function showTab(tabName, btn) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(el => el.classList.remove('active'));
    document.getElementById('tab-' + tabName).classList.add('active');
    if (btn) btn.classList.add('active');
}

function renderPengumuman() {
    const q = document.getElementById('searchInput').value.toLowerCase();
    const kat = document.getElementById('kategoriFilter').value;
    const hasil = dataPengumuman.filter(item => {
        const cocokKat = kat === 'Semua' || item.kategori === kat;
        const cocokTeks = item.judul.toLowerCase().includes(q) || item.isi.toLowerCase().includes(q);
        return cocokKat && cocokTeks;
    });

    document.getElementById('listPengumuman').innerHTML = hasil.length ? hasil.map(item => `
        <div class="card ${item.penting ? 'penting' : ''}">
            <div>
                ${item.penting ? '<span class="badge badge-penting">PENTING</span>' : ''}
                <span class="badge">${item.kategori}</span>
            </div>
            <h3>${item.judul}</h3>
            <p>${item.isi}</p>
            <small>Diterbitkan: ${item.tanggal}</small>
        </div>
    `).join('') : '<p>Tidak ada pengumuman yang sesuai.</p>';
}

function renderAgenda() {
    document.getElementById('listAgenda').innerHTML = dataAgenda.map(item => `
        <div class="card">
            <h3>${item.nama}</h3>
            <p><strong>Waktu:</strong> ${item.waktu}</p>
            <p><strong>Lokasi:</strong> ${item.lokasi}</p>
            <p><strong>Warga Terkonfirmasi Hadir:</strong> ${item.hadir} orang</p>
            <button type="button" class="btn-primary btn-sm" onclick="konfirmasiHadir(${item.id})">Konfirmasi Hadir</button>
        </div>
    `).join('');
}

function konfirmasiHadir(id) {
    const item = dataAgenda.find(a => a.id === id);
    if (item) {
        item.hadir += 1;
        simpanData();
        renderAgenda();
        alert('Terima kasih! Kehadiran Anda telah tercatat.');
    }
}

function submitSurat(e) {
    e.preventDefault();
    const nik = document.getElementById('nikPemohon').value;
    const nikMasked = nik.substring(0, 4) + '********' + nik.substring(12, 16);
    const resi = 'REG-2026-' + Math.floor(1000 + Math.random() * 9000);

    const suratBaru = {
        resi,
        nama: document.getElementById('namaPemohon').value,
        nikMasked,
        wa: document.getElementById('waPemohon').value,
        jenis: document.getElementById('jenisSurat').value,
        keperluan: document.getElementById('keperluanSurat').value,
        status: 'Menunggu Verifikasi'
    };

    dataSurat.unshift(suratBaru);
    simpanData();
    renderAdminSurat();

    const box = document.getElementById('hasilPengajuan');
    box.classList.remove('hidden');
    box.innerHTML = `
        <strong>Permohonan Berhasil Dikirim!</strong><br>
        Kode Resi Anda: <strong>${resi}</strong> (NIK tersimpan aman: ${nikMasked})<br>
        Silakan salin kode resi ini untuk melacak atau mencetak draf surat di menu <strong>Lacak & Cetak Surat</strong>.
    `;
    e.target.reset();
}

function lacakSurat() {
    const resi = document.getElementById('inputResi').value.trim().toUpperCase();
    const surat = dataSurat.find(s => s.resi === resi);
    const box = document.getElementById('hasilLacak');
    box.classList.remove('hidden');

    if (!surat) {
        box.innerHTML = '<p style="color:#dc2626">Kode resi tidak ditemukan. Periksa kembali kode Anda.</p>';
        return;
    }

    box.innerHTML = `
        <div class="card">
            <h3>${surat.jenis} (${surat.resi})</h3>
            <p><strong>Pemohon:</strong> ${surat.nama} (${surat.nikMasked})</p>
            <p><strong>Status Saat Ini:</strong> <span class="badge">${surat.status}</span></p>
            <button type="button" class="btn-primary btn-sm" onclick="bukaModalSurat('${surat.resi}')">
                Pratinjau & Cetak Draf Surat
            </button>
        </div>
    `;
}

function bukaModalSurat(resi) {
    const surat = dataSurat.find(s => s.resi === resi);
    if (!surat) return;
    document.getElementById('cetakJudulSurat').innerText = surat.jenis.toUpperCase();
    document.getElementById('cetakNomorResi').innerText = surat.resi;
    document.getElementById('cetakNama').innerText = surat.nama;
    document.getElementById('cetakNik').innerText = surat.nikMasked;
    document.getElementById('cetakKeperluan').innerText = surat.keperluan;
    document.getElementById('cetakStatus').innerText = surat.status;
    document.getElementById('cetakQrCode').innerText = 'SIG-' + surat.resi;
    document.getElementById('cetakTanggal').innerText = new Date().toLocaleDateString('id-ID');
    document.getElementById('modalSurat').classList.remove('hidden');
}

function tutupModal() {
    document.getElementById('modalSurat').classList.add('hidden');
}

function loginAdmin(e) {
    e.preventDefault();
    const pin = document.getElementById('adminPin').value;
    if (pin === '1234') {
        document.getElementById('adminLoginBox').classList.add('hidden');
        document.getElementById('adminDashboard').classList.remove('hidden');
        renderAdminSurat();
    } else {
        alert('PIN salah! Gunakan PIN default: 1234');
    }
}

function logoutAdmin() {
    document.getElementById('adminDashboard').classList.add('hidden');
    document.getElementById('adminLoginBox').classList.remove('hidden');
    document.getElementById('adminPin').value = '';
}

function tambahPengumuman(e) {
    e.preventDefault();
    dataPengumuman.unshift({
        id: Date.now(),
        judul: document.getElementById('judulBaru').value,
        kategori: document.getElementById('kategoriBaru').value,
        isi: document.getElementById('isiBaru').value,
        penting: document.getElementById('pentingBaru').checked,
        tanggal: new Date().toLocaleDateString('id-ID')
    });
    simpanData();
    renderPengumuman();
    e.target.reset();
    alert('Pengumuman baru berhasil diterbitkan ke halaman utama!');
}

function renderAdminSurat() {
    document.getElementById('adminListSurat').innerHTML = dataSurat.map(s => `
        <div class="card">
            <strong>${s.resi}</strong> - ${s.nama} (${s.nikMasked})<br>
            <small>${s.jenis} | WA: ${s.wa}</small>
            <p>Keperluan: ${s.keperluan}</p>
            <p>Status: <strong>${s.status}</strong></p>
            <button type="button" class="btn-primary btn-sm" onclick="ubahStatusSurat('${s.resi}', 'Selesai')">Setujui (Selesai)</button>
            <button type="button" class="btn-danger btn-sm" onclick="ubahStatusSurat('${s.resi}', 'Ditolak')">Tolak</button>
        </div>
    `).join('');
}

function ubahStatusSurat(resi, statusBaru) {
    const surat = dataSurat.find(s => s.resi === resi);
    if (surat) {
        surat.status = statusBaru;
        simpanData();
        renderAdminSurat();
    }
}

renderPengumuman();
renderAgenda();
