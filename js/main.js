document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.getElementById("menuToggle");
  var nav = document.getElementById("mainNav");

  if (!toggle || !nav) return;

  function closeNav() {
    nav.classList.remove("active");
    toggle.setAttribute("aria-expanded", "false");
    toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }

  function openNav() {
    nav.classList.add("active");
    toggle.setAttribute("aria-expanded", "true");
    toggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
  }

  toggle.addEventListener("click", function () {
    if (nav.classList.contains("active")) {
      closeNav();
    } else {
      openNav();
    }
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeNav);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 992) {
      closeNav();
    }
  });
});
