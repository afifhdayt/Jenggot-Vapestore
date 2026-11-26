
"use strict";

// Pengaturan hamburger menu
const navMenu = document.querySelector(".nav-menu");

if (navMenu) {
  const desktopView = window.matchMedia("(min-width: 48rem)");

  function aturNavigasi() {
    navMenu.open = desktopView.matches;
  }

  // Atur navigasi saat halaman pertama kali dibuka
  aturNavigasi();

  // Atur kembali ketika ukuran layar berubah
  desktopView.addEventListener("change", aturNavigasi);
}
