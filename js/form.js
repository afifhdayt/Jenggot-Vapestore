
"use strict";

// P12 - Validasi Form dan Local Storage

const STORAGE_KEY = "jenggot-vapestore-preferensi-kontak";

const form = document.querySelector("#form-kontak");
const preview = document.querySelector("#preview-form");
const formFeedback = document.querySelector("#form-feedback");

const fieldIds = [
  "nama",
  "email",
  "telepon",
  "paket",
  "pesan",
  "setuju"
];

const fields = fieldIds
  .map((id) => document.querySelector(`#${id}`))
  .filter(Boolean);

const topikInputs = document.querySelectorAll(
  'input[name="topik"]'
);

function getFieldError(field) {
  const validity = field.validity;

  if (validity.valueMissing) {
    return "Bagian ini wajib diisi.";
  }

  if (validity.typeMismatch) {
    return "Format data belum sesuai.";
  }

  if (validity.tooShort) {
    return `Isi minimal ${field.minLength} karakter.`;
  }

  if (validity.patternMismatch) {
    return "Gunakan format nomor telepon yang benar, contoh: 081234567890.";
  }

  return "";
}

function tampilkanError(field, pesan) {
  const error = document.querySelector(`#${field.id}-error`);

  field.setCustomValidity(pesan);
  field.setAttribute("aria-invalid", pesan ? "true" : "false");

  if (error) {
    error.textContent = pesan;
  }
}

function validasiField(field) {
  field.setCustomValidity("");

  const pesan = getFieldError(field);

  tampilkanError(field, pesan);

  return pesan === "";
}

function validasiTopik() {
  const topikTerpilih = document.querySelector(
    'input[name="topik"]:checked'
  );

  const error = document.querySelector("#topik-error");
  const fieldset = document.querySelector("#topik-field");

  const pesan = topikTerpilih
    ? ""
    : "Silakan pilih salah satu topik.";

  topikInputs.forEach((radio) => {
    radio.setCustomValidity(pesan);
    radio.setAttribute("aria-invalid", pesan ? "true" : "false");
  });

  if (error) {
    error.textContent = pesan;
  }

  if (fieldset) {
    fieldset.setAttribute("aria-invalid", pesan ? "true" : "false");
  }

  return pesan === "";
}

function tampilkanPreview() {
  const data = new FormData(form);

  preview.textContent = [
    `Nama: ${data.get("nama")}`,
    `Email: ${data.get("email")}`,
    `Telepon: ${data.get("telepon") || "-"}`,
    `Paket: ${data.get("paket")}`,
    `Topik: ${data.get("topik")}`,
    `Pesan: ${data.get("pesan")}`,
    `Persetujuan: ${data.get("setuju") ? "Disetujui" : "Belum disetujui"}`
  ].join("\n");

  formFeedback.textContent =
    "Form valid. Preview berhasil dibuat.";

  formFeedback.classList.add("success");
}

// Validasi saat tombol submit ditekan
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const semuaFieldValid = fields.every((field) =>
    validasiField(field)
  );

  const topikValid = validasiTopik();

  if (!semuaFieldValid || !topikValid || !form.checkValidity()) {
    formFeedback.textContent =
      "Periksa kembali bagian yang ditandai.";

    formFeedback.classList.remove("success");

    form.reportValidity();

    form.querySelector(":invalid")?.focus();

    return;
  }

  tampilkanPreview();

  // Simpan preferensi paket dan topik
  simpanPreferensi({
    paket: form.elements.paket.value,
    topik: form.elements.topik.value,
    updatedAt: new Date().toISOString()
  });
});

// Hapus pesan error ketika pengguna memperbaiki input
fields.forEach((field) => {
  const eventName =
    field.type === "checkbox" || field.tagName === "SELECT"
      ? "change"
      : "input";

  field.addEventListener(eventName, () => {
    validasiField(field);
  });
});

// Validasi ulang pilihan topik ketika berubah
topikInputs.forEach((radio) => {
  radio.addEventListener("change", validasiTopik);
});

// Simpan preferensi ke localStorage
function simpanPreferensi(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Gagal menyimpan preferensi:", error);
  }
}

// Ambil preferensi dari localStorage
function muatPreferensi() {
  try {
    const tersimpan = localStorage.getItem(STORAGE_KEY);

    if (!tersimpan) {
      return null;
    }

    return JSON.parse(tersimpan);
  } catch (error) {
    console.error("Data preferensi tidak valid:", error);

    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (removeError) {
      console.error("Gagal menghapus preferensi:", removeError);
    }

    return null;
  }
}

// Tampilkan kembali preferensi ketika halaman dibuka
function tampilkanPreferensi() {
  const preferensi = muatPreferensi();

  if (!preferensi) {
    return;
  }

  const paket = document.querySelector("#paket");

  if (paket && preferensi.paket) {
    paket.value = preferensi.paket;
  }

  if (preferensi.topik) {
    const radio = document.querySelector(
      `input[name="topik"][value="${preferensi.topik}"]`
    );

    if (radio) {
      radio.checked = true;
    }
  }
}

// Hapus preferensi jika diperlukan
function hapusPreferensi() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Gagal menghapus preferensi:", error);
  }
}

// Jalankan saat halaman selesai dimuat
tampilkanPreferensi();
