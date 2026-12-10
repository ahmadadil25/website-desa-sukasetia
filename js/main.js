(function () {
    var kini = new Date();
    var elTanggal = document.getElementById("tanggal-hari-ini");
    try {
      elTanggal.textContent = kini.toLocaleDateString("id-ID", {
        weekday: "long", day: "numeric", month: "long", year: "numeric"
      });
    } catch (e) { /* biarkan teks bawaan */ }
    document.getElementById("tahun").textContent = String(kini.getFullYear());

    var tombol = document.getElementById("nav-toggle");
    var menu = document.getElementById("menu-utama");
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

    var tautan = Array.prototype.slice.call(menu.querySelectorAll("a"));
    var bagian = tautan.map(function (a) {
      return document.querySelector(a.getAttribute("href"));
    }).filter(Boolean);
    function tandaiAktif() {
      var posisi = window.scrollY + 140;
      var aktif = bagian[0];
      bagian.forEach(function (el) {
        if (el.getBoundingClientRect().top + window.scrollY <= posisi) aktif = el;
      });
      tautan.forEach(function (a) {
        a.classList.toggle("aktif", aktif && a.getAttribute("href") === "#" + aktif.id);
      });
    }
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
