document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll("[data-page]");
  const pages = document.querySelectorAll(".page-content");

  function showPage(pageId) {
    // Sembunyikan semua halaman
    pages.forEach((page) => {
      page.classList.add("d-none");
    });
    // Tampilkan halaman yang diminta
    const pageToShow = document.getElementById(pageId + "-page");
    if (pageToShow) {
      pageToShow.classList.remove("d-none");
    }
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault(); // Mencegah link pindah halaman
      const pageId = event.target.dataset.page;
      showPage(pageId);

      // Logika untuk mengelola kelas 'active' pada tautan navigasi
      document.querySelectorAll(".nav-link.active").forEach((activeLink) => {
        activeLink.classList.remove("active");
      });
      event.target.classList.add("active");
    });
  });

  // Tampilkan halaman default (About Us) saat halaman pertama kali dimuat
  showPage("about-us");
});
