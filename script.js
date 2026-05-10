// Global Variables
let progressData = JSON.parse(localStorage.getItem('pkwuProgress')) || {
    semester1: 0,
    semester2: 0,
    quiz: 0,
    completedSections: [],
    lastReadSectionId: null // Tambahkan properti ini
};

// Data Default untuk Materi dan Kuis
const defaultMateri = {
    sem1_1: { 
        title: "Semester 1 - Bab 1: Wirausaha", 
        videoId: "e8UND0KopBQ",
        content: "A. Memahami Wirausaha\n\n1. Memahami Konsep Wirausaha\nKewirausahaan atau entrepreneurship adalah proses mengidentifikasi, mengembangkan, dan membawa visi ke dalam kehidupan. Visi tersebut bisa berupa ide inovatif, peluang, atau cara yang lebih baik dalam menjalankan sesuatu.\n\nPengertian Menurut Para Ahli:\n- Richard Cantillon (1755): Menitikberatkan pada peran wirausaha sebagai pengambil risiko (risk-taker). Wirausaha adalah seseorang yang membeli barang pada harga tertentu saat ini untuk dijual kembali di masa depan dengan harga yang tidak pasti.\n- Joseph Schumpeter (1934): Mendefinisikan wirausaha sebagai inovator. Wirausaha tidak selalu harus penemu (inventor), tetapi orang yang mampu mengombinasikan sumber daya secara baru (Creative Destruction).\n- Peter F. Drucker: Kewirausahaan adalah kemampuan untuk menciptakan sesuatu yang baru dan berbeda (ability to create the new and different).\n- Jean-Baptiste Say (1800): Wirausaha adalah agen yang menyatukan semua alat produksi dan menemukan nilai dari produk tersebut.\n\n2. Tujuan Kewirausahaan\n- Meningkatkan Jumlah Wirausaha Berkualitas: Membentuk ekosistem di mana individu mampu menciptakan lapangan kerja bagi dirinya dan orang lain.\n- Mewujudkan Kesejahteraan Masyarakat: Dengan adanya usaha, siklus ekonomi berputar, daya beli meningkat, dan kemiskinan berkurang.\n- Membudayakan Semangat Inovasi: Mengajak masyarakat untuk berpikir kritis dan solutif terhadap masalah di sekitarnya.\n- Menghasilkan Kemajuan Bangsa: Wirausaha adalah tulang punggung ekonomi nasional (UMKM berkontribusi besar pada PDB).\n\n3. Manfaat Kewirausahaan\n- Bagi Diri Sendiri: Melatih kemandirian, mengasah kreativitas, dan potensi mendapatkan penghasilan tanpa batas (financial freedom).\n- Bagi Orang Lain: Menciptakan lapangan pekerjaan, mengurangi tingkat pengangguran nasional.\n- Bagi Pembangunan: Meningkatkan pendapatan per kapita dan penerimaan pajak negara untuk pembangunan infrastruktur.\n\n4. Konsep Sikap dan Perilaku Wirausaha\nSikap adalah respon internal, sedangkan perilaku adalah tindakan nyata. Konsep ini mencakup:\n- Disiplin: Ketepatan komitmen terhadap tugas dan waktu.\n- Mandiri: Tidak menggantungkan keputusan pada orang lain.\n- Realistis: Mampu menggunakan fakta sebagai dasar pengambilan keputusan.\n- Pantang Menyerah: Melihat kegagalan sebagai batu loncatan.\n\n5. Karakteristik Wirausaha (Analisis 10D William Bygrave)\n- Dream: Memiliki visi masa depan yang jelas.\n- Decisiveness: Cepat dan tegas dalam mengambil keputusan.\n- Doers: Melaksanakan keputusan sesegera mungkin.\n- Determination: Melaksanakan kegiatan dengan penuh perhatian.\n- Dedication: Pengabdian total terhadap bisnis.\n- Devotion: Mencintai pekerjaan bisnisnya.\n- Details: Memperhatikan faktor terkecil secara kritis.\n- Destiny: Bertanggung jawab atas nasibnya sendiri.\n- Dollars: Keuntungan bukan hanya tujuan, tapi ukuran kesuksesan.\n- Distribute: Bersedia mendistribusikan kepemilikan bisnisnya kepada orang kepercayaan.\n\n6. Sikap yang Harus Diwaspadai/Dihindari\n- Over-Confidence: Merasa terlalu pintar sehingga mengabaikan riset pasar.\n- Kurang Integritas: Tidak jujur pada konsumen atau supplier.\n- Mentalitas 'Get Rich Quick': Ingin cepat kaya tanpa melalui proses dan kerja keras.\n- Statis: Menolak perubahan teknologi (digitalisasi).\n\n7. Keberhasilan dan Kegagalan Wirausaha\nFaktor Keberhasilan: Kepemimpinan yang kuat, manajemen keuangan yang ketat, inovasi berkelanjutan, dan pelayanan pelanggan yang prima.\nFaktor Kegagalan: Kurang pengalaman manajerial, lokasi yang tidak strategis, pengendalian kredit yang lemah, serta perencanaan yang kurang matang." 
    },
    sem1_2: { 
        title: "Semester 1 - Bab 2: Peluang Usaha", 
        videoId: "l866OjQ-TcE",
        content: "A. Pengertian Peluang Usaha\nPeluang usaha terdiri dari kata 'Peluang' (kesempatan) dan 'Usaha' (upaya mencapai tujuan). Secara mendalam, peluang usaha adalah gagasan investasi atau usulan usaha yang menarik serta memberi kemungkinan untuk memberikan hasil bagi seseorang yang berani mengambil risiko. Peluang ini harus memiliki nilai jual, bukan sekadar ambisi.\n\nB. Jenis-jenis Usaha\n1. Berdasarkan Lapangan Usaha:\n- Usaha Ekstraktif: Mengambil langsung dari alam (pertambangan, perikanan laut).\n- Usaha Agraris: Mengolah alam (pertanian, peternakan).\n- Usaha Industri/Manufaktur: Mengolah bahan mentah menjadi barang setengah jadi atau jadi (pabrik tekstil, makanan kaleng).\n- Usaha Perdagangan: Penyaluran barang dari produsen ke konsumen.\n- Usaha Jasa: Pelayanan keahlian (edukasi, transportasi, kesehatan).\n\nC. Analisis Peluang Usaha\nAnalisis ini bertujuan untuk meminimalkan risiko dan memaksimalkan laba. Langkahnya meliputi:\n- Studi Kelayakan Pasar: Mengetahui seberapa besar permintaan produk.\n- Studi Kelayakan Teknis: Mengetahui ketersediaan bahan baku dan teknologi.\n- Studi Kelayakan Finansial: Menghitung modal vs potensi laba (ROI).\n\nD. Metode Analisis Peluang Usaha\n1. Metode SWOT (Comprehensive Analysis):\n- Strengths (Kekuatan): Keunggulan internal (misal: brand kuat, biaya produksi rendah).\n- Weaknesses (Kelemahan): Keterbatasan internal (misal: mesin tua, kurang modal).\n- Opportunities (Peluang): Faktor eksternal yang menguntungkan (misal: tren pasar, kebijakan pemerintah).\n- Threats (Ancaman): Hambatan eksternal (misal: munculnya pesaing kuat, inflasi).\n\n2. Metode Mind Mapping:\nTeknik grafis yang kuat untuk menyediakan kunci universal guna membuka potensi otak. Dalam peluang usaha, mind mapping digunakan untuk memetakan ide turunan, strategi pemasaran, dan alur operasional dalam satu bagan visual yang saling terhubung.\n\n3. Metode 5W1H:\n- What: Produk apa yang akan dijual?\n- Who: Siapa target pasarnya (segmen)?\n- When: Kapan usaha dimulai dan kapan momentum yang tepat?\n- Where: Di mana lokasi strategisnya?\n- Why: Mengapa orang harus membeli produk ini dibanding produk pesaing?\n- How: Bagaimana proses produksi dan pemasarannya?"
    },
    sem1_3: { 
        title: "Semester 1 - Bab 3: Konsep Desain dan Kemasan Produk Barang/Jasa", 
        videoId: "6flMAd1CZnc",
        content: "A. Konsep Desain atau Prototype Produk\nDesain produk adalah proses menciptakan produk baru yang akan dijual oleh perusahaan kepada pelanggannya. Prototipe merupakan implementasi dari strategi desain. Prototipe bukan sekadar pajangan, melainkan alat uji.\n- Prototipe Analitis: Versi matematis atau simulasi dari produk.\n- Prototipe Fisik: Benda nyata yang dibuat untuk menyentuh dan melihat fungsi sebenarnya.\n\nB. Tujuan dan Fungsi Desain serta Kemasan Produk\n1. Fungsi Protektif:\n- Mencegah kerusakan akibat benturan fisik.\n- Melindungi dari kontaminasi bakteri atau zat kimia (terutama makanan).\n- Melindungi dari pengaruh iklim (panas, kelembaban, cahaya).\n\n2. Fungsi Promosional:\n- Self Service: Kemasan harus mampu 'menjual' dirinya sendiri di rak supermarket.\n- Consumer Offluence: Konsumen bersedia membayar lebih untuk kemasan yang bergengsi dan praktis.\n- Company and Brand Image: Kemasan adalah wajah dari identitas perusahaan.\n- Innovation Opportunity: Desain unik dapat menciptakan segmen pasar baru.\n\nC. Jenis, Bahan, serta Bentuk Desain dan Kemasan\n1. Jenis Berdasarkan Struktur Isi:\n- Kemasan Primer: Langsung bersentuhan (misal: botol susu).\n- Kemasan Sekunder: Pelindung kelompok kemasan primer (misal: kotak karton botol susu).\n- Kemasan Tersier: Digunakan untuk penyimpanan dan pengiriman (misal: container).\n\n2. Bahan Kemasan:\n- Plastik (Flexible & Rigit), Kertas (Ekonomis & Eco-friendly), Logam/Aluminium (Kekuatan tinggi), Gelas (Inert & Mewah), Kayu (Sifat kaku).\n\n3. Bentuk Desain:\nMemperhatikan aspek Ergonomi (kenyamanan penggunaan) dan Estetika (keindahan visual).\n\nD. Mengenai Kemasan Produk (Definisi Luas)\nKemasan adalah sistem yang terkoordinasi untuk menyiapkan barang menjadi siap ditransportasikan, didistribusikan, disimpan, dijual, dan dipakai. Kemasan merupakan perpaduan antara seni, teknologi, dan bisnis untuk memastikan perlindungan produk dan efisiensi biaya."
    },
    sem2_1: { 
        title: "Semester 2 - Bab 1: Pengertian dan Pentingnya Hak Kekayaan Intelektual (HAKI)", 
        videoId: "0tQK4AEHdfo",
        content: "A. Pengertian HAKI\nHak Kekayaan Intelektual (HAKI) atau Intellectual Property Rights (IPR) adalah hak yang timbul dari hasil olah pikir otak yang menghasilkan suatu produk atau proses yang berguna untuk manusia. Intinya, HAKI adalah hak untuk menikmati secara ekonomis hasil dari suatu kreativitas intelektual.\n\nB. HKI sebagai Hak Kebendaan\nHKI termasuk dalam kategori benda bergerak tidak berwujud. Sebagai hak kebendaan, HKI dapat:\n- Dialihkan (Dijual, diwariskan, atau melalui hibah).\n- Dilisensikan (Memberi izin pihak lain menggunakan dengan imbalan royalti).\n- Dijadikan jaminan utang (Beberapa jenis HKI tertentu).\n\nC. Prinsip-prinsip HAKI\n- Prinsip Ekonomi: Hak berasal dari kegiatan kreatif yang memiliki nilai ekonomi bagi pemiliknya.\n- Prinsip Keadilan: Negara memberikan perlindungan hukum kepada pencipta atas karyanya agar tidak disalahgunakan pihak lain.\n- Prinsip Kebudayaan: Meningkatkan semangat penciptaan karya baru untuk kemajuan literatur, seni, dan sains.\n- Prinsip Sosial: Mengatur kepentingan individu tanpa mengabaikan kepentingan masyarakat (pencipta memiliki hak, tapi ada batasan waktu).\n\nD. Klasifikasi HAKI (Berdasarkan WIPO dan Hukum Indonesia)\n1. Hak Cipta (Copyright):\nMelindungi karya seni, ilmu pengetahuan, dan sastra. Diatur dalam UU No. 28 Tahun 2014. Contoh: Buku, musik, film, program komputer.\n\n2. Hak Kekayaan Industri (Industrial Property Rights):\na. Paten: Perlindungan atas invensi di bidang teknologi (UU No. 13 Tahun 2016). Paten biasa (20 tahun) dan Paten Sederhana (10 tahun).\nb. Merek (Trademark): Tanda pembeda berupa gambar, nama, kata, huruf, atau warna dalam kegiatan perdagangan barang/jasa (UU No. 20 Tahun 2016).\nc. Desain Industri: Perlindungan atas bentuk, konfigurasi, atau komposisi garis/warna yang memberikan kesan estetis pada produk (UU No. 31 Tahun 2000).\nd. Rahasia Dagang: Informasi bisnis yang tidak diketahui umum dan memiliki nilai ekonomi karena kerahasiaannya, seperti formula produk (UU No. 30 Tahun 2000).\ne. Desain Tata Letak Sirkuit Terpadu (DTLST): Perlindungan bagi desain sirkuit pada chip (UU No. 32 Tahun 2000)." 
    },
    sem2_2: { 
        title: "Semester 2 - Bab 2: Proses Kerja untuk Pembuatan Contoh/Prototype Produk Barang atau Jasa", 
        videoId: "tzYp8AKZkwQ",
        content: "A. Mengenal Prototype Produk Barang atau Jasa\nPrototipe adalah model awal dari produk yang digunakan untuk memvalidasi ide desain. Dalam jasa, prototipe bisa berupa 'service blueprint' atau simulasi alur pelayanan. Prototipe membantu wirausaha untuk tidak 'membeli kucing dalam karung' sebelum melakukan investasi besar.\n\nB. Faktor yang Memengaruhi Desain Produk\n1. Standarisasi: Keseragaman spesifikasi komponen.\n2. Ergonomi: Kesesuaian produk dengan anatomi dan psikologi manusia.\n3. Estetika: Daya tarik visual (warna, bentuk).\n4. Keamanan (Safety): Produk tidak membahayakan pengguna.\n5. Ekonomi: Biaya produksi harus memungkinkan adanya profit.\n6. Material: Ketersediaan dan daya tahan bahan baku.\n\nC. Keunggulan dan Kelemahan Prototype\nKeunggulan:\n- Memperjelas kebutuhan pengguna.\n- Komunikasi yang lebih baik antara pengembang dan konsumen.\n- Mengurangi waktu dan biaya pengembangan jangka panjang.\nKelemahan:\n- Proses pembuatan yang lambat jika terlalu detail.\n- Seringkali konsumen mengira prototipe adalah produk akhir.\n- Biaya riset awal yang tinggi.\n\nD. Alur dan Proses Kerja Pembuatan Prototype\n1. Analisis Kebutuhan: Mengetahui apa yang diinginkan pasar.\n2. Desain Cepat (Quick Design): Pembuatan sketsa kasar.\n3. Membangun Prototipe: Pembuatan model fisik atau digital.\n4. Evaluasi Pelanggan: Mendapatkan feedback.\n5. Perbaikan Prototipe (Iterasi): Mengulang proses hingga sempurna.\n6. Produksi Massal: Setelah prototipe disetujui.\n\nE. Tujuan Pembuatan Alur dan Proses Kerja\n- Konsistensi: Menjamin hasil yang sama setiap saat.\n- Efisiensi: Menghilangkan langkah yang tidak perlu.\n- Keamanan Kerja: Mengurangi risiko kecelakaan kerja melalui alur yang jelas.\n- Transparansi: Memudahkan pengawasan (monitoring).\n\nF. Prosedur Pengawasan Mutu Produk\n1. Total Quality Management (TQM): Budaya kualitas yang melibatkan seluruh anggota organisasi.\n2. Sampling: Pengambilan sampel secara acak untuk diuji.\n3. Statictical Process Control (SPC): Penggunaan data statistik untuk mengontrol kualitas selama proses.\n4. Zero Defect: Target produksi tanpa cacat sedikitpun melalui SOP yang sangat ketat." 
    }
};

const defaultQuestions = [
    { q: "Menurut Richard Cantillon (1755), peran utama seorang wirausaha adalah sebagai...", options: ["Inovator", "Pengambil risiko (risk-taker)", "Penemu", "Pemilik modal"], ans: 1, explanation: "Cantillon menitikberatkan wirausaha sebagai pengambil risiko yang membeli barang sekarang untuk dijual di masa depan dengan harga tidak pasti." },
    { q: "Manakah yang merupakan salah satu karakteristik 10D menurut Bygrave yang berarti mencintai bisnisnya?", options: ["Dream", "Dollars", "Devotion", "Details"], ans: 2, explanation: "Devotion berarti kecintaan atau gairah (passion) yang mendalam terhadap bidang yang ditekuni." },
    { q: "Dalam analisis SWOT, faktor internal yang positif dari organisasi disebut...", options: ["Strengths", "Weaknesses", "Opportunities", "Threats"], ans: 0, explanation: "Strengths (Kekuatan) adalah atribut internal organisasi yang memberikan keunggulan kompetitif." },
    { q: "Dalam metode 5W1H, pertanyaan 'Who' digunakan untuk menentukan...", options: ["Lokasi usaha", "Target pasar/segmen", "Jenis produk", "Waktu memulai"], ans: 1, explanation: "Who berkaitan dengan siapa yang menjadi target pasar atau konsumen dari produk tersebut." },
    { q: "Kemasan yang langsung bersentuhan dengan produk, seperti botol susu, disebut...", options: ["Kemasan Sekunder", "Kemasan Tersier", "Kemasan Primer", "Kemasan Rigid"], ans: 2, explanation: "Kemasan Primer adalah kemasan yang membungkus langsung produk tersebut." },
    { q: "Prinsip HAKI yang menyatakan bahwa hak berasal dari kegiatan kreatif yang memiliki nilai bagi pemiliknya adalah...", options: ["Prinsip Sosial", "Prinsip Ekonomi", "Prinsip Keadilan", "Prinsip Kebudayaan"], ans: 1, explanation: "Prinsip Ekonomi menekankan pada nilai ekonomi yang diperoleh dari hasil karya intelektual." },
    { q: "Berapa lama masa perlindungan untuk Paten Biasa di Indonesia?", options: ["10 Tahun", "15 Tahun", "20 Tahun", "Seumur Hidup"], ans: 2, explanation: "Berdasarkan UU No. 13 Tahun 2016, Paten Biasa diberikan perlindungan selama 20 tahun." },
    { q: "Aspek desain produk yang memperhatikan kesesuaian produk dengan anatomi manusia disebut...", options: ["Estetika", "Standardisasi", "Ergonomi", "Material"], ans: 2, explanation: "Ergonomi adalah ilmu yang mempelajari hubungan antara manusia dengan elemen sistem lainnya agar nyaman digunakan." },
    { q: "Model awal produk yang berupa benda nyata untuk menguji fungsi sebenarnya disebut...", options: ["Prototipe Analitis", "Prototipe Fisik", "Digital Mockup", "Service Blueprint"], ans: 1, explanation: "Prototipe Fisik adalah benda nyata yang dibuat agar pengembang bisa melihat dan menyentuh fungsi sebenarnya." },
    { q: "Budaya kualitas yang melibatkan seluruh anggota organisasi untuk mencapai kepuasan pelanggan disebut...", options: ["Sampling", "Zero Defect", "Total Quality Management", "Statistical Process Control"], ans: 2, explanation: "TQM (Total Quality Management) adalah strategi manajemen yang ditujukan untuk menanamkan kesadaran kualitas pada semua proses." },
    { q: "Salah satu kegunaan metode Mind Mapping dalam merencanakan peluang usaha adalah untuk...", options: ["Menghitung laba rugi", "Memetakan ide turunan secara visual", "Mencatat transaksi harian", "Membayar pajak"], ans: 1, explanation: "Mind Mapping digunakan untuk memetakan ide turunan, strategi pemasaran, dan alur operasional dalam satu bagan visual yang saling terhubung." },
    { q: "Langkah dalam analisis peluang usaha yang bertujuan untuk mengetahui ketersediaan bahan baku dan teknologi disebut...", options: ["Studi Kelayakan Pasar", "Studi Kelayakan Teknis", "Studi Kelayakan Finansial", "Analisis SWOT"], ans: 1, explanation: "Studi Kelayakan Teknis fokus pada aspek produksi, ketersediaan bahan baku, dan kesiapan teknologi yang akan digunakan." }
];

// Data Pertanyaan untuk Uji Pemahaman Cepat di setiap Bab
const babQuestions = {
    sem1_1: { q: "Wirausaha berasal dari kata 'Wira' yang berarti...", options: ["Pekerja", "Pejuang/Pahlawan", "Pedagang", "Pengusaha"], ans: 1, explanation: "Wira berarti pejuang, mencerminkan semangat kepahlawanan dalam berusaha." },
    sem1_2: { q: "Analisis peluang usaha bertujuan untuk memastikan produk memiliki...", options: ["Warna menarik", "Harga mahal", "Market-Fit", "Kemasan mewah"], ans: 2, explanation: "Market-Fit memastikan produk sesuai dengan kebutuhan konsumen nyata." },
    sem1_3: { q: "Tahap membangun versi sederhana untuk menguji konsep disebut...", options: ["Define", "Ideate", "Prototype", "Test"], ans: 2, explanation: "Prototype adalah perwujudan fisik pertama untuk menemukan kekurangan teknis." },
    sem2_1: { q: "Hak eksklusif atas penemuan teknologi baru disebut...", options: ["Paten", "Merek", "Hak Cipta", "Desain Industri"], ans: 0, explanation: "Paten diberikan khusus untuk penemuan teknologi baru atau invensi." },
    sem2_2: { q: "Menentukan urutan proses produksi dari bahan baku hingga jadi disebut...", options: ["Routing", "Scheduling", "Dispatching", "Follow-up"], ans: 0, explanation: "Routing adalah penentuan urutan proses untuk efisiensi produksi." }
};

// Expose questions globally for quiz.html
window.questions = JSON.parse(localStorage.getItem('customQuiz')) || defaultQuestions;
// Expose defaultMateri globally for bab.html and dynamic rendering
window.defaultMateri = defaultMateri;
window.babQuestions = babQuestions;

// --- START: Perbaikan untuk konsistensi ID materi ---
// Filter completedSections untuk memastikan hanya ID yang valid dari defaultMateri yang tersimpan.
// Ini akan membersihkan ID lama (misal: 'kew_1') yang mungkin tersimpan di localStorage
// jika ada ketidaksesuaian sebelumnya.
const initialCompletedSectionsLength = progressData.completedSections.length;
progressData.completedSections = progressData.completedSections.filter(id => defaultMateri.hasOwnProperty(id));

// Jika ada perubahan pada completedSections (karena cleanup), simpan kembali ke localStorage.
// Atau jika ini adalah inisialisasi pertama kali (localStorage kosong), simpan data default.
if (progressData.completedSections.length !== initialCompletedSectionsLength || !localStorage.getItem('pkwuProgress')) {
    saveProgress();
}
// --- END: Perbaikan untuk konsistensi ID materi ---

// Fungsi untuk menyimpan progres ke localStorage
function saveProgress() {
    localStorage.setItem('pkwuProgress', JSON.stringify(progressData));
}

// Fungsi untuk menandai materi sudah dibaca
function markRead(sectionId, moduleName) {
    const index = progressData.completedSections.indexOf(sectionId);
    
    if (index === -1) {
        // Tambah progres (Selesai Membaca)
        progressData.completedSections.push(sectionId);
        if (moduleName === 'semester1') {
            progressData.semester1 = Math.min(progressData.semester1 + 33.3, 100);
        } else if (moduleName === 'semester2') {
            progressData.semester2 = Math.min(progressData.semester2 + 50, 100);
        }
        progressData.lastReadSectionId = sectionId; // Perbarui ID bab terakhir dibaca
        alert("Progres disimpan!");
    } else {
        // Hapus progres (Belum Membaca)
        progressData.completedSections.splice(index, 1);
        if (moduleName === 'semester1') {
            progressData.semester1 = Math.max(progressData.semester1 - 33.3, 0);
        } else if (moduleName === 'semester2') {
            progressData.semester2 = Math.max(progressData.semester2 - 50, 0);
        }
        // Jika bab yang ditandai belum selesai adalah bab terakhir dibaca, reset
        if (progressData.lastReadSectionId === sectionId) {
            progressData.lastReadSectionId = null;
        }
        alert("Status dikembalikan ke Belum Dibaca");
    }
    
    saveProgress();
    location.reload(); // Refresh untuk memperbarui status UI
}

// Fungsi untuk mengupdate tampilan dashboard (jika ada di index.html)
function updateDashboard() {
    const pkwuPkkDisplay = document.getElementById('prog-pkwu-pkk');
    const quizDisplay = document.getElementById('prog-quiz');
    const statBab = document.getElementById('stat-bab-done');
    const statQuiz = document.getElementById('stat-best-score');

    // Update stat cards
    if (statBab) statBab.innerText = progressData.completedSections.length;
    if (statQuiz) statQuiz.innerText = (progressData.quiz || 0) + '%';

    if (quizDisplay) quizDisplay.innerText = `${(progressData.quiz || 0)}%`;

    // Update Overall Progress Bar
    const total = Math.round((progressData.semester1 + progressData.semester2 + (progressData.quiz || 0)) / 3);
    const bar = document.getElementById('overallProgress');
    if (bar) bar.style.width = total + '%';

    if (pkwuPkkDisplay) {
        const pkwuPkkTotal = Math.round((progressData.semester1 + progressData.semester2) / 2);
        pkwuPkkDisplay.innerText = `Progres Belajar Materi: ${pkwuPkkTotal}%`;
    }
}

// Fungsi untuk mengacak kutipan dan tips di beranda
function randomizeInspiration() {
    const quotes = [
        { text: "Cara terbaik untuk memprediksi masa depan adalah dengan menciptakannya.", author: "Peter Drucker" },
        { text: "Jangan menunggu kesempatan, ciptakanlah!", author: "George Bernard Shaw" },
        { text: "Inovasi membedakan antara pemimpin dan pengikut.", author: "Steve Jobs" },
        { text: "Satu-satunya batasan untuk pencapaian kita adalah keraguan kita hari ini.", author: "Franklin D. Roosevelt" }
    ];

    const tips = [
        "Selalu catat ide yang muncul sekecil apapun itu.",
        "Networking adalah kunci dalam mengembangkan usaha.",
        "Jangan takut gagal, kegagalan adalah guru terbaik.",
        "Pelajari kompetitormu, tapi fokuslah pada keunikanmu sendiri."
    ];

    const quoteEl = document.getElementById('dailyQuote');
    const authorEl = document.querySelector('.quote-author');
    const tipEl = document.getElementById('tipText');

    if (quoteEl && authorEl) {
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        quoteEl.innerText = `"${randomQuote.text}"`;
        authorEl.innerText = `- ${randomQuote.author}`;
    }
    if (tipEl) tipEl.innerText = tips[Math.floor(Math.random() * tips.length)];
}

// Fungsi untuk mengacak wawasan kewirausahaan di beranda
function randomizeWawasan() {
    const wawasanData = [
        {
            title: "Sejarah Singkat",
            icon: "fa-history",
            text: "Istilah wirausaha (entrepreneur) pertama kali diperkenalkan oleh ekonom Richard Cantillon pada tahun 1755. Ia mendefinisikan wirausaha sebagai pengambil risiko yang menggerakkan roda ekonomi.",
            link: "https://id.wikipedia.org/wiki/Kewirausahaan"
        },
        {
            title: "Inovasi Schumpeter",
            icon: "fa-lightbulb",
            text: "Joseph Schumpeter menekankan bahwa esensi wirausaha adalah 'Creative Destruction' — kemampuan untuk menghancurkan cara lama dan menggantinya dengan inovasi yang lebih efisien.",
            link: "https://en.wikipedia.org/wiki/Joseph_Schumpeter"
        },
        {
            title: "Technopreneurship",
            icon: "fa-microchip",
            text: "Di abad ke-21, kewirausahaan tidak lagi hanya soal berdagang, melainkan integrasi teknologi untuk menciptakan solusi digital yang mendunia.",
            link: "https://id.wikipedia.org/wiki/Teknopreneur"
        },
        {
            title: "Karakter Wirausaha",
            icon: "fa-user-tie",
            text: "Seorang wirausaha sukses harus memiliki integritas, disiplin, dan kemampuan adaptasi yang tinggi terhadap perubahan pasar yang dinamis.",
            link: "https://www.gramedia.com/literasi/pengertian-wirausaha/"
        }
    ];

    const container = document.getElementById('wawasanContent');
    if (!container) return;

    const randomItem = wawasanData[Math.floor(Math.random() * wawasanData.length)];
    
    container.innerHTML = `
        <div class="info-item">
            <p><strong><i class="fas ${randomItem.icon}"></i> ${randomItem.title}:</strong> ${randomItem.text}</p>
        </div>
        <a href="${randomItem.link}" target="_blank" class="btn-more" style="margin-top: 1rem; width: auto; display: inline-flex;">
            Pelajari Selengkapnya <i class="fas fa-external-link-alt" style="margin-left: 8px;"></i>
        </a>
    `;
}

// Fungsi untuk mengacak berita kewirausahaan di beranda
function randomizeNews() {
    const newsData = [
        {
            title: "Startup Lokal Raih Pendanaan",
            text: "Sebuah startup teknologi lokal berhasil mendapatkan investasi jutaan dolar untuk mengembangkan platform edukasi digital mereka.",
            link: "https://www.google.com/search?q=startup+lokal+pendanaan"
        },
        {
            title: "Tren UMKM 2024: Digitalisasi dan Keberlanjutan",
            text: "Para ahli memprediksi UMKM yang fokus pada digitalisasi dan produk ramah lingkungan akan mendominasi pasar di tahun 2024.",
            link: "https://www.google.com/search?q=tren+umkm+2024"
        },
        {
            title: "Pemerintah Dorong Ekspor Produk Kreatif",
            text: "Kementerian Perdagangan meluncurkan program baru untuk membantu pelaku usaha kreatif menembus pasar internasional.",
            link: "https://www.google.com/search?q=ekspor+produk+kreatif"
        }
    ];

    const container = document.getElementById('newsContent');
    if (!container) return;

    const randomItem = newsData[Math.floor(Math.random() * newsData.length)];
    
    container.innerHTML = `
        <div class="news-item">
            <p><strong>${randomItem.title}:</strong> ${randomItem.text}</p>
        </div>
    `;
    // Update link "Lihat Berita Lainnya"
    container.nextElementSibling.href = randomItem.link;
}

// Fungsi untuk memperbarui indikator di Daftar Isi materi
function updateMateriProgress() {
    const cards = document.querySelectorAll('.content-card[data-section]');
    cards.forEach(card => {
        const sectionId = card.getAttribute('data-section');
        const fill = card.querySelector('.card-progress-fill');
        
        if (progressData.completedSections.includes(sectionId)) {
            card.classList.add('completed');
            if (fill) fill.style.width = '100%';
        } else {
            card.classList.remove('completed');
            if (fill) fill.style.width = '0%';
        }
    });
}

// Fungsi untuk menghitung estimasi waktu baca (WPM = 200)
function calculateReadingTime() {
    const cards = document.querySelectorAll('.content-card[data-section]');
    cards.forEach(card => {
        const babId = card.getAttribute('data-section');
        const label = card.querySelector('.reading-time');
        const data = defaultMateri[babId];
        if (data && data.content && label) {
            const words = data.content.split(/\s+/).length;
            const minutes = Math.ceil(words / 200); 
            label.innerHTML = `<i class="fas fa-clock"></i> ${minutes} mnt baca`;
        }
    });
}

// Fungsi Pencarian Materi
function initSearch() {
    const searchInput = document.getElementById('materiSearch');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.trim();
        const cards = document.querySelectorAll('.content-card');

        if (term === "") {
            cards.forEach(card => {
                card.style.display = 'block';
                card.querySelectorAll('h2, p').forEach(el => {
                    if (el.dataset.original) {
                        el.innerHTML = el.dataset.original;
                        delete el.dataset.original;
                    }
                });
            });
            return;
        }

        const regex = new RegExp(`(${term.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')})`, 'gi');

        cards.forEach(card => {
            const elements = card.querySelectorAll('h2, p');
            let hasMatch = false;

            elements.forEach(el => {
                // Simpan konten asli jika belum ada untuk memudahkan reset
                if (!el.dataset.original) el.dataset.original = el.innerHTML;
                
                const text = el.innerText;
                if (regex.test(text)) {
                    hasMatch = true;
                    // Terapkan highlight pada teks yang cocok
                    el.innerHTML = text.replace(regex, '<mark class="search-match">$1</mark>');
                } else {
                    // Kembalikan ke teks asli jika tidak ada kecocokan pada elemen ini
                    el.innerHTML = el.dataset.original;
                }
            });

            card.style.display = hasMatch ? 'block' : 'none';
        });
    });
}

// Fungsi Highlight Teks
function initHighlight() {
    const moduleBody = document.querySelector('.module-body');
    if (!moduleBody) return;

    moduleBody.addEventListener('click', (e) => {
        // Menandai paragraf yang diklik sebagai highlight
        if (e.target.tagName === 'P') {
            e.target.classList.toggle('highlighted');
        }
    });
}

// Fungsi Dropdown Sidebar
function initDropdown() {
    const dropdownBtns = document.querySelectorAll('.dropdown-btn');
    const sidebarLinks = document.querySelectorAll('.sidebar ul li > a:not(.dropdown-btn)');

    dropdownBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const parent = this.parentElement;
            
            // Tutup dropdown lain yang sedang terbuka
            document.querySelectorAll('.dropdown').forEach(d => {
                if (d !== parent) d.classList.remove('active');
            });

            parent.classList.toggle('active');
            const icon = this.querySelector('.fa-chevron-down');
            if (icon) icon.style.transform = this.parentElement.classList.contains('active') ? 'rotate(180deg)' : 'rotate(0deg)';
        });
    });

    // Tutup dropdown jika menu lain (bukan dropdown) diklik
    sidebarLinks.forEach(link => {
        link.addEventListener('click', () => {
            document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('active'));
        });
    });
}

// Fungsi untuk menandai menu aktif di sidebar berdasarkan URL saat ini
function highlightActiveMenu() {
    const urlParams = new URLSearchParams(window.location.search);
    const currentId = urlParams.get('id');
    const currentPath = window.location.pathname;

    const sidebarLinks = document.querySelectorAll('.sidebar a');
    sidebarLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && (href.includes(currentPath) && (currentId ? href.includes(`id=${currentId}`) : true))) {
            link.classList.add('active');
            // Buka dropdown secara otomatis jika link berada di dalam dropdown
            const parentDropdown = link.closest('.dropdown');
            if (parentDropdown) {
                parentDropdown.classList.add('active');
                const icon = parentDropdown.querySelector('.fa-chevron-down');
                if (icon) icon.style.transform = 'rotate(180deg)';
            }
        }
    });
}

// Fungsi untuk memuat konten Bab secara dinamis
function initBabPage() {
    const titleEl = document.getElementById('babTitle');
    const contentEl = document.getElementById('babContent');
    const markBtn = document.getElementById('markReadBtn');
    
    if (!titleEl || !contentEl) return;

    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    const data = defaultMateri[id];

    if (data) {
        titleEl.innerText = data.title;
        contentEl.innerText = data.content;
        
        if (markBtn) {
            const isCompleted = progressData.completedSections.includes(id);
            markBtn.innerHTML = isCompleted ? '<i class="fas fa-undo"></i> Tandai Belum Selesai' : '<i class="fas fa-check"></i> Selesai Membaca';
            markBtn.className = isCompleted ? 'btn secondary' : 'btn';
            
            const moduleName = id.startsWith('sem1') ? 'semester1' : 'semester2';
            markBtn.onclick = () => markRead(id, moduleName);
        }

        // Logika Navigasi Bab Sebelumnya/Selanjutnya
        const keys = Object.keys(defaultMateri); // Ambil semua ID bab sesuai urutan
        const currentIndex = keys.indexOf(id);
        const prevBtn = document.getElementById('prevBabBtn');
        const nextBtn = document.getElementById('nextBabBtn');

        if (prevBtn && nextBtn) {
            // Cek jika ada bab sebelumnya
            if (currentIndex > 0) {
                prevBtn.href = `bab.html?id=${keys[currentIndex - 1]}`;
                prevBtn.innerHTML = `<i class="fas fa-arrow-left"></i> Bab Sebelumnya`;
                prevBtn.style.display = 'inline-flex';
            } else {
                prevBtn.style.display = 'none';
            }

            // Cek jika ada bab selanjutnya
            if (currentIndex < keys.length - 1) {
                nextBtn.href = `bab.html?id=${keys[currentIndex + 1]}`;
                nextBtn.innerHTML = `Bab Selanjutnya <i class="fas fa-arrow-right"></i>`;
                nextBtn.style.display = 'inline-flex';
            } else {
                nextBtn.style.display = 'none';
            }
        }
    } else {
        titleEl.innerText = "Materi Tidak Ditemukan";
        contentEl.innerText = "Maaf, konten untuk bab ini belum tersedia.";
    }
}

// Fungsi untuk memuat konten Media secara dinamis
function initMediaPage() {
    const mediaTitle = document.getElementById('mediaBabName');
    const videoContainer = document.getElementById('videoPlayer');
    if (!mediaTitle) return;

    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    
    // Ambil link custom dari localStorage jika ada
    const customLinks = JSON.parse(localStorage.getItem('customVideoLinks')) || {};
    const data = { ...defaultMateri[id] };
    
    if (customLinks[id]) {
        data.videoId = customLinks[id];
    }

    if (data) {
        mediaTitle.innerText = "Video Visual: " + data.title;
        if (videoContainer) {
            if (data.videoId) {
                let finalUrl = data.videoId;

                // Jika input hanya ID YouTube (11 karakter), ubah jadi URL embed
                if (!data.videoId.includes('http') && data.videoId.length === 11) {
                    finalUrl = `https://www.youtube.com/embed/${data.videoId}`;
                }

                videoContainer.innerHTML = `
                    <iframe src="${finalUrl}" 
                        frameborder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowfullscreen 
                        style="width:100%; height:450px; border-radius:15px;">
                    </iframe>`;
            } else {
                videoContainer.innerHTML = `<div style="padding: 3rem; text-align: center;"><i class="fas fa-video-slash" style="font-size: 3rem; color: #cbd5e1; margin-bottom: 1rem; display: block;"></i><p>Video untuk bab ini belum tersedia.</p></div>`;
            }
        }
    } else {
        mediaTitle.innerText = "Media tidak ditemukan";
    }
}

// Fungsi Scroll Reveal
function handleReveal() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
            el.classList.add('active');
        }
    });
}

// Fungsi Kontrol Ukuran Font Manual
function initFontResizer() {
    const btn = document.createElement('button');
    btn.id = 'fontResizer';
    btn.className = 'font-control-btn';
    btn.innerHTML = '<i class="fas fa-font"></i><span style="font-size: 12px; margin-left: 2px; font-weight: bold;">+</span>';
    btn.title = 'Perbesar/Kecilkan Tulisan';
    document.body.appendChild(btn);

    // Cek preferensi yang tersimpan
    const isLarge = localStorage.getItem('largeFont') === 'true';
    if (isLarge) document.body.classList.add('large-font');

    btn.addEventListener('click', () => {
        const active = document.body.classList.toggle('large-font');
        localStorage.setItem('largeFont', active);
    });
}

// Inisialisasi Chart jika elemen canvas ada (menggunakan Chart.js)
document.addEventListener('DOMContentLoaded', () => {
    updateDashboard();
    updateMateriProgress();
    initSearch();
    initHighlight();
    initDropdown();
    highlightActiveMenu();
    initBabPage();
    initMediaPage();
    calculateReadingTime();
    randomizeInspiration();
    randomizeWawasan();
    randomizeNews(); // Panggil fungsi untuk berita
    initFontResizer(); // Jalankan fitur perbesar font
    
    // Init Scroll Reveal
    window.addEventListener('scroll', handleReveal);
    handleReveal();

    // Sinkronisasi Overall Progress di Sidebar saat pertama kali muat
    updateDashboard();
});

// Tambahan: Pastikan dropdown tertutup jika pengguna mengklik di luar sidebar
document.addEventListener('click', (e) => {
    if (!e.target.closest('.sidebar')) {
        document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('active'));
    }
});

// Logika Tombol Scroll to Top
window.addEventListener('scroll', () => {
    const scrollBtn = document.getElementById("scrollToTop");
    if (scrollBtn) {
        if (window.scrollY > 300) {
            scrollBtn.style.display = "flex";
        } else {
            scrollBtn.style.display = "none";
        }
    }
});
