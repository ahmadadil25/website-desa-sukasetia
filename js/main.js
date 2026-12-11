/* js/main.js — kode JS halaman Website Desa Sukasetia.
   Bagian 1: inisialisasi peta interaktif (MapHelpers + HatchMaps, 2 pin).
   Bagian 2: UI halaman (tahun, header dua-keadaan, menu "Lainnya",
   panel menu HP, pencarian client-side, rel berita).
   Gaya mengikuti template SmartGovt Sukajadi: header fixed transparan
   di atas hero lalu putih saat digulir, tanpa scroll-spy. */

(function () {
    var kanvas = document.getElementById("peta-interaktif");
    var cadangan = document.getElementById("peta-cadangan");
    function tampilCadangan() {
      if (kanvas) kanvas.hidden = true;
      if (cadangan) cadangan.hidden = false;
    }
    if (!kanvas || typeof MapHelpers === "undefined" || typeof HatchMaps === "undefined") {
      tampilCadangan();
      return;
    }
    var places = [
      { label: "Kantor Desa Sukasetia", lat: -7.23133369, lng: 108.13011257 },
      { label: "Curug Badak Hanoman", lat: -7.21554286, lng: 108.10322269 }
    ];
    var rows = Array.prototype.slice.call(document.querySelectorAll(".daftar-tempat li"));
    try {
      MapHelpers.mountPlaceListMap(kanvas, {
        places: places, rows: rows, baseStyle: "light"
      }, tampilCadangan);
    } catch (e) {
      tampilCadangan();
    }
  })();

(function () {
    var docEl = document.documentElement;
    var tahun = document.getElementById("tahun");
    if (tahun) tahun.textContent = String(new Date().getFullYear());

    /* Header dua-keadaan ala Sukajadi: bening di atas hero, putih setelah digulir. */
    function perbaruiHeader() {
      if (window.scrollY > 10) docEl.classList.add("scrolled");
      else docEl.classList.remove("scrolled");
    }
    window.addEventListener("scroll", perbaruiHeader, { passive: true });
    perbaruiHeader();

    /* Menu "Lainnya": pindahkan item yang tidak muat ke submenu Lainnya.
       (Diukur dari jumlah lebar item, bukan scrollWidth: ul memakai
       justify-content:flex-end sehingga item yang meluber keluar ke kiri
       dan scrollWidth tidak bertambah.) */
    var ul = document.getElementById("menu-utama");
    var lainnya = document.getElementById("menu-lainnya");
    var subLain = lainnya ? lainnya.querySelector(".sub") : null;
    var btnLain = lainnya ? lainnya.querySelector(".lainnya-btn") : null;
    function rapikanMenu() {
      if (!ul || !lainnya || !subLain) return;
      while (subLain.firstChild) ul.insertBefore(subLain.firstChild, lainnya);
      lainnya.hidden = true;
      lainnya.classList.remove("is-open");
      if (btnLain) btnLain.setAttribute("aria-expanded", "false");
      function lebarTerpakai() {
        var items = Array.prototype.filter.call(ul.children, function (li) { return li !== lainnya; });
        var total = 0;
        items.forEach(function (li) { total += li.offsetWidth; });
        total += 2 * Math.max(0, items.length - 1);
        if (!lainnya.hidden) total += lainnya.offsetWidth + 2;
        return total;
      }
      var items = Array.prototype.filter.call(ul.children, function (li) { return li !== lainnya; });
      var i = items.length - 1;
      while (i >= 0 && lebarTerpakai() > ul.clientWidth) {
        subLain.insertBefore(items[i], subLain.firstChild);
        i--;
      }
      if (subLain.children.length) lainnya.hidden = false;
    }
    if (btnLain) {
      btnLain.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var buka = lainnya.classList.toggle("is-open");
        btnLain.setAttribute("aria-expanded", buka ? "true" : "false");
      });
      /* Klik tautan di dalam Lainnya menutup dropdown-nya setelah melompat. */
      subLain.addEventListener("click", function (ev) {
        if (ev.target.closest("a")) {
          lainnya.classList.remove("is-open");
          btnLain.setAttribute("aria-expanded", "false");
        }
      });
      /* Hanya satu dropdown yang terbuka: hover item lain menutup Lainnya.
         (Penjaga parentElement: item yang sudah pindah ke dalam Lainnya
         tidak boleh menutupnya saat kursor melintas di atasnya.) */
      Array.prototype.forEach.call(ul.querySelectorAll(":scope > li:not(.lainnya)"), function (li) {
        li.addEventListener("mouseenter", function () {
          if (li.parentElement !== ul) return;
          lainnya.classList.remove("is-open");
          if (btnLain) btnLain.setAttribute("aria-expanded", "false");
        });
      });
    }
    window.addEventListener("resize", rapikanMenu);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(rapikanMenu);
    rapikanMenu();

    /* Panel menu HP: geser dari kanan + overlay. */
    var tombol = document.getElementById("nav-toggle");
    var panel = document.getElementById("menu-mobile");
    var lapisan = document.getElementById("panel-lapisan");
    var tutupPanel = document.getElementById("panel-tutup");
    function bukaPanel() {
      if (!panel) return;
      panel.classList.add("buka");
      panel.setAttribute("aria-hidden", "false");
      if (lapisan) lapisan.hidden = false;
      docEl.classList.add("terkunci");
      if (tombol) tombol.setAttribute("aria-expanded", "true");
      if (tutupPanel) tutupPanel.focus();
    }
    function tutupPanelFn() {
      if (!panel) return;
      panel.classList.remove("buka");
      panel.setAttribute("aria-hidden", "true");
      if (lapisan) lapisan.hidden = true;
      docEl.classList.remove("terkunci");
      if (tombol) tombol.setAttribute("aria-expanded", "false");
    }
    if (tombol && panel) {
      tombol.addEventListener("click", bukaPanel);
      if (tutupPanel) tutupPanel.addEventListener("click", function () { tutupPanelFn(); tombol.focus(); });
      if (lapisan) lapisan.addEventListener("click", tutupPanelFn);
      panel.addEventListener("click", function (ev) {
        if (ev.target.closest("a")) tutupPanelFn();
      });
    }

    /* Pencarian client-side (tanpa backend): cocokkan judul/kata kunci seksi. */
    var CARI = [
      { j: "Beranda", h: "#beranda", d: "Halaman utama", k: "beranda home awal" },
      { j: "Kabar Desa", h: "#berita", d: "Berita dan kegiatan desa", k: "kabar desa berita" },
      { j: "Sekilas Desa Sukasetia", h: "#sekilas", d: "Gambaran singkat desa", k: "sekilas desa" },
      { j: "Sambutan Kepala Desa", h: "#sambutan", d: "Tatang Saputra", k: "sambutan kepala desa tatang saputra" },
      { j: "Kantor Desa", h: "#kantor-desa", d: "Jl. Raya Cigorowong No. 02", k: "kantor desa alamat jam layanan" },
      { j: "Profil Desa", h: "#profil", d: "Sejarah dan enam dusun", k: "profil desa sejarah dusun" },
      { j: "Peta Desa", h: "#peta", d: "Kantor desa dan Curug Badak", k: "peta desa wilayah curug badak kantor" },
      { j: "SOTK", h: "#sotk", d: "Struktur perangkat desa", k: "sotk struktur organisasi perangkat desa pemerintahan pemerintah desa" },
      { j: "Administrasi Penduduk", h: "#administrasi", d: "Statistik penduduk", k: "administrasi penduduk statistik data penduduk monografi penduduk kk dusun rw rt" },
      { j: "APB Desa", h: "#apb", d: "Pendapatan dan belanja desa", k: "apb desa anggaran transparansi pendapatan belanja" },
      { j: "Potensi Desa", h: "#potensi", d: "Padi organik, anyaman, BUMDes", k: "potensi desa padi organik anyaman bumdes" },
      { j: "Wisata Desa", h: "#wisata", d: "Curug Badak, Jabal Nur", k: "wisata desa curug badak jabal nur arga hot springs" },
      { j: "Beli dari Desa", h: "#beli", d: "Produk UMKM warga", k: "beli produk warga umkm boboko besek tape wajit gula aren kecimpring" },
      { j: "Galeri Desa", h: "#galeri", d: "Foto kegiatan desa", k: "galeri desa foto kegiatan" },
      { j: "Layanan Desa", h: "#layanan", d: "Surat, Puskesdes, Posyandu", k: "layanan desa surat online puskesdes posyandu pendidikan" },
      { j: "Kontak Desa", h: "#kontak", d: "Aduan dan saran", k: "kontak desa aduan saran telepon surel alamat" }
    ];
    var cariLapisan = document.getElementById("cari-lapisan");
    var cariInput = document.getElementById("cari-input");
    var cariHasil = document.getElementById("cari-hasil");
    var cariKosong = document.getElementById("cari-kosong");
    var cariBtn = document.getElementById("cari-btn");
    var cariPanelBtn = document.getElementById("cari-panel");
    function renderCari(q) {
      if (!cariHasil) return;
      var query = (q || "").toLowerCase().trim();
      var cocok = CARI.filter(function (item) {
        return !query || item.j.toLowerCase().indexOf(query) !== -1 ||
          item.k.indexOf(query) !== -1;
      });
      cariHasil.innerHTML = "";
      cocok.forEach(function (item) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = item.h;
        a.textContent = item.j;
        var small = document.createElement("small");
        small.textContent = item.d;
        a.appendChild(small);
        li.appendChild(a);
        cariHasil.appendChild(li);
      });
      if (cariKosong) cariKosong.hidden = cocok.length > 0;
    }
    function bukaCari() {
      if (!cariLapisan) return;
      tutupPanelFn();
      cariLapisan.hidden = false;
      docEl.classList.add("terkunci");
      renderCari("");
      if (cariInput) { cariInput.value = ""; cariInput.focus(); }
    }
    function tutupCari() {
      if (!cariLapisan) return;
      cariLapisan.hidden = true;
      if (!panel || !panel.classList.contains("buka")) docEl.classList.remove("terkunci");
    }
    if (cariBtn) cariBtn.addEventListener("click", bukaCari);
    if (cariPanelBtn) cariPanelBtn.addEventListener("click", bukaCari);
    if (cariInput) cariInput.addEventListener("input", function () { renderCari(cariInput.value); });
    var cariTutup = document.getElementById("cari-tutup");
    if (cariTutup) cariTutup.addEventListener("click", tutupCari);
    if (cariLapisan) cariLapisan.addEventListener("click", function (ev) {
      if (ev.target === cariLapisan) tutupCari();
    });
    var cariForm = document.getElementById("cari-form");
    if (cariForm) cariForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var pertama = cariHasil ? cariHasil.querySelector("a") : null;
      if (pertama) { tutupCari(); window.location.hash = pertama.getAttribute("href"); }
    });
    if (cariHasil) cariHasil.addEventListener("click", function (ev) {
      if (ev.target.closest("a")) tutupCari();
    });

    /* Esc menutup panel, pencarian, dan dropdown Lainnya. */
    document.addEventListener("keydown", function (ev) {
      if (ev.key !== "Escape") return;
      tutupPanelFn();
      tutupCari();
      if (lainnya) {
        lainnya.classList.remove("is-open");
        if (btnLain) btnLain.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("click", function (ev) {
      if (lainnya && lainnya.classList.contains("is-open") &&
          !ev.target.closest("#menu-lainnya")) {
        lainnya.classList.remove("is-open");
        if (btnLain) btnLain.setAttribute("aria-expanded", "false");
      }
    });

    var rel = document.getElementById("berita-track");
    var prev = document.getElementById("berita-prev");
    var next = document.getElementById("berita-next");
    if (rel && prev && next) {
      function langkah() {
        var kartu = rel.querySelector(".berita-kartu");
        return kartu ? kartu.getBoundingClientRect().width + 24 : 320;
      }
      function perbaruiTombol() {
        prev.disabled = rel.scrollLeft <= 0;
        next.disabled = rel.scrollLeft + rel.clientWidth >= rel.scrollWidth - 4;
      }
      prev.addEventListener("click", function () {
        rel.scrollBy({ left: -langkah(), behavior: "smooth" });
      });
      next.addEventListener("click", function () {
        rel.scrollBy({ left: langkah(), behavior: "smooth" });
      });
      rel.addEventListener("scroll", perbaruiTombol, { passive: true });
      window.addEventListener("resize", perbaruiTombol);
      perbaruiTombol();
    }

  })();
