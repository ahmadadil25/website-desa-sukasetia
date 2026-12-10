/* js/main.js — kode JS halaman Website Desa Sukasetia.
   Bagian 1: inisialisasi peta interaktif (MapHelpers + HatchMaps, 2 pin).
   Bagian 2: UI halaman (tahun, menu, submenu, scroll-spy, carousel banner,
   navigasi bawah HP, tombol ke atas). Dipisah dari export single-file. */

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
    var gelap = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var places = [
      { label: "Kantor Desa Sukasetia", lat: -7.23133369, lng: 108.13011257 },
      { label: "Curug Badak Hanoman", lat: -7.21554286, lng: 108.10322269 }
    ];
    var rows = Array.prototype.slice.call(document.querySelectorAll(".daftar-tempat li"));
    try {
      MapHelpers.mountPlaceListMap(kanvas, {
        places: places, rows: rows, baseStyle: gelap ? "dark" : "light"
      }, tampilCadangan);
    } catch (e) {
      tampilCadangan();
    }
  })();

(function () {
    document.getElementById("tahun").textContent = String(new Date().getFullYear());

    var tombol = document.getElementById("nav-toggle");
    var menu = document.getElementById("menu-utama");
    tombol.addEventListener("click", function () {
      var buka = menu.classList.toggle("buka");
      tombol.setAttribute("aria-expanded", buka ? "true" : "false");
    });

    var lainnyaBtn = document.getElementById("lainnya-btn");
    var submenu = document.getElementById("submenu-lainnya");
    lainnyaBtn.addEventListener("click", function () {
      var buka = submenu.classList.toggle("buka");
      lainnyaBtn.setAttribute("aria-expanded", buka ? "true" : "false");
    });
    document.addEventListener("click", function (ev) {
      if (!ev.target.closest("#menu-utama")) {
        submenu.classList.remove("buka");
        lainnyaBtn.setAttribute("aria-expanded", "false");
      }
    });

    menu.addEventListener("click", function (ev) {
      if (ev.target.closest("a")) {
        menu.classList.remove("buka");
        tombol.setAttribute("aria-expanded", "false");
        submenu.classList.remove("buka");
        lainnyaBtn.setAttribute("aria-expanded", "false");
      }
    });

    var tautan = Array.prototype.slice.call(menu.querySelectorAll(":scope > li > a"));
    var bagian = tautan.map(function (a) {
      return document.querySelector(a.getAttribute("href"));
    }).filter(Boolean);
    /* "Listing" dan "Belanja" sama-sama ke #beli: ingat yang terakhir diklik
       supaya hanya satu menu yang menyala untuk seksi yang sama. */
    var terakhirDiklik = null;
    function tandaiAktif() {
      var posisi = window.scrollY + 160;
      var aktif = bagian[0];
      bagian.forEach(function (el) {
        if (el.getBoundingClientRect().top + window.scrollY <= posisi) aktif = el;
      });
      var cocok = aktif ? tautan.filter(function (a) {
        return a.getAttribute("href") === "#" + aktif.id;
      }) : [];
      var dipilih = cocok.indexOf(terakhirDiklik) !== -1 ? terakhirDiklik : cocok[0];
      tautan.forEach(function (a) {
        a.classList.toggle("aktif", a === dipilih);
      });
    }
    tautan.forEach(function (a) {
      a.addEventListener("click", function () {
        terakhirDiklik = a;
        /* Klik menu ke seksi yang sama tidak menggulir, jadi tandai ulang sekarang */
        tandaiAktif();
      });
    });
    /* Panah carousel: klik menggeser satu kartu (satu slide untuk hero);
       panah meredup/nonaktif saat sudah di kartu pertama/terakhir. */
    var kurangGerak = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function langkahGeser(track) {
      if (track.children.length > 1) {
        var jarak = track.children[1].offsetLeft - track.children[0].offsetLeft;
        if (jarak > 0) return jarak;
      }
      return track.clientWidth;
    }
    function pasangPanah(idTrack) {
      var track = document.getElementById(idTrack);
      var prev = document.querySelector('[data-carousel-prev="' + idTrack + '"]');
      var next = document.querySelector('[data-carousel-next="' + idTrack + '"]');
      if (!track || !prev || !next) return;
      function perbarui() {
        var maks = track.scrollWidth - track.clientWidth;
        prev.disabled = track.scrollLeft <= 2;
        next.disabled = track.scrollLeft >= maks - 2;
      }
      prev.addEventListener("click", function () {
        track.scrollBy({ left: -langkahGeser(track), behavior: kurangGerak ? "auto" : "smooth" });
      });
      next.addEventListener("click", function () {
        track.scrollBy({ left: langkahGeser(track), behavior: kurangGerak ? "auto" : "smooth" });
      });
      track.addEventListener("scroll", perbarui, { passive: true });
      window.addEventListener("resize", perbarui);
      window.addEventListener("load", perbarui);
      perbarui();
    }
    ["hero-track", "sotk-track", "berita-track", "potensi-track", "wisata-track", "beli-track"]
      .forEach(pasangPanah);

    /* Banner carousel: titik indikator mengikuti geseran */
    var track = document.getElementById("hero-track");
    var dots = Array.prototype.slice.call(document.querySelectorAll("#hero-dots button"));
    if (track && dots.length) {
      function tandaiDot() {
        var idx = Math.min(dots.length - 1,
          Math.max(0, Math.round(track.scrollLeft / langkahGeser(track))));
        dots.forEach(function (d, i) { d.classList.toggle("aktif", i === idx); });
      }
      track.addEventListener("scroll", tandaiDot, { passive: true });
      window.addEventListener("resize", tandaiDot);
      dots.forEach(function (d, i) {
        d.addEventListener("click", function () {
          track.scrollTo({ left: i * langkahGeser(track), behavior: kurangGerak ? "auto" : "smooth" });
        });
      });
      tandaiDot();
    }

    /* Navigasi bawah HP: tandai tujuan yang diketuk */
    var navBawah = Array.prototype.slice.call(document.querySelectorAll(".nav-bawah a"));
    navBawah.forEach(function (a) {
      a.addEventListener("click", function () {
        navBawah.forEach(function (x) { x.classList.toggle("aktif", x === a); });
      });
    });

    var keAtas = document.getElementById("ke-atas");
    function saatGulir() {
      tandaiAktif();
      keAtas.classList.toggle("tampil", window.scrollY > 700);
    }
    window.addEventListener("scroll", saatGulir, { passive: true });
    saatGulir();
    keAtas.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  })();
