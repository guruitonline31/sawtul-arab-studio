// =========================================================================
// FILE DATA MATERI SAWTUL ARAB (data.js)
// Anda dapat menambahkan Bab Dasar, Kosakata Kamus, maupun Episode Podcast
// baru di file ini tanpa perlu mengubah kode tampilan di index.html.
// =========================================================================

// -------------------------------------------------------------------------
// 1. KURIKULUM DASAR DARI NOL (5 BAB FONDASI PODCAST)
// -------------------------------------------------------------------------
window.DASAR_CURRICULUM = [
    {
        id: "bab-1",
        shortTitle: "Bab 1: Harakat & Bunyi",
        title: "Bab 1: Fondasi Bacaan & Harakat Dasar",
        goal: "Mengenal tanda baca (harakat) penentu bunyi vokal dan fungsi tata bahasa di akhir kata pada podcast.",
        explanation: "Bahasa Arab ditulis dari kanan ke kiri. Huruf-huruf Arab pada dasarnya adalah konsonan, sedangkan vokal pendek dan panjang ditentukan oleh Harakat. Dalam tata bahasa Arab (Nahwu), harakat akhir sebuah kata sangat penting karena menunjukkan apakah kata itu subjek, objek, atau didahului kata depan.",
        cards: [
            {
                label: "Fathah ( ـَ ) — Bunyi 'A'",
                ar: "كَتَبَ",
                translit: "Kataba",
                meaning: "Dia telah menulis",
                note: "Garis miring di atas huruf. Di akhir kata benda, Fathah sering menandakan Objek (Maf'ul Bih)."
            },
            {
                label: "Kasrah ( ـِ ) — Bunyi 'I'",
                ar: "فِي الْبَيْتِ",
                translit: "Fil-bayti",
                meaning: "Di dalam rumah",
                note: "Garis miring di bawah huruf. Jika kata didahului kata depan seperti 'فِي' (di), huruf akhirnya wajib dibaca Kasrah."
            },
            {
                label: "Dhammah ( ـُ ) — Bunyi 'U'",
                ar: "الطَّالِبُ",
                translit: "Aṭ-ṭālibu",
                meaning: "Mahasiswa itu",
                note: "Tanda seperti wawu kecil di atas huruf. Ini adalah tanda dasar bagi Subjek kalimat."
            },
            {
                label: "Tanwin ( ـً ـٍ ـٌ ) — Akhiran '-an, -in, -un'",
                ar: "طَالِبٌ جَدِيدٌ",
                translit: "Ṭālibun jadīdun",
                meaning: "Seorang mahasiswa baru",
                note: "Harakat ganda di akhir kata benda yang menandakan arti umum/indefinitif ('seorang/sebuah'). Hilang jika kata memakai 'ال' (Al-)."
            },
            {
                label: "Sukun ( ـْ ) & Syaddah/Tasydid ( ـّ )",
                ar: "مِنْ أُمِّي",
                translit: "Min ummī",
                meaning: "Dari ibuku",
                note: "Sukun mematikan huruf (n mati pada 'مِنْ'). Syaddah menggandakan huruf ('مّ' dibaca mm dengan tekanan)."
            }
        ],
        podcastBridge: {
            sentenceAr: "أَنَا طَالِبٌ جَدِيدٌ فِي الْجَامِعَةِ.",
            sentenceTr: "Anā ṭālibun jadīdun fil-jāmi‘ati.",
            sentenceId: "Saya adalah mahasiswa baru di universitas.",
            tip: "Perhatikan! 'طَالِبٌ' memakai Tanwin (-un) karena artinya 'seorang mahasiswa', sedangkan 'الْجَامِعَةِ' memakai Kasrah (-i) karena diawali kata depan 'فِي' (di)."
        },
        quiz: [
            {
                q: "Mengapa kata 'الْجَامِعَةِ' (universitas) pada kalimat 'فِي الْجَامِعَةِ' berakhiran bunyi 'i' (Kasrah)?",
                options: ["Karena didahului kata depan 'فِي' (di)", "Karena menunjukkan waktu lampau", "Karena artinya lebih dari satu"],
                correct: 0,
                explain: "Benar! Kata benda yang diawali kata depan (Huruf Jar) seperti 'فِي' wajib berharakat akhir Kasrah."
            },
            {
                q: "Apa fungsi tanda Tanwin (-un / -an / -in) di akhir kata benda seperti 'طَالِبٌ'?",
                options: ["Menandakan kata kerja perintah", "Menandakan arti umum ('seorang/sebuah')", "Menandakan nama kota"],
                correct: 1,
                explain: "Tepat sekali! Tanwin menunjukkan makna umum (Nakirah), seperti 'seorang pelajar'."
            },
            {
                q: "Tanda baca apakah yang berfungsi menggandakan bunyi konsonan huruf (seperti pada kata 'اللُّغَةَ')?",
                options: ["Sukun", "Syaddah / Tasydid", "Fathah"],
                correct: 1,
                explain: "Betul! Syaddah ( ـّ ) menggandakan bunyi huruf dengan penekanan."
            }
        ]
    },
    {
        id: "bab-2",
        shortTitle: "Bab 2: 3 Jenis Kata",
        title: "Bab 2: Pembagian Kata (Isim, Fi'il, Harf)",
        goal: "Mampu membedakan Kata Benda, Kata Kerja, dan Kata Tugas saat mendengarkan podcast.",
        explanation: "Seluruh kosakata dalam bahasa Arab hanya terbagi menjadi 3 kelompok besar. Jika Anda bisa mengenali ciri-ciri praktisnya, Anda akan mudah memetakan makna kalimat podcast meskipun belum hafal semua artinya.",
        cards: [
            {
                label: "1. ISIM (اِسْم) — Kata Benda, Sifat, Nama",
                ar: "الْكِتَابُ • مَدْرَسَةٌ",
                translit: "Al-kitābu • Madrasatun",
                meaning: "Buku itu • Sebuah sekolah",
                note: "Ciri praktis Isim: Bisa diawali 'ال' (Al-), bisa berakhiran Tanwin, atau berakhiran Ta Marbuthah (ة)."
            },
            {
                label: "Ciri Gender Isim: Mudzakkar & Muannats",
                ar: "طَالِبٌ ← طَالِبَةٌ",
                translit: "Ṭālibun ← Ṭālibatun",
                meaning: "Siswa (Lk) ← Siswi (Pr)",
                note: "Mayoritas kata benda perempuan (Muannats) ditandai dengan huruf Ta Marbuthah (ة) di bagian akhir."
            },
            {
                label: "2. FI'IL (فِعْل) — Kata Kerja",
                ar: "ذَهَبَ • يَذْهَبُ • اِذْهَبْ",
                translit: "Żahaba • Yażhabu • Iżhab",
                meaning: "Telah pergi • Sedang/akan pergi • Pergilah!",
                note: "Fi'il terikat waktu (Lampau/Madhi, Sekarang/Mudhari', Perintah/Amr) dan tidak pernah memakai 'ال' maupun Tanwin."
            },
            {
                label: "3. HARF (حَرْف) — Kata Depan & Sambung",
                ar: "فِي • مِنْ • إِلَى • وَ",
                translit: "Fī • Min • Ilā • Wa",
                meaning: "Di • Dari • Ke • Dan",
                note: "Kata tugas pendek yang maknanya baru sempurna jika digabungkan dengan kata lain."
            }
        ],
        podcastBridge: {
            sentenceAr: "أَتَوَضَّأُ ثُمَّ أُصَلِّي الْفَجْرَ فِي الْمَسْجِدِ.",
            sentenceTr: "Atawaḍḍa'u ṡumma uṣallil-fajra fil-masjidi.",
            sentenceId: "Saya berwudhu kemudian shalat Subuh di masjid.",
            tip: "Lihat komposisinya: 'أَتَوَضَّأُ' & 'أُصَلِّي' adalah Fi'il (kata kerja), 'ثُمَّ' & 'فِي' adalah Harf (kata tugas), dan 'الْفَجْرَ' & 'الْمَسْجِدِ' adalah Isim (berciri awalan 'ال')."
        },
        quiz: [
            {
                q: "Manakah di bawah ini yang merupakan ciri khas ISIM (Kata Benda)?",
                options: ["Diawali 'ال' (Al-) atau berakhiran Ta Marbuthah (ة)", "Selalu bermakna perintah", "Tidak pernah berubah harakatnya"],
                correct: 0,
                explain: "Benar! Awalan 'ال' dan akhiran 'ة' adalah tanda paling mudah mengenali Isim."
            },
            {
                q: "Kata 'يَكْتُبُ' (sedang menulis) termasuk dalam jenis kata apa?",
                options: ["Isim", "Fi'il (Kata Kerja)", "Harf"],
                correct: 1,
                explain: "Tepat! Karena menunjukkan aktivitas yang terikat waktu (sedang/akan terjadi)."
            },
            {
                q: "Bagaimana cara mengubah kata 'مُدَرِّسٌ' (guru laki-laki) menjadi guru perempuan?",
                options: ["Menambahkan 'ال' di depan", "Menambahkan Ta Marbuthah (ة) menjadi 'مُدَرِّسَةٌ'", "Menghapus huruf pertama"],
                correct: 1,
                explain: "Sempurna! Ta Marbuthah (ة) mengubah kata benda/sifat maskulin menjadi feminin."
            }
        ]
    },
    {
        id: "bab-3",
        shortTitle: "Bab 3: Kata Tunjuk & Ganti",
        title: "Bab 3: Kata Tunjuk (Isyarah) & Kata Ganti (Dhamir)",
        goal: "Menguasai kata tunjuk (ini/itu) dan kata ganti orang (saya, kamu, dia, kita) beserta akhiran kepemilikannya.",
        explanation: "Dalam percakapan podcast, penutur sangat sering menggunakan kata tunjuk dan kata ganti. Bahasa Arab membedakan kata ganti untuk laki-laki dan perempuan, serta menggunakan akhiran huruf untuk menyatakan kepemilikan ('-ku', '-mu', '-nya').",
        cards: [
            {
                label: "Kata Tunjuk Dekat: INI (لِلْقَرِيب)",
                ar: "هَذَا (Lk) • هَذِهِ (Pr)",
                translit: "Hāżā (Lk) • Hāżihi (Pr)",
                meaning: "Ini (untuk maskulin) • Ini (untuk feminin)",
                note: "Contoh: هَذَا كِتَابٌ (Ini buku), هَذِهِ مَدْرَسَةٌ (Ini sekolah - karena ada ة)."
            },
            {
                label: "Kata Tunjuk Jauh: ITU (لِلْبَعِيد)",
                ar: "ذَلِكَ (Lk) • تِلْكَ (Pr)",
                translit: "Żālika (Lk) • Tilka (Pr)",
                meaning: "Itu (untuk maskulin) • Itu (untuk feminin)",
                note: "Contoh: ذَلِكَ بَيْتٌ (Itu rumah), تِلْكَ سَيَّارَةٌ (Itu mobil)."
            },
            {
                label: "Kata Ganti Terpisah (Subjek Utama)",
                ar: "أَنَا • أَنْتَ • أَنْتِ • هُوَ • هِيَ • نَحْنُ",
                translit: "Anā • Anta • Anti • Huwa • Hiya • Naḥnu",
                meaning: "Saya • Kamu(Lk) • Kamu(Pr) • Dia(Lk) • Dia(Pr) • Kami",
                note: "Digunakan sebagai subjek kalimat, misalnya: أَنَا أَحْمَدُ (Saya Ahmad)."
            },
            {
                label: "Akhiran Kepemilikan (Dhamir Muttashil)",
                ar: "بَيْتِي • بَيْتُكَ • بَيْتُكِ • بَيْتُهُ • بَيْتُهَا",
                translit: "Baytī • Baytuka • Baytuki • Baytuhu • Baytuhā",
                meaning: "Rumahku • Rumahmu(Lk) • Rumahmu(Pr) • Rumahnya(Lk) • Rumahnya(Pr)",
                note: "Cukup tempelkan akhiran (-ī, -ka, -ki, -hu, -hā) di belakang kata benda."
            }
        ],
        podcastBridge: {
            sentenceAr: "أَتَنَاوَلُ الْفُطُورَ مَعَ أُسْرَتِي فِي الْبَيْتِ.",
            sentenceTr: "Atanāwalul-fuṭūra ma‘a usratī fil-bayti.",
            sentenceId: "Saya sarapan pagi bersama keluargaku di rumah.",
            tip: "Kata 'أُسْرَتِي' berasal dari 'أُسْرَةٌ' (keluarga) + akhiran 'ـِي' (-ku), sehingga bermakna 'keluargaku'."
        },
        quiz: [
            {
                q: "Jika ingin menunjuk sebuah mobil ('سَيَّارَةٌ' - berakhiran ة), kata tunjuk 'ini' yang tepat adalah...",
                options: ["هَذَا سَيَّارَةٌ", "هَذِهِ سَيَّارَةٌ", "ذَلِكَ سَيَّارَةٌ"],
                correct: 1,
                explain: "Benar! Karena 'سَيَّارَةٌ' berbentuk Muannats (perempuan), maka menggunakan 'هَذِهِ'."
            },
            {
                q: "Apa arti dari kata 'كِتَابُكَ' (Kitābuka)?",
                options: ["Bukuku", "Bukumu (laki-laki)", "Bukunya (perempuan)"],
                correct: 1,
                explain: "Tepat! Akhiran 'ـكَ' (-ka) menunjukkan kepemilikan 'kamu laki-laki'."
            },
            {
                q: "Kata ganti bahasa Arab untuk 'Kami / Kita' adalah...",
                options: ["هُوَ", "أَنْتِ", "نَحْنُ"],
                correct: 2,
                explain: "Betul! 'نَحْنُ' (Naḥnu) artinya Kami / Kita."
            }
        ]
    },
    {
        id: "bab-4",
        shortTitle: "Bab 4: Pola Kalimat",
        title: "Bab 4: Struktur Kalimat Dasar Podcast",
        goal: "Memahami dua pola kalimat inti dalam bahasa Arab: Jumlah Ismiyah dan Jumlah Fi'liyah.",
        explanation: "Setiap kalimat dalam podcast berbahasa Arab pasti mengikuti salah satu dari dua pola utama ini. Memahami perbedaannya membantu Anda langsung menangkap siapa pelakunya dan apa yang terjadi.",
        cards: [
            {
                label: "Pola 1: Jumlah Ismiyah (Kalimat Nominal)",
                ar: "الْعِلْمُ نُورٌ",
                translit: "Al-‘ilmu nūrun",
                meaning: "Ilmu itu adalah cahaya",
                note: "Diawali Kata Benda (Isim). Terdiri dari Mubtada (Subjek: الْعِلْمُ) + Khabar (Predikat: نُورٌ). Keduanya berharakat Dhammah."
            },
            {
                label: "Pola 2: Jumlah Fi'liyah (Kalimat Verbal)",
                ar: "يَقْرَأُ الطَّالِبُ الْقُرْآنَ",
                translit: "Yaqra'uṭ-ṭālibul-Qur'āna",
                meaning: "Mahasiswa itu membaca Al-Qur'an",
                note: "Diawali Kata Kerja (Fi'il). Urutannya: Kata Kerja (يَقْرَأُ) + Pelaku/Dhammah (الطَّالِبُ) + Objek/Fathah (الْقُرْآنَ)."
            },
            {
                label: "Kunci Awalan Fi'il Mudhari' (Sedang/Rutin)",
                ar: "أَكْتُبُ • نَكْتُبُ • يَكْتُبُ • تَكْتُبُ",
                translit: "Aktubu • Naktubu • Yaktubu • Taktubu",
                meaning: "Saya menulis • Kami menulis • Dia(Lk) menulis • Kamu(Lk)/Dia(Pr) menulis",
                note: "Perhatikan huruf depan kata kerja (أ، ن، ي، ت) untuk langsung tahu siapa pelakunya!"
            }
        ],
        podcastBridge: {
            sentenceAr: "أَسْتَيْقِظُ مِنَ النَّوْمِ صَبَاحًا.",
            sentenceTr: "Astayqiẓu minan-nawmi ṣabāḥan.",
            sentenceId: "Saya bangun dari tidur di pagi hari.",
            tip: "Kata kerja 'أَسْتَيْقِظُ' diawali huruf Hamzah 'أَ', sehingga kita langsung tahu pelakunya adalah 'Saya' (أَنَا) meskipun kata 'أَنَا' tidak ditulis!"
        },
        quiz: [
            {
                q: "Dalam kalimat 'يُحِبُّ أَحْمَدُ اللُّغَةَ' (Ahmad menyukai bahasa), mengapa 'اللُّغَةَ' berharakat akhir Fathah?",
                options: ["Karena ia adalah Objek (Maf'ul Bih)", "Karena ia adalah Pelaku", "Karena diawali huruf Jar"],
                correct: 0,
                explain: "Benar! Objek yang dikenai pekerjaan (Maf'ul Bih) selalu berharakat Fathah (Manshub)."
            },
            {
                q: "Jika sebuah kata kerja diawali huruf 'نَـ' seperti 'نَذْهَبُ', siapakah pelakunya?",
                options: ["Saya", "Kami / Kita", "Dia laki-laki"],
                correct: 1,
                explain: "Tepat sekali! Awalan 'نَـ' pada Fi'il Mudhari' menandakan pelaku 'Kami / Kita' (نَحْنُ)."
            },
            {
                q: "Kalimat yang diawali oleh Kata Benda (Isim) seperti 'أَنَا طَالِبٌ' disebut...",
                options: ["Jumlah Fi'liyah", "Jumlah Ismiyah", "Huruf Jar"],
                correct: 1,
                explain: "Betul! Kalimat yang diawali Isim disebut Jumlah Ismiyah (Mubtada + Khabar)."
            }
        ]
    },
    {
        id: "bab-5",
        shortTitle: "Bab 5: Tanya & Sambung",
        title: "Bab 5: Kata Tanya & Kata Sambung Podcast",
        goal: "Menguasai kata tanya (Istifham) dan kata depan/sambung yang menjadi penghubung utama dialog podcast.",
        explanation: "Dialog podcast selalu berisi tanya-jawab dan kalimat penghubung. Menguasai daftar kata tanya dan kata sambung berikut akan membuat Anda langsung paham alur pembicaraan.",
        cards: [
            {
                label: "Kata Tanya Inti (Adawatul Istifham)",
                ar: "مَا • مَنْ • أَيْنَ • كَيْفَ • مَتَى • كَمْ",
                translit: "Mā • Man • Ayna • Kayfa • Matā • Kam",
                meaning: "Apa • Siapa • Di mana • Bagaimana • Kapan • Berapa",
                note: "Contoh: كَيْفَ حَالُكَ؟ (Bagaimana kabarmu?), أَيْنَ تَسْكُنُ؟ (Di mana kamu tinggal?)."
            },
            {
                label: "Kata Tanya 'Apakah' & 'Mengapa'",
                ar: "هَلْ • لِمَاذَا",
                translit: "Hal • Limāżā",
                meaning: "Apakah (jawabannya Ya/Tidak) • Mengapa",
                note: "Jawaban untuk 'هَلْ' selalu diawali 'نَعَمْ' (Ya) atau 'لَا' (Tidak)."
            },
            {
                label: "Kata Depan (Huruf Jar) Paling Sering Muncul",
                ar: "فِي • مِنْ • إِلَى • عَلَى • مَعَ • لِـ",
                translit: "Fī • Min • Ilā • ‘Alā • Ma‘a • Li-",
                meaning: "Di • Dari • Ke • Di atas • Bersama • Untuk/Milik",
                note: "Ingat: Kata benda setelah huruf-huruf ini selalu berakhiran Kasrah (-i)."
            },
            {
                label: "Kata Sambung Logika (Athaf & Istidrak)",
                ar: "وَ • ثُمَّ • أَوْ • لَكِنْ • لِأَنَّ",
                translit: "Wa • ṡumma • Aw • Lākin • Li'anna",
                meaning: "Dan • Kemudian • Atau • Akan tetapi • Karena",
                note: "Sangat sering dipakai narasumber podcast untuk menjelaskan alasan (لِأَنَّ) dan pertentangan (لَكِنْ)."
            }
        ],
        podcastBridge: {
            sentenceAr: "هَلْ تُحِبُّ اللُّغَةَ الْعَرَبِيَّةَ؟ نَعَمْ، لِأَنَّهَا لُغَةُ الْقُرْآنِ.",
            sentenceTr: "Hal tuḥibbul-lughatal-‘arabiyyata? Na‘am, li'annahā lughatul-Qur'āni.",
            sentenceId: "Apakah kamu menyukai bahasa Arab? Ya, karena ia bahasa Al-Qur'an.",
            tip: "Perhatikan pasangan tanya-jawab khas podcast: 'هَلْ' (Apakah) dijawab dengan 'نَعَمْ' (Ya) + alasan menggunakan 'لِأَنَّ' (karena)."
        },
        quiz: [
            {
                q: "Kata tanya apakah yang digunakan untuk menanyakan alasan ('Mengapa')?",
                options: ["أَيْنَ (Ayna)", "لِمَاذَا (Limāżā)", "كَمْ (Kam)"],
                correct: 1,
                explain: "Benar! 'لِمَاذَا' artinya Mengapa."
            },
            {
                q: "Jika penutur podcast bertanya diawali kata 'هَلْ' (Apakah), jawaban yang paling tepat diawali dengan...",
                options: ["نَعَمْ (Ya) atau لَا (Tidak)", "أَيْنَ (Di mana)", "مَتَى (Kapan)"],
                correct: 0,
                explain: "Tepat! Pertanyaan 'هَلْ' adalah pertanyaan tertutup (Ya/Tidak)."
            },
            {
                q: "Apa arti dari kata sambung 'لِأَنَّ' (Li'anna) dalam kalimat podcast?",
                options: ["Akan tetapi", "Karena / Sebab", "Atau"],
                correct: 1,
                explain: "Sempurna! 'لِأَنَّ' artinya Karena."
            }
        ]
    }
];

// -------------------------------------------------------------------------
// 2. KAMUS ARAB SEHARI-HARI & FRASA PRAKTIS
// -------------------------------------------------------------------------
window.KAMUS_DATA = [
    // Kategori: Sapaan & Perkenalan
    { id: "k1", cat: "Sapaan & Perkenalan", type: "Frasa", ar: "السَّلَامُ عَلَيْكُمْ", translit: "As-salāmu ‘alaykum", id: "Semoga keselamatan atas kalian", formInfo: "Jawaban: وَعَلَيْكُمُ السَّلَامُ", exampleAr: "السَّلَامُ عَلَيْكُمْ، كَيْفَ حَالُكَ؟", exampleId: "Assalamu'alaikum, bagaimana kabarmu?" },
    { id: "k2", cat: "Sapaan & Perkenalan", type: "Frasa", ar: "صَبَاحُ الْخَيْرِ", translit: "Ṣabāḥul-khayri", id: "Selamat pagi", formInfo: "Jawaban: صَبَاحُ النُّورِ (Ṣabāḥun-nūr)", exampleAr: "صَبَاحُ الْخَيْرِ يَا أُسْتَاذُ.", exampleId: "Selamat pagi wahai Ustadz/Guru." },
    { id: "k3", cat: "Sapaan & Perkenalan", type: "Frasa", ar: "مَسَاءُ الْخَيْرِ", translit: "Masā'ul-khayri", id: "Selamat sore / malam", formInfo: "Jawaban: مَسَاءُ النُّورِ (Masā'un-nūr)", exampleAr: "مَسَاءُ الْخَيْرِ، أَهْلًا بِكُمْ.", exampleId: "Selamat malam, selamat datang untuk kalian." },
    { id: "k4", cat: "Sapaan & Perkenalan", type: "Frasa", ar: "شُكْرًا جَزِيلًا", translit: "Syukran jazīlan", id: "Terima kasih banyak", formInfo: "Jawaban: عَفْوًا (‘Afwan - Sama-sama)", exampleAr: "شُكْرًا جَزِيلًا عَلَى مُسَاعَدَتِكَ.", exampleId: "Terima kasih banyak atas bantuanmu." },
    { id: "k5", cat: "Sapaan & Perkenalan", type: "Isim", ar: "اِسْمٌ", translit: "Ismun", id: "Nama", formInfo: "Jamak: أَسْمَاءٌ (Asmā'un)", exampleAr: "مَا اسْمُكَ؟ اِسْمِي أَحْمَدُ.", exampleId: "Siapa namamu? Namaku Ahmad." },
    { id: "k6", cat: "Sapaan & Perkenalan", type: "Isim", ar: "صَدِيقٌ", translit: "Ṣadīqun", id: "Teman / Sahabat", formInfo: "Jamak: أَصْدِقَاءُ • Pr: صَدِيقَةٌ", exampleAr: "هَذَا صَدِيقِي مِنَ الْجَامِعَةِ.", exampleId: "Ini temanku dari universitas." },

    // Kategori: Aktivitas Harian
    { id: "k7", cat: "Aktivitas Harian", type: "Fi'il", ar: "ذَهَبَ — يَذْهَبُ", translit: "Żahaba — Yażhabu", id: "Pergi", formInfo: "Madhi (Lampau) — Mudhari' (Sekarang)", exampleAr: "أَذْهَبُ إِلَى الْمَكْتَبَةِ كُلَّ يَوْمٍ.", exampleId: "Saya pergi ke perpustakaan setiap hari." },
    { id: "k8", cat: "Aktivitas Harian", type: "Fi'il", ar: "قَرَأَ — يَقْرَأُ", translit: "Qara'a — Yaqra'u", id: "Membaca", formInfo: "Madhi — Mudhari' • Perintah: اِقْرَأْ", exampleAr: "أَقْرَأُ الْكِتَابَ فِي الصَّبَاحِ.", exampleId: "Saya membaca buku di pagi hari." },
    { id: "k9", cat: "Aktivitas Harian", type: "Fi'il", ar: "كَتَبَ — يَكْتُبُ", translit: "Kataba — Yaktubu", id: "Menulis", formInfo: "Madhi — Mudhari' • Perintah: اُكْتُبْ", exampleAr: "يَكْتُبُ الطَّالِبُ الدَّرْسَ.", exampleId: "Mahasiswa itu sedang menulis pelajaran." },
    { id: "k10", cat: "Aktivitas Harian", type: "Fi'il", ar: "سَمِعَ — يَسْمَعُ", translit: "Sami‘a — Yasma‘u", id: "Mendengar", formInfo: "Madhi — Mudhari' • Perintah: اِسْمَعْ", exampleAr: "أَسْمَعُ الْبُودْكَاسْتَ الْعَرَبِيَّ.", exampleId: "Saya mendengarkan podcast berbahasa Arab." },
    { id: "k11", cat: "Aktivitas Harian", type: "Fi'il", ar: "تَكَلَّمَ — يَتَكَلَّمُ", translit: "Takallama — Yatakallamu", id: "Berbicara", formInfo: "Madhi — Mudhari' • Perintah: تَكَلَّمْ", exampleAr: "أُرِيدُ أَنْ أَتَكَلَّمَ بِالْعَرَبِيَّةِ.", exampleId: "Saya ingin berbicara dengan bahasa Arab." },
    { id: "k12", cat: "Aktivitas Harian", type: "Fi'il", ar: "فَهِمَ — يَفْهَمُ", translit: "Fahima — Yafhamu", id: "Memahami / Mengerti", formInfo: "Madhi — Mudhari' • Negatif: لَا أَفْهَمُ", exampleAr: "نَعَمْ، أَفْهَمُ هَذَا الدَّرْسَ جَيِّدًا.", exampleId: "Ya, saya memahami pelajaran ini dengan baik." },

    // Kategori: Waktu & Angka
    { id: "k13", cat: "Waktu & Angka", type: "Isim", ar: "الْيَوْمَ", translit: "Al-yawma", id: "Hari ini", formInfo: "Tunggal: يَوْمٌ • Jamak: أَيَّامٌ", exampleAr: "الْيَوْمَ يَوْمُ الْجُمُعَةِ.", exampleId: "Hari ini adalah hari Jumat." },
    { id: "k14", cat: "Waktu & Angka", type: "Isim", ar: "غَدًا", translit: "Ghadan", id: "Besok", formInfo: "Lawan kata: أَمْسِ (Amsi - Kemarin)", exampleAr: "سَأُسَافِرُ غَدًا إِنْ شَاءَ اللَّهُ.", exampleId: "Saya akan bepergian besok insya Allah." },
    { id: "k15", cat: "Waktu & Angka", type: "Isim", ar: "الْآنَ", translit: "Al-āna", id: "Sekarang", formInfo: "Keterangan waktu (Zharaf Zaman)", exampleAr: "أَنَا مَشْغُولٌ الْآنَ.", exampleId: "Saya sedang sibuk sekarang." },
    { id: "k16", cat: "Waktu & Angka", type: "Isim", ar: "سَاعَةٌ", translit: "Sā‘atun", id: "Jam / Waktu", formInfo: "Jamak: سَاعَاتٌ (Sā‘ātun)", exampleAr: "كَمِ السَّاعَةُ الْآنَ؟", exampleId: "Jam berapa sekarang?" },
    { id: "k17", cat: "Waktu & Angka", type: "Isim", ar: "أُسْبُوعٌ", translit: "Usbū‘un", id: "Pekan / Minggu", formInfo: "Jamak: أَسَابِيعُ (Asābī‘u)", exampleAr: "فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ.", exampleId: "Dalam satu pekan ada tujuh hari." },

    // Kategori: Tempat & Arah
    { id: "k18", cat: "Tempat & Arah", type: "Isim", ar: "بَيْتٌ", translit: "Baytun", id: "Rumah", formInfo: "Jamak: بُيُوتٌ (Buyūtun)", exampleAr: "بَيْتِي قَرِيبٌ مِنَ الْمَسْجِدِ.", exampleId: "Rumahku dekat dari masjid." },
    { id: "k19", cat: "Tempat & Arah", type: "Isim", ar: "مَسْجِدٌ", translit: "Masjidun", id: "Masjid", formInfo: "Jamak: مَسَاجِدُ (Masājidu)", exampleAr: "نُصَلِّي الْجَمَاعَةَ فِي الْمَسْجِدِ.", exampleId: "Kami shalat berjamaah di masjid." },
    { id: "k20", cat: "Tempat & Arah", type: "Isim", ar: "جَامِعَةٌ", translit: "Jāmi‘atun", id: "Universitas", formInfo: "Jamak: جَامِعَاتٌ (Jāmi‘ātun)", exampleAr: "أَدْرُسُ فِي الْجَامِعَةِ.", exampleId: "Saya kuliah/belajar di universitas." },
    { id: "k21", cat: "Tempat & Arah", type: "Isim", ar: "سُوقٌ", translit: "Sūqun", id: "Pasar", formInfo: "Jamak: أَسْوَاقٌ (Aswāqun)", exampleAr: "ذَهَبَتْ أُمِّي إِلَى السُّوقِ.", exampleId: "Ibuku pergi ke pasar." },
    { id: "k22", cat: "Tempat & Arah", type: "Zharaf", ar: "أَمَامَ — خَلْفَ", translit: "Amāma — Khalfa", id: "Di depan — Di belakang", formInfo: "Keterangan tempat (Zharaf Makan)", exampleAr: "السَّيَّارَةُ أَمَامَ الْبَيْتِ.", exampleId: "Mobil itu berada di depan rumah." },

    // Kategori: Makan & Pasar
    { id: "k23", cat: "Makan & Pasar", type: "Isim", ar: "طَعَامٌ", translit: "Ṭa‘āmun", id: "Makanan", formInfo: "Jamak: أَطْعِمَةٌ (Aṭ‘imatun)", exampleAr: "هَذَا الطَّعَامُ لَذِيذٌ جِدًّا.", exampleId: "Makanan ini sangat lezat." },
    { id: "k24", cat: "Makan & Pasar", type: "Isim", ar: "مَاءٌ", translit: "Mā'un", id: "Air", formInfo: "Jamak: مِيَاهٌ (Miyāhun)", exampleAr: "أَشْرَبُ الْمَاءَ الْبَارِدَ.", exampleId: "Saya minum air dingin." },
    { id: "k25", cat: "Makan & Pasar", type: "Isim", ar: "قَهْوَةٌ — شَايٌ", translit: "Qahwatun — Syāyun", id: "Kopi — Teh", formInfo: "Minuman sehari-hari", exampleAr: "أُفَضِّلُ الْقَهْوَةَ بِدُونِ سُكَّرٍ.", exampleId: "Saya lebih suka kopi tanpa gula." },
    { id: "k26", cat: "Makan & Pasar", type: "Frasa", ar: "بِكَمْ هَذَا؟", translit: "Bikam hāżā?", id: "Berapa harga ini?", formInfo: "Ungkapan belanja di pasar", exampleAr: "بِكَمْ هَذَا الْكِتَابُ يَا أَخِي؟", exampleId: "Berapa harga buku ini wahai saudaraku?" },

    // Kategori: Ekspresi Podcast
    { id: "k27", cat: "Ekspresi Podcast", type: "Frasa", ar: "مَا شَاءَ اللَّهُ", translit: "Mā syā'allāh", id: "Masya Allah (Ungkapan kekaguman)", formInfo: "Sering diucapkan saat memuji", exampleAr: "مَا شَاءَ اللَّهُ، نُطْقُكَ فَصِيحٌ!", exampleId: "Masya Allah, pelafalanmu fasih!" },
    { id: "k28", cat: "Ekspresi Podcast", type: "Frasa", ar: "فِي رَأْيِي", translit: "Fī ra'yī", id: "Menurut pendapat saya", formInfo: "Ekspresi diskusi & opini", exampleAr: "فِي رَأْيِي، التَّعَلُّمُ الْمُسْتَمِرُّ مُهِمٌّ.", exampleId: "Menurut pendapat saya, belajar terus-menerus itu penting." },
    { id: "k29", cat: "Ekspresi Podcast", type: "Frasa", ar: "بِالضَّبْطِ", translit: "Biḍ-ḍabṭi", id: "Tepat sekali / Persis", formInfo: "Menyetujui pernyataan lawan bicara", exampleAr: "نَعَمْ، بِالضَّبْطِ كَمَا قُلْتَ.", exampleId: "Ya, tepat sekali seperti yang kamu katakan." },
    { id: "k30", cat: "Ekspresi Podcast", type: "Frasa", ar: "عَلَى سَبِيلِ الْمِثَالِ", translit: "‘Alā sabīlil-miṡāli", id: "Sebagai contoh / Misalnya", formInfo: "Penghubung penjelasan di podcast", exampleAr: "عَلَى سَبِيلِ الْمِثَالِ، قِرَاءَةُ الْكُتُبِ.", exampleId: "Sebagai contoh, membaca buku-buku." }
];

// -------------------------------------------------------------------------
// 3. KURIKULUM PODCAST BAHASA ARAB (MUBTADI -> MUTAWASSITH -> MUTAQADDIM)
// -------------------------------------------------------------------------
window.PODCAST_DATA = {
    pemula: [
        {
            id: "pemula-1",
            badge: "EPISODE 1 • MUBTADI",
            dasarRefIdx: 3, // Merujuk ke index 3 (Bab 4: Pola Kalimat)
            title: "Perkenalan Diri & Asal Negara",
            desc: "Memahami pola kalimat nominal dasar (Jumlah Ismiyah) untuk memperkenalkan nama, asal, dan status pelajar.",
            grammarTopic: "Jumlah Ismiyah (Mubtada & Khabar) serta Huruf Jar",
            grammarSummary: "Dalam bahasa Arab, kalimat yang diawali kata benda (Isim) disebut Jumlah Ismiyah. Terdiri dari Mubtada (Subjek, berharakat akhir Dhammah) dan Khabar (Predikat). Jika didahului Huruf Jar seperti 'مِنْ' (dari) atau 'فِي' (di), kata setelahnya wajib berharakat Kasrah (Majrur).",
            sentences: [
                {
                    speaker: "أَحْمَدُ (Ahmad)",
                    ar: "السَّلَامُ عَلَيْكُمْ، أَنَا أَحْمَدُ مِنْ إِنْدُونِيسِيَا.",
                    translit: "As-salāmu ‘alaykum, anā Aḥmadu min Indūnīsiyā.",
                    id: "Semoga keselamatan tercurah atas kalian, saya Ahmad dari Indonesia.",
                    words: [
                        { ar: "السَّلَامُ", type: "Isim (Mubtada)", meaning: "Keselamatan" },
                        { ar: "أَنَا", type: "Dhamir (Kata Ganti)", meaning: "Saya" },
                        { ar: "مِنْ", type: "Huruf Jar", meaning: "Dari" },
                        { ar: "إِنْدُونِيسِيَا", type: "Isim Alam", meaning: "Indonesia" }
                    ],
                    grammarNote: "Kata 'أَنَا' (Saya) berkedudukan sebagai Mubtada, sedangkan 'أَحْمَدُ' adalah Khabar-nya."
                },
                {
                    speaker: "فَاطِمَةُ (Fatimah)",
                    ar: "وَعَلَيْكُمُ السَّلَامُ، أَهْلًا وَسَهْلًا يَا أَحْمَدُ. أَنَا فَاطِمَةُ.",
                    translit: "Wa ‘alaykumus-salām, ahlan wa sahlan yā Aḥmadu. Anā Fāṭimatu.",
                    id: "Dan atasmu keselamatan, selamat datang wahai Ahmad. Saya Fatimah.",
                    words: [
                        { ar: "أَهْلًا وَسَهْلًا", type: "Ungkapan", meaning: "Selamat datang" },
                        { ar: "يَا", type: "Huruf Nida'", meaning: "Wahai (kata panggil)" },
                        { ar: "فَاطِمَةُ", type: "Isim Alam (Muannats)", meaning: "Fatimah" }
                    ],
                    grammarNote: "Nama perempuan (Muannats) seperti 'فَاطِمَةُ' tidak menerima tanwin (Mamnu' minash-Sharf)."
                },
                {
                    speaker: "أَحْمَدُ (Ahmad)",
                    ar: "أَنَا طَالِبٌ جَدِيدٌ فِي الْجَامِعَةِ الْإِسْلَامِيَّةِ.",
                    translit: "Anā ṭālibun jadīdun fil-jāmi‘atil-islāmiyyati.",
                    id: "Saya adalah mahasiswa baru di Universitas Islam.",
                    words: [
                        { ar: "طَالِبٌ", type: "Isim (Khabar)", meaning: "Mahasiswa / Pelajar" },
                        { ar: "جَدِيدٌ", type: "Na'at (Kata Sifat)", meaning: "Baru" },
                        { ar: "فِي", type: "Huruf Jar", meaning: "Di / Dalam" },
                        { ar: "الْجَامِعَةِ", type: "Isim Majrur", meaning: "Universitas" }
                    ],
                    grammarNote: "Perhatikan kesesuaian Na'at & Man'ut: 'طَالِبٌ جَدِيدٌ' (sama-sama mudzakkar, nakirah, dan marfu') serta 'الْجَامِعَةِ الْإِسْلَامِيَّةِ' (sama-sama muannats, ma'rifah, dan majrur)."
                },
                {
                    speaker: "فَاطِمَةُ (Fatimah)",
                    ar: "مَا شَاءَ اللَّهُ! هَلْ تُحِبُّ اللُّغَةَ الْعَرَبِيَّةَ؟",
                    translit: "Mā syā'allāh! Hal tuḥibbul-lughatal-‘arabiyyata?",
                    id: "Masya Allah! Apakah kamu menyukai bahasa Arab?",
                    words: [
                        { ar: "هَلْ", type: "Huruf Istifham", meaning: "Apakah" },
                        { ar: "تُحِبُّ", type: "Fi'il Mudhari'", meaning: "Kamu menyukai" },
                        { ar: "اللُّغَةَ", type: "Maf'ul Bih (Objek)", meaning: "Bahasa" },
                        { ar: "الْعَرَبِيَّةَ", type: "Na'at (Sifat)", meaning: "Arab" }
                    ],
                    grammarNote: "Kata 'اللُّغَةَ' berharakat akhir Fathah karena menjadi Maf'ul Bih (objek yang dikenai pekerjaan mencintai)."
                },
                {
                    speaker: "أَحْمَدُ (Ahmad)",
                    ar: "نَعَمْ، أُحِبُّهَا كَثِيرًا لِأَنَّهَا لُغَةُ الْقُرْآنِ.",
                    translit: "Na‘am, uḥibbuhā kaṡīran li'annahā lughatul-Qur'āni.",
                    id: "Ya, saya sangat menyukainya karena ia adalah bahasa Al-Qur'an.",
                    words: [
                        { ar: "أُحِبُّهَا", type: "Fi'il + Dhamir", meaning: "Saya menyukainya" },
                        { ar: "كَثِيرًا", type: "Zharaf / Na'ib", meaning: "Banyak / Sangat" },
                        { ar: "لُغَةُ الْقُرْآنِ", type: "Idhafah (Majemuk)", meaning: "Bahasa Al-Qur'an" }
                    ],
                    grammarNote: "Susunan 'لُغَةُ الْقُرْآنِ' adalah Idhafah (kata majemuk): 'لُغَةُ' sebagai Mudhaf (tanpa tanwin & alif-lam), dan 'الْقُرْآنِ' sebagai Mudhaf Ilaih (wajib kasrah)."
                }
            ]
        },
        {
            id: "pemula-2",
            badge: "EPISODE 2 • MUBTADI",
            dasarRefIdx: 3,
            title: "Aktivitas Pagi Hari (Fi'il Mudhari')",
            desc: "Mengenal kata kerja bentuk sekarang/rutinitas (Fi'il Mudhari') untuk pelaku 'Saya' (أَنَا).",
            grammarTopic: "Fi'il Mudhari' (Kata Kerja Sekarang/Rutin) untuk Mutakallim (أَنَا)",
            grammarSummary: "Kata kerja yang menunjukkan aktivitas rutin atau sedang berlangsung disebut Fi'il Mudhari'. Untuk subjek 'Saya' (أَنَا), kata kerja selalu diawali huruf Hamzah (أَ) dan diakhiri harakat Dhammah, seperti أَسْتَيْقِظُ (saya bangun) dan أَذْهَبُ (saya pergi).",
            sentences: [
                {
                    speaker: "زَيْدٌ (Zaid)",
                    ar: "أَسْتَيْقِظُ مِنَ النَّوْمِ فِي السَّاعَةِ الرَّابِعَةِ صَبَاحًا.",
                    translit: "Astayqiẓu minan-nawmi fis-sā‘atir-rābi‘ati ṣabāḥan.",
                    id: "Saya bangun dari tidur pada pukul empat pagi.",
                    words: [
                        { ar: "أَسْتَيْقِظُ", type: "Fi'il Mudhari'", meaning: "Saya bangun" },
                        { ar: "النَّوْمِ", type: "Isim Majrur", meaning: "Tidur" },
                        { ar: "السَّاعَةِ الرَّابِعَةِ", type: "Bilangan Bertingkat", meaning: "Jam keempat (04.00)" },
                        { ar: "صَبَاحًا", type: "Zharaf Zaman", meaning: "Di waktu pagi" }
                    ],
                    grammarNote: "Kata keterangan waktu seperti 'صَبَاحًا' (pagi hari) selalu dibaca Manshub (Fathah/Fathatain)."
                },
                {
                    speaker: "زَيْدٌ (Zaid)",
                    ar: "أَتَوَضَّأُ ثُمَّ أُصَلِّي الْفَجْرَ فِي الْمَسْجِدِ.",
                    translit: "Atawaḍḍa'u ṡumma uṣallil-fajra fil-masjidi.",
                    id: "Saya berwudhu kemudian shalat Subuh di masjid.",
                    words: [
                        { ar: "أَتَوَضَّأُ", type: "Fi'il Mudhari'", meaning: "Saya berwudhu" },
                        { ar: "ثُمَّ", type: "Huruf Athaf", meaning: "Kemudian" },
                        { ar: "أُصَلِّي", type: "Fi'il Mudhari'", meaning: "Saya shalat" },
                        { ar: "الْفَجْرَ", type: "Maf'ul Bih", meaning: "Shalat Subuh" }
                    ],
                    grammarNote: "Huruf 'ثُمَّ' berfungsi menyambungkan dua aktivitas yang memiliki jeda waktu berurutan."
                },
                {
                    speaker: "زَيْدٌ (Zaid)",
                    ar: "بَعْدَ الصَّلَاةِ، أَقْرَأُ الْقُرْآنَ الْكَرِيمَ.",
                    translit: "Ba‘daṣ-ṣalāti, aqra'ul-Qur'ānal-karīma.",
                    id: "Setelah shalat, saya membaca Al-Qur'an yang mulia.",
                    words: [
                        { ar: "بَعْدَ", type: "Zharaf Zaman", meaning: "Setelah" },
                        { ar: "الصَّلَاةِ", type: "Mudhaf Ilaih", meaning: "Shalat" },
                        { ar: "أَقْرَأُ", type: "Fi'il Mudhari'", meaning: "Saya membaca" }
                    ],
                    grammarNote: "Kata setelah Zharaf 'بَعْدَ' (setelah) atau 'قَبْلَ' (sebelum) selalu berkedudukan sebagai Mudhaf Ilaih (Kasrah)."
                },
                {
                    speaker: "زَيْدٌ (Zaid)",
                    ar: "أَتَنَاوَلُ الْفُطُورَ مَعَ أُسْرَتِي فِي الْبَيْتِ.",
                    translit: "Atanāwalul-fuṭūra ma‘a usratī fil-bayti.",
                    id: "Saya sarapan pagi bersama keluarga saya di rumah.",
                    words: [
                        { ar: "أَتَنَاوَلُ", type: "Fi'il Mudhari'", meaning: "Saya menyantap" },
                        { ar: "الْفُطُورَ", type: "Maf'ul Bih", meaning: "Sarapan" },
                        { ar: "أُسْرَتِي", type: "Isim + Ya' Mutakallim", meaning: "Keluargaku" }
                    ],
                    grammarNote: "Huruf Ya' di akhir 'أُسْرَتِي' adalah kata ganti kepemilikan 'ku' (Keluargaku)."
                }
            ]
        }
    ],
    menengah: [
        {
            id: "menengah-1",
            badge: "EPISODE 1 • MUTAWASSITH",
            dasarRefIdx: 3,
            title: "Diskusi di Kedai Kopi tentang Manajemen Waktu",
            desc: "Percakapan natural menggunakan Kana wa Akhwatuha, Fi'il Amr (kata perintah), dan ungkapan idiomatik.",
            grammarTopic: "Kana wa Akhwatuha (كَانَ وَأَخَوَاتُهَا) & Mashdar",
            grammarSummary: "Kata kerja bantu seperti كَانَ (adalah/dahulu) dan أَصْبَحَ (menjadi) masuk ke dalam Jumlah Ismiyah. Kaidahnya: Merafa'kan Mubtada (menjadi Isim Kana) dan Menashabkan Khabar (menjadi Khabar Kana).",
            sentences: [
                {
                    speaker: "سَالِمٌ (Salim)",
                    ar: "كَيْفَ حَالُكَ يَا عُمَرُ؟ أَصْبَحَ الْوَقْتُ يَمُرُّ بِسُرْعَةٍ هَذِهِ الْأَيَّامَ.",
                    translit: "Kayfa ḥāluka yā ‘Umaru? Aṣbaḥal-waqtu yamurru bisur‘atin hāżihil-ayyāma.",
                    id: "Bagaimana kabarmu wahai Umar? Waktu terasa berlalu begitu cepat akhir-akhir ini.",
                    words: [
                        { ar: "أَصْبَحَ", type: "Fi'il Naqish (Saudara Kana)", meaning: "Menjadi" },
                        { ar: "الْوَقْتُ", type: "Isim Ashbaha (Marfu')", meaning: "Waktu" },
                        { ar: "يَمُرُّ", type: "Fi'il Mudhari'", meaning: "Berlalu" },
                        { ar: "بِسُرْعَةٍ", type: "Jar Majrur", meaning: "Dengan cepat" }
                    ],
                    grammarNote: "'أَصْبَحَ' adalah saudara كَانَ. Ia membuat 'الْوَقْتُ' berharakat Dhammah, dan kalimat 'يَمُرُّ بِسُرْعَةٍ' menempati posisi Khabar Ashbaha."
                },
                {
                    speaker: "عُمَرُ (Umar)",
                    ar: "صَدَقْتَ! كُنْتُ مَشْغُولًا جِدًّا بِالْمَشْرُوعِ الْجَدِيدِ طَوَالَ الْأُسْبُوعِ.",
                    translit: "Ṣadaqta! Kuntu masyghūlan jiddan bil-masyrū‘il-jadīdi ṭawālal-usbū‘i.",
                    id: "Kamu benar! Saya sangat sibuk dengan proyek baru sepanjang pekan ini.",
                    words: [
                        { ar: "صَدَقْتَ", type: "Fi'il Madhi", meaning: "Kamu benar / jujur" },
                        { ar: "كُنْتُ", type: "Kana + Dhamir Ana", meaning: "Saya dahulu/tadi" },
                        { ar: "مَشْغُولًا", type: "Khabar Kana (Manshub)", meaning: "Sibuk" },
                        { ar: "طَوَالَ", type: "Zharaf Zaman", meaning: "Sepanjang" }
                    ],
                    grammarNote: "Perhatikan kata 'مَشْغُولًا' berharakat Fathatain (Manshub) karena menjadi Khabar dari 'كُنْتُ'."
                },
                {
                    speaker: "سَالِمٌ (Salim)",
                    ar: "لَا تَنْسَ أَنْ تَأْخُذَ قِسْطًا مِنَ الرَّاحَةِ، فَالصِّحَّةُ أَهَمُّ مِنَ الْعَمَلِ.",
                    translit: "Lā tansa an ta'khuża qisṭan minar-rāḥati, faṣ-ṣiḥḥatu ahammu minal-‘amali.",
                    id: "Jangan lupa untuk mengambil waktu istirahat, karena kesehatan lebih penting daripada pekerjaan.",
                    words: [
                        { ar: "لَا تَنْسَ", type: "La Nahiyah + Fi'il Majzum", meaning: "Jangan kamu lupa" },
                        { ar: "أَنْ تَأْخُذَ", type: "Mashdar Muawwal", meaning: "Untuk mengambil" },
                        { ar: "أَهَمُّ", type: "Isim Tafdhil", meaning: "Lebih penting" }
                    ],
                    grammarNote: "Pada 'لَا تَنْسَ', huruf 'La' adalah larangan (Nahiyah) sehingga membuang huruf illat (Alif) di akhir fi'il تَنْسَى."
                },
                {
                    speaker: "عُمَرُ (Umar)",
                    ar: "نَصِيحَةٌ قَيِّمَةٌ. سَأُحَاوِلُ تَنْظِيمَ جَدْوَلِي الْيَوْمِيِّ بِشَكْلٍ أَفْضَلَ.",
                    translit: "Naṣīḥatun qayyimatun. Sa'uḥāwilu tanẓīma jadwalil-yawmiyyi bisyaklin afḍala.",
                    id: "Nasihat yang sangat berharga. Saya akan mencoba mengatur jadwal harian saya dengan lebih baik.",
                    words: [
                        { ar: "سَأُحَاوِلُ", type: "Sin Istiqbal + Mudhari'", meaning: "Saya akan mencoba" },
                        { ar: "تَنْظِيمَ", type: "Mashdar (Maf'ul Bih)", meaning: "Pengaturan" },
                        { ar: "أَفْضَلَ", type: "Isim Tafdhil (Mamnu')", meaning: "Lebih baik" }
                    ],
                    grammarNote: "Huruf 'سَ' di depan Fi'il Mudhari' bermakna 'akan' dalam waktu dekat."
                }
            ]
        }
    ],
    mahir: [
        {
            id: "mahir-1",
            badge: "EPISODE 1 • MUTAQADDIM",
            dasarRefIdx: 4,
            title: "Podcast Opini: Kecerdasan Buatan & Masa Depan Ilmu",
            desc: "Analisis wacana intelektual dengan struktur Inna wa Akhwatuha, Hal (keterangan keadaan), dan gaya bahasa jurnalistik/sastra.",
            grammarTopic: "Inna wa Akhwatuha (إِنَّ وَأَخَوَاتُهَا) & Struktur Kalimat Majemuk",
            grammarSummary: "Partikel penegas seperti إِنَّ (sesungguhnya) dan لَكِنَّ (akan tetapi) bekerja berkebalikan dengan كَانَ: Menashabkan Mubtada (menjadi Isim Inna) dan Merafa'kan Khabar (menjadi Khabar Inna).",
            sentences: [
                {
                    speaker: "الْمُذِيعُ (Penyiar)",
                    ar: "إِنَّ الثَّوْرَةَ الرَّقْمِيَّةَ الْمُعَاصِرَةَ قَدْ غَيَّرَتْ مَفْهُومَ التَّعَلُّمِ الذَّاتِيِّ جِذْرِيًّا.",
                    translit: "Innaṡ-ṡawratar-raqmiyyatal-mu‘āṣirata qad ghayyarat mafhūmat-ta‘allumiż-żātiyyi jiżriyyan.",
                    id: "Sesungguhnya revolusi digital kontemporer sungguh telah mengubah konsep pembelajaran mandiri secara mendasar.",
                    words: [
                        { ar: "إِنَّ", type: "Harf Taukid wa Nashab", meaning: "Sesungguhnya" },
                        { ar: "الثَّوْرَةَ", type: "Isim Inna (Manshub)", meaning: "Revolusi" },
                        { ar: "قَدْ غَيَّرَتْ", type: "Harf Tahqiq + Fi'il Madhi", meaning: "Sungguh telah mengubah" },
                        { ar: "جِذْرِيًّا", type: "Na'ib 'anil Maf'ul Muthlaq", meaning: "Secara mendasar/akar" }
                    ],
                    grammarNote: "'إِنَّ' menashabkan 'الثَّوْرَةَ' (Fathah), sedangkan 'قَدْ' yang masuk ke Fi'il Madhi berfungsi menguatkan kepastian terjadinya perbuatan."
                },
                {
                    speaker: "الضَّيْفُ (Narasumber)",
                    ar: "بِلَا شَكٍّ، وَلَكِنَّ التَّحَدِّيَ الْحَقِيقِيَّ يَكْمُنُ فِي كَيْفِيَّةِ تَوْظِيفِ هَذِهِ التِّقْنِيَةِ بِوَعْيٍ.",
                    translit: "Bilā syakkin, wa lākinnat-taḥaddiyal-ḥaqīqiyya yakmunu fī kayfiyyati tawẓīfi hāżihit-tiqniyati biwa‘yin.",
                    id: "Tak diragukan lagi, namun tantangan sesungguhnya terletak pada bagaimana memanfaatkan teknologi ini dengan kesadaran.",
                    words: [
                        { ar: "لَكِنَّ", type: "Harf Istidrak (Saudara Inna)", meaning: "Akan tetapi" },
                        { ar: "التَّحَدِّيَ", type: "Isim Lakinna (Manshub)", meaning: "Tantangan" },
                        { ar: "يَكْمُنُ", type: "Fi'il Mudhari'", meaning: "Terletak / Tersembunyi" },
                        { ar: "تَوْظِيفِ", type: "Mashdar (Mudhaf Ilaih)", meaning: "Pemanfaatan / Pendayagunaan" }
                    ],
                    grammarNote: "Kata 'التَّحَدِّيَ' adalah Isim Manqush yang dibaca Fathah secara jelas (zhahirah) ketika dalam keadaan Nashab."
                },
                {
                    speaker: "الْمُذِيعُ (Penyiar)",
                    ar: "كَيْفَ يُمْكِنُ لِلطَّالِبِ أَنْ يُحَافِظَ عَلَى مَلَكَةِ التَّفْكِيرِ النَّقْدِيِّ دُونَ الْاِعْتِمَادِ الْكُلِّيِّ عَلَى الْآلَةِ؟",
                    translit: "Kayfa yumkinu liṭ-ṭālibi an yuḥāfiẓa ‘alā malakatit-tafkīrin-naqdiyyi dūnal-i‘timādil-kulliyyi ‘alal-ālati?",
                    id: "Bagaimana seorang pelajar dapat menjaga kemampuan berpikir kritis tanpa ketergantungan total pada mesin?",
                    words: [
                        { ar: "مَلَكَةِ", type: "Isim Majrur (Mudhaf)", meaning: "Kemampuan / Bakat terlatih" },
                        { ar: "التَّفْكِيرِ النَّقْدِيِّ", type: "Idhafah + Na'at", meaning: "Berpikir kritis" },
                        { ar: "دُونَ", type: "Zharaf", meaning: "Tanpa" },
                        { ar: "الْاِعْتِمَادِ الْكُلِّيِّ", type: "Mashdar + Na'at", meaning: "Ketergantungan total" }
                    ],
                    grammarNote: "Perhatikan kekayaan kosakata wacana: 'مَلَكَة' bermakna kapasitas intelektual yang mengakar melalui latihan."
                },
                {
                    speaker: "الضَّيْفُ (Narasumber)",
                    ar: "يَجِبُ أَنْ تَبْقَى الْأَدَوَاتُ الذَّكِيَّةُ وَسِيلَةً مُسَاعِدَةً، لَا بَدِيلًا عَنِ الْعَقْلِ الْبَشَرِيِّ الْمُبْدِعِ.",
                    translit: "Yajibu an tabqal-adawātuż-żakiyyatu wasīlatan musā‘idatan, lā badīlan ‘anil-‘aqlil-basyariyyil-mubdi‘i.",
                    id: "Perangkat cerdas harus tetap menjadi sarana pembantu, bukan pengganti bagi akal manusia yang kreatif.",
                    words: [
                        { ar: "تَبْقَى", type: "Fi'il Mudhari' Manshub", meaning: "Tetap / Bertahan" },
                        { ar: "وَسِيلَةً", type: "Hal (Keterangan Keadaan)", meaning: "Sebagai sarana" },
                        { ar: "بَدِيلًا", type: "Ma'thuf (Manshub)", meaning: "Pengganti" },
                        { ar: "الْمُبْدِعِ", type: "Isim Fa'il (Na'at)", meaning: "Yang kreatif / inovatif" }
                    ],
                    grammarNote: "Kata 'وَسِيلَةً' berkedudukan sebagai Hal (menjelaskan keadaan bagaimana perangkat cerdas itu berfungsi), sehingga wajib Manshub."
                }
            ]
        }
    ]
};
