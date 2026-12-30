document.addEventListener("DOMContentLoaded", function () {
  // --- Modern FAQ Accordion ---
  const modernFaqItems = document.querySelectorAll(".modern-faq-item");
  modernFaqItems.forEach((item) => {
    const question = item.querySelector(".modern-faq-question");
    const answer = item.querySelector(".modern-faq-answer");

    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      // Close all other FAQ items
      modernFaqItems.forEach((otherItem) => {
        otherItem.classList.remove("active");
        const otherAnswer = otherItem.querySelector(".modern-faq-answer");
        otherAnswer.style.maxHeight = null;
      });

      // Toggle current item
      if (!isActive) {
        item.classList.add("active");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  // --- Modern FAQ Accordion Only (Legacy removed for optimization) ---

  // --- Optimized Scroll Handler - SIMPLIFIED ---
  const header = document.getElementById("header");
  const scrollToTopBtn = document.querySelector("#scrollToTopBtn");
  const heroSection = document.getElementById("home");
 
  // Simplified scroll event listener
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const scrolled =
      (scrollY / (document.documentElement.scrollHeight - window.innerHeight)) *
      100;

    // Simple Header Scroll Effect
    if (header) {
      if (scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    } // Scroll to Top Button
    if (scrollToTopBtn) {
      if (scrollY > 300) {
        scrollToTopBtn.classList.remove("scale-0");
      } else {
        scrollToTopBtn.classList.add("scale-0");
      }
    }

        // Parallax Effect for Hero Section
    if (heroSection) {
      const heroContent = heroSection.querySelector(".relative.z-10");
      if (heroContent) {
        heroContent.style.transform = `translateY(${scrollY * 0.5}px)`;
      }
    }
  });

  // Scroll to Top Button Click Handler
  if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // --- Gallery Swiper Slider ---
  new Swiper(".gallery-slider", {
    loop: true,
    speed: 800,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".gallery-slider .swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".gallery-slider .swiper-button-next",
      prevEl: ".gallery-slider .swiper-button-prev",
    },
  });

  // --- Services Swiper Slider (Mobile Only) ---
  let servicesSlider;
  function initServicesSlider() {
    const isMobile = window.innerWidth < 768;
    if (isMobile && !servicesSlider) {
      servicesSlider = new Swiper("#services-slider", {
        slidesPerView: 1,
        spaceBetween: 20,
        pagination: {
          el: "#services-slider .swiper-pagination",
          clickable: true,
        },
        breakpoints: {
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
        },
      });
    } else if (!isMobile && servicesSlider) {
      servicesSlider.destroy(true, true);
      servicesSlider = undefined;
    }
  }
  initServicesSlider();
  window.addEventListener("resize", initServicesSlider);

  // Cek apakah elemen #particles-js ada di halaman
  if (document.getElementById("particles-js")) {
    particlesJS("particles-js", {
      particles: {
        number: {
          value: 80,
          density: {
            enable: true,
            value_area: 800,
          },
        },
        color: {
          value: "#ffffff",
        },
        shape: {
          type: "circle",
          stroke: {
            width: 0,
            color: "#000000",
          },
        },
        opacity: {
          value: 0.5,
          random: false,
          anim: {
            enable: false,
          },
        },
        size: {
          value: 3,
          random: true,
          anim: {
            enable: false,
          },
        },
        line_linked: {
          enable: true,
          distance: 150,

          color: "#f59e0b",
          opacity: 0.4,
          width: 1,
        },
        move: {
          enable: true,
          speed: 2,
          direction: "none",
          random: false,
          straight: false,
          out_mode: "out",
          bounce: false,
        },
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: {
            enable: true,
            mode: "grab",
          },
          onclick: {
            enable: true,
            mode: "push",
          },
          resize: true,
        },
        modes: {
          grab: {
            distance: 140,
            line_opacity: 1,
          },
          bubble: {
            distance: 400,
            size: 40,
            duration: 2,
            opacity: 8,
            speed: 3,
          },
          repulse: {
            distance: 200,
            duration: 0.4,
          },
          push: {
            particles_nb: 4,
          },
          remove: {
            particles_nb: 2,
          },
        },
      },
      retina_detect: true,
    });
  }

  // --- Testimonials Swiper Slider ---
  new Swiper("#testimonials-slider", {
    loop: true,
    speed: 800,
    slidesPerView: 1,
    spaceBetween: 30,
    pagination: {
      el: "#testimonials-slider .swiper-pagination",
      clickable: true,
    },
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 40,
      },
    },
  });

  // --- Preloader ---
  const preloader = document.querySelector("#preloader");
  if (preloader) {
    window.addEventListener("load", () => {
      preloader.style.opacity = "0";
      setTimeout(() => {
        preloader.style.display = "none";
      }, 500);
    });
  }

  // --- Mobile Menu ---
  const mobileMenuButton = document.querySelector("#mobileMenuButton");
  const mobileMenu = document.querySelector("#mobileMenu");
  const closeMenuButton = document.querySelector("#closeMenuButton");

  if (mobileMenuButton && mobileMenu && closeMenuButton) {
    // Fungsi untuk membuka menu
    const openMenu = () => {
      mobileMenu.classList.add("open");
      mobileMenu.classList.remove("translate-x-full");
      document.body.style.overflow = "hidden";
    };

    // Fungsi untuk menutup menu
    const closeMenu = () => {
      mobileMenu.classList.remove("open");
      mobileMenu.classList.add("translate-x-full");
      document.body.style.overflow = "";
    };

    mobileMenuButton.addEventListener("click", openMenu);
    closeMenuButton.addEventListener("click", closeMenu);

    // Menutup menu saat link di dalam menu di-klik
    document.querySelectorAll("#mobileMenu a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside
    mobileMenu.addEventListener("click", (e) => {
      if (e.target === mobileMenu) {
        closeMenu();
      }
    });
  }

  // --- Stats Counter Animation ---
  const statsSection = document.querySelector("#stats-section");
  if (statsSection) {
    // Reset stats first
    const statNumbers = statsSection.querySelectorAll(".stat-number");
    statNumbers.forEach((element) => {
      element.textContent = "0";
      element.dataset.animated = "false";
    });

    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll(".stat-number");
            statNumbers.forEach((element) => {
              if (element.dataset.animated === "true") return;

              const target = parseInt(element.dataset.target, 10);
              if (isNaN(target)) return;

              element.textContent = "0";
              element.dataset.animated = "true";
              let current = 0;
              const duration = 2000;
              const increment =
                target > 100 ? Math.ceil(target / (duration / 20)) : 1;
              const stepTime = Math.max(
                1,
                Math.floor(duration / (target / increment))
              );

              const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                  current = target;
                  clearInterval(timer);
                }
                element.textContent =
                  current +
                  (target === 99
                    ? "%"
                    : target === 2
                    ? "+"
                    : target === 250
                    ? "+"
                    : target === 3
                    ? "+"
                    : "");
              }, stepTime);
            });
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: "0px 0px -50px 0px",
      }
    );
    statsObserver.observe(statsSection);
  }

  // --- Auto-update Copyright Year ---
  const currentYearSpan = document.getElementById("currentYear");
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // ================================
  // MODERN ENHANCEMENTS
  // ================================

  // --- Enhanced Smooth Scrolling with Offset ---
  const enhancedNavLinks = document.querySelectorAll('a[href^="#"]');
  enhancedNavLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const offsetTop = targetElement.offsetTop - 80; 
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });

  // --- Intersection Observer for Enhanced Animations ---
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");
      }
    });
  }, observerOptions);

  // Observe all sections for enhanced animations
  document.querySelectorAll("section").forEach((section) => {
    observer.observe(section);
  });

  // --- Enhanced Card Hover Effects ---
  const cards = document.querySelectorAll(
    ".service-card, .testimonial-card-final, .director-card, .value-card-3d"
  );
  cards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = this.style.transform || "";
      this.classList.add("float");
    });

    card.addEventListener("mouseleave", function () {
      this.classList.remove("float");
    });
  });

  // --- Modern Loading States ---
  const loadingElements = document.querySelectorAll("img");
  loadingElements.forEach((img) => {
    img.addEventListener("load", function () {
      this.classList.remove("loading");
    });

    if (!img.complete) {
      img.classList.add("loading");
    }
  });

  // --- Performance Optimization ---
  // Lazy load images
  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.remove("loading");
          observer.unobserve(img);
        }
      });
    });

    document.querySelectorAll("img[data-src]").forEach((img) => {
      imageObserver.observe(img);
    });
  }
});

// --- Modern CSS Animation Classes ---
const style = document.createElement("style");
style.textContent = `
  .animate-in {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
  
  .float {
    animation: float 2s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-5px); }
  }
`;
document.head.appendChild(style);

// --- Business Hours Checker ---
function updateBusinessStatus() {
  const statusIndicator = document.getElementById("status-indicator");
  const statusText = document.getElementById("status-text");
  const officeHours = document.getElementById("office-hours");

  if (!statusIndicator || !statusText) return;

  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const currentTime = hours * 60 + minutes; // Convert to minutes

  // Indonesian holidays (simplified - you can expand this)
  const holidays = [
    "2025-01-01", // New Year
    "2025-02-14", // Chinese New Year (example)
    "2025-03-11", // Nyepi (example)
    "2025-04-18", // Good Friday (example)
    "2025-05-01", // Labor Day
    "2025-05-29", // Ascension Day (example)
    "2025-06-01", // Pancasila Day
    "2025-08-17", // Independence Day
    "2025-12-25", // Christmas
    // Add more holidays as needed
  ];

  const today = now.toISOString().split("T")[0];
  const isHoliday = holidays.includes(today);

  let isOpen = false;
  let statusMessage = "";
  let nextOpenTime = "";

  if (isHoliday) {
    // Closed on holidays
    statusMessage = "Closed - Holiday";
    isOpen = false;
  } else if (day === 0) {
    // Sunday - Closed
    statusMessage = "Closed - Sunday";
    nextOpenTime = "Opens Monday 08:00";
    isOpen = false;
  } else if (day >= 1 && day <= 5) {
    // Monday to Friday: 08:00 - 16:00
    const openTime = 8 * 60; // 08:00 in minutes
    const closeTime = 16 * 60; // 16:00 in minutes

    if (currentTime >= openTime && currentTime < closeTime) {
      statusMessage = "Open Now";
      isOpen = true;
    } else if (currentTime < openTime) {
      statusMessage = "Closed - Opens at 08:00";
      isOpen = false;
    } else {
      statusMessage = "Closed - Opens Tomorrow 08:00";
      isOpen = false;
    }
  } else if (day === 6) {
    // Saturday: 08:00 - 12:00
    const openTime = 8 * 60; // 08:00 in minutes
    const closeTime = 12 * 60; // 12:00 in minutes

    if (currentTime >= openTime && currentTime < closeTime) {
      statusMessage = "Open Now";
      isOpen = true;
    } else if (currentTime < openTime) {
      statusMessage = "Closed - Opens at 08:00";
      isOpen = false;
    } else {
      statusMessage = "Closed - Opens Monday 08:00";
      isOpen = false;
    }
  }

  // Update UI
  statusText.textContent = statusMessage;

  if (isOpen) {
    statusIndicator.classList.remove("closed");
    statusText.classList.remove("closed");
  } else {
    statusIndicator.classList.add("closed");
    statusText.classList.add("closed");
  }

  // Update Map Status as well
  const mapStatusIndicator = document.getElementById("map-status-indicator");
  const mapStatusText = document.getElementById("map-status-text");

  if (mapStatusIndicator && mapStatusText) {
    mapStatusText.textContent = statusMessage;

    if (isOpen) {
      mapStatusIndicator.classList.remove("closed");
      mapStatusText.classList.remove("closed");
    } else {
      mapStatusIndicator.classList.add("closed");
      mapStatusText.classList.add("closed");
    }
  }

  // Update Footer Status as well
  const footerStatusIndicator = document.getElementById(
    "footer-status-indicator"
  );
  const footerStatusText = document.getElementById("footer-status-text");

  if (footerStatusIndicator && footerStatusText) {
    footerStatusText.textContent = statusMessage;

    if (isOpen) {
      footerStatusIndicator.classList.remove("closed");
      footerStatusText.classList.remove("closed");
    } else {
      footerStatusIndicator.classList.add("closed");
      footerStatusText.classList.add("closed");
    }
  }
}

// Update status immediately and then every minute
updateBusinessStatus();
setInterval(updateBusinessStatus, 60000); // Update every minute


// Simple and effective icon loading verification
function initializeIcons() {
  console.log("🔄 Initializing icons...");

  // Wait for Font Awesome to load
  const checkFontAwesome = () => {
    const testElement = document.createElement("i");
    testElement.className = "fas fa-check";
    testElement.style.position = "absolute";
    testElement.style.left = "-9999px";
    document.body.appendChild(testElement);

    const computed = window.getComputedStyle(testElement, ":before");
    const isLoaded = computed.content !== "none" && computed.content !== "";

    document.body.removeChild(testElement);

    if (isLoaded) {
      console.log("✅ Font Awesome loaded successfully");
      fixAllIcons();
    } else {
      console.warn("⚠️ Font Awesome not loaded, retrying...");
      setTimeout(checkFontAwesome, 500);
    }
  };

  // icons after Font Awesome loads
  const fixAllIcons = () => {
    // social icons
    const socialIcons = document.querySelectorAll(".modern-social-icon i");
    socialIcons.forEach((icon) => {
      if (
        icon.classList.contains("fab") ||
        icon.classList.contains("fa-linkedin-in") ||
        icon.classList.contains("fa-facebook-f") ||
        icon.classList.contains("fa-instagram") ||
        icon.classList.contains("fa-twitter")
      ) {
        icon.classList.add("fab");
        icon.style.fontFamily = '"Font Awesome 6 Brands"';
        icon.style.fontWeight = "400";
      } else if (
        icon.classList.contains("fas") ||
        icon.classList.contains("fa-envelope")
      ) {
        icon.classList.add("fas");
        icon.style.fontFamily = '"Font Awesome 6 Free"';
        icon.style.fontWeight = "900";
      }

      // Ensure visibility
      icon.style.display = "inline-block";
      icon.style.opacity = "1";
      icon.style.visibility = "visible";
    });

    console.log(`✅ Fixed ${socialIcons.length} social icons`);

    // deprecated icon classes
    const replacements = {
      "fa-shield-alt": "fa-shield",
      "fa-headset": "fa-phone",
      "fa-share-alt": "fa-share",
    };

    Object.entries(replacements).forEach(([oldClass, newClass]) => {
      document.querySelectorAll(`.${oldClass}`).forEach((el) => {
        el.classList.remove(oldClass);
        el.classList.add(newClass);
      });
    });
  };

  // Start the process
  setTimeout(checkFontAwesome, 100);
}

// Initialize icons when DOM is ready
document.addEventListener("DOMContentLoaded", initializeIcons);

// Backup initialization
setTimeout(initializeIcons, 1000);

// --- 3D DIRECTOR CARDS INTERACTION - REDUCED INTENSITY ---
// Add 3D mouse tracking effect for director cards with collision prevention
function init3DDirectorCards() {
  const directorCards = document.querySelectorAll(".modern-director-card");

  directorCards.forEach((card, index) => {
    const directorImage = card.querySelector(".director-image");

    // Add stagger delay to prevent simultaneous animations
    card.style.transitionDelay = `${index * 0.1}s`;

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Reduced rotation intensity to prevent collision
      const rotateX = (y - centerY) / 20; // Reduced from /10
      const rotateY = (centerX - x) / 20; // Reduced from /10

      // Apply gentle 3D transformation to card
      card.style.transform = `
        translateY(-15px)
        perspective(800px)
        rotateX(${Math.max(-5, Math.min(5, rotateX))}deg)
        rotateY(${Math.max(-5, Math.min(5, rotateY))}deg)
        scale(1.02)
      `;
      card.style.zIndex = "10";

      // Gentle 3D effect for image
      if (directorImage) {
        directorImage.style.transform = `
          perspective(800px)
          rotateX(${Math.max(-8, Math.min(8, rotateX * 1.2))}deg)
          rotateY(${Math.max(-8, Math.min(8, rotateY * 1.2))}deg)
          translateZ(20px)
          scale(1.03)
        `;
      }
    });

    card.addEventListener("mouseleave", () => {
      // Reset to default hover state with delay
      setTimeout(() => {
        card.style.transform = `
          translateY(-15px)
          rotateX(2deg)
          rotateY(-2deg)
          scale(1.02)
        `;
        card.style.zIndex = "1";

        if (directorImage) {
          directorImage.style.transform = `
            perspective(800px)
            rotateX(3deg)
            rotateY(-3deg)
            translateZ(20px)
            scale(1.03)
          `;
        }
      }, 100);
    });

    // Complete reset when mouse leaves card area
    card.addEventListener("mouseout", (e) => {
      if (!card.contains(e.relatedTarget)) {
        card.style.transform = "";
        card.style.zIndex = "1";
        if (directorImage) {
          directorImage.style.transform = "";
        }
      }
    });
  });
}

// Initialize 3D effects after DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(init3DDirectorCards, 500);
});

// Re-initialize if cards are dynamically added
setTimeout(init3DDirectorCards, 2000);
