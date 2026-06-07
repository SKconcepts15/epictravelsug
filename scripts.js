document.addEventListener("DOMContentLoaded", function () {
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.querySelector(".site-nav");
  var navLinks = document.querySelectorAll(".site-nav a");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (siteNav && siteNav.classList.contains("open")) {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  var bookButtons = document.querySelectorAll(".book-button");
  bookButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var packageName = button.dataset.package || '';
      if (packageName) {
        window.location.href = 'contact1.html?package=' + encodeURIComponent(packageName) + '#contactForm';
      } else {
        window.location.href = 'contact1.html#contactForm';
      }
    });
  });

  if (window.location.pathname.endsWith('contact1.html')) {
    var urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('package')) {
      var contactForm = document.getElementById('contactForm');
      if (contactForm) {
        setTimeout(function () {
          contactForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 200);
      }
    }
  }
});
