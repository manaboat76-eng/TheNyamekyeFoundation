const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav a");
const copyButton = document.getElementById("copy-momo");
const momoNumber = document.getElementById("momo-number");
const copyStatus = document.getElementById("copy-status");
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("show");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (nav && nav.classList.contains("show")) {
      nav.classList.remove("show");
    }
  });
});

if (copyButton && momoNumber) {
  copyButton.addEventListener("click", async () => {
    const number = momoNumber.textContent.trim();
    try {
      await navigator.clipboard.writeText(number);
      copyStatus.textContent = "Copied!";
      setTimeout(() => {
        copyStatus.textContent = "";
      }, 1800);
    } catch (error) {
      copyStatus.textContent = "Unable to copy. Please copy manually.";
    }
  });
}

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => observer.observe(el));

document.querySelectorAll('form[action*="formsubmit.co"]').forEach((form) => {
  const nextInput = form.querySelector('input[name="_next"]');
  if (nextInput) {
    try {
      nextInput.value = new URL("thank-you.html", window.location.href).href;
    } catch {
      nextInput.value = "thank-you.html";
    }
  }
});

const galleryRoot = document.querySelector("[data-gallery-slideshow]");
if (galleryRoot) {
  const slides = [...galleryRoot.querySelectorAll(".gallery-slideshow__slide")];
  const prevBtn = galleryRoot.querySelector(".gallery-slideshow__btn--prev");
  const nextBtn = galleryRoot.querySelector(".gallery-slideshow__btn--next");
  const dotsRoot = galleryRoot.querySelector(".gallery-slideshow__dots");
  let index = 0;
  let autoplayId = null;
  const intervalMs = 5500;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function show(nextIndex) {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === index);
      slide.setAttribute("aria-hidden", i === index ? "false" : "true");
    });
    dotsRoot.querySelectorAll(".gallery-slideshow__dot").forEach((dot, i) => {
      const on = i === index;
      dot.classList.toggle("is-active", on);
      dot.setAttribute("aria-selected", on ? "true" : "false");
      dot.tabIndex = on ? 0 : -1;
    });
  }

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "gallery-slideshow__dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Photo ${i + 1} of ${slides.length}`);
    dot.setAttribute("aria-controls", slides[i].id || `gallery-slide-${i}`);
    dot.addEventListener("click", () => {
      show(i);
      restartAutoplay();
    });
    dotsRoot.appendChild(dot);
  });

  slides.forEach((slide, i) => {
    slide.setAttribute("aria-hidden", i === 0 ? "false" : "true");
  });

  function stopAutoplay() {
    if (autoplayId !== null) {
      clearInterval(autoplayId);
      autoplayId = null;
    }
  }

  function startAutoplay() {
    stopAutoplay();
    if (reduceMotion.matches) return;
    autoplayId = window.setInterval(() => show(index + 1), intervalMs);
  }

  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  prevBtn?.addEventListener("click", () => {
    show(index - 1);
    restartAutoplay();
  });
  nextBtn?.addEventListener("click", () => {
    show(index + 1);
    restartAutoplay();
  });

  galleryRoot.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      show(index - 1);
      restartAutoplay();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      show(index + 1);
      restartAutoplay();
    }
  });

  galleryRoot.addEventListener("mouseenter", stopAutoplay);
  galleryRoot.addEventListener("mouseleave", startAutoplay);
  galleryRoot.addEventListener("focusin", stopAutoplay);
  galleryRoot.addEventListener("focusout", (e) => {
    if (!galleryRoot.contains(e.relatedTarget)) {
      startAutoplay();
    }
  });

  reduceMotion.addEventListener("change", () => {
    stopAutoplay();
    if (!reduceMotion.matches) startAutoplay();
  });

  show(0);
  startAutoplay();
}
