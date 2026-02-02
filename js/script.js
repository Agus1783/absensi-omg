const URL = "https://script.google.com/macros/s/AKfycbywZaexSEvEPQSIk6Qyz2My1amoWL5AMvIIVSzOO8vdbHCTi-WzUiynUR9EI4rs7OdB/exec";

const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const preview = document.getElementById("preview");
const statusText = document.getElementById("status");
const submitBtn = document.querySelector(".submit-btn");

let photoBase64 = "";

// Aktifkan kamera
navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => {video.srcObject = stream})
  .catch(() => {alert("Kamera tidak bisa diakses")});

// Ambil foto
document.getElementById("captureBtn").addEventListener("click", () => {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  canvas.getContext("2d").drawImage(video, 0, 0);
  photoBase64 = canvas.toDataURL("image/png");

  preview.src = photoBase64;
  preview.style.display = "block";

  validateForm();
});

// Validasi form
function validateForm() {
  const nama = document.getElementById("nama").value.trim();
  const tipeAbsen = document.getElementById("tipeAbsen").value;

  submitBtn.disabled = !(nama && tipeAbsen && photoBase64);
}

document.getElementById("nama").addEventListener("input", validateForm);
document.getElementById("tipeAbsen").addEventListener("change", validateForm);

// Submit
document.getElementById("absenForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  statusText.textContent = "Mengirim data...";

  try {
    const res = await fetch(URL, {
      method: "POST",
      body: JSON.stringify({
        nama: document.getElementById("nama").value,
        tipe_absen: document.getElementById("tipeAbsen").value,
        foto: photoBase64
      })
    });

    const result = await res.json();
    statusText.textContent = result.message;

  } catch {
    statusText.textContent = "Gagal mengirim data";
  }
});
