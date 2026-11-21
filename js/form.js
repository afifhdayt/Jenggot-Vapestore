"use strict";

const STORAGE_KEY = "preferensi-form";

// P12 - Validasi Form

const form = document.querySelector("#form-kontak");
const preview = document.querySelector("#preview-form");
const formFeedback = document.querySelector("#form-feedback");

const fields = ["nama", "email", "pesan"].map((id) =>
  document.querySelector(`#${id}`)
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
    return "Format belum sesuai contoh yang diminta.";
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

function tampilkanPreview() {
  const data = new FormData(form);

  preview.textContent = [
    `Nama: ${data.get("nama")}`,
    `Email: ${data.get("email")}`,
    `Pesan: ${data.get("pesan")}`,
  ].join("\n");

  formFeedback.textContent = "Form valid. Preview berhasil dibuat.";
  formFeedback.classList.add("success");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const semuaValid = fields.every((field) => validasiField(field));

  if (!semuaValid || !form.checkValidity()) {
    formFeedback.textContent = "Periksa kembali bagian yang ditandai.";
    formFeedback.classList.remove("success");

    form.reportValidity();
    form.querySelector(":invalid")?.focus();

    return;
  }

  tampilkanPreview();
});

function simpanPreferensi(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function muatPreferensi() {
  const tersimpan = localStorage.getItem(STORAGE_KEY);

  if (!tersimpan) {
    return null;
  }

  try {
    return JSON.parse(tersimpan);
  } catch (error) {
    console.error("Data preferensi tidak valid:", error);
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

function hapusPreferensi() {
  localStorage.removeItem(STORAGE_KEY);
}