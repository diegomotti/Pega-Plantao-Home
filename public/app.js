/* =========================================================================
   Pega Plantão — Home
   Comportamento da landing page: ícones do Design System, header, menu
   mobile, abas de tamanho de equipe, depoimentos e animação das seções.
   ========================================================================= */

/* ------------------------------------------------------------------------
   <pp-icon> — injeta os SVGs de /assets/icons.

   Todo ícone da tela vem de um arquivo da pasta: o manifesto icons.json
   resolve type + name para o SVG correspondente. O grupo "ui" reúne os
   glifos que não existem no catálogo do Lumen DS (check, chevrons e gem).

   <pp-icon type="sidebar" name="calendar" class="size-6"></pp-icon>
   <pp-icon type="ui" name="chevronDown" stroke-width="2.2"></pp-icon>
   ------------------------------------------------------------------------ */
const ICON_DIRECTORY = "/assets/icons/";

const svgCache = new Map();
let manifestPromise;

/** Catálogo de ícones (public/assets/icons/icons.json). */
function loadManifest() {
  manifestPromise ??= fetch(`${ICON_DIRECTORY}icons.json`)
    .then((response) => (response.ok ? response.json() : []))
    .catch(() => []);

  return manifestPromise;
}

/** Markup de um arquivo SVG, com cache por arquivo. */
function loadSvg(file) {
  if (!svgCache.has(file)) {
    svgCache.set(
      file,
      fetch(ICON_DIRECTORY + encodeURIComponent(file))
        .then((response) => (response.ok ? response.text() : ""))
        .catch(() => "")
    );
  }
  return svgCache.get(file);
}

/** Encontra a variante do ícone (tipo + filled + monochrome) no catálogo. */
function pickIcon(manifest, icon, type, filled, monochrome) {
  const iconName = (icon ?? "").toLowerCase();
  const typeName = type ? type.toLowerCase() : null;
  const matchesType = (item) => !typeName || item.type.toLowerCase() === typeName;

  return (
    manifest.find(
      (item) => item.icon.toLowerCase() === iconName && matchesType(item) && item.filled === filled && item.monochrome === monochrome
    ) ??
    manifest.find((item) => item.icon.toLowerCase() === iconName && matchesType(item)) ??
    null
  );
}

function parseSvg(markup) {
  const template = document.createElement("template");
  template.innerHTML = markup.trim();
  return template.content.querySelector("svg");
}

class PpIcon extends HTMLElement {
  static observedAttributes = ["name", "type", "filled", "monochrome", "stroke-width"];

  #request = 0;

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    if (this.isConnected) this.render();
  }

  async render() {
    const request = ++this.#request;
    const name = this.getAttribute("name") ?? "";
    const type = this.getAttribute("type") ?? undefined;
    const filledAttr = this.getAttribute("filled");
    const filled = filledAttr !== null ? filledAttr === "true" || filledAttr === "" : undefined;
    const monochromeAttr = this.getAttribute("monochrome");
    const monochrome = monochromeAttr !== null ? monochromeAttr === "true" || monochromeAttr === "" : undefined;

    const wantsAsset =
      Boolean(type) || name.startsWith("type-") || name.endsWith(".svg") || filled !== undefined || monochrome !== undefined;

    const manifest = await loadManifest();
    if (request !== this.#request) return;

    let entry = null;
    if (wantsAsset) {
      const icon = name
        .replace(/^type-[^--]+--icon-/, "")
        .replace(/--.*$/, "")
        .replace(/\.svg$/, "");

      entry =
        pickIcon(manifest, icon, type, filled ?? false, monochrome ?? false) ??
        pickIcon(manifest, name, undefined, false, false);
    }

    if (entry) {
      await this.renderAsset(entry, request);
      return;
    }

    // Fallback: procura pelo nome do ícone no catálogo.
    entry = pickIcon(manifest, name, type, filled ?? false, monochrome ?? false);
    if (entry) {
      await this.renderAsset(entry, request);
      return;
    }

    this.replaceChildren();
  }

  async renderAsset(entry, request) {
    const markup = await loadSvg(entry.file);
    if (request !== this.#request) return;

    const svg = markup ? parseSvg(markup) : null;
    if (!svg) {
      this.replaceChildren();
      return;
    }

    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    const strokeWidth = this.getAttribute("stroke-width");
    if (strokeWidth) svg.setAttribute("stroke-width", strokeWidth);

    this.replaceChildren(svg);
  }
}

if (!customElements.get("pp-icon")) {
  customElements.define("pp-icon", PpIcon);
}

/* ------------------------------------------------------------------ header */
/* data-scrolled e data-menu-open no <header> controlam a sombra e a altura
   (variantes data-* do Tailwind no HTML). Os links do menu marcam a seção
   atual com aria-current="location". */
const header = document.querySelector("[data-header]");

if (header) {
  const menuToggle = header.querySelector("[data-menu-toggle]");
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = header.querySelectorAll("[data-nav-link]");
  const desktop = window.matchMedia("(min-width: 1024px)");

  const updateScrolled = () => header.toggleAttribute("data-scrolled", window.scrollY > 20);
  updateScrolled();
  window.addEventListener("scroll", updateScrolled, { passive: true });

  const setActive = (id) => {
    navLinks.forEach((link) => {
      if (link.getAttribute("href") === `#${id}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  const initialHash = location.hash.slice(1);
  if ([...navLinks].some((link) => link.getAttribute("href") === `#${initialHash}`)) setActive(initialHash);

  const setMenuOpen = (open) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    mobileMenu.hidden = !open;
    header.toggleAttribute("data-menu-open", open);
  };

  menuToggle?.addEventListener("click", () => setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true"));

  header.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", () => {
      setActive(link.getAttribute("href").slice(1));
      setMenuOpen(false);
    });
  });

  // Fecha o menu mobile com Esc e quando a janela passa para o tamanho desktop.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileMenu?.hidden) {
      setMenuOpen(false);
      menuToggle?.focus();
    }
  });
  desktop.addEventListener("change", () => desktop.matches && setMenuOpen(false));
}

/* ------------------------------------------------------ abas de equipe */
/* Os botões só trocam o texto explicativo do card Pro; não selecionam plano. */
document.querySelectorAll("[data-team-tabs]").forEach((tablist) => {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];

  const select = (tab, focus = false) => {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(item.getAttribute("aria-controls"));
      if (panel) panel.hidden = !selected;
    });
    if (focus) tab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (event.key === "Home") select(tabs[0], true);
      else if (event.key === "End") select(tabs[tabs.length - 1], true);
      else if (step) select(tabs[(index + step + tabs.length) % tabs.length], true);
      else return;
      event.preventDefault();
    });
  });
});

/* ------------------------------------------------ depoimentos (profissionais) */
/* Carrossel com rolagem nativa: avança sozinho a cada 6 s, pausa com o mouse
   ou o foco dentro dele e respeita prefers-reduced-motion. */
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll("[data-reviews]").forEach((carousel) => {
  const track = carousel.querySelector("[data-reviews-track]");
  const nextButton = carousel.querySelector("[data-reviews-next]");
  const cards = track ? [...track.querySelectorAll("[data-review-card]")] : [];
  if (!track || !cards.length) return;

  let active = 0;
  let hovered = false;
  let focused = false;
  let timer;

  const step = () => cards[0].offsetWidth + (Number.parseFloat(getComputedStyle(track).columnGap) || 0);
  const titleOf = (index) => cards[index].querySelector("p")?.textContent.trim() ?? "";

  const updateLabel = () => {
    nextButton?.setAttribute("aria-label", `Próximo depoimento: ${titleOf((active + 1) % cards.length)}`);
  };

  const schedule = () => {
    clearTimeout(timer);
    if (hovered || focused || reducedMotion.matches) return;
    timer = setTimeout(showNext, 6000);
  };

  function showNext() {
    active = (active + 1) % cards.length;
    track.scrollTo({ left: active * step(), behavior: reducedMotion.matches ? "auto" : "smooth" });
    updateLabel();
    schedule();
  }

  track.addEventListener(
    "scroll",
    () => {
      active = Math.min(cards.length - 1, Math.round(track.scrollLeft / step()));
      updateLabel();
    },
    { passive: true }
  );

  nextButton?.addEventListener("click", showNext);
  carousel.addEventListener("mouseenter", () => {
    hovered = true;
    schedule();
  });
  carousel.addEventListener("mouseleave", () => {
    hovered = false;
    schedule();
  });
  carousel.addEventListener("focusin", () => {
    focused = true;
    schedule();
  });
  carousel.addEventListener("focusout", (event) => {
    if (carousel.contains(event.relatedTarget)) return;
    focused = false;
    schedule();
  });
  reducedMotion.addEventListener("change", schedule);

  updateLabel();
  schedule();
});

/* --------------------------------------------------- depoimentos (empresas) */
/* Cada depoimento é um bloco [data-company-slide] no HTML; só um fica visível. */
document.querySelectorAll("[data-companies]").forEach((carousel) => {
  const slides = [...carousel.querySelectorAll("[data-company-slide]")];
  if (slides.length < 2) return;

  let active = Math.max(0, slides.findIndex((slide) => !slide.hidden));
  const live = document.createElement("p");
  live.className = "sr-only";
  live.setAttribute("aria-live", "polite");
  carousel.append(live);

  const show = (direction) => {
    active = (active + direction + slides.length) % slides.length;
    slides.forEach((slide, index) => (slide.hidden = index !== active));
    const author = slides[active].querySelector("p + div p")?.textContent.trim();
    live.textContent = `Depoimento ${active + 1} de ${slides.length}${author ? `: ${author}` : ""}`;
  };

  carousel.querySelectorAll("[data-company-prev]").forEach((button) => button.addEventListener("click", () => show(-1)));
  carousel.querySelectorAll("[data-company-next]").forEach((button) => button.addEventListener("click", () => show(1)));
});

/* ------------------------------------------------------ revelar seções */
/* As seções da página começam esmaecidas e aparecem ao entrar na tela. */
const page = document.querySelector("main > div");

if (page && "IntersectionObserver" in window) {
  const sections = page.querySelectorAll(":scope > section, :scope > #planos");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove("section-reveal-pending");
      observer.unobserve(entry.target);
    });
  });

  sections.forEach((section) => {
    section.classList.add("section-reveal", "section-reveal-pending");
    observer.observe(section);
  });
}

/* ------------------------------------------- live reload (npm run dev) */
/* ?no-reload desliga o SSE (usado por capturas headless). */
if ("EventSource" in window && !new URLSearchParams(location.search).has("no-reload")) {
  const liveReload = new EventSource("/live-reload");
  liveReload.addEventListener("reload", () => location.reload());
}
