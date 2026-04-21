let newsData = [];
let currentCategory = "Semua";

// Fungsi untuk mendapatkan path gambar berdasarkan id berita
function getImagePath(newsId, category) {
  const imageMap = {
    1: "perampokan minimarket.jpg",
    2: "pengungkapan jaringan narkoba.jpg",
    3: "pencabulan anak.jpg",
    4: "kasus kekerasan seksual di kampus.jpg",
    5: "razia club malam.jpg",
    10: "kebanjiran dibogor.jpg",
  };

  if (imageMap[newsId]) {
    return `images/${imageMap[newsId]}`;
  }
  return null;
}

function loadInitialData() {
  const stored = localStorage.getItem("garis_news");
  if (stored) {
    newsData = JSON.parse(stored);
  } else {
    newsData = [
      {
        id: 1,
        title: "Perampokan Minimarket di Cikini",
        date: "2026-04-18",
        category: "Kriminal",
        location: "Jakarta Pusat",
        desc: "Perampokan terjadi dini hari, pelaku berhasil ditangkap kamera CCTV. Kerugian ditaksir Rp50 juta. Polisi masih memburu satu pelaku yang kabur. Kejadian ini terjadi sekitar pukul 02.30 WIB dini hari. Korban adalah seorang pegawai minimarket yang sedang berjaga. Pelaku berhasil diamankan setelah polisi melakukan pengejaran selama 2 jam.",
        image: "perampokan minimarket.jpg",
      },
      {
        id: 2,
        title: "Pengungkapan Jaringan Narkoba Internasional",
        date: "2026-04-19",
        category: "Narkotika",
        location: "Bandara Soetta",
        desc: "Barang bukti 50 kg sabu disita, 3 tersangka diamankan. Nilai barang bukti Rp75 miliar. Jaringan ini diketahui mengirim narkoba dari luar negeri menggunakan modus pengiriman barang. Petugas berhasil menggagalkan aksi ini setelah melakukan pengintaian selama 3 bulan.",
        image: "pengungkapan jaringan narkoba.jpg",
      },
      {
        id: 3,
        title: "Pencabulan Anak di Bawah Umur",
        date: "2026-04-15",
        category: "Pencabulan",
        location: "Depok",
        desc: "Pelaku adalah tetangga korban, kini ditahan polisi. Korban mengalami trauma berat dan mendapat pendampingan psikolog. Pelaku terancam hukuman 15 tahun penjara. Kasus ini terungkap setelah orang tua korban melapor ke polisi.",
        image: "pencabulan anak.jpg",
      },
      {
        id: 4,
        title: "Kasus Kekerasan Seksual di Kampus",
        date: "2026-04-10",
        category: "Kekerasan Seksual",
        location: "Bandung",
        desc: "Korban melapor ke polisi, pelaku dipecat. Rektorat memberikan pendampingan hukum. Ini menjadi kasus ketiga di kampus tersebut dalam setahun. Pihak kampus berkomitmen untuk memberantas kekerasan seksual di lingkungan pendidikan.",
        image: "kasus kekerasan seksual di kampus.jpg",
      },
      {
        id: 5,
        title: "Razia Narkoba di Klub Malam",
        date: "2026-04-20",
        category: "Narkotika",
        location: "Surabaya",
        desc: "Polisi amankan 20 orang positif narkoba. Barang bukti sabu dan ekstasi. Pengelola klub juga diperiksa karena lalai dalam pengawasan. Razia dilakukan pada Sabtu malam dan berlangsung hingga dini hari.",
        image: "razia club malam.jpg",
      },
      {
        id: 10,
        title: "Banjir Besar Melanda Kota Bogor",
        date: "2026-04-21",
        category: "Bencana Alam",
        location: "Bogor, Jawa Barat",
        desc: "Hujan deras yang mengguyur Kota Bogor sejak Kamis malam menyebabkan sejumlah titik di wilayah tersebut terendam banjir. Ketinggian air bervariasi antara 50 cm hingga 2 meter. BPBD Bogor mencatat lebih dari 5.000 warga terdampak dan 1.200 orang mengungsi ke tempat aman. Pemerintah setempat telah mendirikan dapur umum dan posko kesehatan untuk para pengungsi.",
        image: "kebanjiran dibogor.jpg",
      },
    ];
    saveToLocal();
  }
}

function saveToLocal() {
  localStorage.setItem("garis_news", JSON.stringify(newsData));
}

function generateId() {
  return newsData.length ? Math.max(...newsData.map((n) => n.id)) + 1 : 1;
}

function formatDate(dateStr) {
  if (!dateStr) return "Tidak diketahui";
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateStr).toLocaleDateString("id-ID", options);
}

function escapeHtml(str) {
  if (!str) return "";
  return str
    .replace(/[&<>]/g, function (m) {
      if (m === "&") return "&amp;";
      if (m === "<") return "&lt;";
      if (m === ">") return "&gt;";
      return m;
    })
    .replace(/\n/g, "<br>");
}

// ========== HOME PAGE ==========
if (document.getElementById("newsGrid")) {
  const allCategories = [
    "Semua",
    "Kriminal",
    "Narkotika",
    "Pencabulan",
    "Kekerasan Seksual",
    "Bencana Alam",
    "Umum",
  ];

  function renderCategories() {
    const container = document.getElementById("categoryFilter");
    if (!container) return;
    container.innerHTML = "";
    allCategories.forEach((cat) => {
      const btn = document.createElement("div");
      btn.classList.add("cat-item");
      if (cat === currentCategory) btn.classList.add("active");
      btn.innerText = cat;
      btn.addEventListener("click", () => {
        currentCategory = cat;
        renderCategories();
        renderNewsGrid();
      });
      container.appendChild(btn);
    });
  }

  function renderNewsGrid() {
    const grid = document.getElementById("newsGrid");
    if (!grid) return;
    let filtered = [...newsData];
    if (currentCategory !== "Semua") {
      filtered = filtered.filter((news) => news.category === currentCategory);
    }
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

    if (filtered.length === 0) {
      grid.innerHTML = `<div style="text-align:center; padding:3rem;">Tidak ada berita untuk kategori ini.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((news) => {
        const imagePath =
          getImagePath(news.id, news.category) || `images/${news.image}`;
        return `
            <a href="detail.html?id=${news.id}" class="card">
                <img class="card-image" src="${imagePath}" alt="${escapeHtml(news.title)}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div class="card-image" style="display:none; background:linear-gradient(135deg, var(--red), var(--black)); align-items:center; justify-content:center; font-size:3rem;">📰</div>
                <div class="card-content">
                    <span class="card-kategori">${escapeHtml(news.category)}</span>
                    <div class="card-title">${escapeHtml(news.title)}</div>
                    <div class="card-tanggal">📅 ${formatDate(news.date)}</div>
                    <div class="card-desc">${escapeHtml(news.desc.length > 100 ? news.desc.substring(0, 100) + "..." : news.desc)}</div>
                    <div class="card-lokasi">📍 ${escapeHtml(news.location)}</div>
                </div>
            </a>
        `;
      })
      .join("");
  }

  loadInitialData();
  renderCategories();
  renderNewsGrid();
}

// ========== DETAIL PAGE ==========
if (document.getElementById("detailContainer")) {
  loadInitialData();

  function renderDetailPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const newsId = parseInt(urlParams.get("id"));
    const news = newsData.find((n) => n.id === newsId);
    const container = document.getElementById("detailContainer");

    if (!news) {
      container.innerHTML = `
                <div class="error-message">
                    <h2>⚠️ Berita Tidak Ditemukan</h2>
                    <p>Berita yang Anda cari mungkin telah dihapus atau tidak tersedia.</p>
                    <a href="home.html" class="back-button">← Kembali ke Beranda</a>
                </div>
            `;
      return;
    }

    const imagePath =
      getImagePath(news.id, news.category) || `images/${news.image}`;
    const relatedNews = newsData
      .filter((n) => n.category === news.category && n.id !== news.id)
      .slice(0, 3);

    container.innerHTML = `
            <div class="detail-card">
                <div class="detail-image">
                    <img src="${imagePath}" alt="${escapeHtml(news.title)}" onerror="this.style.display='none'; this.parentElement.style.background='linear-gradient(135deg, var(--red), var(--black))'; this.parentElement.innerHTML='📰';">
                </div>
                <div class="detail-content">
                    <span class="detail-kategori">${escapeHtml(news.category)}</span>
                    <h1 class="detail-title">${escapeHtml(news.title)}</h1>
                    <div class="detail-meta">
                        <div class="detail-lokasi">📍 ${escapeHtml(news.location)}</div>
                        <div class="detail-tanggal">📅 ${formatDate(news.date)}</div>
                    </div>
                    <div class="detail-desc">
                        <p>${escapeHtml(news.desc)}</p>
                        <p>Polisi masih terus melakukan penyelidikan lebih lanjut terkait kasus ini. Masyarakat diimbau untuk tetap tenang dan tidak menyebarkan informasi yang belum terverifikasi.</p>
                        <p>Kami akan terus mengupdate perkembangan berita ini. Pantau terus GARIS.id untuk informasi terbaru.</p>
                    </div>
                    <a href="home.html" class="back-button">← Kembali ke Daftar Berita</a>
                </div>
            </div>
            ${
              relatedNews.length > 0
                ? `
            <div class="berita-terkait">
                <h3>📰 Berita Terkait Lainnya</h3>
                <div class="related-grid">
                    ${relatedNews
                      .map((rel) => {
                        const relImagePath =
                          getImagePath(rel.id, rel.category) ||
                          `images/${rel.image}`;
                        return `
                        <a href="detail.html?id=${rel.id}" class="related-item">
                            <img class="related-image" src="${relImagePath}" alt="${escapeHtml(rel.title)}" onerror="this.style.display='none';">
                            <div class="related-item-content">
                                <small>${escapeHtml(rel.category)}</small>
                                <h4>${escapeHtml(rel.title)}</h4>
                                <div style="font-size:0.7rem; color:#888; margin-top:0.5rem;">📅 ${formatDate(rel.date)}</div>
                            </div>
                        </a>
                    `;
                      })
                      .join("")}
                </div>
            </div>
            `
                : ""
            }
        `;
  }

  renderDetailPage();
}

// ========== ADMIN PAGE ==========
if (document.getElementById("adminNewsList")) {
  const isLoggedIn = sessionStorage.getItem("adminLoggedIn");
  if (!isLoggedIn) {
    window.location.href = "login.html";
  }

  loadInitialData();

  function renderAdminList(searchTerm = "") {
    const container = document.getElementById("adminNewsList");
    if (!container) return;
    let filtered = [...newsData];
    if (searchTerm) {
      filtered = filtered.filter((n) =>
        n.title.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }
    if (filtered.length === 0) {
      container.innerHTML = "<p style='padding:1rem;'>Belum ada berita.</p>";
      return;
    }
    container.innerHTML = filtered
      .map(
        (news) => `
            <div class="admin-card">
                <div class="admin-card-info">
                    <strong>${escapeHtml(news.title)}</strong>
                    <span style="background:var(--red); color:white; padding:2px 10px; border-radius:20px; font-size:12px;">${escapeHtml(news.category)}</span><br>
                    📅 ${formatDate(news.date)} | 📍 ${escapeHtml(news.location)}<br>
                    <small>🖼️ Gambar: ${escapeHtml(news.image)}</small><br>
                    <small>${escapeHtml(news.desc.substring(0, 80))}...</small>
                </div>
                <div class="admin-card-actions">
                    <button class="edit-btn" data-id="${news.id}">✏️ Edit</button>
                    <button class="delete-btn" data-id="${news.id}">🗑️ Hapus</button>
                </div>
            </div>
        `,
      )
      .join("");

    document.querySelectorAll(".edit-btn").forEach((btn) => {
      btn.addEventListener("click", () =>
        openEditModal(parseInt(btn.dataset.id)),
      );
    });
    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (confirm("Hapus berita ini?")) {
          newsData = newsData.filter((n) => n.id !== parseInt(btn.dataset.id));
          saveToLocal();
          renderAdminList(document.getElementById("searchNews")?.value || "");
          updateStats();
        }
      });
    });
  }

  function openEditModal(id) {
    const news = newsData.find((n) => n.id === id);
    if (!news) return;
    document.getElementById("editId").value = id;
    document.getElementById("editTitle").value = news.title;
    document.getElementById("editImage").value = news.image || "";
    document.getElementById("editDate").value = news.date;
    document.getElementById("editCategory").value = news.category;
    document.getElementById("editLocation").value = news.location;
    document.getElementById("editDesc").value = news.desc;
    document.getElementById("editModal").style.display = "flex";
  }

  function closeModal() {
    document.getElementById("editModal").style.display = "none";
  }

  function saveEdit() {
    const id = parseInt(document.getElementById("editId").value);
    const index = newsData.findIndex((n) => n.id === id);
    if (index !== -1) {
      newsData[index] = {
        id: id,
        title: document.getElementById("editTitle").value.trim(),
        image: document.getElementById("editImage").value.trim(),
        date: document.getElementById("editDate").value,
        category: document.getElementById("editCategory").value,
        location: document.getElementById("editLocation").value.trim(),
        desc: document.getElementById("editDesc").value.trim(),
      };
      saveToLocal();
      closeModal();
      renderAdminList(document.getElementById("searchNews")?.value || "");
      updateStats();
    }
  }

  function addNews() {
    const title = document.getElementById("newsTitle").value.trim();
    const image = document.getElementById("newsImage").value.trim();
    const date = document.getElementById("newsDate").value;
    const category = document.getElementById("newsCategory").value;
    const location = document.getElementById("newsLocation").value.trim();
    const desc = document.getElementById("newsDesc").value.trim();

    if (!title || !date || !location || !desc) {
      alert("Semua field harus diisi!");
      return;
    }

    if (!image) {
      alert("Mohon masukkan nama file gambar!");
      return;
    }

    newsData.unshift({
      id: generateId(),
      title,
      image: image,
      date,
      category,
      location,
      desc,
    });
    saveToLocal();
    document.getElementById("newsTitle").value = "";
    document.getElementById("newsImage").value = "";
    document.getElementById("newsDate").value = "";
    document.getElementById("newsLocation").value = "";
    document.getElementById("newsDesc").value = "";
    renderAdminList(document.getElementById("searchNews")?.value || "");
    updateStats();
    alert("Berita berhasil ditambahkan!");
  }

  function updateStats() {
    const total = newsData.length;
    const categories = [...new Set(newsData.map((n) => n.category))];
    const latest = newsData.sort(
      (a, b) => new Date(b.date) - new Date(a.date),
    )[0];
    document.getElementById("totalNewsCount") &&
      (document.getElementById("totalNewsCount").innerText = total);
    document.getElementById("categoryCount") &&
      (document.getElementById("categoryCount").innerText = categories.length);
    document.getElementById("latestDate") &&
      (document.getElementById("latestDate").innerText = latest
        ? formatDate(latest.date)
        : "-");
  }

  document.querySelectorAll(".menu-item").forEach((item) => {
    item.addEventListener("click", () => {
      document
        .querySelectorAll(".menu-item")
        .forEach((i) => i.classList.remove("active"));
      item.classList.add("active");
      const tab = item.dataset.tab;
      document
        .querySelectorAll(".admin-tab")
        .forEach((t) => t.classList.remove("active-tab"));
      if (tab === "add")
        document.getElementById("tabAdd").classList.add("active-tab");
      if (tab === "manage")
        document.getElementById("tabManage").classList.add("active-tab");
      if (tab === "stats") {
        document.getElementById("tabStats").classList.add("active-tab");
        updateStats();
      }
    });
  });

  document.getElementById("submitNewsBtn")?.addEventListener("click", addNews);
  document.getElementById("saveEditBtn")?.addEventListener("click", saveEdit);
  document
    .getElementById("cancelEditBtn")
    ?.addEventListener("click", closeModal);
  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    sessionStorage.removeItem("adminLoggedIn");
    window.location.href = "login.html";
  });
  document
    .getElementById("searchNews")
    ?.addEventListener("input", (e) => renderAdminList(e.target.value));

  renderAdminList();
  updateStats();
}

// ========== LOGIN HANDLER ==========
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;
    if (username === "admin" && password === "admin123") {
      sessionStorage.setItem("adminLoggedIn", "true");
      window.location.href = "admin.html";
    } else {
      alert("Login gagal! Gunakan admin / admin123");
    }
  });
}
