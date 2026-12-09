
"use strict";

// P13 - Fetch API dan Async JavaScript

const API_URL = "data/products.json";

const produkGrid = document.querySelector("#produk-grid");
const produkStatus = document.querySelector("#produk-status");
const tombolFilter = document.querySelectorAll("[data-filter]");

let daftarProduk = [];
let kategoriAktif = "Semua";

// Format harga ke Rupiah
function formatRupiah(harga) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(harga);
}

// Menentukan status stok
function statusStok(stok) {
  if (stok === 0) {
    return "Habis";
  }

  if (stok <= 5) {
    return "Stok terbatas";
  }

  return "Tersedia";
}

// Membuat kartu produk
function buatElemenProduk(produk) {
  const kartu = document.createElement("article");
  kartu.className = "product-card";

  const nama = document.createElement("h3");
  nama.textContent = produk.nama;

  const kategori = document.createElement("p");
  kategori.textContent = `Kategori: ${produk.kategori}`;

  const harga = document.createElement("p");
  harga.textContent = formatRupiah(produk.harga);

  const stok = document.createElement("p");
  stok.textContent = `Stok: ${statusStok(produk.stok)}`;

  kartu.append(nama, kategori, harga, stok);

  if (produk.unggulan) {
    const label = document.createElement("span");
    label.textContent = "Produk unggulan";
    kartu.append(label);
  }

  return kartu;
}

// Menampilkan pesan ketika produk kosong
function buatEmptyState() {
  const pesan = document.createElement("p");
  pesan.className = "empty-state";
  pesan.textContent = "Produk tidak ditemukan.";
  produkGrid.append(pesan);
}

// Menampilkan produk berdasarkan kategori
function renderProduk() {
  produkGrid.replaceChildren();

  const produkTampil = kategoriAktif === "Semua"
    ? daftarProduk
    : daftarProduk.filter(
        (produk) => produk.kategori === kategoriAktif
      );

  if (produkTampil.length === 0) {
    buatEmptyState();
    produkStatus.textContent = "Tidak ada produk pada kategori ini.";
    return;
  }

  produkTampil.forEach((produk) => {
    produkGrid.append(buatElemenProduk(produk));
  });

  produkStatus.textContent =
    `Menampilkan ${produkTampil.length} produk.`;
}

// Mengambil data menggunakan Fetch API
async function ambilProduk() {
  produkStatus.textContent = "Memuat data produk...";
  produkGrid.replaceChildren();

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Format data produk tidak valid.");
    }

    daftarProduk = data;
    renderProduk();

  } catch (error) {
    console.error("Gagal memuat produk:", error);

    produkStatus.textContent =
      "Gagal memuat produk. Silakan coba lagi.";

    produkGrid.replaceChildren();
  }
}

// Filter kategori
tombolFilter.forEach((tombol) => {
  tombol.addEventListener("click", () => {
    kategoriAktif = tombol.dataset.filter;

    // Menghapus class aktif dari semua tombol
    tombolFilter.forEach((item) => {
      item.classList.remove("is-active");
    });

    // Memberikan class aktif pada tombol yang diklik
    tombol.classList.add("is-active");

    renderProduk();
  });
});

// Jalankan pengambilan data
ambilProduk();
