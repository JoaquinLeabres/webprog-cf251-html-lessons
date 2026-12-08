// Bootstrap-specific behavior: close the mobile navigation after a link is selected.
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const navMenu = document.getElementById("mainNav");

    if (navMenu && navMenu.classList.contains("show") && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    }
  });
});
