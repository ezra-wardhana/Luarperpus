const STORAGE_KEYS = {
  BOOKS: "luarperpus_books",
  DISCUSSIONS: "luarperpus_discussions",
  CHALLENGES: "luarperpus_challenges",
  USER_LIBRARY: "luarperpus_user_library",
  SAVED_BOOKS: "luarperpus_saved_books",
  ACTIVITY_LOGS: "luarperpus_activity_logs",
  REPORTS: "luarperpus_reports",
  CURRENT_USER: "luarperpus_current_user",
  SYSTEM_ROLE: "luarperpus_role", // 'guest' | 'user' | 'admin'
};

// Data Awal Buku Komunitas Lengkap dengan Data Statistik
const INITIAL_BOOKS = [
  {
    id: "b1",
    title: "Dune Messiah",
    author: "Frank Herbert",
    genre: "Fiksi ilmiah",
    publisher: "Putnam Publishing",
    year: 1969,
    pages: 336,
    rating: 3.9,
    ratingCount: 458850,
    readersCount: 458850,
    likesCount: 31725,
    savedCount: 31725,
    cover:
      "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1577043824i/44492285.jpg",
    synopsis:
      "Dune Messiah continues the story of Paul Atreides, better known--and feared--as the man christened Muad'Dib. As Emperor of the Known Universe, he possesses more power than a single man was ever meant to wield. Worshipped as a religious icon by the fanatical Fremens, Paul faces the enmity of the political houses he displaced when he assumed the throne--and a conspiracy conducted within his own sphere of influence.",
    samplePages: [
      "",
    ],
    isFeatured: true,
    tags: ["Fiksi ilmiah", "Fiksi", "Fantasi", "Novel", "Luar angkasa"],
  },
  {
    id: "b2",
    title: "A Game of Thrones",
    author: "George R. R. Martin",
    genre: "Fantasi tinggi",
    publisher: "Random House USA",
    year: 1996,
    pages: 694,
    rating: 4.45,
    ratingCount: 76945,
    readersCount: 2839672,
    likesCount: 76945,
    savedCount: 60789,
    cover:
      "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1562726234i/13496.jpg",
    synopsis:
      "Long ago, in a time forgotten, a preternatural event threw the seasons out of balance. In a land where summers can last decades and winters a lifetime, trouble is brewing. The cold is returning, and in the frozen wastes to the north of Winterfell, sinister forces are massing beyond the kingdom’s protective Wall. To the south, the king’s powers are failing—his most trusted adviser dead under mysterious circumstances and his enemies emerging from the shadows of the throne. At the center of the conflict lie the Starks of Winterfell, a family as harsh and unyielding as the frozen land they were born to. Now Lord Eddard Stark is reluctantly summoned to serve as the king’s new Hand, an appointment that threatens to sunder not only his family but the kingdom itself.",
    samplePages: [
      "",
    ],
    isFeatured: true,
    tags: ["Fantasi", "Fiksi", "Fantasi tinggi", "Fiksi ilmiah"],
  },
  {
    id: "b3",
    title: "Newcomer",
    author: "Keigo Higashino",
    genre: "Misteri",
    publisher: "Minotaur Books",
    year: 2018,
    pages: 352,
    rating: 4,
    ratingCount: 3239,
    readersCount: 18806,
    likesCount: 3239,
    savedCount: 3100,
    cover:
      "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1530346547i/33602102.jpg",
    synopsis:
      "Detective Kyoichiro Kaga of the Tokyo Police Department has just been transferred to a new precinct in the Nihonbashi area of Tokyo. Newly arrived, but with a great deal of experience, Kaga is promptly assigned to the team investigating the murder of a woman. But the more he investigates, the greater number of potential suspects emerges. It isn’t long before it seems nearly all the people living and working in the business district of Nihonbashi have a motive for murder. To prevent the murderer from eluding justice, Kaga must unravel all the secrets surrounding a complicated life. Buried somewhere in the woman’s past, in her family history, and the last few days of her life is the clue that will lead to the murderer.Detective Kyoichiro Kaga of the Tokyo Police Department has just been transferred to a new precinct in the Nihonbashi area of Tokyo. Newly arrived, but with a great deal of experience, Kaga is promptly assigned to the team investigating the murder of a woman. But the more he investigates, the greater number of potential suspects emerges. It isn’t long before it seems nearly all the people living and working in the business district of Nihonbashi have a motive for murder. To prevent the murderer from eluding justice, Kaga must unravel all the secrets surrounding a complicated life. Buried somewhere in the woman’s past, in her family history, and the last few days of her life is the clue that will lead to the murderer.",
    samplePages: [
      "",
    ],
    isFeatured: true,
    tags: ["Misteri", "Fiksi", "Kriminal", "Thriller"],
  },
  {
    id: "b4",
    title: "Membaca Semesta: Fisika di Sekitar Kita",
    author: "Fajrul Falah",
    genre: "Sains & Matematika",
    publisher: "Fusi Pustaka",
    year: 2026,
    pages: 170,
    rating: 5.0,
    ratingCount: 2400,
    readersCount: 5000,
    likesCount: 2400,
    savedCount: 3800,
    cover:
      "https://fusipustaka.com/static/img/cover1.png",
    synopsis:
      "Apa kesamaan antara bola yang jatuh dari meja, pesawat yang mengudara, tendangan pisang pada sepak bola, dan cahaya matahari yang tertutup gerhana? Semuanya diatur oleh hukum-hukum fisika! Berawal dari kisah kecil Albert Einstein dan sebuah kompas sederhana, buku ini mengajak Anda menelusuri fenomena-fenomena sederhana yang sering luput dari perhatian. Dari benda-benda di rumah, jalan raya, olahraga, hingga fenomena alam luar biasa.",
    samplePages: [
      "",
    ],
    isFeatured: true,
    tags: ["Sains", "Matematika"],
  },
  {
    id: "b5",
    title: "My Friends",
    author: "Frederik Backman",
    genre: "Kontemporer",
    publisher: "Atria Books",
    year: 2025,
    pages: 436,
    rating: 4.29,
    ratingCount: 86659,
    readersCount: 661982,
    likesCount: 86659,
    savedCount: 67429,
    cover:
      "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1734625930i/217163697.jpg",
    synopsis:
      "The beautiful new novel that will make you laugh and cry, from the global bestselling author of Anxious People and A Man Called Ove. Fredrik Backman returns with an unforgettably funny, deeply moving tale of four teenagers whose friendship creates a bond so powerful that it changes a complete stranger’s life twenty-five years later...",
    samplePages: [
      "",
    ],
    isFeatured: false,
    tags: ["Fiksi", "Kontemporer", "Pertemanan", "Dewasa"],
  },
  {
    id: "b6",
    title: "A Gentleman in Moscow",
    author: "Amor Towles",
    genre: "Sains & Sejarah",
    publisher: "Penguin Books",
    year: 2019,
    pages: 495,
    rating: 4.31,
    ratingCount: 74990,
    readersCount: 719772,
    likesCount: 74990,
    savedCount: 50984,
    cover:
      "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1718915012i/34066798.jpg",
    synopsis:
      "In 1922, Count Alexander Rostov is deemed an unrepentant aristocrat by a Bolshevik tribunal, and is sentenced to house arrest in the Metropol, a grand hotel across the street from the Kremlin. Rostov, an indomitable man of erudition and wit, has never worked a day in his life, and must now live in an attic room while some of the most tumultuous decades in Russian history are unfolding outside the hotel’s doors. Unexpectedly, his reduced circumstances provide him entry into a much larger world of emotional discovery. Brimming with humor, a glittering cast of characters, and one beautifully rendered scene after another, this singular novel casts a spell as it relates the count’s endeavor to gain a deeper understanding of what it means to be a man of purpose.",
    samplePages: [
      "",
    ],
    isFeatured: false,
    tags: ["Sejarah Fiksi", "FIksi", "Rusia"],
  },
];

// Data Awal Lanjutkan Membaca Pengguna (Currently Reading)
const INITIAL_CONTINUE_READING = [
  {
    bookId: "b1",
    currentPage: 310,
    totalPages: 535,
    lastRead: "Hari ini, 14:20",
    notes:
      "Minke mulai berdebat dengan Robert Suurhof mengenai hak-hak kaum pribumi.",
  },
  {
    bookId: "b3",
    currentPage: 180,
    totalPages: 320,
    lastRead: "Kemarin, 21:00",
    notes:
      "Mempraktikkan teknik premeditatio malorum untuk menenangkan overthinking.",
  },
  {
    bookId: "b2",
    currentPage: 95,
    totalPages: 379,
    lastRead: "3 hari lalu",
    notes: "Membaca bagian markas Seyegan yang penuh diskusi mahasiswa.",
  },
];

// Data Awal Tantangan Membaca Komunitas (Termasuk Leaderboard & Poin)
const INITIAL_CHALLENGES = [
  {
    id: "c1",
    title: "Tantangan Harian: Baca 15 Halaman Hari Ini",
    description:
      "Luangkan waktu 20 menit hari ini untuk menuntaskan minimal 15 halaman bacaan agar kebiasaan membaca tetap terjaga.",
    category: "Harian",
    points: 50,
    targetCount: 15,
    unit: "Halaman",
    userJoined: true,
    userProgress: 15, // selesai
    participantsCount: 842,
    badgeName: "Disiplin Harian",
    badgeIcon: "bi-lightning-charge-fill",
    badgeColor: "#F59E0B",
  },
  {
    id: "c2",
    title: "Maraton Membaca 2026: 24 Buku Setahun",
    description:
      "Target membaca konsisten 2 buku per bulan sepanjang tahun 2026 untuk memperluas perspektif dan wawasan.",
    category: "Tahunan",
    points: 500,
    targetCount: 24,
    unit: "Buku",
    userJoined: true,
    userProgress: 18,
    participantsCount: 1250,
    badgeName: "Kutu Buku Elit 2026",
    badgeIcon: "bi-trophy-fill",
    badgeColor: "#4338CA",
  },
  {
    id: "c3",
    title: "Jelajah Karya Sastra Nusantara",
    description:
      "Tuntaskan minimal 5 novel klasik Indonesia karya sastrawan terkemuka.",
    category: "Tematik",
    points: 200,
    targetCount: 5,
    unit: "Buku",
    userJoined: false,
    userProgress: 2,
    participantsCount: 390,
    badgeName: "Penjelajah Sastra",
    badgeIcon: "bi-bookmark-star-fill",
    badgeColor: "#8B5CF6",
  },
  {
    id: "c4",
    title: "Tantangan Non-Fiksi: 500 Halaman Wawasan",
    description:
      "Perkaya wawasan berpikir logis dengan membaca buku-buku sains atau psikologi populer.",
    category: "Bulanan",
    points: 150,
    targetCount: 500,
    unit: "Halaman",
    userJoined: true,
    userProgress: 320,
    participantsCount: 512,
    badgeName: "Master Logika",
    badgeIcon: "bi-lightbulb-fill",
    badgeColor: "#10B981",
  },
];

// Data Awal Leaderboard Pengguna
const INITIAL_LEADERBOARD = [
  {
    rank: 1,
    name: "Nadia Lestari",
    points: 2850,
    booksRead: 6,
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbLnr8-3ZlGD7AB7TwXHhHdgujtsrXLmdI8laFLml5w&s=10",
  },
  {
    rank: 2,
    name: "Fajar Siddiq",
    points: 2410,
    booksRead: 5,
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbLnr8-3ZlGD7AB7TwXHhHdgujtsrXLmdI8laFLml5w&s=10",
  },
  {
    rank: 3,
    name: "Clarissa Putri",
    points: 2190,
    booksRead: 5,
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbLnr8-3ZlGD7AB7TwXHhHdgujtsrXLmdI8laFLml5w&s=10",
  },
  {
    rank: 4,
    name: "Anda (Pengguna)",
    points: 1850,
    booksRead: 4,
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbLnr8-3ZlGD7AB7TwXHhHdgujtsrXLmdI8laFLml5w&s=10",
  },
  {
    rank: 5,
    name: "Budi Santoso",
    points: 1620,
    booksRead: 4,
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbLnr8-3ZlGD7AB7TwXHhHdgujtsrXLmdI8laFLml5w&s=10",
  },
];

// Data Awal Forum Diskusi
const INITIAL_DISCUSSIONS = [
  {
    id: "d1",
    bookId: "b2",
    bookTitle: "Membaca Semesta: Fisika di Sekitar Kita",
    author: "Anindya Putri",
    avatar:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIbLnr8-3ZlGD7AB7TwXHhHdgujtsrXLmdI8laFLml5w&s=10",
    title:
      "Bagaimana Fajrul Fx menjelaskan hubungan antara konsep ruang dan waktu yang saling berkaitan sebagai satu kesatuan jaringan kosmik di dalam buku Membaca Semesta?",
    content:
      "Fajrul Fx menyederhanakan konsep abstrak ruang waktu dengan menggunakan perumpamaan selembar kain elastis yang direntangkan. Ketika Anda meletakkan benda bermassa berat seperti bola boling di tengah kain tersebut, permukaan kain akan melengkung ke bawah. Jika Anda menggelindingkan kelereng di dekatnya, kelereng tersebut akan bergerak melingkar mengikuti lengkungan kain menuju bola boling. Melalui analogi ini, penulis menjelaskan bahwa benda langit bermassa besar seperti matahari dan planet melengkungkan jaringan ruang waktu di sekitarnya. Gaya gravitasi sebenarnya adalah akibat dari benda benda lain yang bergerak mengikuti kelengkungan jalur tersebut.",
    category: "Bedah Buku",
    hasSpoiler: true,
    likes: 42,
    replies: [
      {
        author: "Reza Mahendra",
        content:
          "Bagi saya, Karena ruang dan waktu terikat dalam satu jaringan yang sama, melengkungnya ruang secara otomatis mengubah laju berjalannya waktu. Semakin kuat tarikan gravitasi dan semakin dalam kelengkungan ruang di suatu tempat, waktu akan berjalan semakin lambat. Sebaliknya, di tempat yang jauh dari massa besar dengan kelengkungan ruang yang lebih datar, waktu berjalan lebih cepat.",
        time: "2 jam lalu",
      },
    ],
    createdAt: "2026-11-20",
  },
];

// Data Awal Laporan Pengguna & Usulan Buku untuk Moderasi Admin (Image 9)
const INITIAL_REPORTS = [
  {
    id: "rep1",
    type: "forum_violation",
    targetTitle: "KLIK LINK DOWNLOAD PDF BAJAKAN GRATIS",
    reporter: "Ahmad Dani",
    reason: "Spam & pembagian tautan ilegal berbahaya",
    content:
      "Dapatkan file pdf bajakan gratis dan promo game online kunjungi link ini!",
    status: "pending", // 'pending' | 'warned' | 'deleted' | 'dismissed'
    date: "2026-11-22 10:15",
  },
  {
    id: "rep2",
    type: "forum_violation",
    targetTitle: "Spoiler Ending Buku Tanpa Peringatan",
    reporter: "Fajar Siddiq",
    reason:
      "Spoiler alur utama cerita tanpa menggunakan label peringatan spoiler",
    content:
      "Karakter utama ternyata meninggal di bab terakhir karena dikhianati temannya sendiri...",
    status: "pending",
    date: "2026-11-22 13:00",
  },
];

// Sidik sederhana dari isi INITIAL_BOOKS: berubah otomatis kalau data diedit
function hashString(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) {
        h = (h << 5) - h + str.charCodeAt(i);
        h |= 0;
    }
    return String(h);
}

// Engine LocalStorage
const DB = {
  init() {
    const booksHash = hashString(JSON.stringify(INITIAL_BOOKS));
    const hashKey = STORAGE_KEYS.BOOKS + '_hash';

    if (localStorage.getItem(hashKey) !== booksHash) {
        localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(INITIAL_BOOKS));
        localStorage.setItem(hashKey, booksHash);
    }

    if (!localStorage.getItem(STORAGE_KEYS.BOOKS)) {
      localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(INITIAL_BOOKS));
    }

    if (!localStorage.getItem(STORAGE_KEYS.USER_LIBRARY)) {
      localStorage.setItem(
        STORAGE_KEYS.USER_LIBRARY,
        JSON.stringify(INITIAL_CONTINUE_READING),
      );
    }

    if (!localStorage.getItem(STORAGE_KEYS.SAVED_BOOKS)) {
      localStorage.setItem(
        STORAGE_KEYS.SAVED_BOOKS,
        JSON.stringify(["b1", "b3"]),
      );
    }

    if (!localStorage.getItem(STORAGE_KEYS.CHALLENGES)) {
      localStorage.setItem(
        STORAGE_KEYS.CHALLENGES,
        JSON.stringify(INITIAL_CHALLENGES),
      );
    }

    if (!localStorage.getItem(STORAGE_KEYS.DISCUSSIONS)) {
      localStorage.setItem(
        STORAGE_KEYS.DISCUSSIONS,
        JSON.stringify(INITIAL_DISCUSSIONS),
      );
    }

    if (!localStorage.getItem(STORAGE_KEYS.REPORTS)) {
      localStorage.setItem(
        STORAGE_KEYS.REPORTS,
        JSON.stringify(INITIAL_REPORTS),
      );
    }

    if (!localStorage.getItem(STORAGE_KEYS.SYSTEM_ROLE)) {
      localStorage.setItem(STORAGE_KEYS.SYSTEM_ROLE, "user");
    }
  },

  get(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Gagal membaca LocalStorage:", e);
      return [];
    }
  },

  set(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (e) {
      console.error("Gagal menulis ke LocalStorage:", e);
      return false;
    }
  },

  getRole() {
    return localStorage.getItem(STORAGE_KEYS.SYSTEM_ROLE) || "user";
  },

  setRole(role) {
    localStorage.setItem(STORAGE_KEYS.SYSTEM_ROLE, role);
  },

  // Helper Fungsi Buku Favorit / Disimpan
  isBookSaved(bookId) {
    const saved = this.get(STORAGE_KEYS.SAVED_BOOKS);
    return saved.includes(bookId);
  },

  toggleSaveBook(bookId) {
    let saved = this.get(STORAGE_KEYS.SAVED_BOOKS);
    let books = this.get(STORAGE_KEYS.BOOKS);
    const book = books.find((b) => b.id === bookId);

    let isNowSaved = false;
    if (saved.includes(bookId)) {
      saved = saved.filter((id) => id !== bookId);
      if (book) book.savedCount = Math.max(0, (book.savedCount || 1) - 1);
      isNowSaved = false;
    } else {
      saved.push(bookId);
      if (book) book.savedCount = (book.savedCount || 0) + 1;
      isNowSaved = true;
    }
    this.set(STORAGE_KEYS.SAVED_BOOKS, saved);
    this.set(STORAGE_KEYS.BOOKS, books);
    return isNowSaved;
  },

  toggleLikeBook(bookId) {
    let books = this.get(STORAGE_KEYS.BOOKS);
    const book = books.find((b) => b.id === bookId);
    if (!book) return 0;
    book.likesCount = (book.likesCount || 0) + 1;
    this.set(STORAGE_KEYS.BOOKS, books);
    return book.likesCount;
  },
};

// Inisialisasi awal saat file dimuat
DB.init();
