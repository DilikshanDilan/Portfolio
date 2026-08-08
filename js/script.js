(() => {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const headerLinks = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("main section[id]");
  const reveals = document.querySelectorAll(".reveal");

  const closeMenu = () => {
    if (!navToggle || !navLinks) return;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    navLinks.classList.remove("open");
  };

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      navToggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      navLinks.classList.toggle("open", !open);
    });

    headerLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  const setActiveLink = () => {
    const offset = window.scrollY + 90;
    let current = "";

    sections.forEach((section) => {
      if (section.offsetTop <= offset) {
        current = section.id;
      }
    });

    headerLinks.forEach((link) => {
      const href = link.getAttribute("href") || "";
      const id = href.slice(1);
      link.classList.toggle("active", id === current);
    });
  };

  const revealOnScroll = () => {
    const trigger = window.innerHeight * 0.88;
    reveals.forEach((el) => {
      const top = el.getBoundingClientRect().top;
      if (top < trigger) {
        el.classList.add("is-visible");
      }
    });
  };

  window.addEventListener("scroll", () => {
    setActiveLink();
    revealOnScroll();
  }, { passive: true });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 720) closeMenu();
  });

  setActiveLink();
  revealOnScroll();
})();
