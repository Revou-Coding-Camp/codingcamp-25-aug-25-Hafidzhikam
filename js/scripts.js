document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("message-form");
  const display = document.getElementById("message-display");
  const noMessageText = document.getElementById("no-message-text");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Ambil nilai input
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const dob = document.getElementById("dob").value;
    const gender = document.getElementById("gender").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !dob || !gender || !message) {
      alert("Harap isi semua field!");
      return;
    }

    // Buat elemen baru untuk pesan
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message-card");
    msgDiv.innerHTML = `
      <p><strong>Nama:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Tanggal Lahir:</strong> ${dob}</p>
      <p><strong>Jenis Kelamin:</strong> ${gender}</p>
      <p><strong>Pesan:</strong> ${message}</p>
      <hr>
    `;

    // Hapus teks "Belum ada pesan"
    if (noMessageText) {
      noMessageText.style.display = "none";
    }

    // Tambahkan pesan ke daftar
    display.appendChild(msgDiv);

    // Reset form
    form.reset();
  });

  // === MENU HAMBURGER ===
  const hamburgerMenu = document.querySelector(".hamburger-menu");
  const mainNav = document.querySelector(".main-nav");

  if (hamburgerMenu && mainNav) {
    hamburgerMenu.addEventListener("click", () => {
      mainNav.classList.toggle("active");

      const icon = hamburgerMenu.querySelector("i");
      if (mainNav.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
        hamburgerMenu.setAttribute("aria-label", "Tutup Menu Navigasi");
      } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
        hamburgerMenu.setAttribute("aria-label", "Buka Menu Navigasi");
      }
    });
  }

});
