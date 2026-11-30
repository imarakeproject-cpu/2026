const slides = document.querySelectorAll(".hero-slide");
let currentSlide = 0;
const slideViewer = document.querySelector(".slide-viewer");
const viewerImage = document.querySelector(".slide-viewer-image");
const viewerCount = document.querySelector(".slide-viewer-count");
const viewerClose = document.querySelector(".slide-viewer-close");
const viewerNavigation = document.querySelectorAll(".slide-viewer-nav");
const menuToggle = document.querySelector(".menu-toggle");
const siteNavigation = document.getElementById("site-navigation");

const setActiveSlide = (index) => {
  slides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === index;
    slide.classList.toggle("active", isActive);
    slide.tabIndex = isActive ? 0 : -1;
    slide.setAttribute("aria-hidden", String(!isActive));
  });
  currentSlide = index;
};

if (menuToggle && siteNavigation) {
  document.documentElement.classList.add("mobile-menu-ready");

  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
    siteNavigation.classList.remove("open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
    siteNavigation.classList.toggle("open", !isOpen);
  });

  siteNavigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

if (slides.length && slideViewer && viewerImage && viewerCount && viewerClose) {
  let viewerSlide = 0;

  const showViewerSlide = (index) => {
    viewerSlide = (index + slides.length) % slides.length;
    const slide = slides[viewerSlide];
    viewerImage.src = slide.src;
    viewerImage.alt = `Photo ${viewerSlide + 1} sur ${slides.length} du diaporama IMARAKE`;
    viewerCount.textContent = `${String(viewerSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    setActiveSlide(viewerSlide);
  };

  const openViewer = (index) => {
    showViewerSlide(index);
    slideViewer.showModal();
    viewerClose.focus();
  };

  slides.forEach((slide, index) => {
    slide.addEventListener("click", () => openViewer(index));
    slide.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openViewer(index);
      }
    });
  });

  viewerClose.addEventListener("click", () => slideViewer.close());

  viewerNavigation.forEach((button) => {
    button.addEventListener("click", () => {
      showViewerSlide(viewerSlide + Number(button.dataset.slideStep));
    });
  });

  slideViewer.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      slideViewer.close();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showViewerSlide(viewerSlide - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showViewerSlide(viewerSlide + 1);
    }
  });
}

if (slides.length > 1) {
  window.setInterval(() => {
    if (slideViewer && slideViewer.open) {
      return;
    }
    setActiveSlide((currentSlide + 1) % slides.length);
  }, 4000);
}
