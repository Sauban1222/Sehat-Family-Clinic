/**
 * Sehat Family Clinic — Interactive Logic
 * Lightweight Vanilla JavaScript (ES6+), zero external dependencies.
 */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Centralized Clinic Configuration
     Replace `whatsappNumber` (digits only with country code, no "+" or spaces)
     and `phoneDisplay` with the real clinic number. Set
     `isPlaceholderNumber: false` once verified to hide the placeholder note.
     ------------------------------------------------------------------------ */
  const CLINIC_CONFIG = {
    name: "Sehat Family Clinic",
    whatsappNumber: "923000000000", // PLACEHOLDER — replace with real clinic number
    phoneDisplay: "+92 300 0000000 (Placeholder)",
    isPlaceholderNumber: true,
    generalMessage:
      "Hello Sehat Family Clinic, I would like to request an appointment. Please share available times and confirm the consultation fee.",
    buildServiceMessage(serviceName, serviceFee) {
      const feeText = serviceFee ? ` (${serviceFee} sample fee)` : "";
      return `Hello ${this.name}, I would like to request an appointment for ${serviceName}${feeText}. Please share available times and confirm the fee.`;
    },
  };

  /**
   * Build a safely URL-encoded WhatsApp chat URL.
   * @param {string} message
   * @returns {string}
   */
  function buildWhatsAppUrl(message) {
    return `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
  }

  /* ------------------------------------------------------------------------
     2. Hydrate Centralized WhatsApp & Phone Links
     ------------------------------------------------------------------------ */
  function initContactLinks() {
    document.querySelectorAll("[data-whatsapp-general]").forEach((link) => {
      link.setAttribute("href", buildWhatsAppUrl(CLINIC_CONFIG.generalMessage));
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });

    document.querySelectorAll("[data-whatsapp-service]").forEach((link) => {
      const serviceName = link.getAttribute("data-whatsapp-service");
      const serviceFee = link.getAttribute("data-service-fee") || "";
      if (!serviceName) return;
      link.setAttribute(
        "href",
        buildWhatsAppUrl(
          CLINIC_CONFIG.buildServiceMessage(serviceName, serviceFee)
        )
      );
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });

    document.querySelectorAll("[data-phone-link]").forEach((link) => {
      link.setAttribute("href", `tel:+${CLINIC_CONFIG.whatsappNumber}`);
      link.textContent = CLINIC_CONFIG.phoneDisplay;
    });

    const configNote = document.getElementById("whatsapp-config-note");
    if (configNote && !CLINIC_CONFIG.isPlaceholderNumber) {
      configNote.textContent =
        "WhatsApp opens a chat to request an appointment — bookings are confirmed directly by Sehat Family Clinic.";
    }
  }

  /* ------------------------------------------------------------------------
     3. Accessible Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const header = document.querySelector(".site-header");
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("primary-navigation");

    if (!header || !toggle || !nav) return;

    function setMenuOpen(isOpen) {
      nav.classList.toggle("is-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    }

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 960) setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        toggle.getAttribute("aria-expanded") === "true"
      ) {
        setMenuOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        toggle.getAttribute("aria-expanded") === "true" &&
        !header.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    const desktopQuery = window.matchMedia("(min-width: 960px)");
    const onResize = (e) => {
      if (e.matches) setMenuOpen(false);
    };
    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", onResize);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(onResize);
    }
  }

  /* ------------------------------------------------------------------------
     4. Service Category Filters (All / General / Dental / Skin)
     ------------------------------------------------------------------------ */
  function initServiceFilters() {
    const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
    const deptGallery = document.getElementById("dept-gallery");
    const deptCards = Array.from(document.querySelectorAll(".dept-card"));
    const serviceRows = Array.from(document.querySelectorAll(".service-row"));
    const statusText = document.getElementById("services-status");
    const emptyState = document.getElementById("services-empty");
    const resetButton = document.getElementById("reset-filter-btn");

    if (filterButtons.length === 0 || serviceRows.length === 0) return;

    const labels = {
      all: "all",
      general: "General",
      dental: "Dental",
      skin: "Skin",
    };

    function applyFilter(category) {
      let visibleServices = 0;
      let visibleDepts = 0;

      filterButtons.forEach((btn) => {
        const isActive = btn.getAttribute("data-filter") === category;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      serviceRows.forEach((row) => {
        const matches =
          category === "all" || row.getAttribute("data-category") === category;
        row.classList.toggle("is-hidden", !matches);
        if (matches) visibleServices += 1;
      });

      deptCards.forEach((card) => {
        const matches =
          category === "all" || card.getAttribute("data-category") === category;
        card.classList.toggle("is-hidden", !matches);
        if (matches) visibleDepts += 1;
      });

      if (deptGallery) {
        deptGallery.classList.remove("count-1", "count-3");
        if (visibleDepts === 3) deptGallery.classList.add("count-3");
        else if (visibleDepts === 1) deptGallery.classList.add("count-1");
      }

      if (emptyState) {
        emptyState.hidden = visibleServices > 0;
      }

      if (statusText) {
        const label = labels[category] || category;
        const noun = visibleServices === 1 ? "service" : "services";
        statusText.textContent =
          visibleServices > 0
            ? category === "all"
              ? `Showing all ${visibleServices} services.`
              : `Showing ${visibleServices} ${label} ${noun}.`
            : `No services found in ${label}.`;
      }
    }

    applyFilter("all");

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyFilter(btn.getAttribute("data-filter") || "all");
      });
    });

    if (resetButton) {
      resetButton.addEventListener("click", () => {
        applyFilter("all");
        const allBtn = filterButtons.find(
          (b) => b.getAttribute("data-filter") === "all"
        );
        if (allBtn) allBtn.focus();
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Active Navigation Tracking (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function initActiveNav() {
    if (typeof IntersectionObserver !== "function") return;

    const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link"));
    const sections = navLinks
      .map((link) => link.getAttribute("href"))
      .filter((href) => href && href.startsWith("#"))
      .map((href) => document.getElementById(href.slice(1)))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          navLinks.forEach((link) => {
            const match = link.getAttribute("href") === `#${activeId}`;
            link.classList.toggle("is-active", match);
            if (match) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
     6. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  function initYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function init() {
    initContactLinks();
    initMobileMenu();
    initServiceFilters();
    initActiveNav();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
