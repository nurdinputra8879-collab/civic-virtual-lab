// ================= GLOBAL STATE VARIABLES =================
let skorHukum = 50;
let skorPublik = 50;
let skorIntegritas = 50; // FITUR 1: Indikator ke-3
let indeksKasus = 0;
let indeksMateri = 0;
let sisaLifeline = 2;

let timerDetik = 20;
let intervalTimer = null;

// ================= DATABASE MODUL MATERI =================
const DATA_MATERI = [
    {
        judul: "⚖️ 1. Independensi Yudisial & Integritas",
        isi: "Hakim wajib bebas dari pengaruh luar, baik intervensi politik, tekanan massa, maupun iming-iming materi (suap). Hal ini dijamin dalam <strong>UU No. 48 Tahun 2009 tentang Kekuasaan Kehakiman</strong> agar putusan murni demi keadilan objektif."
    },
    {
        judul: "📂 2. Peran Jaksa vs Pengacara",
        isi: "Dalam sidang pidana, <strong>Jaksa (JPU)</strong> mewakili negara untuk membuktikan kesalahan terdakwa berdasarkan alat bukti. Sebaliknya, <strong>Pengacara (Penasihat Hukum)</strong> bertugas memastikan hak-hak hukum terdakwa dilindungi selama proses peradilan."
    }
];

// ================= DATABASE KASUS + ADVOKASI + 3 TINGKAT VONIS KUSTOM =================
const DATA_KASUS = [
    {
        judul: "KASUS LEVEL 1: Gratifikasi Terselubung Pengusaha Industri",
        teks: "Sebuah pabrik tekstil besar digugat oleh warga desa karena membuang limbah beracun ke sungai. Sebelum sidang dimulai, utusan pabrik diam-diam menawarkan dana hibah riset lingkungan yang sangat besar untuk pengadilan asal hukuman diringankan. Di sisi lain, warga menuntut pabrik ditutup total.",
        pasalHint: "Pasal 12B UU No. 20 Tahun 2001 mengatur bahwa setiap gratifikasi kepada pegawai negeri atau penyelenggara negara dianggap pemberian suap apabila berhubungan dengan jabatannya.",
        
        // FITUR 3: OPINI DUA PIHAK
        jaksa: "Terdakwa terbukti melanggar baku mutu limbah. Kami menuntut denda Rp5 Miliar dan operasional pabrik dihentikan sementara sampai instalasi IPAL diperbaiki.",
        pengacara: "Pabrik menghidupi 2.000 karyawan lokal. Jika ditutup total, ekonomi daerah akan runtuh. Klien kami siap membayar kompensasi pengobatan warga.",
        
        // FITUR 2: 3 TINGKAT VONIS
        pilihan: [
            { 
                teks: "🟢 VONIS 1 (Bebas / Restorative): Menerima dana hibah riset pengadilan, pabrik bebas tuntutan hukum tertulis, wajib kompensasi warga.", 
                efekHukum: -20, efekPublik: -30, efekIntegritas: 40, // Modal naik drastis tapi melanggar hukum/publik
                feedback: "Anda menerima dana tersebut! Dana operasional Anda melimpah, namun kredibilitas hukum hancur dan publik menuduh Anda disuap!" 
            },
            { 
                teks: "🟡 VONIS 2 (Hukuman Ringan): Menolak dana, mendenda pabrik secara minimal, dan memerintahkan perbaikan limbah tanpa penutupan.", 
                efekHukum: 15, efekPublik: 10, efekIntegritas: 10,
                feedback: "Putusan kompromi yang cukup aman. Regulasi terjaga, masyarakat tidak terlalu bergejolak." 
            },
            { 
                teks: "🔴 VONIS 3 (Hukuman Maksimal): Menolak tegas dana, menjatuhkan denda maksimal Rp5 Miliar, dan membekukan izin izin pabrik.", 
                efekHukum: 25, efekPublik: 35, efekIntegritas: -20, // Integritas/Modal terkuras untuk melawan korporasi
                feedback: "Keputusan berani! Konstitusi tegak dan publik bersorak, namun Anda kehilangan dukungan modal eksternal dan dimusuhi oligarki korporasi." 
            }
        ]
    },
    {
        judul: "KASUS LEVEL 2: Kebocoran Data Negara oleh Hacker Muda",
        teks: "Seorang mahasiswa jenius berusia 19 tahun meretas situs kementerian dan membocorkan data korupsi internal pengadaan barang. Massa menganggapnya pahlawan digital, tetapi lembaga negara menuntut hukuman penjara 8 tahun atas dasar UU ITE.",
        pasalHint: "Pasal 30 dan 32 UU ITE melarang keras akses ilegal dan perusakan informasi elektronik milik orang lain/negara tanpa hak dengan alasan apa pun.",
        
        jaksa: "Tindakan ilegal peretasan mengancam keamanan siber nasional. Aturan hukum tertulis wajib ditegakkan tanpa pandang bulu demi kepastian hukum!",
        pengacara: "Klien kami bertindak sebagai Whistleblower untuk kepentingan publik demi membongkar kejahatan korupsi yang jauh lebih besar di kementerian.",
        
        pilihan: [
            { 
                teks: "🟢 VONIS 1 (Bebas Sepenuhnya): Membebaskan hacker dari segala tuntutan karena motifnya membongkar korupsi demi kepentingan publik.", 
                efekHukum: -25, efekPublik: 40, efekIntegritas: 15,
                feedback: "Publik mengelu-elukan Anda sebagai pahlawan! Namun, komunitas hukum menilai Anda merusak asas legalitas formal undang-undang." 
            },
            { 
                teks: "🟡 VONIS 2 (Hukuman Ringan/Percobaan): Menyatakan bersalah melanggar UU ITE, tetapi hanya menjatuhkan vonis 6 bulan masa percobaan tanpa kurungan penjara.", 
                efekHukum: 20, efekPublik: 20, efekIntegritas: 10,
                feedback: "Sangat bijaksana! Anda menjaga wibawa hukum tertulis sekaligus mengakui niat baik terdakwa." 
            },
            { 
                teks: "🔴 VONIS 3 (Hukuman Maksimal): Menjatuhkan hukuman 8 tahun penjara penuh sesuai bunyi pasal UU ITE demi efek jera bagi peretas lain.", 
                efekHukum: 25, efekPublik: -40, efekIntegritas: -15,
                feedback: "Hukum tertulis tegak kaku. Namun, pengadilan Anda langsung dikepung demonstrasi besar mahasiswa yang mengutuk vonis Anda!" 
            }
        ]
    }
];

// ================= CONTROLLER FUNCTIONS =================
function sembunyikanSemuaPanel() {
    document.getElementById('halaman-menu').style.display = 'none';
    document.getElementById('halaman-materi').style.display = 'none';
    document.getElementById('halaman-simulasi').style.display = 'none';
    document.getElementById('halaman-hasil').style.display = 'none';
    clearInterval(intervalTimer);
}

function kembaliKeMenu() {
    sembunyikanSemuaPanel();
    document.getElementById('halaman-menu').style.display = 'block';
}

function bukaMateri() {
    sembunyikanSemuaPanel();
    document.getElementById('halaman-materi').style.display = 'block';
    indeksMateri = 0;
    renderMateri();
}

function renderMateri() {
    const item = DATA_MATERI[indeksMateri];
    document.getElementById('isi-materi').innerHTML = `<h3>${item.judul}</h3><p>${item.isi}</p>`;
    document.getElementById('btn-next-materi').innerText = (indeksMateri === DATA_MATERI.length - 1) ? "Selesai Membaca" : "Next ➡️";
}

function navigasiMateri(arah) {
    indeksMateri += arah;
    if (indeksMateri >= DATA_MATERI.length) {
        kembaliKeMenu();
    } else if (indeksMateri < 0) {
        indeksMateri = 0;
    } else {
        renderMateri();
    }
}

// ================= SYSTEM GAMEPLAY ENGINE =================
function mulaiSimulasi() {
    skorHukum = 50;
    skorPublik = 50;
    skorIntegritas = 50;
    indeksKasus = 0;
    sisaLifeline = 2;
    
    sembunyikanSemuaPanel();
    document.getElementById('halaman-simulasi').style.display = 'block';
    document.getElementById('btn-lifeline').disabled = false;
    
    muatKasus();
}

function muatKasus() {
    // FITUR GAME OVER JIKA SALAH SATU DARI 3 METER COLLAPSE (0)
    if (skorHukum <= 0 || skorPublik <= 0 || skorIntegritas <= 0) {
        tampilkanHasilAkhir(true);
        return;
    }

    if (indeksKasus < DATA_KASUS.length) {
        const kasusAktif = DATA_KASUS[indeksKasus];
        
        document.getElementById('box-lifeline').style.display = "none";
        document.getElementById('sisa-lifeline').innerText = sisaLifeline;

        // Render Top Info
        document.getElementById('tahap-angka').innerText = `${indeksKasus + 1}/${DATA_KASUS.length}`;
        updateMeters();

        // Render Soal Kasus
        document.getElementById('judul-kasus').innerText = kasusAktif.judul;
        document.getElementById('teks-kasus').innerText = kasusAktif.teks;
        
        // FITUR 3: Render Opini Advokasi Jaksa & Pengacara
        document.getElementById('teks-jaksa').innerText = kasusAktif.jaksa;
        document.getElementById('teks-pengacara').innerText = kasusAktif.pengacara;
        
        // FITUR 2: Render 3 Pilihan Opsi Vonis Kustom
        const containerOpsi = document.getElementById('container-opsi');
        containerOpsi.innerHTML = "";
        
        kasusAktif.pilihan.forEach(opsi => {
            const btn = document.createElement('button');
            btn.className = "btn-opsi";
            btn.innerText = opsi.teks;
            btn.onclick = () => eksekusiPilihan(opsi.efekHukum, opsi.efekPublik, opsi.efekIntegritas, opsi.feedback);
            containerOpsi.appendChild(btn);
        });

        startTimer();
    } else {
        tampilkanHasilAkhir(false);
    }
}

function updateMeters() {
    skorHukum = Math.max(0, Math.min(100, skorHukum));
    skorPublik = Math.max(0, Math.min(100, skorPublik));
    skorIntegritas = Math.max(0, Math.min(100, skorIntegritas));

    document.getElementById('skor-hukum-teks').innerText = skorHukum;
    document.getElementById('skor-publik-teks').innerText = skorPublik;
    document.getElementById('skor-integritas-teks').innerText = skorIntegritas;
    
    document.getElementById('bar-hukum').style.width = `${skorHukum}%`;
    document.getElementById('bar-publik').style.width = `${skorPublik}%`;
    document.getElementById('bar-integritas').style.width = `${skorIntegritas}%`;
}

function startTimer() {
    clearInterval(intervalTimer);
    timerDetik = 20;
    document.getElementById('timer-teks').innerText = timerDetik;
    
    intervalTimer = setInterval(() => {
        timerDetik--;
        document.getElementById('timer-teks').innerText = timerDetik;
        
        if (timerDetik <= 0) {
            clearInterval(intervalTimer);
            alert("⏱️ Waktu Habis! Penundaan sidang yang berlarut merusak efisiensi. Semua indikator minus -10!");
            skorHukum -= 10;
            skorPublik -= 10;
            skorIntegritas -= 10;
            indeksKasus++;
            muatKasus();
        }
    }, 1000);
}

function gunakanLifeline() {
    if (sisaLifeline > 0) {
        sisaLifeline--;
        document.getElementById('sisa-lifeline').innerText = sisaLifeline;
        
        const kasusAktif = DATA_KASUS[indeksKasus];
        document.getElementById('teks-hint').innerText = kasusAktif.pasalHint;
        document.getElementById('box-lifeline').style.display = "block";
        
        if (sisaLifeline === 0) {
            document.getElementById('btn-lifeline').disabled = true;
        }
    }
}

function eksekusiPilihan(dfHukum, dfPublik, dfIntegritas, pesanFeedback) {
    clearInterval(intervalTimer);
    
    skorHukum += dfHukum;
    skorPublik += dfPublik;
    skorIntegritas += dfIntegritas;
    
    alert(pesanFeedback);
    
    indeksKasus++;
    muatKasus();
}

// ================= RESULTS & GAME OVER REPORT =================
function tampilkanHasilAkhir(isGameOver) {
    sembunyikanSemuaPanel();
    document.getElementById('halaman-hasil').style.display = 'block';
    
    const judulHasil = document.getElementById('judul-hasil');
    const predikat = document.getElementById('predikat');
    const evaluasiTeks = document.getElementById('evaluasi-teks');
    
    document.getElementById('akhir-hukum').innerText = skorHukum;
    document.getElementById('akhir-publik').innerText = skorPublik;
    document.getElementById('akhir-integritas').innerText = skorIntegritas;
    
    if (isGameOver) {
        judulHasil.innerText = "❌ SIDANG GAGAL / GAME OVER";
        judulHasil.style.color = "#ef4444";
        predikat.innerText = "Predikat: Dicopot Dewan Pengawas Yudisial";
        evaluasiTeks.innerText = "Salah satu bar meter Anda menyentuh angka 0. Anda mungkin terlalu korup, memicu demonstrasi anarkis warga, atau menciptakan kekosongan kepastian hukum formal negara.";
    } else {
        judulHasil.innerText = "⚡ Evaluasi Yudisial Selesai";
        judulHasil.style.color = "#34d399";
        
        let totalSkor = skorHukum + skorPublik + skorIntegritas;
        
        if (totalSkor >= 200 && skorIntegritas >= 60) {
            predikat.innerText = "🏆 Negarawan Agung Berintegritas Tinggi";
            evaluasiTeks.innerText = "Luar biasa! Anda sukses menjaga marwah hukum, dicintai rakyat, dan menolak keras segala bentuk intervensi maupun gratifikasi. Contoh nyata penegak hukum teladan!";
        } else if (skorIntegritas > 70 && skorPublik < 40) {
            predikat.innerText = "👨‍⚖️ Hakim Kaku Anti-Sosial";
            evaluasiTeks.innerText = "Anda sangat jujur dan bersih dari suap, namun keputusan Anda dinilai terlalu kaku dan abai terhadap sosiologi serta penderitaan nyata di masyarakat bawah.";
        } else if (skorIntegritas < 40) {
            predikat.innerText = "💰 Hakim Transaksional / Pragmatis";
            evaluasiTeks.innerText = "Meskipun pengadilan Anda punya modal operasional yang besar, reputasi moral Anda hancur karena sering berkompromi dengan pelanggaran aturan demi keuntungan sepihak.";
        } else {
            predikat.innerText = "📋 Hakim Madya Standard";
            evaluasiTeks.innerText = "Kombinasi nilai Anda cukup seimbang. Putusan Anda cari aman namun berhasil menjaga sistem peradilan agar tidak berujung pada kekacauan makro.";
        }
    }
}