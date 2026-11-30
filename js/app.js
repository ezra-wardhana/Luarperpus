/**
 * Luarperpus - Multi-Page Application Controller
 * Mengelola fungsionalitas di seluruh halaman web (Intro, User, dan Admin).
 */

const App = {
  // Current Preview Carousel Index (1 or 2)
  previewPage: 1,
  currentPreviewBookId: "b1",

  init() {
    // Cek halaman yang sedang dibuka berdasarkan URL / pathname
    this.fillAccountModal
    const path = window.location.pathname.toLowerCase();

    if (
      path.includes("index") ||
      path.endsWith("/") ||
      path.endsWith("komunitas-buku")
    ) {
      this.initIntroPage();
    } else if (path.includes("user-beranda")) {
      this.initUserBeranda();
    } else if (path.includes("user-preview")) {
      this.initUserPreview();
    } else if (path.includes("user-tantangan")) {
      this.initUserTantangan();
    } else if (path.includes("user-diskusi")) {
      this.initUserDiskusi();
    } else if (path.includes("user-perpustakaan")) {
      this.initUserPerpustakaan();
    } else if (path.includes("user-disimpan")) {
      this.initUserDisimpan();
    } else if (path.includes("admin-dashboard")) {
      this.initAdminDashboard();
    } else if (path.includes("admin-moderasi")) {
      this.initAdminModerasi();
    } else if (path.includes("admin-laporan")) {
      this.initAdminLaporan();
    } else if (path.includes("admin-perpustakaan")) {
      this.initAdminPerpustakaan();
    }
  },

  // =========================================================================
  // 1. INTRO PAGE (Gambar 1, 2, 3)
  // =========================================================================
  initIntroPage() {
    const books = DB.get(STORAGE_KEYS.BOOKS);

    // Rekomendasi: urut berdasarkan views (pakai readersCount sebagai pengganti)
    this.renderRecommendations(books);

    const searchInput = document.getElementById("introSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();
        const resultsSection = document.getElementById("searchResultsSection");
        const recoSections = document.getElementById("recommendationSections");

        if (query === "") {
          resultsSection.classList.add("d-none");
          recoSections.classList.remove("d-none");
          return;
        }

        const filtered = books.filter(
          (b) =>
            b.title.toLowerCase().includes(query) ||
            b.author.toLowerCase().includes(query) ||
            b.genre.toLowerCase().includes(query),
        );
        resultsSection.classList.remove("d-none");
        recoSections.classList.add("d-none");
        this.renderIntroResults(filtered.slice(0, 8));
      });
    }

    // Buku #1 jadi preview utama pas web dibuka
    const topBook = [...books].sort(
      (a, b) => this.getViews(b, "week") - this.getViews(a, "week"),
    )[0];
    this.currentPreviewBookId = topBook ? topBook.id : "b1";
    this.updateIntroPreviewCard();
  },

  renderIntroResults(bookList) {
    const container = document.getElementById("introHasilContainer");
    if (!container) return;

    if (bookList.length === 0) {
      container.innerHTML = `
                <div class="col-12 text-center py-4 text-muted fw-bold">
                    Buku tidak tersedia.
                </div>
            `;
      return;
    }

    const colors = [
      "cover-color-1",
      "cover-color-2",
      "cover-color-3",
      "cover-color-4",
    ];

    container.innerHTML = bookList
      .map(
        (book, idx) => `
            <div class="col-md-6 mb-3">
                <div class="hasil-card" onclick="App.openBookDetail('${book.id}')">
                    <div class="hasil-cover-box ${colors[idx % colors.length]} shadow-sm">
                        <i class="bi bi-book fs-1 mb-1"></i>
                        <span class="small lh-1 fw-bold">COVER BUKU</span>
                        ${this.coverHTML(book)}
                    </div>
                    <div class="flex-grow-1">
                        <h5 class="fw-bold mb-1 text-dark">${book.title}</h5>
                        <p class="small text-secondary mb-1"><strong>${book.author} (${book.year})</strong></p>
                        <p class="small text-muted mb-2 text-truncate" style="max-width: 280px;">${book.synopsis}</p>
                        <div class="d-flex align-items-center gap-2">
                            <span class="badge bg-warning text-dark"><i class="bi bi-star-fill me-1"></i>${Number(book.rating || 0).toFixed(1)}</span>
                            <span class="small text-muted">(${book.likesCount.toLocaleString("id-ID")})</span>
                        </div>
                    </div>
                </div>
            </div>
        `,
      )
      .join("");
  },

  getViews(book, period) {
    // Pakai weeklyViews / monthlyViews kalau ada di data.js, kalau tidak pakai readersCount
    if (period === "week") return book.weeklyViews ?? book.readersCount ?? 0;
    return book.monthlyViews ?? book.readersCount ?? 0;
  },

  renderRecommendations(books) {
    const weekly = [...books]
      .sort((a, b) => this.getViews(b, "week") - this.getViews(a, "week"))
      .slice(0, 4);
    const monthly = [...books]
      .sort((a, b) => this.getViews(b, "month") - this.getViews(a, "month"))
      .slice(0, 4);

    this.renderBookColumns("weeklyBooksContainer", weekly, "week");
    this.renderBookColumns("newestRelease", monthly, "month");
  },

  renderBookColumns(containerId, bookList, period) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const colors = [
      "cover-color-1",
      "cover-color-2",
      "cover-color-3",
      "cover-color-4",
    ];

    container.innerHTML = bookList
      .map(
        (book, idx) => `
            <div class="col-6 col-md-4 col-lg-3">
                <div class="book-card" onclick="App.openBookDetail('${book.id}')">
                    <div class="book-card-cover ${colors[idx % colors.length]}">
                        <i class="bi bi-book fs-1"></i>
                        ${this.coverHTML(book)}
                    </div>
                    <div class="book-card-body">
                        <h6 class="fw-bold text-dark mb-1 book-card-title">${book.title}</h6>
                        <p class="small text-secondary mb-2 text-truncate">${book.author}</p>
                        <div class="d-flex justify-content-between small text-muted">
                            <span><i class="bi bi-eye me-1"></i>${this.getViews(book, period).toLocaleString("id-ID")}</span>
                            <span><i class="bi bi-heart-fill text-danger me-1"></i>${(book.likesCount || 0).toLocaleString("id-ID")}</span>
                        </div>
                    </div>
                </div>
            </div>
        `,
      )
      .join("");
  },

  coverHTML(book) {
    if (!book.cover) return "";
    // onerror: kalau gambar gagal dimuat, hapus <img> sehingga kotak gradasi tampil lagi
    return `<img src="${book.cover}" alt="${book.title}" class="cover-img" onerror="this.remove()">`;
  },

  openBookDetail(bookId) {
    const books = DB.get(STORAGE_KEYS.BOOKS);
    const book = books.find((b) => b.id === bookId);
    if (!book) return;

    this.detailBookId = bookId;

    document.getElementById('bookDetailCover').innerHTML = `<i class="bi bi-book fs-1"></i>${this.coverHTML(book)}`;

    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.innerText = text;
    };

    set("bookDetailTitle", book.title);
    set("bookDetailAuthorYear", `${book.author} (${book.year})`);
    set(
      "bookDetailMeta",
      [
        book.genre,
        book.pages ? `${book.pages} halaman` : null,
        book.publisher,
      ]
        .filter(Boolean)
        .join(" ∙ "),
    );
    set("bookDetailRating", (book.rating ?? "-").toFixed(1));
    set("bookDetailViews", (book.readersCount || 0).toLocaleString("id-ID"));
    set("bookDetailLikes", (book.likesCount || 0).toLocaleString("id-ID"));
    set("bookDetailSaved", (book.savedCount || 0).toLocaleString("id-ID"));
    set(
      "bookDetailSynopsis",
      book.synopsis || "Belum ada deskripsi untuk buku ini.",
    );

    bootstrap.Modal.getOrCreateInstance(
      document.getElementById("bookDetailModal"),
    ).show();
  },

  previewFromDetail() {
    const modalEl = document.getElementById("bookDetailModal");
    bootstrap.Modal.getOrCreateInstance(modalEl).hide();
    this.selectIntroPreviewBook(this.detailBookId);
  },

  requireLoginFromDetail(featureLabel) {
    const detailEl = document.getElementById("bookDetailModal");
    detailEl.addEventListener(
      "hidden.bs.modal",
      () => {
        this.openLoginModal(featureLabel);
      },
      { once: true },
    );
    bootstrap.Modal.getOrCreateInstance(detailEl).hide();
  },

  selectIntroPreviewBook(bookId) {
    this.currentPreviewBookId = bookId;
    this.previewPage = 1;
    this.updateIntroPreviewCard();
    // Scroll halus ke area preview
    document
      .getElementById("introPreviewSection")
      .scrollIntoView({ behavior: "smooth" });
  },

  updateIntroPreviewCard() {
    const books = DB.get(STORAGE_KEYS.BOOKS);
    const book =
      books.find((b) => b.id === this.currentPreviewBookId) || books[0];
    if (!book) return;

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.innerText = text;
    };
    const fmt = (n) => (n || 0).toLocaleString("id-ID");

    const pages = book.samplePages || [
      "Halaman pertama buku ini memuat permulaan kisah yang menggugah nurani...",
      "Halaman kedua melanjutkan perjalanan karakter dalam menghadapi konflik batin...",
    ];

    setText("introPreviewTitle", book.title);
    setText("introPreviewBookTitleText", book.title);
    setText(
      "introPreviewAuthor",
      `${book.author} (${book.year}) - ${book.genre}`,
    );
    setText(
      "introPreviewSynopsis",
      book.synopsis || "Belum ada deskripsi untuk buku ini.",
    );
    setText("introPreviewViews", fmt(book.readersCount));
    setText("introPreviewLikes", fmt(book.likesCount));
    setText("introPreviewSaved", fmt(book.savedCount));
    setText("introPreviewPageLabel", `CUPLIKAN (${this.previewPage}/2)`);
    setText("introPreviewSampleText", pages[this.previewPage - 1] || pages[0]);

    // Simpan status preview agar user-preview.html bisa langsung membacanya
    // (nama key harus sama dengan yang dipakai di user-preview; sesuaikan kalau belum diganti ke luarperpus_)
    localStorage.setItem("luarperpus_active_preview_id", book.id);
  },

  navPreviewPage(delta) {
    this.previewPage += delta;
    if (this.previewPage > 2) this.previewPage = 1;
    if (this.previewPage < 1) this.previewPage = 2;
    this.updateIntroPreviewCard();
  },

  // Modal Masuk untuk Membuka Fitur (Gambar 3 & 7)
  openLoginModal(targetFeature = "Fitur Pengguna") {
    const modalEl = document.getElementById("loginModal");
    if (modalEl) {
      const targetFeatureLabel = document.getElementById(
        "loginTargetFeatureLabel",
      );
      if (targetFeatureLabel) targetFeatureLabel.innerText = targetFeature;
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
    }
  },

  handleLogin() {
    const email = document
      .getElementById("loginEmail")
      .value.trim()
      .toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const errorEl = document.getElementById("loginError");

    const ACCOUNTS = {
      "user@luarperpus.com": {
        password: "user",
        role: "user",
        redirect: "user-beranda.html?role=user",
      },
      "admin@luarperpus.com": {
        password: "admin",
        role: "admin",
        redirect: "admin-dashboard.html",
      },
    };

    const account = ACCOUNTS[email];

    if (account && account.password === password) {
      if (errorEl) errorEl.classList.add("d-none");
      DB.setRole(account.role);
      window.location.href = account.redirect;
    } else {
      if (errorEl) errorEl.classList.remove("d-none");
    }
  },

  loginAsGuest() {
    DB.setRole("guest");
    window.location.href = "user-beranda.html?role=guest";
  },

  loginAsUser() {
    DB.setRole("user");
    window.location.href = "user-beranda.html?role=user";
  },

  loginAsAdmin() {
    DB.setRole("admin");
    window.location.href = "admin-dashboard.html";
  },

  // =========================================================================
  // 2. USER: BERANDA PENGGUNA (Gambar 4)
  // =========================================================================
  initUserBeranda() {
    const books = DB.get(STORAGE_KEYS.BOOKS);
    const continueReading = DB.get(STORAGE_KEYS.USER_LIBRARY);

    // 1. Rekomendasi Hari Ini (Hasil 1, Hasil 2, Hasil 3)
    const recoContainer = document.getElementById("userRekomendasiContainer");
    if (recoContainer) {
      const colors = [
        "cover-color-1",
        "cover-color-2",
        "cover-color-3",
        "cover-color-4",
      ];
      recoContainer.innerHTML = books
        .slice(0, 3)
        .map(
          (book, idx) => `
                <div class="col-lg-4 col-md-6 mb-3">
                    <div class="hasil-card" onclick="window.location.href='user-preview.html?id=${book.id}'">
                        <div class="hasil-cover-box ${colors[idx % colors.length]} shadow-sm">
                            <i class="bi bi-book fs-1 mb-1"></i>
                            <span class="small lh-1 fw-bold">PLACEHOLDER</span>
                            ${this.coverHTML(book)}
                        </div>
                        <div class="flex-grow-1">
                            <h6 class="fw-bold mb-1 text-dark">${book.title}</h6>
                            <p class="small text-secondary mb-1">${book.author} (${book.year})</p>
                            <p class="small text-muted mb-2 text-truncate" style="max-width: 180px;">${book.genre}</p>
                        </div>
                    </div>
                </div>
            `,
        )
        .join("");
    }

    // 2. Lanjutkan Membacamu! (Hasil 1, Hasil 2, Hasil 3)
    const continueContainer = document.getElementById(
      "userContinueReadingContainer",
    );
    if (continueContainer) {
      const colors = ["cover-color-1", "cover-color-2", "cover-color-3"];
      continueContainer.innerHTML = continueReading
        .slice(0, 3)
        .map((item, idx) => {
          const book = books.find((b) => b.id === item.bookId) || books[0];
          const pct = Math.min(
            100,
            Math.round((item.currentPage / item.totalPages) * 100),
          );

          return `
                    <div class="col-lg-4 col-md-6 mb-3">
                        <div class="hasil-card">
                            <div class="hasil-cover-box ${colors[idx % colors.length]} shadow-sm">
                                <i class="bi bi-journal-bookmark fs-1 mb-1"></i>
                                <span class="small lh-1 fw-bold">PLACEHOLDER</span>
                                ${this.coverHTML(book)}
                            </div>
                            <div class="flex-grow-1">
                                <h6 class="fw-bold mb-1 text-dark">${book.title}</h6>
                                <p class="small text-secondary mb-4">${book.author}</p>
                                
                                <div class="mb-2">
                                    <div class="d-flex justify-content-between small text-muted">
                                        ${item.currentPage} / ${item.totalPages} Halaman <strong>(${pct}%)</strong>
                                    </div>
                                    <div class="progress" style="height: 6px;">
                                        <div class="progress-bar bg-success" style="width: ${pct}%;"></div>
                                    </div>
                                </div>

                                <div class="d-flex gap-1">
                                    <a href="user-preview.html?id=${book.id}" class="btn btn-sm btn-primary flex-grow-1 py-0 small">Baca</a>
                                    <button class="btn btn-sm btn-outline-success py-0 small" onclick="App.quickUpdatePage('${book.id}')">+</button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
        })
        .join("");
    }
  },

  quickUpdatePage(bookId) {
    const library = DB.get(STORAGE_KEYS.USER_LIBRARY);
    const item = library.find((l) => l.bookId === bookId);
    if (!item) return;

    const input = prompt(
      `Masukkan halaman terakhir yang telah Anda baca (Maksimal ${item.totalPages}):`,
      item.currentPage + 10,
    );
    if (input !== null) {
      const val = parseInt(input);
      if (!isNaN(val) && val >= 0) {
        item.currentPage = Math.min(item.totalPages, val);
        item.lastRead = "Baru saja";
        DB.set(STORAGE_KEYS.USER_LIBRARY, library);
        alert(`Progres membaca diperbarui ke halaman ${item.currentPage}!`);
        location.reload();
      }
    }
  },

  // =========================================================================
  // 3. USER: TAMPILAN PREVIEW BUKU (Gambar 2 & 5)
  // =========================================================================
  initUserPreview() {
    const params = new URLSearchParams(window.location.search);
    let bookId =
      params.get("id") ||
      localStorage.getItem("luarperpus_active_preview_id") ||
      "b1";

    const books = DB.get(STORAGE_KEYS.BOOKS);
    const book = books.find((b) => b.id === bookId) || books[0];
    this.currentPreviewBookId = book.id;

    // Cover buku preview
  const cover = document.getElementById("previewCoverImage");
    if (cover) {
      cover.src = book.cover || "img/placeholder-cover.png";
      cover.alt = "Cover " + book.title;
      cover.onerror = () => {
        cover.onerror = null;
        cover.src = "img/placeholder-cover.png";
      };
    }

    // Render data buku
    document.getElementById("previewTitleText").innerText = book.title;
    document.getElementById("previewAuthorText").innerText =
      `${book.author} (${book.year}) - ${book.genre}`;
    document.getElementById("previewLikesCount").innerText =
      ` ${book.likesCount.toLocaleString("id-ID")}`;
    document.getElementById("previewSynopsisText").innerText = book.synopsis;

    // Update tombol simpan ke favorit
    this.updateSaveButtonState(book.id);
    this.updateLikeButtonState(book.id);
    this.updateRatingDisplay(book);
  },

  updateUserPreviewPages(book) {
    const sampleText = book.samplePages || [
      "Halaman pertama cuplikan buku ini...",
      "Halaman kedua cuplikan buku ini...",
    ];

    document.getElementById("previewContentText").innerText =
      sampleText[this.previewPage - 1] || sampleText[0];
  },

  // userNavPreview(delta) {
  //   this.previewPage += delta;
  //   if (this.previewPage > 2) this.previewPage = 1;
  //   if (this.previewPage < 1) this.previewPage = 2;

  //   const books = DB.get(STORAGE_KEYS.BOOKS);
  //   const book =
  //     books.find((b) => b.id === this.currentPreviewBookId) || books[0];
  //   this.updateUserPreviewPages(book);
  // },

  handleLikeCurrentBook() {
    const bookId = this.currentPreviewBookId;
    const likes = this.getUserLikes();
    const books = DB.get(STORAGE_KEYS.BOOKS);
    const book = books.find(b => b.id === bookId);
    if (!book) return;

    if (likes.includes(bookId)) {
        // Sudah di-like: batalkan
        book.likesCount = Math.max(0, (book.likesCount || 1) - 1);
        localStorage.setItem('luarperpus_user_likes', JSON.stringify(likes.filter(id => id !== bookId)));
    } else {
        book.likesCount = (book.likesCount || 0) + 1;
        likes.push(bookId);
        localStorage.setItem('luarperpus_user_likes', JSON.stringify(likes));
    }

    DB.set(STORAGE_KEYS.BOOKS, books);
    document.getElementById('previewLikesCount').innerText = book.likesCount.toLocaleString('id-ID');
    this.updateLikeButtonState(bookId);
  },

  handleSaveCurrentBook() {
    const isSaved = DB.toggleSaveBook(this.currentPreviewBookId);
    this.updateSaveButtonState(this.currentPreviewBookId);
    if (isSaved) {
      alert(
        "Buku berhasil disimpan. Anda dapat melihatnya di halaman 'Disimpan'.",
      );
    } else {
      alert("Buku dihapus dari daftar simpan.");
    }
  },

  getUserRatings() {
      try {
          return JSON.parse(localStorage.getItem('luarperpus_user_ratings')) || {};
      } catch (e) {
          return {};
      }
  },

  updateRatingDisplay(book) {
      const valueEl = document.getElementById('previewRatingValue');
      if (valueEl) valueEl.innerText = Number(book.rating || 0).toFixed(1);

      // Bintang terisi kalau pengguna sudah pernah memberi rating
      const icon = document.querySelector('#btnRateBook i');
      if (icon) {
          const mine = this.getUserRatings()[book.id];
          icon.className = mine ? 'bi bi-star-fill text-warning me-1' : 'bi bi-star me-1';
      }
  },

  paintStars(value) {
      document.querySelectorAll('#ratingStars i').forEach(star => {
          const filled = Number(star.dataset.value) <= value;
          star.className = filled ? 'bi bi-star-fill' : 'bi bi-star';
      });
      document.getElementById('btnSubmitRating').disabled = value === 0;
  },

  openRatingModal() {
      const books = DB.get(STORAGE_KEYS.BOOKS);
      const book = books.find(b => b.id === this.currentPreviewBookId);
      if (!book) return;

      document.getElementById('ratingBookTitle').innerText = book.title;
      this.pendingRating = this.getUserRatings()[book.id] || 0;
      this.paintStars(this.pendingRating);

      bootstrap.Modal.getOrCreateInstance(document.getElementById('ratingModal')).show();
  },

  pickRating(value) {
      this.pendingRating = value;
      this.paintStars(value);
  },

  submitRating() {
      const value = this.pendingRating;
      if (!value) return;

      const books = DB.get(STORAGE_KEYS.BOOKS);
      const book = books.find(b => b.id === this.currentPreviewBookId);
      if (!book) return;

      const ratings = this.getUserRatings();
      const previous = ratings[book.id];
      const count = (book.ratingCount || 0).toFixed(1);
      const total = (book.rating || 0) * count;

      if (previous) {
          // Pengguna mengubah rating lamanya: jumlah penilai tidak bertambah
          book.rating = ((total - previous + value) / count).toFixed(1);
      } else {
          book.rating = ((total + value) / (count + 1)).toFixed(1);
          book.ratingCount = count + 1;
      }

      ratings[book.id] = value;
      localStorage.setItem('luarperpus_user_ratings', JSON.stringify(ratings));
      DB.set(STORAGE_KEYS.BOOKS, books);

      this.updateRatingDisplay(book);
      this.updateLikeButtonState(book.id);
      bootstrap.Modal.getOrCreateInstance(document.getElementById('ratingModal')).hide();
  },

  getUserLikes() {
      try {
          return JSON.parse(localStorage.getItem('luarperpus_user_likes')) || [];
      } catch (e) {
          return [];
      }
  },

  updateLikeButtonState(bookId) {
      const btn = document.getElementById('btnLike');
      if (!btn) return;

      const liked = this.getUserLikes().includes(bookId);
      const icon = btn.querySelector('i');

      if (liked) {
          // Aktif: tombol terisi merah, ikon hati penuh
          btn.classList.remove('btn-outline-danger', 'text-dark');
          btn.classList.add('btn-danger', 'text-white');
          if (icon) icon.className = 'bi bi-heart-fill me-1';
      } else {
          btn.classList.remove('btn-danger', 'text-white');
          btn.classList.add('btn-outline-danger', 'text-dark');
          if (icon) icon.className = 'bi bi-heart me-1';
      }
  },

  updateSaveButtonState(bookId) {
    const btn = document.getElementById("btnSaveFavorite");
    if (!btn) return;

    const isSaved = DB.isBookSaved(bookId);
    if (isSaved) {
      btn.innerHTML = `<i class="bi bi-bookmark-check-fill me-1"></i>TERSIMPAN`;
      btn.className = "btn btn-warning fw-bold w-100 py-2";
    } else {
      btn.innerHTML = `<i class="bi bi-bookmark-plus me-1"></i> SIMPAN`;
      btn.className = "btn btn-outline-dark fw-bold w-100 py-2";
    }
  },

  goToDiscussionCurrentBook() {
    const params = new URLSearchParams(window.location.search);
    const filterBookId = params.get("bookId");
    let discussions = DB.get(STORAGE_KEYS.DISCUSSIONS);
    if (filterBookId) discussions = discussions.filter((d) => d.bookId === filterBookId);
    window.location.href = `user-diskusi.html?bookId=${this.currentPreviewBookId}`;
  },

  // =========================================================================
  // 4. USER: TANTANGAN MEMBACA & LEADERBOARD (Outline Image 8 Fitur 3)
  // =========================================================================
  initUserTantangan() {
    const challenges = DB.get(STORAGE_KEYS.CHALLENGES);
    const container = document.getElementById("userChallengesList");

    if (container) {
      container.innerHTML = challenges
        .map((c) => {
          const pct = Math.min(
            100,
            Math.round(((c.userProgress || 0) / c.targetCount) * 100),
          );
          const isFinished = pct >= 100;

          return `
                    <div class="col-md-6 mb-4">
                        <div class="card border-0 shadow-sm p-4 h-100">
                            <div class="d-flex justify-content-between align-items-start mb-2">
                                <span class="badge" style="background-color: ${c.badgeColor}; color: white;">
                                    <i class="bi ${c.badgeIcon} me-1"></i>${c.category} (+${c.points} Poin)
                                </span>
                                <span class="badge ${isFinished ? "bg-success" : "bg-primary"}">
                                    ${isFinished ? "Selesai!" : c.userJoined ? "Berjalan" : "Tersedia"}
                                </span>
                            </div>
                            <h5 class="fw-bold text-dark mt-2">${c.title}</h5>
                            <p class="small text-muted mb-3">${c.description}</p>

                            <div class="p-3 bg-light rounded-3 mb-3">
                                <div class="d-flex justify-content-between small fw-bold mb-1">
                                    <span>Progres Anda:</span>
                                    <span class="text-primary">${c.userProgress || 0} / ${c.targetCount} ${c.unit} (${pct}%)</span>
                                </div>
                                <div class="progress" style="height: 8px;">
                                    <div class="progress-bar ${isFinished ? "bg-success" : "bg-primary"}" style="width: ${pct}%"></div>
                                </div>
                            </div>

                            <div class="mt-auto d-flex justify-content-between align-items-center">
                                <span class="small text-muted"><i class="bi bi-people me-1"></i>${c.participantsCount} Peserta</span>
                                ${
                                  !c.userJoined
                                    ? `
                                    <button class="btn btn-outline-primary btn-sm" onclick="App.joinChallenge('${c.id}')">Ikuti Tantangan</button>
                                `
                                    : `
                                    <button class="btn btn-primary btn-sm" onclick="App.addChallengeProgress('${c.id}')" ${isFinished ? "disabled" : ""}>
                                        +1 ${c.unit}
                                    </button>
                                `
                                }
                            </div>
                        </div>
                    </div>
                `;
        })
        .join("");
    }

    // Leaderboard
    const leaderTbody = document.getElementById("leaderboardTableBody");
    if (leaderTbody) {
      leaderTbody.innerHTML = INITIAL_LEADERBOARD.map(
        (u) => `
                <tr class="${u.name.includes("Anda") ? "table-warning fw-bold" : ""}">
                    <td class="text-center">${u.rank === 1 ? "🥇" : u.rank === 2 ? "🥈" : u.rank === 3 ? "🥉" : u.rank}</td>
                    <td>
                        <div class="d-flex align-items-center gap-2">
                            <img src="${u.avatar}" class="rounded-circle" style="width: 32px; height: 32px; object-fit: cover;">
                            <span>${u.name}</span>
                        </div>
                    </td>
                    <td>${u.booksRead} Buku</td>
                    <td class="text-end fw-bold text-primary">${u.points.toLocaleString("id-ID")} Poin</td>
                </tr>
            `,
      ).join("");
    }
  },

  joinChallenge(challengeId) {
    const challenges = DB.get(STORAGE_KEYS.CHALLENGES);
    const item = challenges.find((c) => c.id === challengeId);
    if (!item) return;

    item.userJoined = true;
    item.participantsCount += 1;
    DB.set(STORAGE_KEYS.CHALLENGES, challenges);
    alert(`Selamat! Anda resmi bergabung dalam ${item.title}`);
    location.reload();
  },

  addChallengeProgress(challengeId) {
    const challenges = DB.get(STORAGE_KEYS.CHALLENGES);
    const item = challenges.find((c) => c.id === challengeId);
    if (!item) return;

    item.userProgress = Math.min(
      item.targetCount,
      (item.userProgress || 0) + 1,
    );
    DB.set(STORAGE_KEYS.CHALLENGES, challenges);

    if (item.userProgress >= item.targetCount) {
      alert(
        `🎉 SELAMAT! Anda telah menuntaskan tantangan "${item.title}" dan mendapatkan ${item.points} Poin & Lencana "${item.badgeName}"!`,
      );
    }
    location.reload();
  },

  // =========================================================================
  // 5. USER: FORUM DISKUSI
  // =========================================================================
  initUserDiskusi() {
    const discussions = DB.get(STORAGE_KEYS.DISCUSSIONS);
    const container = document.getElementById("userDiscussionsFeed");
    if (!container) return;

    container.innerHTML = discussions
      .map(
        (d) => `
            <div class="card border-0 shadow-sm p-4 mb-3">
                <div class="d-flex justify-content-between align-items-start mb-2">
                    <div class="d-flex align-items-center gap-2">
                        <img src="${d.avatar}" class="rounded-circle" style="width: 40px; height: 40px; object-fit: cover;">
                        <div>
                            <h6 class="mb-0 fw-bold">${d.author}</h6>
                            <small class="text-muted">Membahas buku: <strong class="text-primary">${d.bookTitle}</strong></small>
                        </div>
                    </div>
                    <span class="badge bg-light text-primary border">${d.category}</span>
                </div>

                <h5 class="fw-bold mt-2 text-dark">${d.title}</h5>

                ${
                  d.hasSpoiler
                    ? `
                    <div class="alert alert-danger py-2 px-3 small fw-bold mb-2">
                        <i class="bi bi-exclamation-triangle-fill me-1"></i>PERINGATAN SPOILER! Postingan ini memuat rincian alur cerita.
                    </div>
                `
                    : ""
                }

                <p class="text-secondary small mb-3">${d.content}</p>

                <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                    <div class="d-flex gap-2">
                        <button class="btn btn-sm btn-outline-danger" onclick="App.likeDiscussion('${d.id}')">
                            <i class="bi bi-heart me-1"></i>${d.likes} Suka
                        </button>
                        <button class="btn btn-sm btn-outline-secondary" onclick="App.openReplyModal('${d.id}')">
                            <i class="bi bi-chat-left-dots me-1"></i> ${(d.replies && d.replies.length) || 0} Komentar
                        </button>
                    </div>
                    <button class="btn btn-sm btn-link text-danger text-decoration-none" onclick="App.reportDiscussionPrompt('${d.id}')">
                        <i class="bi bi-flag me-1"></i>
                    </button>
                </div>
            </div>
        `,
      )
      .join("");
  },

  openReplyModal(id) {
    const d = DB.get(STORAGE_KEYS.DISCUSSIONS).find((x) => x.id === id);
    if (!d) return;
    this.activeDiscussionId = id;
    document.getElementById("replyModalTitle").innerText = d.title;
    document.getElementById("replyList").innerHTML =
      (d.replies || []).length === 0
        ? `<p class="small text-muted">Belum ada tanggapan.</p>`
        : d.replies.map((r) => `
            <div class="border-bottom py-2">
              <strong class="small">${this.escapeHTML(r.author)}</strong>
              <small class="text-muted ms-2">${this.escapeHTML(r.time)}</small>
              <p class="small mb-0">${this.escapeHTML(r.content)}</p>
            </div>`).join("");
    bootstrap.Modal.getOrCreateInstance(document.getElementById("replyModal")).show();
  },

  submitReply() {
    const input = document.getElementById("replyInput");
    const text = input.value.trim();
    if (!text) return;
    const discussions = DB.get(STORAGE_KEYS.DISCUSSIONS);
    const d = discussions.find((x) => x.id === this.activeDiscussionId);
    if (!d) return;
    d.replies = d.replies || [];
    d.replies.push({ author: "Anda (Pengguna Aktif)", content: text, time: "Baru saja" });
    DB.set(STORAGE_KEYS.DISCUSSIONS, discussions);
    input.value = "";
    this.openReplyModal(d.id);   // refresh daftar balasan
    this.initUserDiskusi();      // refresh jumlah tanggapan
  },

  likeDiscussion(id) {
    const discussions = DB.get(STORAGE_KEYS.DISCUSSIONS);
    const item = discussions.find((d) => d.id === id);
    if (!item) return;

    let liked = [];
    try { liked = JSON.parse(localStorage.getItem("luarperpus_discussion_likes")) || []; } catch (e) {}

    if (liked.includes(id)) {
      item.likes = Math.max(0, item.likes - 1);
      liked = liked.filter((x) => x !== id);
    } else {
      item.likes += 1;
      liked.push(id);
    }
    localStorage.setItem("luarperpus_discussion_likes", JSON.stringify(liked));
    DB.set(STORAGE_KEYS.DISCUSSIONS, discussions);
    this.initUserDiskusi();
  },

  reportDiscussionPrompt(id) {
    const d = DB.get(STORAGE_KEYS.DISCUSSIONS).find((x) => x.id === id);

    if (!d) return;
      const title = d.title;

    const reason = prompt(
      `Laporkan diskusi "${title}" ke Moderator Admin.\nMasukkan alasan (misal: spam, spoiler liar, kata-kata kasar):`,
    );
  
    if (reason) {
      const reports = DB.get(STORAGE_KEYS.REPORTS);
      reports.unshift({
        id: "rep_" + Date.now(),
        type: "forum_violation",
        targetTitle: title,
        reporter: "Pengguna Aktif",
        reason: reason,
        content: "Postingan forum dilaporkan oleh anggota komunitas.",
        status: "pending",
        date: new Date().toLocaleString("id-ID"),
      });
      DB.set(STORAGE_KEYS.REPORTS, reports);
      alert(
        "Terima kasih. Laporan Anda telah diteruskan ke panel moderasi admin.",
      );
    }
  },

  escapeHTML(str) {
    return String(str ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  },

  // =========================================================================
  // 6. USER: PERPUSTAKAAN & DISIMPAN
  // =========================================================================
  initUserPerpustakaan() {
    const books = DB.get(STORAGE_KEYS.BOOKS);
    const container = document.getElementById("userPerpustakaanGrid");
    if (!container) return;

    const colors = [
      "cover-color-1",
      "cover-color-2",
      "cover-color-3",
      "cover-color-4",
    ];

    container.innerHTML = books
      .map(
        (book, idx) => `
            <div class="col-lg-4 col-md-6 mb-4">
                <div class="hasil-card" onclick="window.location.href='user-preview.html?id=${book.id}'">
                    <div class="hasil-cover-box ${colors[idx % colors.length]} shadow-sm">
                        <i class="bi bi-book fs-1 mb-1"></i>
                        <span class="small lh-1 fw-bold">PLACEHOLDER</span>
                        ${this.coverHTML(book)}
                    </div>
                    <div class="flex-grow-1">
                        <h6 class="fw-bold mb-1 text-dark">${book.title}</h6>
                        <p class="small text-secondary mb-1">${book.author} (${book.year})</p>
                        <p class="small text-muted mb-2">${book.genre}</p>
                        <p class="small text-muted mb-2">${book.pages} Halaman</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="badge bg-warning text-dark"><i class="bi bi-star-fill"></i> ${Number(book.rating || 0).toFixed(1)}</span>
                            <span class="small text-muted">${book.readersCount} Pembaca</span>
                        </div>
                    </div>
                </div>
            </div>
        `,
      )
      .join("");
  },

  initUserDisimpan() {
    const savedIds = DB.get(STORAGE_KEYS.SAVED_BOOKS);
    const books = DB.get(STORAGE_KEYS.BOOKS);
    const savedBooks = books.filter((b) => savedIds.includes(b.id));

    const container = document.getElementById("userDisimpanContainer");
    if (!container) return;

    if (savedBooks.length === 0) {
      container.innerHTML = `
                <div class="col-12 text-center py-5">
                    <i class="bi bi-bookmark-x display-4 text-muted"></i>
                    <h5 class="mt-3">Belum ada buku yang disimpan</h5>
                    <a href="user-perpustakaan.html" class="btn btn-primary btn-sm">Jelajahi Perpustakaan</a>
                </div>
            `;
      return;
    }

    const colors = ["cover-color-1", "cover-color-2", "cover-color-3"];
    container.innerHTML = savedBooks
      .map(
        (book, idx) => `
            <div class="col-md-6 mb-3">
                <div class="hasil-card">
                    <div class="hasil-cover-box ${colors[idx % colors.length] } shadow-sm">
                        <i class="bi bi-bookmark-heart fs-1 mb-1"></i>
                        <span class="small lh-1 fw-bold">PLACEHOLDER</span>
                        ${this.coverHTML(book)}
                    </div>
                    <div class="flex-grow-1">
                        <h6 class="fw-bold mb-1 text-dark">${book.title}</h6>
                        <p class="small text-secondary mb-1">${book.author}</p>
                        <p class="small text-muted mb-2">${book.genre}</p>
                        <div class="d-flex gap-2">
                            <a href="user-preview.html?id=${book.id}" class="btn btn-sm btn-primary py-0 small">Buka Buku</a>
                            <button class="btn btn-sm btn-outline-danger py-0 small" onclick="App.removeSavedBook('${book.id}')">Hapus</button>
                        </div>
                    </div>
                </div>
            </div>
        `,
      )
      .join("");
  },

  removeSavedBook(bookId) {
    DB.toggleSaveBook(bookId);
    this.initUserDisimpan();
  },

  fillAccountModal() {
    const me = INITIAL_LEADERBOARD.find(u => u.name.includes('Anda'));
    if (!me) return;

    const set = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.innerText = text;
    };
    set('accPoints', me.points.toLocaleString('id-ID'));
    set('accBooks', me.booksRead);
    set('accRank', '#' + me.rank);
  },


  // =========================================================================
  // 7. ADMINISTRATOR DASHBOARD (Gambar 6 & 9)
  // =========================================================================
  initAdminDashboard() {
    // Render Chart.js Tren Hari Ini jika canvas tersedia
    const ctx = document.getElementById("chartAdminTrends");
    if (ctx && typeof Chart !== "undefined") {
      new Chart(ctx, {
        type: "line",
        data: {
          labels: ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00"],
          datasets: [
            {
              label: "Pengunjung Aktif",
              data: [150, 320, 580, 950, 1000, 860],
              borderColor: "#0252b4",
              backgroundColor: "rgba(2, 82, 180, 0.1)",
              fill: true,
              tension: 0.3,
            },
            {
              label: "Laporan Masuk",
              data: [0, 0, 1, 1, 1, 0],
              borderColor: "#ef4444",
              borderDash: [5, 5],
              tension: 0.3,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: "bottom" } },
        },
      });
    }
  },

  // 8. ADMINISTRATOR MODERASI & LAPORAN
  initAdminModerasi() {
    this.renderAdminChallenges();
    const reports = DB.get(STORAGE_KEYS.REPORTS);
    const container = document.getElementById("adminReportsTableBody");
    if (!container) return;
    const challenges = DB.get(STORAGE_KEYS.CHALLENGES).filter((c) => c.isActive !== false);
    container.innerHTML = reports
      .map(
        (r, idx) => `
            <tr>
                <td class="text-center">${idx + 1}</td>
                <td><span class="badge ${r.type === "forum_violation" ? "bg-danger" : "bg-primary"}">${r.type === "forum_violation" ? "Pelanggaran Forum" : "Usulan Buku"}</span></td>
                <td><strong>${r.targetTitle}</strong></td>
                <td>${r.reporter}</td>
                <td><small>${r.reason}</small></td>
                <td>
                    <span class="badge ${r.status === "pending" ? "bg-warning text-dark" : r.status === "warned" ? "bg-info" : "bg-success"}">
                        ${r.status.toUpperCase()}
                    </span>
                </td>
                <td class="text-end">
                    <button class="btn btn-sm btn-outline-warning me-1" onclick="App.adminActionReport('${r.id}', 'warn')">Peringatkan</button>
                    <button class="btn btn-sm btn-outline-danger me-1" onclick="App.adminActionReport('${r.id}', 'delete')">Hapus</button>
                    <button class="btn btn-sm btn-outline-secondary" onclick="App.adminActionReport('${r.id}', 'dismiss')">Abaikan</button>
                </td>
            </tr>
        `,
      )
      .join("");
  },

  adminActionReport(reportId, action) {
    let reports = DB.get(STORAGE_KEYS.REPORTS);
    const item = reports.find((r) => r.id === reportId);
    if (!item) return;

    if (action === "warn") {
      item.status = "warned";
      alert(
        `Peringatan resmi admin telah dikirimkan kepada pengguna terkait "${item.targetTitle}".`,
      );
    } else if (action === "delete") {
      item.status = "resolved";
      alert(`Konten pelanggaran telah dihapus dari sistem.`);
    } else if (action === "dismiss") {
      item.status = "dismissed";
      alert(`Laporan diabaikan dan ditandai wajar.`);
    }
    DB.set(STORAGE_KEYS.REPORTS, reports);
    this.initAdminModerasi();
  },

  initAdminLaporan() {
    this.initAdminModerasi();
  },

  renderAdminChallenges() {
    const tbody = document.getElementById("adminChallengesTableBody");
    if (!tbody) return;
    const challenges = DB.get(STORAGE_KEYS.CHALLENGES);

    if (challenges.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted py-4">Belum ada tantangan.</td></tr>`;
      return;
    }

    tbody.innerHTML = challenges.map((c) => {
      const active = c.isActive !== false; // default: aktif
      return `
        <tr>
          <td><strong>${this.escapeHTML(c.title)}</strong></td>
          <td><span class="badge bg-secondary">${this.escapeHTML(c.category)}</span></td>
          <td>${c.targetCount} ${this.escapeHTML(c.unit)}</td>
          <td>${c.points}</td>
          <td>${(c.participantsCount || 0).toLocaleString("id-ID")}</td>
          <td><span class="badge ${active ? "bg-success" : "bg-secondary"}">${active ? "Aktif" : "Nonaktif"}</span></td>
          <td class="text-end">
            <button class="btn btn-sm btn-outline-warning me-1" onclick="App.toggleChallenge('${c.id}')">
              ${active ? "Nonaktifkan" : "Aktifkan"}
            </button>
            <button class="btn btn-sm btn-outline-danger" onclick="App.deleteChallenge('${c.id}')">Hapus</button>
          </td>
        </tr>`;
    }).join("");
  },

  openChallengeModal() {
    bootstrap.Modal.getOrCreateInstance(document.getElementById("challengeModal")).show();
  },

  saveChallenge() {
    const challenges = DB.get(STORAGE_KEYS.CHALLENGES);
    challenges.unshift({
      id: "c_" + Date.now(),
      title: document.getElementById("chTitle").value.trim(),
      description: document.getElementById("chDesc").value.trim(),
      category: document.getElementById("chCategory").value,
      unit: document.getElementById("chUnit").value,
      targetCount: parseInt(document.getElementById("chTarget").value) || 1,
      points: parseInt(document.getElementById("chPoints").value) || 0,
      userJoined: false,
      userProgress: 0,
      participantsCount: 0,
      isActive: true,
      badgeName: "Lencana Baru",
      badgeIcon: "bi-award-fill",
      badgeColor: "#0252b4",
    });
    DB.set(STORAGE_KEYS.CHALLENGES, challenges);
    bootstrap.Modal.getOrCreateInstance(document.getElementById("challengeModal")).hide();
    document.querySelector("#challengeModal form").reset();
    this.renderAdminChallenges();
  },

  toggleChallenge(id) {
    const challenges = DB.get(STORAGE_KEYS.CHALLENGES);
    const c = challenges.find((x) => x.id === id);
    if (!c) return;
    c.isActive = c.isActive === false; // balik status
    DB.set(STORAGE_KEYS.CHALLENGES, challenges);
    this.renderAdminChallenges();
  },

  deleteChallenge(id) {
    if (!confirm("Hapus tantangan ini?")) return;
    const challenges = DB.get(STORAGE_KEYS.CHALLENGES).filter((x) => x.id !== id);
    DB.set(STORAGE_KEYS.CHALLENGES, challenges);
    this.renderAdminChallenges();
  },

  // 9. ADMINISTRATOR PERPUSTAKAAN (Image 9 Fitur 4)
  initAdminPerpustakaan() {
    const books = DB.get(STORAGE_KEYS.BOOKS);
    const tbody = document.getElementById("adminPerpustakaanTableBody");
    if (!tbody) return;

    tbody.innerHTML = books
      .map(
        (b, idx) => `
            <tr>
                <td class="text-center">${idx + 1}</td>
                <td>
                    <div class="fw-bold">${b.title}</div>
                    <small class="text-muted">${b.publisher || "-"}</small>
                </td>
                <td>${b.author}</td>
                <td>${b.year}</td>
                <td><span class="badge bg-info text-dark">${b.readersCount.toLocaleString("id-ID")}</span></td>
                <td><span class="badge bg-danger">${b.likesCount.toLocaleString("id-ID")}</span></td>
                <td><span class="badge bg-success">${b.savedCount.toLocaleString("id-ID")}</span></td>
                <td><i class="bi bi-star-fill me-1"></i> ${Number(b.rating || 0).toFixed(1)}</td>
                <td class="text-end">
                    <button class="btn btn-sm btn-outline-primary me-1" onclick="App.editBookPrompt('${b.id}')">Edit</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="App.deleteBookAdmin('${b.id}')">Hapus</button>
                </td>
            </tr>
        `,
      )
      .join("");
  },

  editBookPrompt(bookId) {
    const books = DB.get(STORAGE_KEYS.BOOKS);
    const book = books.find((b) => b.id === bookId);
    if (!book) return;

    const newTitle = prompt("Edit Judul Buku:", book.title);
    if (newTitle) {
      book.title = newTitle;
      DB.set(STORAGE_KEYS.BOOKS, books);
      this.initAdminPerpustakaan();
    }
  },

  deleteBookAdmin(bookId) {
    if (!confirm("Hapus buku ini dari database perpustakaan?")) return;
    let books = DB.get(STORAGE_KEYS.BOOKS);
    books = books.filter((b) => b.id !== bookId);
    DB.set(STORAGE_KEYS.BOOKS, books);
    this.initAdminPerpustakaan();
  },

  addNewBookAdminPrompt() {
    const title = prompt("Masukkan Judul Buku Baru:");
    const author = prompt("Masukkan Nama Penulis:");
    const genre =
      prompt("Masukkan Genre Buku (Fiksi / Non-Fiksi / Sejarah):") || "Fiksi";
    const year = parseInt(prompt("Masukkan Tahun Terbit:")) || 2026;

    if (title && author) {
      const books = DB.get(STORAGE_KEYS.BOOKS);
      books.unshift({
        id: "b_" + Date.now(),
        title,
        author,
        genre,
        year,
        pages: 300,
        rating: 5.0,
        ratingCount: 1,
        readersCount: 1,
        likesCount: 10,
        savedCount: 5,
        cover:
          "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
        synopsis: "Buku baru ditambahkan ke katalog komunitas.",
        samplePages: ["Halaman pertama cuplikan buku baru..."],
        isFeatured: true,
      });
      DB.set(STORAGE_KEYS.BOOKS, books);
      alert(`Buku "${title}" berhasil ditambahkan!`);
      this.initAdminPerpustakaan();
    }
  },
};

// Jalankan saat DOM selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
  App.init();
});
