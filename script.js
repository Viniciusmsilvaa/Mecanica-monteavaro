/*
  CONFIGURAÇÕES FÁCEIS DE EDITAR
  Troque os dados abaixo quando mudar WhatsApp, Instagram, endereço ou mapa.
*/
const SITE_CONFIG = {
  whatsappNumber: "5548991933752",
  whatsappMessage: "Olá, vim pelo site da Mecânica Monteavaro e gostaria de tirar uma dúvida sobre meu carro.",
  instagramUrl: "https://www.instagram.com/mecanicamonteavaro?igsh=MTVnOXN4Y2tuanN3Zw==",
  address: "Rua Eugênio Portela, 1180, Barreiros, São José, Santa Catarina",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rua%20Eug%C3%AAnio%20Portela%2C%201180%2C%20Barreiros%2C%20S%C3%A3o%20Jos%C3%A9%2C%20Santa%20Catarina",
  mapsEmbedUrl: "https://www.google.com/maps?q=Rua%20Eug%C3%AAnio%20Portela%2C%201180%2C%20Barreiros%2C%20S%C3%A3o%20Jos%C3%A9%2C%20Santa%20Catarina&output=embed",
  googleReviewsUrl: "https://www.google.com/search?q=Mec%C3%A2nica%20Monteavaro%20Rua%20Eug%C3%AAnio%20Portela%201180%20avalia%C3%A7%C3%B5es",
  publicPhoneLabel: "(48) 99193-3752"
};

const PAGE_IDS = ["inicio", "servicos", "avaliacoes", "sobre", "duvidas", "contato"];

const closeMobileMenu = () => {
  const toggle = document.querySelector("[data-menu-toggle]");
  const panel = document.querySelector("[data-nav-panel]");

  if (toggle) toggle.setAttribute("aria-expanded", "false");
  if (panel) panel.classList.remove("is-open");
  document.body.classList.remove("menu-open");
};

const buildWhatsappUrl = (message = SITE_CONFIG.whatsappMessage) => {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
};

const updateEditableLinks = () => {
  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    const service = link.dataset.service;
    const message = service
      ? `Olá, vim pelo site da Mecânica Monteavaro e gostaria de consultar o serviço: ${service}.`
      : SITE_CONFIG.whatsappMessage;

    link.href = buildWhatsappUrl(message);
    link.target = "_blank";
    link.rel = "noopener";
  });

  document.querySelectorAll("[data-map-link]").forEach((link) => {
    link.href = SITE_CONFIG.mapsUrl;
    link.target = "_blank";
    link.rel = "noopener";
  });

  document.querySelectorAll("[data-instagram]").forEach((link) => {
    link.href = SITE_CONFIG.instagramUrl;
    link.target = "_blank";
    link.rel = "noopener";
  });

  document.querySelectorAll("[data-address]").forEach((item) => {
    item.textContent = SITE_CONFIG.address;
  });

  document.querySelectorAll("[data-phone-label]").forEach((item) => {
    item.textContent = SITE_CONFIG.publicPhoneLabel;
  });

  document.querySelectorAll("[data-google-reviews]").forEach((link) => {
    link.href = SITE_CONFIG.googleReviewsUrl;
    link.target = "_blank";
    link.rel = "noopener";
  });

  document.querySelectorAll("[data-map-frame]").forEach((frame) => {
    frame.src = SITE_CONFIG.mapsEmbedUrl;
  });
};

const initMenu = () => {
  const toggle = document.querySelector("[data-menu-toggle]");
  const panel = document.querySelector("[data-nav-panel]");
  if (!toggle || !panel) return;

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    panel.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  });

  panel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.querySelectorAll("[data-service], [data-nav-link]").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMobileMenu();
  });
};

const setActivePage = (pageId) => {
  const safePage = PAGE_IDS.includes(pageId) ? pageId : "inicio";

  closeMobileMenu();

  document.querySelectorAll(".page-view").forEach((page) => {
    page.classList.toggle("is-active", page.dataset.page === safePage);
  });

  document.querySelectorAll("[data-nav-link]").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.navLink === safePage);
  });

  document.body.classList.toggle("is-home", safePage === "inicio");
  document.title = safePage === "inicio"
    ? "Mecânica Monteavaro | Mecânica automotiva"
    : `${linkTitle(safePage)} | Mecânica Monteavaro`;

  window.scrollTo({ top: 0, behavior: "auto" });
};

const linkTitle = (pageId) => {
  const titles = {
    inicio: "Início",
    servicos: "Serviços",
    avaliacoes: "Avaliações",
    sobre: "Sobre",
    duvidas: "Dúvidas",
    contato: "Contato"
  };
  return titles[pageId] || "Início";
};

const initPages = () => {
  const handleHash = () => {
    const pageId = (window.location.hash || "#inicio").replace("#", "");
    setActivePage(pageId);
  };

  window.addEventListener("hashchange", handleHash);
  handleHash();
};

const initHomeCarousel = () => {
  const carousel = document.querySelector("[data-home-carousel]");
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll(".home-slide"));
  const prev = carousel.querySelector("[data-home-prev]");
  const next = carousel.querySelector("[data-home-next]");
  const dotsContainer = carousel.querySelector("[data-home-dots]");
  let current = 0;
  let timer;

  const dots = slides.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Ir para tela ${index + 1}`);
    dot.addEventListener("click", () => showSlide(index, true));
    dotsContainer.appendChild(dot);
    return dot;
  });

  function showSlide(index, resetTimer = false) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === current);
    });
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === current);
    });
    if (resetTimer) restartTimer();
  }

  const nextSlide = () => showSlide(current + 1);

  function restartTimer() {
    clearInterval(timer);
    timer = window.setInterval(nextSlide, 15000);
  }

  prev.addEventListener("click", () => showSlide(current - 1, true));
  next.addEventListener("click", () => showSlide(current + 1, true));

  showSlide(0);
  restartTimer();
};

const initReviewCarousel = () => {
  const carousel = document.querySelector("[data-review-carousel]");
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll(".review-slide"));
  let current = 0;

  window.setInterval(() => {
    current = (current + 1) % slides.length;
    slides.forEach((slide, index) => {
      slide.classList.toggle("is-active", index === current);
    });
  }, 15000);
};

const initFaq = () => {
  document.querySelectorAll(".faq-item button").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const answer = item.querySelector(".faq-answer");
      const isOpen = item.classList.contains("is-open");

      item.classList.toggle("is-open", !isOpen);
      button.setAttribute("aria-expanded", String(!isOpen));
      answer.style.maxHeight = isOpen ? "0px" : `${answer.scrollHeight}px`;
      button.querySelector("span").textContent = isOpen ? "+" : "−";
    });
  });
};

updateEditableLinks();
initMenu();
initPages();
initHomeCarousel();
initReviewCarousel();
initFaq();
