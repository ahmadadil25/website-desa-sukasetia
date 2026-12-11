/* js/main.js — kode JS halaman Website Desa Sukasetia.
   Bagian 1: inisialisasi peta interaktif (MapHelpers + HatchMaps, 2 pin).
   Bagian 2: UI halaman (tahun, menu HP, rel berita, tombol ke atas).
   Gaya mengikuti template SmartGovt Sukajadi: tanpa carousel, tanpa scroll-spy,
   tanpa navigasi bawah HP — grid menumpuk vertikal di HP. */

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
    var tahun = document.getElementById("tahun");
    if (tahun) tahun.textContent = String(new Date().getFullYear());

    var tombol = document.getElementById("nav-toggle");
    var menu = document.getElementById("menu-mobile");
    if (tombol && menu) {
      tombol.addEventListener("click", function () {
        var buka = menu.classList.toggle("buka");
        tombol.setAttribute("aria-expanded", buka ? "true" : "false");
      });
      menu.addEventListener("click", function (ev) {
        if (ev.target.closest("a")) {
          menu.classList.remove("buka");
          tombol.setAttribute("aria-expanded", "false");
        }
      });
    }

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
