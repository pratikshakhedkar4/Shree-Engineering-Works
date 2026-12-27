
const COMPANY_CONFIG = {
  email: "shreeengworks@gmail.com",
  mobile: "+919822913056",
  whatsapp: "+919822913056"
};
(function () {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  mobileNavToggleBtn.addEventListener('click', mobileNavToogle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function (e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function (swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function (isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function () {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function (filters) {
      filters.addEventListener('click', function () {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function (e) {
    if (document.body.classList.contains('index-page')) {
      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      window.scrollTo(0, 0);
      return;
    }

    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();

function sendWhatsApp() {
  let name = document.getElementById("name").value;
  let message = document.getElementById("message").value;


  let url = "https://wa.me/" + COMPANY_CONFIG.whatsapp +
    "?text=" + encodeURIComponent("Hello Shree Engineering Works, I am interested in your products and services.");

  window.open(url, "_blank");
}
document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("contactForm");
  const status = document.getElementById("contactStatus");
  const emailLink = document.getElementById("companyEmailLink");
  const emailText = document.getElementById("companyEmailText");
  const mobileLink = document.getElementById("companyMobileLink");
  const mobileText = document.getElementById("companyMobileText");

  if (mobileLink && mobileText) {
    mobileLink.href = "tel:" + COMPANY_CONFIG.mobile;
    mobileText.textContent = COMPANY_CONFIG.mobile;
  }
  if (emailLink && emailText) {
    emailLink.href =
      "mailto:" + COMPANY_CONFIG.email +
      "?subject=" + encodeURIComponent("Business Enquiry");

    emailText.textContent = COMPANY_CONFIG.email;
  }
  // Replace with the company's actual email address
  const companyEmail = COMPANY_CONFIG.email;

  const fields = {
    name: document.getElementById("contactName"),
    email: document.getElementById("contactEmail"),
    mobile: document.getElementById("contactMobile"),
    subject: document.getElementById("contactSubject"),
    message: document.getElementById("contactMessage")
  };

  // Show validation error
  function showError(field, message) {
    field.classList.add("is-invalid");
    field.classList.remove("is-valid");
    field.parentElement.querySelector(".field-error").textContent = message;
  }

  // Mark field valid
  function showValid(field) {
    field.classList.remove("is-invalid");
    field.classList.add("is-valid");
    field.parentElement.querySelector(".field-error").textContent = "";
  }

  // Validate individual field
  function validateField(field) {

    const value = field.value.trim();

    if (!value) {
      showError(field, "This field is required.");
      return false;
    }

    if (field === fields.name) {
      if (value.length < 2) {
        showError(field, "Name must contain at least 2 characters.");
        return false;
      }

      if (!/^[\p{L}\p{M}][\p{L}\p{M}\s.'-]*$/u.test(value)) {
        showError(field, "Please enter a valid name.");
        return false;
      }
    }

    if (field === fields.email) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(value)) {
        showError(field, "Please enter a valid email address.");
        return false;
      }
    }

    if (field === fields.mobile) {
      if (!/^[6-9][0-9]{9}$/.test(value)) {
        showError(field, "Enter a valid 10-digit Indian mobile number.");
        return false;
      }
    }

    if (field === fields.subject && value.length < 3) {
      showError(field, "Subject must contain at least 3 characters.");
      return false;
    }

    if (field === fields.message && value.length < 10) {
      showError(field, "Message must contain at least 10 characters.");
      return false;
    }

    showValid(field);
    return true;
  }

  // Allow only digits in mobile field
  fields.mobile.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "").slice(0, 10);
  });

  // Validate fields on blur
  Object.values(fields).forEach(function (field) {
    field.addEventListener("blur", function () {
      validateField(field);
    });

    field.addEventListener("input", function () {
      if (field.classList.contains("is-invalid")) {
        validateField(field);
      }
    });
  });

  // Form submission
  form.addEventListener("submit", function (event) {

    event.preventDefault();

    status.className = "";
    status.style.display = "none";

    let isFormValid = true;

    Object.values(fields).forEach(function (field) {
      if (!validateField(field)) {
        isFormValid = false;
      }
    });

    if (!isFormValid) {

      const firstInvalid = form.querySelector(".is-invalid");

      if (firstInvalid) {
        firstInvalid.focus();
      }

      status.textContent = "Please correct the highlighted fields.";
      status.className = "error";
      return;
    }

    // Prepare email content
    const subject = encodeURIComponent(
      "Website Enquiry: " + fields.subject.value.trim()
    );

    const body = encodeURIComponent(
      "New Enquiry - Shree Engineering Works\n\n" +
      "Name: " + fields.name.value.trim() + "\n" +
      "Mobile: " + fields.mobile.value.trim() + "\n" +
      "Message:\n" + fields.message.value.trim()
    );

    const mailtoLink =
      "mailto:" + companyEmail +
      "?subject=" + subject +
      "&body=" + body;

    status.textContent =
      "Your email application is opening with your enquiry details. Please click Send to submit.";
    status.className = "success";

    // Open default email application
    window.location.href = mailtoLink;

  });

});