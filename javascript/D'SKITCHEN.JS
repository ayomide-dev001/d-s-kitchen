// ===============================
// LOADER
// ===============================
const loader = document.getElementById("loader");

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.style.display = "none";
  }, 800); // smooth delay
});

// ===============================
// MOBILE MENU
// ===============================
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

// ===============================
// NAVBAR SCROLL EFFECT
// ===============================
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 30) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ===============================
// SCROLL TO MENU BUTTON
// ===============================
const scrollToMenu = document.getElementById("scrollToMenu");

scrollToMenu.addEventListener("click", () => {
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
});

// ===============================
// VIDEO MODAL
// ===============================
const playVideo = document.getElementById("playVideo");
const videoModal = document.getElementById("videoModal");
const closeModal = document.getElementById("closeModal");
const ytFrame = document.getElementById("ytFrame");

const videoURL = "https://www.youtube.com/embed/4aZr5hZXP_s?autoplay=1";

playVideo.addEventListener("click", () => {
  videoModal.classList.add("show");
  ytFrame.src = videoURL;
});

closeModal.addEventListener("click", () => {
  videoModal.classList.remove("show");
  ytFrame.src = "";
});

videoModal.addEventListener("click", (e) => {
  if (e.target === videoModal) {
    videoModal.classList.remove("show");
    ytFrame.src = "";
  }
});

// ===============================
// RESERVE FORM
// ===============================
const reserveForm = document.getElementById("reserveForm");

reserveForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("✅ Your table has been reserved successfully!");
  reserveForm.reset();
});

// ===============================
// SCROLL REVEAL ANIMATIONS
// ===============================
const animatedElements = document.querySelectorAll(".animate");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.15 },
);

animatedElements.forEach((el) => observer.observe(el));

// ===============================
// MENU FILTER TABS
// ===============================
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // remove active
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");

    menuCards.forEach((card) => {
      const category = card.getAttribute("data-category");

      if (filter === "all" || category === filter) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// ===============================
// LIGHTBOX GALLERY
// ===============================
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");
const prevImg = document.getElementById("prevImg");
const nextImg = document.getElementById("nextImg");

const galleryImages = Array.from(document.querySelectorAll(".gallery-img"));
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  lightbox.classList.add("show");
  lightboxImg.src = galleryImages[currentIndex].src;
}

function closeLightbox() {
  lightbox.classList.remove("show");
  lightboxImg.src = "";
}

function showNext() {
  currentIndex = (currentIndex + 1) % galleryImages.length;
  lightboxImg.src = galleryImages[currentIndex].src;
}

function showPrev() {
  currentIndex =
    (currentIndex - 1 + galleryImages.length) % galleryImages.length;
  lightboxImg.src = galleryImages[currentIndex].src;
}

galleryImages.forEach((img, index) => {
  img.addEventListener("click", () => openLightbox(index));
});

lightboxClose.addEventListener("click", closeLightbox);
nextImg.addEventListener("click", showNext);
prevImg.addEventListener("click", showPrev);

// close lightbox if click outside image
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

// keyboard support
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("show")) return;

  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") showNext();
  if (e.key === "ArrowLeft") showPrev();
});
