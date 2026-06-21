// ============================================================
// DATA SOAL
// ============================================================

const IQ_QUESTIONS = [
    { question: '2, 4, 6, 8, 10, ?', options: ['11', '12', '13', '14'], answer: 1 },
    { question: '1, 1, 2, 3, 5, 8, 13, ?', options: ['18', '20', '21', '22'], answer: 2 },
    { question: 'Mana yang tidak termasuk?\nApel, Pisang, Wortel, Jeruk', options: ['Apel', 'Pisang', 'Wortel', 'Jeruk'], answer: 2 },
    { question: '3, 6, 12, 24, 48, ?', options: ['72', '84', '96', '108'], answer: 2 },
    { question: 'KAKI : SEPATU :: KEPALA : ?', options: ['TOPI', 'RAMBUT', 'MATA', 'LEHER'], answer: 0 },
    { question: 'Jika hari ini adalah Rabu, maka 100 hari lagi adalah hari?', options: ['Senin', 'Selasa', 'Kamis', 'Jumat'], answer: 3 },
    { question: 'Mana kata yang berbeda?', options: ['Merah', 'Biru', 'Bulat', 'Hijau'], answer: 2 },
    { question: '1/2, 2/3, 3/4, 4/5, ?', options: ['5/6', '6/7', '4/6', '5/7'], answer: 0 },
    { question: 'Jika A=1, B=2, C=3, maka IQ = ?', options: ['26', '27', '28', '29'], answer: 0 },
    { question: '81, 27, 9, 3, ?', options: ['0', '1', '2', '4'], answer: 1 },
    { question: '25, 24, 22, 19, 15, ?', options: ['10', '11', '12', '13'], answer: 0 },
    { question: 'Semua kucing adalah hewan. Semua hewan butuh makan. Maka:', options: ['Semua kucing butuh makan', 'Semua yang butuh makan adalah kucing', 'Kucing tidak butuh makan', 'Tidak dapat disimpulkan'], answer: 0 },
    { question: 'Matahari terbit di sebelah?', options: ['Utara', 'Selatan', 'Timur', 'Barat'], answer: 2 },
    { question: 'Jika 10 pekerja bisa menyelesaikan pekerjaan dalam 5 hari, berapa pekerja yang dibutuhkan untuk menyelesaikan dalam 2 hari?', options: ['20', '25', '30', '35'], answer: 1 },
    { question: '1, 4, 9, 16, 25, ?', options: ['30', '33', '35', '36'], answer: 3 },
    { question: 'Seorang ayah memiliki 3 anak. Setiap anak memiliki 2 saudara laki-laki. Berapa jumlah anak laki-laki?', options: ['2', '3', '4', '5'], answer: 1 },
    { question: '1, 2, 4, 8, 16, 32, ?', options: ['48', '56', '64', '72'], answer: 2 },
    { question: 'Berapa banyak sisi yang dimiliki kubus?', options: ['4', '6', '8', '12'], answer: 1 },
    { question: 'Jika 5 + 3 = 28, 9 + 1 = 810, 8 + 6 = 214, 5 + 4 = 19, maka 7 + 3 = ?', options: ['410', '211', '310', '49'], answer: 0 },
    { question: 'Mana yang tidak termasuk?\nSegitiga, Persegi, Lingkaran, Tabung', options: ['Segitiga', 'Persegi', 'Lingkaran', 'Tabung'], answer: 3 },
    { question: 'Jika Utara = Selatan, dan Timur = Barat, maka Tenggara = ?', options: ['Utara', 'Barat Laut', 'Timur Laut', 'Barat Daya'], answer: 1 },
    { question: 'Sebuah jam menunjukkan pukul 15:15. Berapa sudut antara jarum jam dan menit?', options: ['0\u00B0', '7,5\u00B0', '15\u00B0', '30\u00B0'], answer: 1 },
    { question: '2, 3, 5, 7, 11, ?', options: ['12', '13', '14', '15'], answer: 1 },
    { question: 'Nenek memiliki 5 kue. Ia membaginya kepada 5 cucu sehingga setiap cucu mendapat 1 kue, tetapi masih ada 1 kue di piring. Bagaimana?', options: ['Cucu terakhir mendapat kue dengan piringnya', 'Satu cucu tidak suka kue', 'Nenek juga makan', 'Tidak mungkin'], answer: 0 },
    { question: 'Jika A=1, B=2, C=3, maka D+E+F = ?', options: ['12', '13', '14', '15'], answer: 3 }
];

const DISC_QUESTIONS = [
    { situation: 'Dalam sebuah tim, saya cenderung:', options: [
        { label: 'D', text: 'Mengambil kendali dan memimpin' }, { label: 'I', text: 'Menciptakan suasana yang menyenangkan' }, { label: 'S', text: 'Mendukung keputusan bersama' }, { label: 'C', text: 'Menganalisis setiap detail dengan teliti' }
    ]},
    { situation: 'Ketika menghadapi masalah, saya:', options: [
        { label: 'D', text: 'Langsung bertindak mencari solusi' }, { label: 'I', text: 'Mendiskusikannya dengan orang lain' }, { label: 'S', text: 'Mencari pendekatan yang sudah terbukti' }, { label: 'C', text: 'Mengumpulkan data dan informasi terlebih dahulu' }
    ]},
    { situation: 'Dalam bekerja, saya lebih suka:', options: [
        { label: 'D', text: 'Tantangan dan kompetisi' }, { label: 'I', text: 'Kolaborasi dan interaksi' }, { label: 'S', text: 'Lingkungan yang stabil dan harmonis' }, { label: 'C', text: 'Prosedur dan aturan yang jelas' }
    ]},
    { situation: 'Orang lain menggambarkan saya sebagai:', options: [
        { label: 'D', text: 'Tegas dan berorientasi hasil' }, { label: 'I', text: 'Antusias dan persuasif' }, { label: 'S', text: 'Sabar dan dapat diandalkan' }, { label: 'C', text: 'Teliti dan akurat' }
    ]},
    { situation: 'Ketika berkomunikasi, saya cenderung:', options: [
        { label: 'D', text: 'Langsung ke inti pembicaraan' }, { label: 'I', text: 'Bercerita dengan penuh semangat' }, { label: 'S', text: 'Mendengarkan dengan penuh perhatian' }, { label: 'C', text: 'Menyampaikan dengan data yang akurat' }
    ]},
    { situation: 'Saya merasa paling termotivasi ketika:', options: [
        { label: 'D', text: 'Mencapai target yang sulit' }, { label: 'I', text: 'Diakui dan diapresiasi' }, { label: 'S', text: 'Bekerja dalam tim yang solid' }, { label: 'C', text: 'Pekerjaan saya sempurna dan akurat' }
    ]},
    { situation: 'Dalam pengambilan keputusan, saya:', options: [
        { label: 'D', text: 'Cepat dan berani mengambil risiko' }, { label: 'I', text: 'Mempertimbangkan perasaan orang lain' }, { label: 'S', text: 'Membutuhkan waktu untuk merenung' }, { label: 'C', text: 'Berdasarkan fakta dan logika' }
    ]},
    { situation: 'Saya kurang nyaman ketika:', options: [
        { label: 'D', text: 'Tidak ada kemajuan atau hasil' }, { label: 'I', text: 'Diabaikan atau tidak diperhatikan' }, { label: 'S', text: 'Terjadi konflik dan ketegangan' }, { label: 'C', text: 'Data tidak lengkap atau tidak akurat' }
    ]},
    { situation: 'Kontribusi terbaik saya dalam tim adalah:', options: [
        { label: 'D', text: 'Mendorong tim mencapai target' }, { label: 'I', text: 'Membangun semangat dan kreativitas' }, { label: 'S', text: 'Menjaga keharmonisan dan stabilitas' }, { label: 'C', text: 'Memastikan kualitas dan ketepatan' }
    ]},
    { situation: 'Saya lebih menyukai lingkungan yang:', options: [
        { label: 'D', text: 'Dinamis dan penuh tantangan' }, { label: 'I', text: 'Sosial dan ramah' }, { label: 'S', text: 'Tenang dan terprediksi' }, { label: 'C', text: 'Terstruktur dan terorganisir' }
    ]},
    { situation: 'Ketika stress, saya cenderung:', options: [
        { label: 'D', text: 'Menjadi lebih dominan dan memaksa' }, { label: 'I', text: 'Mencari dukungan dari orang lain' }, { label: 'S', text: 'Menarik diri dan mengalah' }, { label: 'C', text: 'Menjadi terlalu kritis dan perfeksionis' }
    ]},
    { situation: 'Saya paling puas ketika:', options: [
        { label: 'D', text: 'Berhasil memenangkan persaingan' }, { label: 'I', text: 'Membantu orang lain berkembang' }, { label: 'S', text: 'Semua berjalan dengan lancar' }, { label: 'C', text: 'Sesuatu dilakukan dengan benar' }
    ]},
    { situation: 'Teman saya akan berkata saya adalah orang yang:', options: [
        { label: 'D', text: 'Mandiri dan percaya diri' }, { label: 'I', text: 'Menyenangkan dan mudah bergaul' }, { label: 'S', text: 'Setia dan dapat diandalkan' }, { label: 'C', text: 'Cerdas dan analitis' }
    ]},
    { situation: 'Saya belajar paling baik ketika:', options: [
        { label: 'D', text: 'Langsung praktek dan mencoba' }, { label: 'I', text: 'Diskusi dan bertukar pikiran' }, { label: 'S', text: 'Melihat contoh dan mengikuti langkah' }, { label: 'C', text: 'Membaca teori dan konsep' }
    ]},
    { situation: 'Dalam menghadapi perubahan:', options: [
        { label: 'D', text: 'Saya yang memulai perubahan' }, { label: 'I', text: 'Saya mudah beradaptasi' }, { label: 'S', text: 'Saya butuh waktu untuk menyesuaikan' }, { label: 'C', text: 'Saya menganalisis dampak perubahan' }
    ]},
    { situation: 'Saya menghargai orang yang:', options: [
        { label: 'D', text: 'Berani mengambil keputusan' }, { label: 'I', text: 'Mudah bergaul dan ramah' }, { label: 'S', text: 'Konsisten dan dapat dipercaya' }, { label: 'C', text: 'Teliti dan berpikir logis' }
    ]},
    { situation: 'Kelemahan saya adalah:', options: [
        { label: 'D', text: 'Terlalu memaksa dan tidak sabar' }, { label: 'I', text: 'Terlalu impulsif dan tidak teratur' }, { label: 'S', text: 'Terlalu mudah menyerah dan pasif' }, { label: 'C', text: 'Terlalu perfeksionis dan kritis' }
    ]},
    { situation: 'Saya lebih memilih pekerjaan yang:', options: [
        { label: 'D', text: 'Memberi saya wewenang dan kontrol' }, { label: 'I', text: 'Memungkinkan saya bertemu banyak orang' }, { label: 'S', text: 'Memberikan rasa aman dan stabilitas' }, { label: 'C', text: 'Membutuhkan keahlian spesifik' }
    ]},
    { situation: 'Ketika bertemu orang baru, saya:', options: [
        { label: 'D', text: 'Menilai kompetensi mereka' }, { label: 'I', text: 'Langsung akrab dan terbuka' }, { label: 'S', text: 'Bersikap hangat tapi hati-hati' }, { label: 'C', text: 'Mengamati terlebih dahulu' }
    ]},
    { situation: 'Saya lebih mudah marah ketika:', options: [
        { label: 'D', text: 'Orang tidak mengikuti arahan saya' }, { label: 'I', text: 'Orang tidak menghargai saya' }, { label: 'S', text: 'Orang diperlakukan tidak adil' }, { label: 'C', text: 'Aturan tidak diikuti dengan benar' }
    ]},
    { situation: 'Dalam presentasi, saya lebih fokus pada:', options: [
        { label: 'D', text: 'Hasil dan kesimpulan' }, { label: 'I', text: 'Cara menyampaikan yang menarik' }, { label: 'S', text: 'Kebutuhan audiens' }, { label: 'C', text: 'Data dan fakta pendukung' }
    ]},
    { situation: 'Saya berkontribusi paling baik dalam rapat ketika:', options: [
        { label: 'D', text: 'Mengarahkan diskusi ke keputusan' }, { label: 'I', text: 'Mencairkan suasana dengan humor' }, { label: 'S', text: 'Mendukung ide orang lain' }, { label: 'C', text: 'Mengajukan pertanyaan kritis' }
    ]},
    { situation: 'Hiburan yang paling saya nikmati:', options: [
        { label: 'D', text: 'Kompetisi dan olahraga' }, { label: 'I', text: 'Pesta dan acara sosial' }, { label: 'S', text: 'Kegiatan santai bersama keluarga' }, { label: 'C', text: 'Membaca atau aktivitas individual' }
    ]},
    { situation: 'Hal terpenting dalam hidup adalah:', options: [
        { label: 'D', text: 'Prestasi dan kesuksesan' }, { label: 'I', text: 'Hubungan dan pertemanan' }, { label: 'S', text: 'Kedamaian dan kestabilan' }, { label: 'C', text: 'Pengetahuan dan kebenaran' }
    ]}
];

const MBTI_QUESTIONS = [
    { pair: 'EI', options: [{ letter: 'E', text: 'Saya lebih suka menghabiskan waktu bersama banyak orang dan mendapat energi dari interaksi sosial' }, { letter: 'I', text: 'Saya lebih suka menghabiskan waktu sendiri atau dengan segelintir orang dekat dan butuh waktu sendiri untuk mengisi energi' }]},
    { pair: 'EI', options: [{ letter: 'E', text: 'Saya lebih suka berbicara dan berpikir sambil berbicara' }, { letter: 'I', text: 'Saya lebih suka berpikir terlebih dahulu sebelum berbicara' }]},
    { pair: 'EI', options: [{ letter: 'E', text: 'Saya mudah berkenalan dengan orang baru dan memiliki banyak teman' }, { letter: 'I', text: 'Saya selektif dalam berteman dan lebih suka hubungan yang mendalam' }]},
    { pair: 'EI', options: [{ letter: 'E', text: 'Saya lebih suka kerja kelompok dan diskusi' }, { letter: 'I', text: 'Saya lebih suka bekerja sendiri dan konsentrasi penuh' }]},
    { pair: 'EI', options: [{ letter: 'E', text: 'Saya cenderung cepat bertindak dan memutuskan' }, { letter: 'I', text: 'Saya cenderung merenung dan mempertimbangkan' }]},
    { pair: 'SN', options: [{ letter: 'S', text: 'Saya lebih percaya pada fakta konkret dan pengalaman nyata' }, { letter: 'N', text: 'Saya lebih tertarik pada kemungkinan dan gambaran besar' }]},
    { pair: 'SN', options: [{ letter: 'S', text: 'Saya fokus pada apa yang terjadi saat ini' }, { letter: 'N', text: 'Saya sering memikirkan masa depan dan kemungkinan-kemungkinan' }]},
    { pair: 'SN', options: [{ letter: 'S', text: 'Saya lebih suka petunjuk langkah demi langkah yang jelas' }, { letter: 'N', text: 'Saya lebih suka menemukan cara saya sendiri' }]},
    { pair: 'SN', options: [{ letter: 'S', text: 'Saya memperhatikan detail dan hal-hal praktis sehari-hari' }, { letter: 'N', text: 'Saya lebih fokus pada konsep dan ide abstrak' }]},
    { pair: 'SN', options: [{ letter: 'S', text: 'Saya lebih suka instruksi yang spesifik dan terperinci' }, { letter: 'N', text: 'Saya lebih suka instruksi yang bersifat umum dan konseptual' }]},
    { pair: 'TF', options: [{ letter: 'T', text: 'Saya mengambil keputusan berdasarkan logika dan fakta objektif' }, { letter: 'F', text: 'Saya mengambil keputusan berdasarkan nilai pribadi dan dampak pada orang lain' }]},
    { pair: 'TF', options: [{ letter: 'T', text: 'Saya lebih mudah melihat kesalahan logika dalam argumen' }, { letter: 'F', text: 'Saya lebih mudah merasakan emosi dan kebutuhan orang lain' }]},
    { pair: 'TF', options: [{ letter: 'T', text: 'Saya mengutamakan keadilan dan kebenaran di atas perasaan' }, { letter: 'F', text: 'Saya mengutamakan keharmonisan dan perasaan orang lain' }]},
    { pair: 'TF', options: [{ letter: 'T', text: 'Saya dianggap sebagai orang yang objektif dan analitis' }, { letter: 'F', text: 'Saya dianggap sebagai orang yang empati dan pengertian' }]},
    { pair: 'TF', options: [{ letter: 'T', text: 'Saya lebih suka feedback yang jujur meskipun keras' }, { letter: 'F', text: 'Saya lebih suka feedback yang disampaikan dengan lembut' }]},
    { pair: 'JP', options: [{ letter: 'J', text: 'Saya suka membuat jadwal dan mengikuti rencana' }, { letter: 'P', text: 'Saya suka fleksibel dan mengikuti arus' }]},
    { pair: 'JP', options: [{ letter: 'J', text: 'Saya lebih suka pekerjaan selesai sebelum beristirahat' }, { letter: 'P', text: 'Saya lebih suka menikmati proses dan tidak terburu-buru' }]},
    { pair: 'JP', options: [{ letter: 'J', text: 'Saya merasa tenang dengan struktur dan rutinitas' }, { letter: 'P', text: 'Saya merasa terkekang dengan terlalu banyak aturan' }]},
    { pair: 'JP', options: [{ letter: 'J', text: 'Saya suka membuat daftar dan checklist' }, { letter: 'P', text: 'Saya lebih suka spontan dan improvisasi' }]},
    { pair: 'JP', options: [{ letter: 'J', text: 'Ketepatan waktu sangat penting bagi saya' }, { letter: 'P', text: 'Waktu hanyalah pedoman, bukan aturan mutlak' }]}
];

// ----- TES RAISEC (30 Soal - 5 per tipe) -----
const RAISEC_QUESTIONS = [
    // Realistic (R)
    { type: 'R', text: 'Memperbaiki barang elektronik atau mesin' },
    { type: 'R', text: 'Bekerja di luar ruangan (berkebun, konstruksi)' },
    { type: 'R', text: 'Mengoperasikan alat-alat teknik atau kendaraan berat' },
    { type: 'R', text: 'Membuat kerajinan tangan atau merakit sesuatu' },
    { type: 'R', text: 'Kegiatan fisik seperti olahraga atau hiking' },
    // Investigative (I)
    { type: 'I', text: 'Melakukan eksperimen ilmiah di laboratorium' },
    { type: 'I', text: 'Mempelajari cara kerja sesuatu secara mendalam' },
    { type: 'I', text: 'Menganalisis data dan menemukan pola' },
    { type: 'I', text: 'Membaca jurnal ilmiah atau artikel riset' },
    { type: 'I', text: 'Memecahkan teka-teki atau masalah matematis' },
    // Artistic (A)
    { type: 'A', text: 'Menggambar, melukis, atau membuat karya seni' },
    { type: 'A', text: 'Menulis cerita, puisi, atau konten kreatif' },
    { type: 'A', text: 'Bermain alat musik atau bernyanyi' },
    { type: 'A', text: 'Mendesain grafis, fashion, atau interior' },
    { type: 'A', text: 'Fotografi atau videografi' },
    // Social (S)
    { type: 'S', text: 'Mengajar atau melatih orang lain' },
    { type: 'S', text: 'Menjadi relawan kegiatan sosial atau kemanusiaan' },
    { type: 'S', text: 'Mendengarkan dan membantu orang yang kesulitan' },
    { type: 'S', text: 'Bekerja di bidang pelayanan masyarakat' },
    { type: 'S', text: 'Merawat orang sakit atau lansia' },
    // Enterprising (E)
    { type: 'E', text: 'Memimpin tim atau organisasi' },
    { type: 'E', text: 'Menjual produk atau meyakinkan orang lain' },
    { type: 'E', text: 'Memulai bisnis atau proyek baru' },
    { type: 'E', text: 'Bernegosiasi dan membuat kesepakatan' },
    { type: 'E', text: 'Berbicara di depan umum atau presentasi' },
    // Conventional (C)
    { type: 'C', text: 'Mengatur data dan membuat laporan keuangan' },
    { type: 'C', text: 'Bekerja dengan angka dan spreadsheet' },
    { type: 'C', text: 'Mengikuti prosedur dan aturan yang jelas' },
    { type: 'C', text: 'Mengarsipkan dokumen dan menjaga kerapihan' },
    { type: 'C', text: 'Menjadwalkan kegiatan dan mengelola administrasi' }
];

// ============================================================
// DATA HASIL & REFERENSI
// ============================================================

const IQ_RESULTS = [
    { min: 0, max: 5, label: 'Perlu Pengembangan', iq: 70, desc: 'Skor ini menunjukkan potensi yang masih perlu dikembangkan. Jangan berkecil hati, IQ dapat ditingkatkan melalui latihan dan pembelajaran.', recommendations: ['Perbanyak membaca buku dan artikel', 'Latih kemampuan berpikir logis dengan puzzle', 'Ikuti kursus atau pelatihan online', 'Diskusikan topik kompleks dengan teman', 'Praktekkan tes IQ secara rutin'] },
    { min: 6, max: 10, label: 'Rata-rata', iq: 90, desc: 'Anda memiliki kecerdasan pada tingkat rata-rata. Anda mampu memahami konsep-konsep dasar dan menyelesaikan masalah sehari-hari dengan baik.', recommendations: ['Terus asah kemampuan dengan membaca', 'Coba pelajari skill baru secara berkala', 'Latih kemampuan analitis dengan game strategi', 'Ikut komunitas diskusi atau debat', 'Tantang diri dengan masalah yang lebih kompleks'] },
    { min: 11, max: 15, label: 'Di Atas Rata-rata', iq: 110, desc: 'Anda memiliki kecerdasan di atas rata-rata. Anda mampu memahami ide-ide kompleks dan menyelesaikan masalah dengan baik.', recommendations: ['Pertimbangkan pendidikan lanjutan', 'Kembangkan karier di bidang yang menantang', 'Pelajari hal-hal di luar zona nyaman', 'Ajarkan orang lain untuk memperdalam pemahaman', 'Ambil proyek-proyek yang membutuhkan pemikiran kritis'] },
    { min: 16, max: 20, label: 'Cerdas (Superior)', iq: 130, desc: 'Anda memiliki kecerdasan superior! Anda mampu menangani masalah yang sangat kompleks dan belajar dengan cepat.', recommendations: ['Kejar pendidikan tinggi atau spesialisasi', 'Pertimbangkan karier di bidang penelitian, STEM, atau professi', 'Kembangkan bakat kepemimpinan', 'Berbagi pengetahuan melalui mentoring', 'Cari tantangan intelektual yang terus-menerus'] },
    { min: 21, max: 25, label: 'Sangat Cerdas (Genius)', iq: 145, desc: 'Anda memiliki kecerdasan pada level genius! Kemampuan analitis dan pemecahan masalah Anda luar biasa.', recommendations: ['Pertimbangkan karier di bidang inovasi dan riset', 'Kembangkan proyek-proyek berdampak besar', 'Bergabung dengan komunitas intelektual tinggi', 'Publikasikan pemikiran dan ide-ide Anda', 'Gunakan kecerdasan untuk memberi dampak positif bagi masyarakat'] }
];

const DISC_RESULTS = {
    D: { name: 'Dominance', color: '#e74c3c', desc: 'Anda adalah tipe Dominance (D) - Tegas, berorientasi hasil, dan suka tantangan. Anda adalah pemimpin alami yang tidak takut mengambil risiko dan membuat keputusan sulit.', positive: ['Berani mengambil keputusan', 'Orientasi hasil yang kuat', 'Pemimpin yang tegas', 'Efisien dan produktif', 'Berorientasi pada solusi'], negative: ['Kurang sabar', 'Terkesan terlalu memaksa', 'Kurang peka terhadap perasaan orang lain', 'Cenderung otoriter', 'Kurang mendengarkan masukan'], strengths: ['Kepemimpinan', 'Pengambilan keputusan', 'Manajemen krisis', 'Inisiatif tinggi', 'Ketahanan dalam tekanan'], careers: ['CEO/Direktur', 'Manajer Proyek', 'Pengusaha', 'Militer/Polisi', 'Hukum/Jaksa'], communication: ['Gunakan bahasa yang tegas dan langsung', 'Fokus pada hasil dan tujuan', 'Sampaikan poin utama terlebih dahulu', 'Hindari detail yang tidak perlu', 'Tunjukkan rasa percaya diri'], development: ['Belajar mendengarkan aktif', 'Kembangkan empati', 'Latih kesabaran', 'Hargai pendapat orang lain', 'Belajar mendelegasikan'] },
    I: { name: 'Influence', color: '#f39c12', desc: 'Anda adalah tipe Influence (I) - Ramah, antusias, dan suka bersosialisasi. Anda pandai membangun hubungan dan mempengaruhi orang lain dengan kepribadian yang karismatik.', positive: ['Mudah bergaul', 'Komunikator ulung', 'Antusias dan energik', 'Kreatif dan inovatif', 'Membangun hubungan dengan cepat'], negative: ['Kurang teratur', 'Terlalu emosional', 'Kurang fokus pada detail', 'Cenderung impulsif', 'Sulit mengatakan tidak'], strengths: ['Komunikasi', 'Negosiasi', 'Membangun networking', 'Public speaking', 'Kreativitas'], careers: ['Marketing/PR', 'Sales', 'Public Relations', 'Hiburan/Media', 'Konsultan'], communication: ['Gunakan pendekatan yang hangat', 'Berikan apresiasi dan pujian', 'Ajak diskusi dan tukar pikiran', 'Gunakan visual dan cerita', 'Ciptakan suasana yang menyenangkan'], development: ['Belajar mengatur waktu', 'Kembangkan konsistensi', 'Perhatikan detail', 'Belajar menerima kritik', 'Fokus pada follow-through'] },
    S: { name: 'Steadiness', color: '#2ecc71', desc: 'Anda adalah tipe Steadiness (S) - Sabar, setia, dan dapat diandalkan. Anda adalah pendukung tim yang solid dan selalu menjaga keharmonisan dalam lingkungan sekitar.', positive: ['Sabar dan konsisten', 'Setia dan dapat diandalkan', 'Pendengar yang baik', 'Menjaga keharmonisan', 'Empati yang tinggi'], negative: ['Terlalu pasif', 'Sulit beradaptasi dengan perubahan', 'Cenderung mengalah', 'Kurang asertif', 'Khawatir berlebihan'], strengths: ['Kesetiaan', 'Kesabaran', 'Teamwork', 'Konsistensi', 'Empati'], careers: ['Administrasi', 'HR/SDM', 'Konseling', 'Pelayanan Masyarakat', 'Perawat/Guru'], communication: ['Gunakan pendekatan yang lembut', 'Beri waktu untuk merespon', 'Tunjukkan empati', 'Jaga nada bicara yang tenang', 'Hindari tekanan dan konfrontasi'], development: ['Belajar mengatakan tidak', 'Kembangkan keberanian mengambil risiko', 'Latih asertivitas', 'Terbuka terhadap perubahan', 'Ambil inisiatif lebih sering'] },
    C: { name: 'Compliance', color: '#3498db', desc: 'Anda adalah tipe Compliance (C) - Teliti, analitis, dan perfeksionis. Anda memiliki standar kualitas yang tinggi dan selalu bekerja berdasarkan fakta dan data.', positive: ['Teliti dan akurat', 'Analitis dan logis', 'Perfeksionis', 'Terorganisir', 'Berpikir sistematis'], negative: ['Terlalu kritis', 'Kaku terhadap aturan', 'Terlalu perfeksionis', 'Kurang fleksibel', 'Cenderung overthinking'], strengths: ['Analisis data', 'Quality control', 'Pemecahan masalah kompleks', 'Perencanaan', 'Sistematis'], careers: ['Akuntan', 'Analis Data', 'Peneliti', 'IT/Programmer', 'Quality Assurance'], communication: ['Sajikan data dan fakta', 'Gunakan bahasa yang presisi', 'Berikan waktu untuk menganalisis', 'Siapkan dokumentasi', 'Hindari generalisasi'], development: ['Belajar fleksibel', 'Kembangkan toleransi terhadap ambiguitas', 'Latih pengambilan keputusan cepat', 'Belajar melihat gambaran besar', 'Kembangkan hubungan interpersonal'] }
};

const MBTI_TYPES = {
    'INTJ': { name: 'The Architect', desc: 'Pemikir strategis dengan visi masa depan yang kuat. Mandiri, analitis, dan selalu punya rencana.', strengths: ['Berpikir strategis', 'Visi jangka panjang', 'Kemandirian', 'Analitis dan logis', 'Berstandar tinggi'], weaknesses: ['Terlalu perfeksionis', 'Kurang peka sosial', 'Sulit mengekspresikan perasaan', 'Terkesan sombong', 'Terlalu kritis'], careers: ['Arsitek', 'Insinyur', 'Ilmuwan', 'Pengembang Software', 'Konsultan Manajemen', 'Pemimpin Proyek'], relationships: ['Cenderung mandiri dalam hubungan', 'Menghargai pasangan yang cerdas', 'Setia tapi butuh ruang pribadi', 'Komunikasi langsung dan jujur'] },
    'INTP': { name: 'The Thinker', desc: 'Pemikir logis yang suka menganalisis segala sesuatu. Kreatif, inovatif, dan selalu ingin tahu.', strengths: ['Kreativitas', 'Pemikiran logis', 'Rasa ingin tahu tinggi', 'Objektif', 'Adaptif secara intelektual'], weaknesses: ['Sulit memutuskan', 'Kurang praktis', 'Canggung sosial', 'Terlalu analitis', 'Kurang peka perasaan'], careers: ['Ilmuwan', 'Pengembang Software', 'Dosen/Akademisi', 'Penulis Teknis', 'Analis Sistem'], relationships: ['Menghargai kebebasan intelektual', 'Komunikasi berbasis ide', 'Kurang ekspresif secara emosional', 'Mencari pasangan yang merangsang intelektual'] },
    'ENTJ': { name: 'The Commander', desc: 'Pemimpin alami yang karismatik dan tegas. Berorientasi tujuan, efisien, dan visioner.', strengths: ['Kepemimpinan kuat', 'Visioner', 'Pengambil keputusan', 'Efisien dan efektif', 'Percaya diri'], weaknesses: ['Terlalu dominan', 'Kurang sabar', 'Kaku dan keras kepala', 'Kurang empati', 'Workaholic'], careers: ['CEO/Eksekutif', 'Pengusaha', 'Konsultan', 'Pemimpin Proyek', 'Pengacara', 'Manajer Senior'], relationships: ['Menghargai pasangan yang setara', 'Komunikasi langsung', 'Mendukung ambisi pasangan', 'Cenderung memimpin hubungan'] },
    'ENTP': { name: 'The Debater', desc: 'Inovator yang energik dengan pemikiran out-of-the-box. Suka debat dan tantangan intelektual.', strengths: ['Inovatif', 'Pandai berdebat', 'Energik', 'Adaptif', 'Kreatif'], weaknesses: ['Argumentatif', 'Kurang konsisten', 'Kurang detail', 'Cepat bosan', 'Kurang sensitif'], careers: ['Pengusaha', 'Jurnalis', 'Pengacara', 'Konsultan Inovasi', 'Pemasar Digital'], relationships: ['Mencari stimulasi intelektual', 'Suka debat sehat', 'Butuh kebebasan', 'Kreatif dalam hubungan'] },
    'INFJ': { name: 'The Advocate', desc: 'Idealis dengan intuisi kuat dan kepedulian tinggi pada sesama. Bijaksana, kreatif, dan berprinsip.', strengths: ['Empati tinggi', 'Idealis', 'Bijaksana', 'Kreatif', 'Berprinsip'], weaknesses: ['Terlalu sensitif', 'Perfeksionis', 'Sulit membuka diri', 'Cenderung kelelahan', 'Overthinking'], careers: ['Psikolog', 'Konselor', 'Penulis', 'Dosen', 'HR Manager', 'Pekerja Sosial'], relationships: ['Hubungan yang dalam dan bermakna', 'Sangat setia', 'Butuh koneksi emosional', 'Romantis dan perhatian'] },
    'INFP': { name: 'The Mediator', desc: 'Jiwa bebas yang idealis dan kreatif. Penuh empati, setia pada nilai-nilai pribadi, dan selalu mencari makna.', strengths: ['Kreativitas', 'Empati', 'Idealis', 'Adaptif', 'Setia pada nilai'], weaknesses: ['Terlalu sensitif', 'Kurang praktis', 'Sulit mengambil keputusan', 'Cenderung mengkritik diri', 'Mudah kecewa'], careers: ['Penulis', 'Seniman', 'Konselor', 'Desainer', 'Psikolog', 'Musisi'], relationships: ['Mencari makna dalam hubungan', 'Romantis dan idealis', 'Sangat setia', 'Butuh pasangan yang pengertian'] },
    'ENFJ': { name: 'The Protagonist', desc: 'Karismatik dan inspiratif dengan kemampuan memimpin yang alami. Sangat peduli pada perkembangan orang lain.', strengths: ['Karismatik', 'Komunikator ulung', 'Empati', 'Menginspirasi', 'Terorganisir'], weaknesses: ['Terlalu idealis', 'Cenderung mengabaikan diri', 'Terlalu sensitif', 'Sulit menerima kritik', 'Ingin menyenangkan semua orang'], careers: ['Manajer HR', 'Konselor', 'Pemimpin Organisasi', 'Guru/Dosen', 'Public Relations'], relationships: ['Sangat perhatian', 'Membangun hubungan mendalam', 'Mendukung pasangan', 'Butuh apresiasi'] },
    'ENFP': { name: 'The Campaigner', desc: 'Antusias, kreatif, dan sosial. Jiwa bebas yang selalu mencari petualangan dan koneksi dengan orang lain.', strengths: ['Antusias', 'Kreatif', 'Sosial', 'Adaptif', 'Optimis'], weaknesses: ['Kurang fokus', 'Terlalu emosional', 'Kurang teratur', 'Sulit memutuskan', 'Mudah stres'], careers: ['Kreatif/Marketing', 'Jurnalis', 'Public Relations', 'Desainer', 'Konsultan', 'Entertainment'], relationships: ['Butuh variasi dan petualangan', 'Romantis dan ekspresif', 'Sosial dan ramah', 'Mencari koneksi emosional'] },
    'ISTJ': { name: 'The Logistician', desc: 'Praktis, bertanggung jawab, dan dapat diandalkan. Pekerja keras yang menjunjung tinggi tradisi dan aturan.', strengths: ['Bertanggung jawab', 'Teliti', 'Dapat diandalkan', 'Konsisten', 'Praktis'], weaknesses: ['Kaku', 'Kurang fleksibel', 'Sulit beradaptasi', 'Kurang imajinatif', 'Terlalu kritis'], careers: ['Akuntan', 'Auditor', 'Hakim', 'Administrator', 'Militer/Polisi', 'Manajer Operasional'], relationships: ['Setia dan komitmen', 'Praktis dalam cinta', 'Menghargai tradisi', 'Bertanggung jawab'] },
    'ISFJ': { name: 'The Defender', desc: 'Lembut, setia, dan selalu siap membantu. Penjaga harmoni yang sangat memperhatikan kebutuhan orang lain.', strengths: ['Setia', 'Teliti', 'Empati', 'Praktis', 'Dapat diandalkan'], weaknesses: ['Terlalu mengalah', 'Sulit mengatakan tidak', 'Khawatir berlebihan', 'Kurang asertif', 'Takut perubahan'], careers: ['Perawat', 'Guru SD', 'Pekerja Sosial', 'HR', 'Administrasi', 'Konselor'], relationships: ['Sangat setia dan berbakti', 'Perhatian pada detail', 'Menjaga harmoni', 'Romantis secara tradisional'] },
    'ESTJ': { name: 'The Executive', desc: 'Tegas, organisatoris, dan berorientasi hasil. Pemimpin yang efisien dengan standar tinggi.', strengths: ['Kepemimpinan', 'Organisatoris', 'Efisien', 'Tegas', 'Bertanggung jawab'], weaknesses: ['Kaku dan dogmatis', 'Kurang empati', 'Terlalu kritis', 'Kurang fleksibel', 'Workaholic'], careers: ['Manajer', 'Pengusaha', 'Hakim', 'Politikus', 'Militer', 'Project Manager'], relationships: ['Pemimpin dalam rumah tangga', 'Menghargai tradisi', 'Bertanggung jawab', 'Praktis dan langsung'] },
    'ESFJ': { name: 'The Consul', desc: 'Sosial, peduli, dan sangat memperhatikan harmoni. Pribadi yang hangat dan selalu siap membantu.', strengths: ['Sosial', 'Peduli', 'Terorganisir', 'Praktis', 'Setia'], weaknesses: ['Terlalu sensitif', 'Membutuhkan persetujuan', 'Kaku', 'Cenderung mengabaikan diri', 'Sulit menerima perubahan'], careers: ['HR', 'Perawat', 'Guru', 'Pekerja Sosial', 'Event Organizer', 'Customer Service'], relationships: ['Sangat perhatian', 'Butuh apresiasi', 'Menjaga tradisi', 'Sosial dan ramah'] },
    'ISTP': { name: 'The Virtuoso', desc: 'Praktis, mandiri, dan suka petualangan. Ahli dalam memahami cara kerja sesuatu dan pemecah masalah alami.', strengths: ['Mandiri', 'Praktis', 'Pemecah masalah', 'Adaptif', 'Keterampilan teknis'], weaknesses: ['Kurang peka', 'Mudah bosan', 'Cenderung menyendiri', 'Kurang terencana', 'Menghindari komitmen'], careers: ['Insinyur', 'Mekanik', 'Pilot', 'Arsitek', 'Atlet', 'Teknisi'], relationships: ['Mandiri dalam hubungan', 'Butuh kebebasan', 'Praktis dan tidak rumit', 'Menghargai ruang pribadi'] },
    'ISFP': { name: 'The Adventurer', desc: 'Artistik, sensitif, dan penuh perasaan. Jiwa bebas yang mengekspresikan diri melalui seni dan tindakan.', strengths: ['Artistik', 'Sensitif', 'Adaptif', 'Praktis', 'Pengamat yang baik'], weaknesses: ['Terlalu sensitif', 'Kurang terencana', 'Menghindari konflik', 'Kurang percaya diri', 'Mudah stres'], careers: ['Seniman', 'Desainer', 'Musisi', 'Fotografer', 'Pemandu Wisata', 'Chef'], relationships: ['Romantis secara diam-diam', 'Butuh ruang pribadi', 'Ekspresif melalui tindakan', 'Setia tapi mandiri'] },
    'ESTP': { name: 'The Entrepreneur', desc: 'Energik, persuasif, dan penuh aksi. Pengambil risiko yang karismatik dengan kemampuan membaca situasi yang tajam.', strengths: ['Karismatik', 'Praktis', 'Adaptif', 'Pembaca situasi', 'Berani mengambil risiko'], weaknesses: ['Impulsif', 'Kurang sabar', 'Kurang terencana', 'Cenderung provokatif', 'Menghindari komitmen'], careers: ['Pengusaha', 'Sales', 'Investor', 'Atlet', 'Polisi/Detektif', 'Pengacara'], relationships: ['Menantang dan seru', 'Butuh kebebasan', 'Karismatik', 'Praktis dan langsung'] },
    'ESFP': { name: 'The Entertainer', desc: 'Hidup, ceria, dan penuh energi. Pusat perhatian yang membuat orang di sekitarnya merasa bahagia.', strengths: ['Sosial', 'Energik', 'Adaptif', 'Antusias', 'Ramah'], weaknesses: ['Kurang fokus', 'Impulsif', 'Kurang terencana', 'Sensitif terhadap kritik', 'Kurang disiplin'], careers: ['Entertainment', 'Sales', 'Public Relations', 'Event Organizer', 'Pemandu Wisata', 'Guru'], relationships: ['Menyenangkan dan seru', 'Sangat sosial', 'Ekspresif', 'Butuh variasi dan petualangan'] }
};

const RAISEC_RESULTS = {
    R: { name: 'Realistic (Realistis)', color: '#e74c3c', desc: 'Anda bertipe Realistic — praktis, mandiri, dan suka bekerja dengan tangan. Anda menikmati kegiatan fisik, pekerjaan lapangan, dan hal-hal yang nyata dan terukur.', traits: ['Praktis dan mandiri', 'Suka kegiatan fisik', 'Terampil menggunakan alat', 'Terus terang dan jujur', 'Kurang suka teori abstrak'], strengths: ['Keterampilan teknis dan mekanik', 'Ketahanan fisik', 'Pemecahan masalah praktis', 'Kemandirian', 'Ketelitian dalam tugas fisik'], careers: ['Insinyur/Teknisi', 'Arsitek', 'Mekanik', 'Tukang/Kontraktor', 'Pilot', 'Atlet/Instruktur Olahraga', 'Chef', 'Ahli Forensik'], education: ['SMK/Teknik', 'Teknik Sipil', 'Teknik Mesin', 'Arsitektur', 'Ilmu Keolahragaan'], workplace: 'Lingkungan kerja yang praktis, hands-on, dan terstruktur dengan tugas-tugas fisik yang jelas.' },
    I: { name: 'Investigative (Investigatif)', color: '#3498db', desc: 'Anda bertipe Investigative — analitis, intelektual, dan suka memecahkan masalah. Anda menikmati riset, eksperimen, dan memahami hal-hal kompleks.', traits: ['Analitis dan logis', 'Rasa ingin tahu tinggi', 'Suka riset dan data', 'Mandiri dalam berpikir', 'Kurang suka rutinitas'], strengths: ['Pemikiran kritis dan analitis', 'Kemampuan riset', 'Pemecahan masalah kompleks', 'Kreativitas ilmiah', 'Kemampuan matematis'], careers: ['Ilmuwan/Peneliti', 'Dokter', 'Insinyur', 'Programmer/Analis Sistem', 'Psikolog', 'Farmasi', 'Ahli Biologi/Kimia', 'Data Scientist'], education: ['Kedokteran', 'Teknik', 'Ilmu Komputer', 'Biologi/Kimia/Fisika', 'Psikologi', 'Matematika/Statistika'], workplace: 'Lingkungan kerja yang merangsang intelektual, penuh tantangan, dan memberi kebebasan untuk mengeksplorasi ide.' },
    A: { name: 'Artistic (Artistik)', color: '#e67e22', desc: 'Anda bertipe Artistic — kreatif, ekspresif, dan inovatif. Anda menikmati seni, imajinasi, dan kebebasan berekspresi tanpa batasan.', traits: ['Kreatif dan inovatif', 'Ekspresif', 'Menghargai keindahan', 'Mandiri dan nonkonformis', 'Intuitif dan emosional'], strengths: ['Kreativitas dan imajinasi', 'Ekspresi diri', 'Kemampuan desain', 'Kepekaan estetika', 'Fleksibilitas berpikir'], careers: ['Seniman/Desainer Grafis', 'Penulis/Jurnalis', 'Musisi/Penyanyi', 'Aktor/Sutradara', 'Fotografer/Videografer', 'Arsitek', 'Fashion Designer', 'Animator'], education: ['Seni Rupa/Desain', 'Sastra/Bahasa', 'Musik', 'Film/Televisi', 'Arsitektur', 'Desain Komunikasi Visual'], workplace: 'Lingkungan kerja yang fleksibel, ekspresif, dan memberi kebebasan untuk berkreasi tanpa terlalu banyak aturan.' },
    S: { name: 'Social (Sosial)', color: '#2ecc71', desc: 'Anda bertipe Social — ramah, suka menolong, dan peduli pada sesama. Anda menikmati mengajar, konseling, dan kegiatan kemanusiaan.', traits: ['Peduli dan empati', 'Suka menolong', 'Komunikatif', 'Bekerja sama dalam tim', 'Kurang suka pekerjaan teknis'], strengths: ['Empati dan kepekaan sosial', 'Komunikasi interpersonal', 'Kemampuan mengajar', 'Kerja tim', 'Konseling dan mendengarkan'], careers: ['Guru/Dosen', 'Psikolog/Konselor', 'Perawat/Dokter', 'Pekerja Sosial', 'HR/SDM', 'Pelatih/Mentor', 'Pendeta/Ustadz', 'Terapis'], education: ['Pendidikan/Keguruan', 'Psikologi', 'Keperawatan/Kedokteran', 'Ilmu Sosial', 'Bimbingan Konseling', 'Hubungan Internasional'], workplace: 'Lingkungan kerja yang harmonis, kolaboratif, dan berfokus pada hubungan antar manusia serta nilai-nilai kemanusiaan.' },
    E: { name: 'Enterprising (Enterprising)', color: '#9b59b6', desc: 'Anda bertipe Enterprising — karismatik, ambisius, dan suka memimpin. Anda menikmati bisnis, persuasi, dan mencapai target.', traits: ['Karismatik dan persuasif', 'Berorientasi hasil', 'Ambisius', 'Percaya diri', 'Suka tantangan dan kompetisi'], strengths: ['Kepemimpinan', 'Negosiasi dan persuasi', 'Public speaking', 'Jiwa wirausaha', 'Pengambilan keputusan'], careers: ['Pengusaha/Bisnis Owner', 'Manajer/Eksekutif', 'Sales/Marketing', 'Politikus', 'Konsultan Manajemen', 'Pengacara', 'Manajer Proyek', 'Investor'], education: ['Manajemen Bisnis', 'Hukum', 'Marketing/Komunikasi', 'Ekonomi', 'Ilmu Politik', 'Hubungan Masyarakat'], workplace: 'Lingkungan kerja yang dinamis, kompetitif, dan memberi kesempatan untuk memimpin, mempengaruhi, dan mencapai target.' },
    C: { name: 'Conventional (Konvensional)', color: '#1abc9c', desc: 'Anda bertipe Conventional — teliti, teratur, dan suka dengan kepastian. Anda menikmati pekerjaan administrasi, data, dan sistem yang terstruktur.', traits: ['Teliti dan rapi', 'Terorganisir', 'Mengikuti aturan', 'Konsisten dan dapat diandalkan', 'Kurang suka perubahan drastis'], strengths: ['Keterampilan administrasi', 'Manajemen data', 'Ketelitian dan akurasi', 'Organisasi dan scheduling', 'Disiplin dan konsisten'], careers: ['Akuntan/Auditor', 'Administrasi/Office Manager', 'Petugas Pajak', 'Bankir', 'Analis Keuangan', 'Resepsionis', 'Data Entry', 'Sekretaris'], education: ['Akuntansi', 'Administrasi Perkantoran', 'Manajemen', 'Perpajakan', 'Sistem Informasi', 'Kearsipan'], workplace: 'Lingkungan kerja yang terstruktur, stabil, dengan prosedur jelas dan tugas-tugas yang terorganisir secara sistematis.' }
};

// ============================================================
// STATE
// ============================================================

let currentTest = null;
let currentQuestion = 0;
let answers = [];
let timerInterval = null;
let timeLeft = 0;
const MAX_TIME = { iq: 1800, disc: 1200, mbti: 900, raisec: 1200 };

// ============================================================
// NAVIGASI
// ============================================================

function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const page = document.getElementById(id);
    if (page) page.classList.add('active');

    const nav = document.getElementById('bottomNav');
    if (id === 'home' || id === 'riwayat' || id === 'pengaturan') {
        nav.classList.add('visible');
    } else {
        nav.classList.remove('visible');
    }

    if (id === 'home') updateHomeStats();
    if (id === 'riwayat') renderRiwayat();
}

function updateNav(el) {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    el.classList.add('active');
}

function confirmBack() {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay active';
    overlay.id = 'confirmModal';
    overlay.innerHTML = '<div class="modal"><h3>Yakin ingin kembali?</h3><p>Jawaban Anda akan hilang jika kembali ke beranda.</p><div class="modal-actions"><button class="btn btn-secondary btn-sm" onclick="closeModal()">Batal</button><button class="btn btn-primary btn-sm" onclick="goHome()">Ya, Kembali</button></div></div>';
    document.body.appendChild(overlay);
}

function closeModal() {
    const m = document.getElementById('confirmModal');
    if (m) m.remove();
}

function goHome() {
    closeModal();
    stopTimer();
    showPage('home');
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.querySelector('.nav-item:first-child').classList.add('active');
}

// ============================================================
// MEMULAI TEST
// ============================================================

function startTest(type) {
    // Check profile
    const p = getProfile();
    if (!p) {
        pendingTest = type;
        document.getElementById('profileModal').classList.add('active');
        document.getElementById('profileName').value = '';
        document.getElementById('profileAge').value = '';
        return;
    }

    currentTest = type;
    currentQuestion = 0;
    answers = [];

    if (type === 'iq') {
        answers = new Array(IQ_QUESTIONS.length).fill(null);
        timeLeft = MAX_TIME.iq;
    } else if (type === 'disc') {
        answers = DISC_QUESTIONS.map(() => ({ most: null, least: null }));
        timeLeft = MAX_TIME.disc;
    } else if (type === 'mbti') {
        answers = new Array(MBTI_QUESTIONS.length).fill(null);
        timeLeft = MAX_TIME.mbti;
    } else {
        answers = new Array(RAISEC_QUESTIONS.length).fill(null);
        timeLeft = MAX_TIME.raisec;
    }

    const titles = { iq: 'Tes IQ', disc: 'Tes DISC', mbti: 'Tes MBTI', raisec: 'Tes RAISEC' };
    document.getElementById('testTitle').textContent = titles[type] || 'Tes';

    showPage('test');
    renderQuestion();
    startTimer();
}

function startTimer() {
    stopTimer();
    updateTimerDisplay();
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) {
            stopTimer();
            submitTest();
        }
    }, 1000);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function updateTimerDisplay() {
    const m = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const s = String(timeLeft % 60).padStart(2, '0');
    document.getElementById('timer').textContent = m + ':' + s;
    document.getElementById('timer').style.color = timeLeft < 60 ? '#e74c3c' : '#f5576c';
}

// ============================================================
// RENDER SOAL
// ============================================================

function renderQuestion() {
    const container = document.getElementById('testContent');
    const total = getTestTotal();

    document.getElementById('testProgress').textContent = (currentQuestion + 1) + '/' + total;
    document.getElementById('progressFill').style.width = ((currentQuestion) / total * 100) + '%';

    if (currentTest === 'iq') renderIQQuestion(container);
    else if (currentTest === 'disc') renderDISCQuestion(container);
    else if (currentTest === 'mbti') renderMBTIQuestion(container);
    else renderRAISECQuestion(container);
}

function getTestTotal() {
    return currentTest === 'iq' ? IQ_QUESTIONS.length :
           currentTest === 'disc' ? DISC_QUESTIONS.length :
           currentTest === 'mbti' ? MBTI_QUESTIONS.length :
           RAISEC_QUESTIONS.length;
}

function renderIQQuestion(container) {
    const q = IQ_QUESTIONS[currentQuestion];
    const total = IQ_QUESTIONS.length;
    const selected = answers[currentQuestion];

    container.innerHTML = `
        <div class="question-number">Soal ${currentQuestion + 1} dari ${total}</div>
        <div class="question-text">${q.question.replace(/\n/g, '<br>')}</div>
        <div class="options">
            ${q.options.map((opt, i) => `
                <div class="option ${selected === i ? 'selected' : ''}" onclick="selectIQOption(${i})">
                    ${String.fromCharCode(65 + i)}. ${opt}
                </div>
            `).join('')}
        </div>
        <div class="test-nav">
            <button class="btn btn-back" onclick="prevQuestion()" ${currentQuestion === 0 ? 'disabled style="opacity:0.3"' : ''}>Sebelumnya</button>
            ${currentQuestion < total - 1
                ? `<button class="btn btn-primary" onclick="nextQuestion()">Selanjutnya &#8594;</button>`
                : `<button class="btn-submit" onclick="submitTest()" ${selected === null ? 'disabled' : ''}>Lihat Hasil</button>`
            }
        </div>
    `;
}

function selectIQOption(index) {
    if (answers[currentQuestion] === index) return;
    answers[currentQuestion] = index;
    renderQuestion();
    setTimeout(autoAdvance, 300);
}

function autoAdvance() {
    const total = getTestTotal();
    if (currentQuestion < total - 1) {
        nextQuestion();
    } else {
        submitTest();
    }
}

function renderDISCQuestion(container) {
    const q = DISC_QUESTIONS[currentQuestion];
    const total = DISC_QUESTIONS.length;
    const ans = answers[currentQuestion];

    container.innerHTML = `
        <div class="question-number">Soal ${currentQuestion + 1} dari ${total}</div>
        <p class="disc-prompt">Pilih satu yang PALING sesuai dan satu yang PALING TIDAK sesuai dengan diri Anda</p>
        <div class="question-text">${q.situation}</div>
        <div class="disc-options">
            ${q.options.map(opt => `
                <div class="disc-option">
                    <div class="disc-text">${opt.text}</div>
                    <div class="disc-buttons">
                        <button class="disc-btn ${ans.most === opt.label ? 'active-most' : ''}" onclick="selectDISC('${opt.label}', 'most')">Paling</button>
                        <button class="disc-btn ${ans.least === opt.label ? 'active-least' : ''}" onclick="selectDISC('${opt.label}', 'least')">Tidak</button>
                    </div>
                </div>
            `).join('')}
        </div>
        <div class="test-nav">
            <button class="btn btn-back" onclick="prevQuestion()" ${currentQuestion === 0 ? 'disabled style="opacity:0.3"' : ''}>Sebelumnya</button>
            ${currentQuestion < total - 1
                ? `<button class="btn btn-primary" onclick="nextQuestion()">Selanjutnya &#8594;</button>`
                : `<button class="btn-submit disc-submit" onclick="submitTest()" ${(ans.most === null || ans.least === null) ? 'disabled' : ''}>Lihat Hasil</button>`
            }
        </div>
    `;
}

function selectDISC(label, type) {
    const ans = answers[currentQuestion];
    const otherType = type === 'most' ? 'least' : 'most';
    if (ans[otherType] === label) {
        alert('Anda tidak bisa memilih pernyataan yang sama untuk Paling dan Tidak sesuai!');
        return;
    }
    ans[type] = label;
    renderQuestion();
    if (ans.most !== null && ans.least !== null) {
        setTimeout(autoAdvance, 300);
    }
}

function renderMBTIQuestion(container) {
    const q = MBTI_QUESTIONS[currentQuestion];
    const total = MBTI_QUESTIONS.length;
    const selected = answers[currentQuestion];

    container.innerHTML = `
        <div class="question-number">Soal ${currentQuestion + 1} dari ${total}</div>
        <p class="disc-prompt">Pilih satu pernyataan yang paling menggambarkan diri Anda</p>
        <div class="mbti-options">
            ${q.options.map((opt, i) => `
                <div class="mbti-option ${selected === i ? 'selected' : ''}" onclick="selectMBTIOption(${i})">
                    <div class="mbti-text">${opt.text}</div>
                </div>
            `).join('')}
        </div>
        <div class="test-nav">
            <button class="btn btn-back" onclick="prevQuestion()" ${currentQuestion === 0 ? 'disabled style="opacity:0.3"' : ''}>Sebelumnya</button>
            ${currentQuestion < total - 1
                ? `<button class="btn btn-primary" onclick="nextQuestion()">Selanjutnya &#8594;</button>`
                : `<button class="btn-submit mbti-submit" onclick="submitTest()" ${selected === null ? 'disabled' : ''}>Lihat Hasil</button>`
            }
        </div>
    `;
}

function selectMBTIOption(index) {
    if (answers[currentQuestion] === index) return;
    answers[currentQuestion] = index;
    renderQuestion();
    setTimeout(autoAdvance, 300);
}

function renderRAISECQuestion(container) {
    const q = RAISEC_QUESTIONS[currentQuestion];
    const total = RAISEC_QUESTIONS.length;
    const selected = answers[currentQuestion];

    const typeNames = { R: 'Realistic', I: 'Investigative', A: 'Artistic', S: 'Social', E: 'Enterprising', C: 'Conventional' };

    container.innerHTML = `
        <div class="question-number">Soal ${currentQuestion + 1} dari ${total}</div>
        <p class="disc-prompt" style="margin-bottom:6px;">Apakah Anda tertarik dengan kegiatan berikut?</p>
        <div class="question-text">${q.text}</div>
        <div class="raisec-options">
            <div class="raisec-btn ${selected === true ? 'active-yes' : ''}" onclick="selectRAISECOption(true)">
                <span class="raisec-icon">&#10003;</span> Ya, Tertarik
            </div>
            <div class="raisec-btn ${selected === false ? 'active-no' : ''}" onclick="selectRAISECOption(false)">
                <span class="raisec-icon">&#10007;</span> Tidak Tertarik
            </div>
        </div>
        <div class="test-nav">
            <button class="btn btn-back" onclick="prevQuestion()" ${currentQuestion === 0 ? 'disabled style="opacity:0.3"' : ''}>Sebelumnya</button>
            ${currentQuestion < total - 1
                ? `<button class="btn btn-primary" onclick="nextQuestion()">Selanjutnya &#8594;</button>`
                : `<button class="btn-submit raisec-submit" onclick="submitTest()" ${selected === null ? 'disabled' : ''}>Lihat Hasil</button>`
            }
        </div>
    `;
}

function selectRAISECOption(value) {
    if (answers[currentQuestion] === value) return;
    answers[currentQuestion] = value;
    renderQuestion();
    setTimeout(autoAdvance, 300);
}

function nextQuestion() {
    const total = getTestTotal();
    if (currentQuestion < total - 1) {
        currentQuestion++;
        renderQuestion();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
    }
}

// ============================================================
// HASIL & RIWAYAT
// ============================================================

function submitTest() {
    stopTimer();
    if (currentTest === 'iq') showIQResult();
    else if (currentTest === 'disc') showDISCResult();
    else if (currentTest === 'mbti') showMBTIResult();
    else showRAISECResult();
}

function getHistory() {
    try {
        return JSON.parse(localStorage.getItem('iqku_history')) || [];
    } catch { return []; }
}

function saveHistory(entry) {
    const p = getProfile();
    if (p) { entry.userName = p.name; entry.userAge = p.age; }
    const h = getHistory();
    h.unshift(entry);
    localStorage.setItem('iqku_history', JSON.stringify(h));
}

function getTimeStr() {
    const d = new Date();
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function updateHomeStats() {
    const h = getHistory();
    const total = h.length;
    document.getElementById('totalTests').textContent = total;

    const iqEntries = h.filter(e => e.type === 'iq');
    if (iqEntries.length > 0) {
        const avg = Math.round(iqEntries.reduce((s, e) => s + e.iqScore, 0) / iqEntries.length);
        document.getElementById('avgScore').textContent = avg;
    } else {
        document.getElementById('avgScore').textContent = '-';
    }

    if (total > 0) {
        const last = h[0];
        const labels = { iq: 'IQ', disc: 'DISC', mbti: 'MBTI', raisec: 'RAISEC' };
        document.getElementById('lastTest').textContent = labels[last.type] || '-';
    } else {
        document.getElementById('lastTest').textContent = '-';
    }
    updateGreeting();
}

function getProfile() {
    try { return JSON.parse(localStorage.getItem('iqku_profile')); } catch(e) { return null; }
}

function saveProfile() {
    const name = document.getElementById('profileName').value.trim();
    const age = document.getElementById('profileAge').value.trim();
    if (!name) { alert('Mohon isi nama lengkap.'); return; }
    if (!age || parseInt(age) < 5 || parseInt(age) > 100) { alert('Mohon isi usia (5-100 tahun).'); return; }
    const p = { name, age: parseInt(age) };
    localStorage.setItem('iqku_profile', JSON.stringify(p));
    document.getElementById('profileModal').classList.remove('active');
    updateGreeting();
    // Start pending test if any
    if (pendingTest) {
        const t = pendingTest;
        pendingTest = null;
        startTest(t);
    }
}

function updateGreeting() {
    const p = getProfile();
    document.getElementById('greetingText').textContent = p ? 'Halo, ' + p.name + '!' : 'Halo, Pengguna!';
}

let pendingTest = null;

function showRiwayat() {
    showPage('riwayat');
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.querySelectorAll('.nav-item')[1].classList.add('active');
    renderRiwayat();
}

function renderRiwayat(filter) {
    filter = filter || 'all';
    const h = getHistory();
    const filtered = filter === 'all' ? h : h.filter(e => e.type === filter);
    const list = document.getElementById('riwayatList');

    if (filtered.length === 0) {
        list.innerHTML = '<div class="riwayat-empty"><div class="riwayat-empty-icon">&#128203;</div><p>Belum ada riwayat tes</p></div>';
        return;
    }

    list.innerHTML = filtered.map(e => {
        const icons = { iq: '&#931;', disc: '&#9733;', mbti: '&#9729;', raisec: '&#9878;' };
        const labels = { iq: 'Tes IQ', disc: 'Tes DISC', mbti: 'Tes MBTI', raisec: 'Tes RAISEC' };
        let resultText = '';
        if (e.type === 'iq') resultText = `IQ ${e.iqScore} - ${e.label}`;
        else if (e.type === 'disc') resultText = `${e.topType} - ${e.typeName}`;
        else if (e.type === 'mbti') resultText = `${e.mbtiType} - ${e.mbtiName}`;
        else if (e.type === 'raisec') resultText = `${e.topType} - ${e.topName}`;

        return `<div class="riwayat-item" onclick="viewHistory(${e.id})">
            <div class="riwayat-icon ${e.type}">${icons[e.type]}</div>
            <div class="riwayat-body">
                <div class="riwayat-type">${labels[e.type]}</div>
                <div class="riwayat-result">${resultText}</div>
                <div class="riwayat-date">${e.userName ? e.userName + ' (' + e.userAge + ' thn) · ' : ''}${e.date}</div>
            </div>
        </div>`;
    }).join('');
}

function filterRiwayat(filter) {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`.filter-tab[data-filter="${filter}"]`).classList.add('active');
    renderRiwayat(filter);
}

function viewHistory(id) {
    const h = getHistory();
    const entry = h.find(e => e.id === id);
    if (!entry) return;

    currentTest = entry.type;
    answers = entry.answers || [];
    if (entry.type === 'iq') showIQResult(true);
    else if (entry.type === 'disc') showDISCResult(true);
    else if (entry.type === 'mbti') showMBTIResult(true);
    else showRAISECResult(true);
}

// ----- IQ RESULT -----
function showIQResult(fromHistory) {
    const total = IQ_QUESTIONS.length;
    const correct = answers.reduce((sum, ans, idx) => sum + (ans === IQ_QUESTIONS[idx].answer ? 1 : 0), 0);
    const wrong = total - correct;
    const category = IQ_RESULTS.find(r => correct >= r.min && correct <= r.max);
    const iqScore = Math.round(70 + (correct / total) * 80);
    const pct = Math.round((correct / total) * 100);
    const p = getProfile();
    const nameText = p ? p.name : 'Peserta';
    const ageText = p ? p.age + ' tahun' : '';

    if (!fromHistory) {
        saveHistory({ id: Date.now(), type: 'iq', date: getTimeStr(), iqScore, label: category.label, correct, total, answers: [...answers] });
    }

    showPage('result');
    document.getElementById('resultContent').innerHTML = `
        <div class="result-hero" style="background:linear-gradient(135deg,rgba(102,126,234,0.25),rgba(118,75,162,0.25));border:1px solid rgba(102,126,234,0.3);border-radius:20px;padding:28px 24px;text-align:center;margin-bottom:18px;">
            <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:4px;">Hasil Tes IQ &mdash; ${nameText}${ageText ? ', ' + ageText : ''}</div>
            <div style="font-size:3.8rem;font-weight:800;background:linear-gradient(135deg,#667eea,#764ba2);-webkit-background-clip:text;-webkit-text-fill-color:transparent;line-height:1;">${iqScore}</div>
            <div style="font-size:1.1rem;font-weight:700;margin-top:6px;color:var(--text-muted5);">${category.label}</div>
            <div style="font-size:0.85rem;color:var(--text-muted);margin-top:4px;">Skor IQ perkiraan: ${iqScore - 5} &ndash; ${iqScore + 5}</div>
        </div>

        <div class="result-section" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div style="background:rgba(46,204,113,0.1);border:1px solid rgba(46,204,113,0.2);border-radius:14px;padding:16px;text-align:center;">
                <div style="font-size:1.8rem;font-weight:800;color:#2ecc71;">${correct}</div>
                <div style="font-size:0.78rem;color:var(--text-muted);margin-top:2px;">Benar</div>
            </div>
            <div style="background:rgba(231,76,60,0.1);border:1px solid rgba(231,76,60,0.2);border-radius:14px;padding:16px;text-align:center;">
                <div style="font-size:1.8rem;font-weight:800;color:#e74c3c;">${wrong}</div>
                <div style="font-size:0.78rem;color:var(--text-muted);margin-top:2px;">Salah</div>
            </div>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
                <span style="font-size:1.1rem;">&#128202;</span>
                <h3 style="margin:0;">Performa Anda</h3>
            </div>
            <div style="background:var(--bar-bg);border-radius:8px;height:10px;overflow:hidden;margin-bottom:8px;">
                <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#667eea,#764ba2);border-radius:8px;transition:width 1s ease;"></div>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:0.82rem;color:var(--text-muted);">
                <span>Benar ${correct}/${total} soal</span>
                <span style="font-weight:700;color:#667eea;">${pct}%</span>
            </div>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
                <span style="font-size:1.1rem;">&#128161;</span>
                <h3 style="margin:0;">Analisis Hasil</h3>
            </div>
            <p style="line-height:1.7;">${category.desc}</p>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
                <span style="font-size:1.1rem;">&#127919;</span>
                <h3 style="margin:0;">Rekomendasi Pengembangan</h3>
            </div>
            <ul style="list-style:none;padding:0;">
                ${category.recommendations.map((r, i) => '<li style="display:flex;align-items:flex-start;gap:10px;padding:8px 0;' + (i < category.recommendations.length - 1 ? 'border-bottom:1px solid var(--border-color4);' : '') + '"><span style="background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.7rem;font-weight:700;flex-shrink:0;">' + (i + 1) + '</span><span style="line-height:1.5;">' + r + '</span></li>').join('')}
            </ul>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
                <span style="font-size:1.1rem;">&#128221;</span>
                <h3 style="margin:0;">Rincian Jawaban</h3>
            </div>
            ${IQ_QUESTIONS.map((q, i) => {
                const isCorrect = answers[i] === q.answer;
                return '<div style="display:flex;align-items:flex-start;gap:10px;padding:10px 0;border-bottom:1px solid var(--border-color4);">' +
                    '<span style="width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.7rem;font-weight:700;flex-shrink:0;background:' + (isCorrect ? 'rgba(46,204,113,0.15)' : 'rgba(231,76,60,0.15)') + ';color:' + (isCorrect ? '#2ecc71' : '#e74c3c') + ';">' + (i + 1) + '</span>' +
                    '<div style="flex:1;min-width:0;">' +
                        '<div style="font-size:0.82rem;font-weight:600;margin-bottom:3px;">' + q.question.split('\n')[0].substring(0, 50) + (q.question.split('\n')[0].length > 50 ? '...' : '') + '</div>' +
                        '<div style="font-size:0.78rem;color:var(--text-muted);">Jawaban: <span style="color:' + (isCorrect ? '#2ecc71' : '#e74c3c') + ';font-weight:600;">' + (answers[i] !== null ? q.options[answers[i]] : '-') + '</span>' +
                        (!isCorrect ? ' <span style="color:var(--text-dim);">(Benar: ' + q.options[q.answer] + ')</span>' : '') + '</div>' +
                    '</div>' +
                '</div>';
            }).join('')}
        </div>

        <div class="result-actions">
            <button class="btn btn-secondary" onclick="showPage('home')">Beranda</button>
            <button class="btn btn-primary" onclick="retakeTest()">Ulangi Tes</button>
        </div>
        <div class="share-actions print-hide">
            <button class="btn-share btn-share-pdf" onclick="printResult()">&#128424; Cetak/PDF</button>
            <button class="btn-share btn-share-wa" onclick="shareWhatsApp()">&#128172; WhatsApp</button>
            <button class="btn-share btn-share-bt" onclick="shareBluetooth()">&#128228; Bagikan</button>
        </div>
    `;
}

// ----- DISC RESULT -----
function showDISCResult(fromHistory) {
    const scores = { D: 0, I: 0, S: 0, C: 0 };
    answers.forEach(a => {
        if (a.most) scores[a.most] = (scores[a.most] || 0) + 1;
        if (a.least) scores[a.least] = (scores[a.least] || 0) - 1;
    });

    const rawScores = {};
    Object.keys(scores).forEach(k => rawScores[k] = scores[k]);
    const min = Math.min(...Object.values(scores));
    const max = Math.max(...Object.values(scores));
    const range = max - min || 1;
    Object.keys(scores).forEach(k => {
        scores[k] = Math.round(((scores[k] - min) / range) * 100);
    });

    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const topType = sorted[0][0];
    const data = DISC_RESULTS[topType];
    const p = getProfile();
    const nameText = p ? p.name : 'Peserta';
    const ageText = p ? p.age + ' tahun' : '';

    if (!fromHistory) {
        saveHistory({ id: Date.now(), type: 'disc', date: getTimeStr(), topType, typeName: data.name, scores, rawScores, answers: JSON.parse(JSON.stringify(answers)) });
    }

    const discIcons = { D: '&#9889;', I: '&#9728;', S: '&#9829;', C: '&#9881;' };
    const discNames = { D: 'Dominance', I: 'Influence', S: 'Steadiness', C: 'Compliance' };

    showPage('result');
    document.getElementById('resultContent').innerHTML = `
        <div class="result-hero" style="background:linear-gradient(135deg,rgba(240,147,251,0.2),rgba(245,87,108,0.2));border:1px solid rgba(240,147,251,0.3);border-radius:20px;padding:28px 24px;text-align:center;margin-bottom:18px;">
            <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:4px;">Hasil Tes DISC &mdash; ${nameText}${ageText ? ', ' + ageText : ''}</div>
            <div style="font-size:2.8rem;font-weight:800;color:${data.color};line-height:1;">${topType}</div>
            <div style="font-size:1.1rem;font-weight:700;margin-top:6px;color:var(--text-muted5);">${data.name}</div>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#128161;</span>
                <h3 style="margin:0;">Deskripsi Kepribadian</h3>
            </div>
            <p style="line-height:1.7;">${data.desc}</p>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#128202;</span>
                <h3 style="margin:0;">Grafik Kepribadian</h3>
            </div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px;">
                ${['D','I','S','C'].map(k => '<div style="text-align:center;">' +
                    '<div style="display:flex;flex-direction:column;align-items:center;height:120px;justify-content:flex-end;">' +
                        '<div style="font-size:0.72rem;font-weight:600;color:' + DISC_RESULTS[k].color + ';margin-bottom:6px;">' + (rawScores[k] > 0 ? '+' : '') + rawScores[k] + '</div>' +
                        '<div style="width:36px;height:100%;background:var(--bar-bg);border-radius:8px;position:relative;overflow:hidden;display:flex;align-items:flex-end;">' +
                            '<div style="width:100%;height:' + scores[k] + '%;background:' + DISC_RESULTS[k].color + ';border-radius:8px;transition:height 1s ease;"></div>' +
                        '</div>' +
                    '</div>' +
                    '<div style="margin-top:8px;font-size:0.82rem;font-weight:700;color:' + DISC_RESULTS[k].color + ';">' + discIcons[k] + ' ' + k + '</div>' +
                    '<div style="font-size:0.68rem;color:var(--text-muted);">' + discNames[k].substring(0, 6) + '</div>' +
                '</div>').join('')}
            </div>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#9989;</span>
                <h3 style="margin:0;">Kelebihan Anda</h3>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${data.positive.map(p => '<span style="background:rgba(46,204,113,0.12);border:1px solid rgba(46,204,113,0.2);color:#2ecc71;padding:6px 14px;border-radius:20px;font-size:0.82rem;font-weight:500;">' + p + '</span>').join('')}
            </div>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#128269;</span>
                <h3 style="margin:0;">Area Pengembangan</h3>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${data.negative.map(p => '<span style="background:rgba(231,76,60,0.1);border:1px solid rgba(231,76,60,0.18);color:#e74c3c;padding:6px 14px;border-radius:20px;font-size:0.82rem;font-weight:500;">' + p + '</span>').join('')}
            </div>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#128737;</span>
                <h3 style="margin:0;">Kekuatan Utama</h3>
            </div>
            <ul style="list-style:none;padding:0;">
                ${data.strengths.map((s, i) => '<li style="display:flex;align-items:center;gap:10px;padding:7px 0;' + (i < data.strengths.length - 1 ? 'border-bottom:1px solid var(--border-color4);' : '') + '"><span style="color:' + data.color + ';font-size:0.9rem;">&#9654;</span> ' + s + '</li>').join('')}
            </ul>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#128188;</span>
                <h3 style="margin:0;">Karier yang Cocok</h3>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${data.careers.map(c => '<span style="background:rgba(102,126,234,0.12);border:1px solid rgba(102,126,234,0.2);color:#667eea;padding:6px 14px;border-radius:20px;font-size:0.82rem;font-weight:500;">' + c + '</span>').join('')}
            </div>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#128172;</span>
                <h3 style="margin:0;">Tips Komunikasi</h3>
            </div>
            <ul style="list-style:none;padding:0;">
                ${data.communication.map((c, i) => '<li style="display:flex;align-items:flex-start;gap:10px;padding:7px 0;' + (i < data.communication.length - 1 ? 'border-bottom:1px solid var(--border-color4);' : '') + '"><span style="color:#667eea;font-size:0.8rem;margin-top:2px;">&#10148;</span> ' + c + '</li>').join('')}
            </ul>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#127793;</span>
                <h3 style="margin:0;">Pengembangan Diri</h3>
            </div>
            <ul style="list-style:none;padding:0;">
                ${data.development.map((d, i) => '<li style="display:flex;align-items:flex-start;gap:10px;padding:7px 0;' + (i < data.development.length - 1 ? 'border-bottom:1px solid var(--border-color4);' : '') + '"><span style="background:linear-gradient(135deg,' + data.color + ',' + data.color + '99);color:#fff;width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.65rem;font-weight:700;flex-shrink:0;">' + (i + 1) + '</span> ' + d + '</li>').join('')}
            </ul>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#127970;</span>
                <h3 style="margin:0;">Lingkungan Kerja Ideal</h3>
            </div>
            <ul style="list-style:none;padding:0;">
                ${(topType === 'D' ? ['Lingkungan yang menantang dan kompetitif','Kebebasan mengambil keputusan','Target yang jelas dan terukur','Otonomi dalam bekerja'] :
                    topType === 'I' ? ['Lingkungan yang sosial dan kolaboratif','Pengakuan dan apresiasi rutin','Kesempatan untuk presentasi','Suasana kerja yang ceria'] :
                    topType === 'S' ? ['Lingkungan yang stabil dan harmonis','Hubungan kerja yang suportif','Rutinitas yang jelas','Apresiasi atas loyalitas'] :
                    ['Lingkungan yang terstruktur','Standar kualitas yang tinggi','Akses ke data dan informasi','Waktu untuk menganalisis']
                ).map((w, i, arr) => '<li style="display:flex;align-items:center;gap:10px;padding:7px 0;' + (i < arr.length - 1 ? 'border-bottom:1px solid var(--border-color4);' : '') + '"><span style="color:#667eea;">&#10003;</span> ' + w + '</li>').join('')}
            </ul>
        </div>

        <div class="result-actions">
            <button class="btn btn-secondary" onclick="showPage('home')">Beranda</button>
            <button class="btn btn-primary" onclick="retakeTest()" style="background:linear-gradient(135deg,#f093fb,#f5576c)">Ulangi Tes</button>
        </div>
        <div class="share-actions print-hide">
            <button class="btn-share btn-share-pdf" onclick="printResult()">&#128424; Cetak/PDF</button>
            <button class="btn-share btn-share-wa" onclick="shareWhatsApp()">&#128172; WhatsApp</button>
            <button class="btn-share btn-share-bt" onclick="shareBluetooth()">&#128228; Bagikan</button>
        </div>
    `;
}

// ----- MBTI RESULT -----
function showMBTIResult(fromHistory) {
    const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

    MBTI_QUESTIONS.forEach((q, i) => {
        if (answers[i] !== null) {
            scores[q.options[answers[i]].letter]++;
        }
    });

    const tieType = ((scores.E >= scores.I) ? 'E' : 'I') +
                    ((scores.S >= scores.N) ? 'S' : 'N') +
                    ((scores.T >= scores.F) ? 'T' : 'F') +
                    ((scores.J >= scores.P) ? 'J' : 'P');

    const finalType = MBTI_TYPES[tieType] ? tieType : 'INTJ';
    const data = MBTI_TYPES[finalType];
    const p = getProfile();
    const nameText = p ? p.name : 'Peserta';
    const ageText = p ? p.age + ' tahun' : '';

    const percentage = (letter) => {
        const pairs = { 'E':'I','I':'E','S':'N','N':'S','T':'F','F':'T','J':'P','P':'J' };
        const total = scores[letter] + scores[pairs[letter]];
        return total > 0 ? Math.round((scores[letter] / total) * 100) : 50;
    };

    if (!fromHistory) {
        saveHistory({ id: Date.now(), type: 'mbti', date: getTimeStr(), mbtiType: finalType, mbtiName: data.name, scores, answers: [...answers] });
    }

    const dims = [
        { left: 'E', right: 'I', leftLabel: 'Extravert', rightLabel: 'Introvert', pct: percentage('E'), color: '#4facfe' },
        { left: 'S', right: 'N', leftLabel: 'Sensing', rightLabel: 'Intuition', pct: percentage('S'), color: '#667eea' },
        { left: 'T', right: 'F', leftLabel: 'Thinking', rightLabel: 'Feeling', pct: percentage('T'), color: '#f093fb' },
        { left: 'J', right: 'P', leftLabel: 'Judging', rightLabel: 'Perceiving', pct: percentage('J'), color: '#2ecc71' }
    ];

    showPage('result');
    document.getElementById('resultContent').innerHTML = `
        <div class="result-hero" style="background:linear-gradient(135deg,rgba(79,172,254,0.2),rgba(0,242,254,0.2));border:1px solid rgba(79,172,254,0.3);border-radius:20px;padding:28px 24px;text-align:center;margin-bottom:18px;">
            <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:4px;">Hasil Tes MBTI &mdash; ${nameText}${ageText ? ', ' + ageText : ''}</div>
            <div style="font-size:3rem;font-weight:800;letter-spacing:8px;background:linear-gradient(135deg,#4facfe,#00f2fe);-webkit-background-clip:text;-webkit-text-fill-color:transparent;line-height:1;">${finalType}</div>
            <div style="font-size:1.05rem;font-weight:600;margin-top:8px;color:var(--text-muted5);">${data.name}</div>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#128161;</span>
                <h3 style="margin:0;">Deskripsi</h3>
            </div>
            <p style="line-height:1.7;">${data.desc}</p>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:14px;">
                <span style="font-size:1.1rem;">&#128200;</span>
                <h3 style="margin:0;">Dimensi Kepribadian</h3>
            </div>
            ${dims.map(d => '<div style="margin-bottom:14px;">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
                    '<span style="font-size:0.85rem;font-weight:700;color:' + (d.pct >= 50 ? d.color : 'var(--text-muted)') + ';">' + d.left + ' <span style="font-weight:400;font-size:0.75rem;">' + d.leftLabel + '</span></span>' +
                    '<span style="font-size:0.85rem;font-weight:700;color:' + (d.pct < 50 ? d.color : 'var(--text-muted)') + ';">' + d.right + ' <span style="font-weight:400;font-size:0.75rem;">' + d.rightLabel + '</span></span>' +
                '</div>' +
                '<div style="display:flex;align-items:center;gap:6px;">' +
                    '<div style="flex:1;height:8px;background:var(--bar-bg);border-radius:4px;overflow:hidden;">' +
                        '<div style="height:100%;width:' + d.pct + '%;background:' + d.color + ';border-radius:4px;transition:width 1s ease;"></div>' +
                    '</div>' +
                    '<span style="font-size:0.75rem;font-weight:700;color:' + d.color + ';min-width:36px;text-align:right;">' + d.pct + '%</span>' +
                '</div>' +
            '</div>').join('')}
        </div>

        <div class="result-section" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div>
                <div style="display:flex;align-items:center;gap:6px;margin-bottom:10px;">
                    <span style="font-size:1rem;">&#9989;</span>
                    <h3 style="margin:0;font-size:0.95rem;">Kelebihan</h3>
                </div>
                <ul style="list-style:none;padding:0;">
                    ${data.strengths.map((s, i) => '<li style="padding:5px 0;font-size:0.85rem;' + (i < data.strengths.length - 1 ? 'border-bottom:1px solid var(--border-color4);' : '') + '">&#10003; ' + s + '</li>').join('')}
                </ul>
            </div>
            <div>
                <div style="display:flex;align-items:center;gap:6px;margin-bottom:10px;">
                    <span style="font-size:1rem;">&#128269;</span>
                    <h3 style="margin:0;font-size:0.95rem;">Kelemahan</h3>
                </div>
                <ul style="list-style:none;padding:0;">
                    ${data.weaknesses.map((s, i) => '<li style="padding:5px 0;font-size:0.85rem;' + (i < data.weaknesses.length - 1 ? 'border-bottom:1px solid var(--border-color4);' : '') + '">&#9888; ' + s + '</li>').join('')}
                </ul>
            </div>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#128188;</span>
                <h3 style="margin:0;">Karier yang Cocok</h3>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${data.careers.map(c => '<span style="background:rgba(79,172,254,0.12);border:1px solid rgba(79,172,254,0.2);color:#4facfe;padding:6px 14px;border-radius:20px;font-size:0.82rem;font-weight:500;">' + c + '</span>').join('')}
            </div>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#128149;</span>
                <h3 style="margin:0;">Hubungan & Interaksi Sosial</h3>
            </div>
            <ul style="list-style:none;padding:0;">
                ${data.relationships.map((r, i) => '<li style="display:flex;align-items:flex-start;gap:10px;padding:7px 0;' + (i < data.relationships.length - 1 ? 'border-bottom:1px solid var(--border-color4);' : '') + '"><span style="color:#f093fb;font-size:0.8rem;margin-top:2px;">&#10148;</span> ' + r + '</li>').join('')}
            </ul>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#127793;</span>
                <h3 style="margin:0;">Rekomendasi Pengembangan Diri</h3>
            </div>
            <ul style="list-style:none;padding:0;">
                ${['Kenali dan manfaatkan kelebihan Anda dalam pekerjaan dan hubungan sehari-hari','Kembangkan area kelemahan dengan kesadaran diri dan latihan','Cari lingkungan yang sesuai dengan tipe kepribadian Anda','Pelajari cara berkomunikasi efektif dengan tipe kepribadian yang berbeda','Gunakan pemahaman ini untuk pengembangan karier dan pribadi'].map((d, i) => '<li style="display:flex;align-items:flex-start;gap:10px;padding:7px 0;' + (i < 4 ? 'border-bottom:1px solid var(--border-color4);' : '') + '"><span style="background:linear-gradient(135deg,#4facfe,#00f2fe);color:#fff;width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.65rem;font-weight:700;flex-shrink:0;">' + (i + 1) + '</span> ' + d + '</li>').join('')}
            </ul>
        </div>

        <div class="result-actions">
            <button class="btn btn-secondary" onclick="showPage('home')">Beranda</button>
            <button class="btn btn-primary" onclick="retakeTest()" style="background:linear-gradient(135deg,#4facfe,#00f2fe)">Ulangi Tes</button>
        </div>
        <div class="share-actions print-hide">
            <button class="btn-share btn-share-pdf" onclick="printResult()">&#128424; Cetak/PDF</button>
            <button class="btn-share btn-share-wa" onclick="shareWhatsApp()">&#128172; WhatsApp</button>
            <button class="btn-share btn-share-bt" onclick="shareBluetooth()">&#128228; Bagikan</button>
        </div>
    `;
}

// ----- RAISEC RESULT -----
function showRAISECResult(fromHistory) {
    const scores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    RAISEC_QUESTIONS.forEach((q, i) => {
        if (answers[i] === true) scores[q.type]++;
    });

    const maxScore = 5;
    const percentages = {};
    Object.keys(scores).forEach(k => {
        percentages[k] = Math.round((scores[k] / maxScore) * 100);
    });

    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const topType = sorted[0][0];
    const hollandCode = sorted.slice(0, 3).map(s => s[0]).join('');
    const data = RAISEC_RESULTS[topType];
    const p = getProfile();
    const nameText = p ? p.name : 'Peserta';
    const ageText = p ? p.age + ' tahun' : '';

    if (!fromHistory) {
        saveHistory({
            id: Date.now(),
            type: 'raisec',
            date: getTimeStr(),
            topType,
            topName: data.name,
            hollandCode,
            scores,
            percentages,
            answers: [...answers]
        });
    }

    const typeNames = { R: 'Realistic', I: 'Investigative', A: 'Artistic', S: 'Social', E: 'Enterprising', C: 'Conventional' };
    const typeColors = { R: '#e74c3c', I: '#3498db', A: '#e67e22', S: '#2ecc71', E: '#9b59b6', C: '#1abc9c' };

    showPage('result');
    document.getElementById('resultContent').innerHTML = `
        <div class="result-hero" style="background:linear-gradient(135deg,rgba(230,126,34,0.2),rgba(211,84,0,0.2));border:1px solid rgba(230,126,34,0.3);border-radius:20px;padding:28px 24px;text-align:center;margin-bottom:18px;">
            <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:4px;">Hasil Tes Minat Bakat &mdash; ${nameText}${ageText ? ', ' + ageText : ''}</div>
            <div style="font-size:2.8rem;font-weight:800;letter-spacing:10px;background:linear-gradient(135deg,${typeColors[sorted[0][0]]},${typeColors[sorted[1][0]]});-webkit-background-clip:text;-webkit-text-fill-color:transparent;line-height:1;">${hollandCode}</div>
            <div style="font-size:1.05rem;font-weight:600;margin-top:8px;color:var(--text-muted5);">${data.name}</div>
            <div style="display:flex;justify-content:center;gap:12px;margin-top:10px;flex-wrap:wrap;">
                ${sorted.map(s => '<span style="font-size:0.72rem;padding:3px 10px;border-radius:12px;font-weight:600;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.08);color:' + typeColors[s[0]] + ';">' + s[0] + ': ' + s[1] + '</span>').join('')}
            </div>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#128161;</span>
                <h3 style="margin:0;">Deskripsi Kepribadian</h3>
            </div>
            <p style="line-height:1.7;">${data.desc}</p>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#128202;</span>
                <h3 style="margin:0;">Grafik Minat RAISEC</h3>
            </div>
            <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin-top:12px;">
                ${['R','I','A','S','E','C'].map(k => '<div style="text-align:center;">' +
                    '<div style="display:flex;flex-direction:column;align-items:center;height:110px;justify-content:flex-end;">' +
                        '<div style="font-size:0.68rem;font-weight:600;color:' + typeColors[k] + ';margin-bottom:4px;">' + scores[k] + '/' + maxScore + '</div>' +
                        '<div style="width:28px;height:100%;background:var(--bar-bg);border-radius:6px;position:relative;overflow:hidden;display:flex;align-items:flex-end;">' +
                            '<div style="width:100%;height:' + percentages[k] + '%;background:' + typeColors[k] + ';border-radius:6px;transition:height 1s ease;"></div>' +
                        '</div>' +
                    '</div>' +
                    '<div style="margin-top:6px;font-size:0.75rem;font-weight:700;color:' + typeColors[k] + ';">' + k + '</div>' +
                    '<div style="font-size:0.62rem;color:var(--text-muted);">' + typeNames[k].substring(0, 4) + '</div>' +
                '</div>').join('')}
            </div>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#128205;</span>
                <h3 style="margin:0;">Karakteristik Utama</h3>
            </div>
            <ul style="list-style:none;padding:0;">
                ${data.traits.map((t, i) => '<li style="display:flex;align-items:center;gap:10px;padding:7px 0;' + (i < data.traits.length - 1 ? 'border-bottom:1px solid var(--border-color4);' : '') + '"><span style="color:' + data.color + ';font-size:0.9rem;">&#9654;</span> ' + t + '</li>').join('')}
            </ul>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#128170;</span>
                <h3 style="margin:0;">Kekuatan Utama</h3>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${data.strengths.map(s => '<span style="background:rgba(46,204,113,0.12);border:1px solid rgba(46,204,113,0.2);color:#2ecc71;padding:6px 14px;border-radius:20px;font-size:0.82rem;font-weight:500;">' + s + '</span>').join('')}
            </div>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#128188;</span>
                <h3 style="margin:0;">Karier yang Cocok</h3>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${data.careers.map(c => '<span style="background:rgba(102,126,234,0.12);border:1px solid rgba(102,126,234,0.2);color:#667eea;padding:6px 14px;border-radius:20px;font-size:0.82rem;font-weight:500;">' + c + '</span>').join('')}
            </div>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#127891;</span>
                <h3 style="margin:0;">Pendidikan yang Disarankan</h3>
            </div>
            <ul style="list-style:none;padding:0;">
                ${data.education.map((e, i) => '<li style="display:flex;align-items:flex-start;gap:10px;padding:7px 0;' + (i < data.education.length - 1 ? 'border-bottom:1px solid var(--border-color4);' : '') + '"><span style="color:#667eea;font-size:0.8rem;margin-top:2px;">&#10148;</span> ' + e + '</li>').join('')}
            </ul>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#127970;</span>
                <h3 style="margin:0;">Lingkungan Kerja Ideal</h3>
            </div>
            <p style="line-height:1.7;background:var(--card-bg2);padding:14px;border-radius:12px;">${data.workplace}</p>
        </div>

        <div class="result-section">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
                <span style="font-size:1.1rem;">&#127793;</span>
                <h3 style="margin:0;">Rekomendasi Pengembangan Diri</h3>
            </div>
            <ul style="list-style:none;padding:0;">
                ${['Kembangkan kekuatan utama Anda dengan mengikuti pelatihan atau workshop terkait','Eksplorasi karier yang sesuai dengan tipe kepribadian RAISEC Anda','Jika ingin meningkatkan minat di area lain, coba kegiatan baru di luar zona nyaman','Gunakan pemahaman ini untuk memilih jurusan kuliah atau jalur karier','Kombinasikan tipe terkuat Anda dengan tipe kedua dan ketiga untuk hasil optimal'].map((d, i) => '<li style="display:flex;align-items:flex-start;gap:10px;padding:7px 0;' + (i < 4 ? 'border-bottom:1px solid var(--border-color4);' : '') + '"><span style="background:linear-gradient(135deg,#e67e22,#d35400);color:#fff;width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.65rem;font-weight:700;flex-shrink:0;">' + (i + 1) + '</span> ' + d + '</li>').join('')}
            </ul>
        </div>

        <div class="result-actions">
            <button class="btn btn-secondary" onclick="showPage('home')">Beranda</button>
            <button class="btn btn-primary" onclick="retakeTest()" style="background:linear-gradient(135deg,#e67e22,#d35400)">Ulangi Tes</button>
        </div>
        <div class="share-actions print-hide">
            <button class="btn-share btn-share-pdf" onclick="printResult()">&#128424; Cetak/PDF</button>
            <button class="btn-share btn-share-wa" onclick="shareWhatsApp()">&#128172; WhatsApp</button>
            <button class="btn-share btn-share-bt" onclick="shareBluetooth()">&#128228; Bagikan</button>
        </div>
    `;
}

function printResult() {
    const p = getProfile();
    const header = p ? '<h3 style="text-align:center;margin-bottom:16px;color:#667eea;">IQ.ku - ' + p.name + ' (' + p.age + ' thn)</h3><hr style="border-color:rgba(0,0,0,0.1);margin-bottom:16px;">' : '';
    const content = document.getElementById('resultContent').innerHTML;
    const w = window.open('', '_blank');
    w.document.write('<html><head><title>Hasil Tes IQ.ku</title><style>body{font-family:sans-serif;padding:20px;max-width:800px;margin:0 auto;color:#222;}h3{font-size:1rem;margin-top:18px;}ul{padding-left:20px;}li{margin-bottom:6px;}.result-section{margin-bottom:16px;}hr{border:none;border-top:1px solid #ddd;}.btn,.share-actions,.bottom-nav{display:none!important;}.result-score{text-align:center;padding:20px 0;}.score-value{font-size:3rem;font-weight:800;}.score-label{font-size:1.1rem;color:#667eea;font-weight:600;}</style></head><body>' + header + content + '<hr><p style="text-align:center;color:#999;font-size:0.8rem;margin-top:24px;">Dicetak dari IQ.ku</p></body></html>');
    w.document.close();
    setTimeout(() => { w.focus(); w.print(); }, 500);
}

function shareWhatsApp() {
    const page = document.getElementById('resultContent');
    if (!page) {
        alert('Tidak ada hasil untuk dibagikan');
        return;
    }

    const p = getProfile();
    const fileName = p ? `Hasil_Tes_${p.name.replace(/\s+/g, '_')}.pdf` : 'Hasil_Tes_IQku.pdf';

    const opt = {
        margin: 10,
        filename: fileName,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(page).save().then(() => {
        const url = 'https://wa.me/?text=' + encodeURIComponent('Hasil tes IQ.ku saya sudah jadi! File PDF terlampir. 📄');
        window.open(url, '_blank');
    }).catch(err => {
        alert('Gagal membuat PDF: ' + err.message);
    });
}

function shareBluetooth() {
    const page = document.getElementById('resultContent');
    if (!page) {
        alert('Tidak ada hasil untuk dibagikan');
        return;
    }

    const p = getProfile();
    const fileName = p ? `Hasil_Tes_${p.name.replace(/\s+/g, '_')}.pdf` : 'Hasil_Tes_IQku.pdf';

    const opt = {
        margin: 10,
        filename: fileName,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(page).outputPdf('blob').then(blob => {
        const file = new File([blob], fileName, { type: 'application/pdf' });
        
        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
            navigator.share({
                title: 'Hasil Tes IQ.ku',
                text: 'Hasil tes IQ.ku saya',
                files: [file]
            }).catch(() => {
                fallbackDownload(blob, fileName);
            });
        } else {
            fallbackDownload(blob, fileName);
        }
    }).catch(err => {
        alert('Gagal membuat PDF: ' + err.message);
    });
}

function fallbackDownload(blob, fileName) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    alert('PDF berhasil diunduh. Anda dapat membagikannya melalui Bluetooth atau aplikasi lain.');
}

function retakeTest() {
    startTest(currentTest);
}

// ============================================================
// LOGIN & PENGATURAN
// ============================================================

function getUsers() {
    try { return JSON.parse(localStorage.getItem('iqku_users')); } catch(e) { return null; }
}

function saveUsers(users) {
    localStorage.setItem('iqku_users', JSON.stringify(users));
}

function getLoginEnabled() {
    return localStorage.getItem('iqku_login_enabled') === 'true';
}

function initUsers() {
    const users = getUsers();
    const newDefaults = [
        { username: 'Arga', password: '171289', role: 'Admin' },
        { username: 'Tamu', password: '', role: 'Guest' }
    ];
    if (!users || users.length < 2) {
        saveUsers(newDefaults);
    }
}

function checkLogin() {
    initUsers();
    if (getLoginEnabled()) {
        document.getElementById('loginError').style.display = 'none';
        showPage('login');
        document.getElementById('bottomNav').classList.remove('visible');
    } else {
        showPage('splash');
    }
}

function doLogin() {
    const username = document.getElementById('loginUser').value.trim();
    const password = document.getElementById('loginPass').value.trim();
    const users = getUsers();
    const user = users.find(u => u.username === username);
    
    if (user) {
        // Check if it's guest user (no password required)
        if (user.role === 'Guest' || user.password === '') {
            localStorage.setItem('iqku_logged_in', 'true');
            localStorage.setItem('iqku_logged_user', username);
            document.getElementById('loginError').style.display = 'none';
            showPage('home');
            return;
        }
        
        // Regular user - check password
        if (user.password === password) {
            localStorage.setItem('iqku_logged_in', 'true');
            localStorage.setItem('iqku_logged_user', username);
            document.getElementById('loginError').style.display = 'none';
            showPage('home');
            return;
        }
    }
    
    document.getElementById('loginError').textContent = 'Username atau password salah.';
    document.getElementById('loginError').style.display = 'block';
}

function loginAsGuest() {
    localStorage.setItem('iqku_logged_in', 'true');
    localStorage.setItem('iqku_logged_user', 'Tamu');
    document.getElementById('loginError').style.display = 'none';
    showPage('home');
}

function showSettings() {
    showPage('pengaturan');
    showSettingsTab('security');
}

function showSettingsTab(tab) {
    document.querySelectorAll('#settingsTabs .filter-tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`#settingsTabs .filter-tab[data-ssettings="${tab}"]`).classList.add('active');

    const p = getLoginEnabled();
    const users = getUsers() || [];
    const loggedUser = localStorage.getItem('iqku_logged_user') || '';

    if (tab === 'security') {
        document.getElementById('settingsContent').innerHTML = `
            <div class="settings-card">
                <h4>&#128274; Keamanan Login</h4>
                <div class="settings-row">
                    <div>
                        <label>Aktifkan Login</label>
                        <div class="settings-hint">Minta username & password saat membuka aplikasi</div>
                    </div>
                    <label class="toggle-switch">
                        <input type="checkbox" id="loginToggle" ${p ? 'checked' : ''} onchange="toggleLogin()">
                        <span class="toggle-slider"></span>
                    </label>
                </div>
            </div>
            <div class="settings-card">
                <h4>&#128273; Ganti Password</h4>
                <div style="display:flex;flex-direction:column;gap:10px;">
                    <input type="password" id="currentPass" class="form-input" placeholder="Password saat ini">
                    <input type="password" id="newPass" class="form-input" placeholder="Password baru">
                    <input type="password" id="confirmPass" class="form-input" placeholder="Konfirmasi password baru">
                    <button class="btn btn-primary btn-sm" onclick="changePassword()" style="align-self:flex-start;">Simpan Password</button>
                    <div id="passMsg" style="font-size:0.82rem;"></div>
                </div>
            </div>
            <div style="text-align:center;padding:10px 0;">
                <button class="btn btn-secondary btn-sm" onclick="logout()">Keluar</button>
            </div>
        `;
    } else {
        document.getElementById('settingsContent').innerHTML = `
            <div class="settings-card">
                <h4>&#128101; Daftar Pengguna</h4>
                <div id="userList">
                    ${users.map(u => `
                        <div class="user-item">
                            <div class="user-info">
                                <span class="user-name">${u.username}</span>
                                <span class="user-role">${u.role}</span>
                            </div>
                            <div class="user-actions">
                                ${u.username === 'Tamu' ? '<span style="font-size:0.72rem;color:rgba(255,255,255,0.3);">Tamu</span>' : 
                                  u.username !== loggedUser ? `<button class="btn-danger" onclick="deleteUser('${u.username}')">Hapus</button>` : '<span style="font-size:0.72rem;color:rgba(255,255,255,0.3);">(Anda)</span>'}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="settings-card">
                <h4>&#10133; Tambah Pengguna</h4>
                <div style="display:flex;flex-direction:column;gap:10px;">
                    <input type="text" id="newUsername" class="form-input" placeholder="Username baru">
                    <input type="password" id="newUserPass" class="form-input" placeholder="Password">
                    <select id="newUserRole" class="form-input" style="appearance:auto;">
                        <option value="Admin">Admin</option>
                        <option value="User">User</option>
                    </select>
                    <button class="btn btn-primary btn-sm" onclick="addUser()" style="align-self:flex-start;">Tambah Pengguna</button>
                    <div id="userMsg" style="font-size:0.82rem;"></div>
                </div>
            </div>
        `;
    }
}

function toggleLogin() {
    const enabled = document.getElementById('loginToggle').checked;
    localStorage.setItem('iqku_login_enabled', enabled ? 'true' : 'false');
    if (!enabled) {
        localStorage.removeItem('iqku_logged_in');
        localStorage.removeItem('iqku_logged_user');
    }
}

function changePassword() {
    const current = document.getElementById('currentPass').value.trim();
    const newP = document.getElementById('newPass').value.trim();
    const confirm = document.getElementById('confirmPass').value.trim();
    const msg = document.getElementById('passMsg');

    const loggedUser = localStorage.getItem('iqku_logged_user') || 'Arga';
    const users = getUsers();
    const user = users.find(u => u.username === loggedUser);
    
    if (loggedUser === 'Tamu') {
        msg.style.color = '#e74c3c';
        msg.textContent = 'Pengguna Tamu tidak dapat mengubah password.';
        return;
    }
    
    if (!user || user.password !== current) {
        msg.style.color = '#e74c3c';
        msg.textContent = 'Password saat ini salah.';
        return;
    }
    if (newP.length < 4) {
        msg.style.color = '#e74c3c';
        msg.textContent = 'Password baru minimal 4 karakter.';
        return;
    }
    if (newP !== confirm) {
        msg.style.color = '#e74c3c';
        msg.textContent = 'Konfirmasi password tidak cocok.';
        return;
    }
    user.password = newP;
    saveUsers(users);
    msg.style.color = '#2ecc71';
    msg.textContent = 'Password berhasil diubah.';
    document.getElementById('currentPass').value = '';
    document.getElementById('newPass').value = '';
    document.getElementById('confirmPass').value = '';
}

function addUser() {
    const username = document.getElementById('newUsername').value.trim();
    const password = document.getElementById('newUserPass').value.trim();
    const role = document.getElementById('newUserRole').value;
    const msg = document.getElementById('userMsg');

    if (!username || !password) {
        msg.style.color = '#e74c3c';
        msg.textContent = 'Username dan password harus diisi.';
        return;
    }
    const users = getUsers();
    if (users.find(u => u.username === username)) {
        msg.style.color = '#e74c3c';
        msg.textContent = 'Username sudah ada.';
        return;
    }
    users.push({ username, password, role });
    saveUsers(users);
    document.getElementById('newUsername').value = '';
    document.getElementById('newUserPass').value = '';
    msg.style.color = '#2ecc71';
    msg.textContent = 'Pengguna berhasil ditambahkan.';
    showSettingsTab('users');
}

function deleteUser(username) {
    if (username === 'Tamu') {
        alert('Pengguna Tamu tidak dapat dihapus.');
        return;
    }
    if (!confirm('Hapus pengguna "' + username + '"?')) return;
    let users = getUsers();
    users = users.filter(u => u.username !== username);
    saveUsers(users);
    showSettingsTab('users');
}

function logout() {
    localStorage.removeItem('iqku_logged_in');
    localStorage.removeItem('iqku_logged_user');
    showPage('login');
    document.getElementById('bottomNav').classList.remove('visible');
}

// ============================================================
// SHARE SERVER
// ============================================================

function getShareAPI() {
    if (window.electronAPI && window.electronAPI.shareStart) return window.electronAPI;
    if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.ShareServer) {
        return {
            shareStart: () => window.Capacitor.Plugins.ShareServer.start(),
            shareStop: () => window.Capacitor.Plugins.ShareServer.stop()
        };
    }
    // Web implementation
    return {
        shareStart: () => {
            return new Promise((resolve) => {
                const shareUrl = window.location.origin + '/share';
                resolve({ success: true, url: shareUrl });
            });
        },
        shareStop: () => {
            return new Promise((resolve) => {
                resolve({ success: true });
            });
        }
    };
}

function showShareModal() {
    const modal = document.getElementById('shareModal');
    modal.classList.add('active');
    document.getElementById('shareModalStatus').textContent = 'Memulai server...';
    document.getElementById('shareModalStatus').style.display = 'block';
    document.getElementById('shareUrlContainer').style.display = 'none';
    document.getElementById('shareError').style.display = 'none';

    const api = getShareAPI();
    if (api) {
        api.shareStart().then(result => {
            if (result.success) {
                document.getElementById('shareModalStatus').style.display = 'none';
                document.getElementById('shareUrlContainer').style.display = 'block';
                document.getElementById('shareUrl').textContent = result.url;
            } else {
                document.getElementById('shareModalStatus').style.display = 'none';
                document.getElementById('shareError').textContent = 'Gagal: ' + result.error;
                document.getElementById('shareError').style.display = 'block';
            }
        });
    } else {
        document.getElementById('shareModalStatus').style.display = 'none';
        document.getElementById('shareError').textContent = 'Fitur ini hanya tersedia di aplikasi desktop/Android.';
        document.getElementById('shareError').style.display = 'block';
    }
}

function stopShareServer() {
    const api = getShareAPI();
    if (api) {
        api.shareStop().then(() => {
            document.getElementById('shareModal').classList.remove('active');
        });
    }
}

// Override showPage to handle login check
const origShowPage = showPage;
showPage = function(id) {
    if (getLoginEnabled() && !localStorage.getItem('iqku_logged_in') && id !== 'login') {
        origShowPage('login');
        document.getElementById('bottomNav').classList.remove('visible');
        return;
    }
    origShowPage(id);
};

// ============================================================
// THEME
// ============================================================

function applyTheme() {
    const theme = localStorage.getItem('iqku_theme');
    const btn = document.getElementById('themeToggle');
    if (theme === 'light') {
        document.documentElement.classList.add('light-theme');
        if (btn) btn.textContent = '☀️';
    } else {
        document.documentElement.classList.remove('light-theme');
        if (btn) btn.textContent = '🌙';
    }
}

function toggleTheme() {
    const isLight = document.documentElement.classList.toggle('light-theme');
    localStorage.setItem('iqku_theme', isLight ? 'light' : 'dark');
    document.getElementById('themeToggle').textContent = isLight ? '☀️' : '🌙';
}

// Initialize app
checkLogin();
applyTheme();

// ============================================================
// KEYBOARD
// ============================================================

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextQuestion();
    if (e.key === 'ArrowLeft') prevQuestion();
    if (e.key === '1') selectIQOption(0);
    if (e.key === '2') selectIQOption(1);
    if (e.key === '3') selectIQOption(2);
    if (e.key === '4') selectIQOption(3);
});
