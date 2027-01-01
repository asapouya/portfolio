/* ==========================================================================
   POUYA FEIZOLLAHI — Full-Screen Scroll-Per-Project Portfolio
   Add future projects directly into the PROJECTS array below.
   Each project automatically gets:
   1. A row in the Slide 00 stacked project list
   2. Its own dedicated full-viewport scroll slide (in its native app theme)
   3. Keyboard/click scroll navigation
   The rail dots and menu items are written by hand in index.html.
   The last slide is always the Telegram call to action, numbered after the last project.
   ========================================================================== */

const PROJECTS = [
  {
    id: "talashim",
    logo: "assets/talashim/logo.png",
    num: "01",
    domain: "talashim.gold",
    themeClass: "dy-slide-talashim",
    chromeTheme: "dark",
    pageUrl: "projects/talashim.html",
    liveUrl: "https://talashim.gold",
    image: "assets/talashim/choose-melted.webp",
    containImage: false,
    badgeCount: 4,
    clientLogo: "assets/talashim/mammut-logo.png"
  },
  {
    id: "bapet",
    logo: "assets/bapet/logo.avif",
    num: "02",
    domain: "bapet.co",
    themeClass: "dy-slide-bapet",
    chromeTheme: "light",
    pageUrl: "projects/bapet.html",
    liveUrl: "https://bapet.co",
    image: "assets/bapet/cat-app.avif",
    containImage: true,
    badgeCount: 4
  },
  {
    id: "didnegar",
    logo: "assets/didnegar/logo.svg",
    num: "03",
    domain: "didnegar.com",
    themeClass: "dy-slide-didnegar",
    chromeTheme: "light",
    pageUrl: "projects/didnegar.html",
    liveUrl: "https://www.didnegar.com",
    image: "assets/didnegar/hero.webp",
    containImage: true,
    badgeCount: 4
  },
  {
    id: "hanooz",
    logo: "assets/hanooz/app-logo.png",
    num: "04",
    domain: "hanoozkhoobe.ir",
    themeClass: "dy-slide-hanooz",
    chromeTheme: "dark",
    pageUrl: "projects/hanooz.html",
    liveUrl: "https://hanoozkhoobe.ir",
    image: "assets/hanooz/bag.webp",
    containImage: true,
    badgeCount: 4
  },
  {
    id: "majara",
    logo: "assets/majara/logo.png",
    num: "05",
    domain: "majara.io",
    themeClass: "dy-slide-majara",
    chromeTheme: "light",
    pageUrl: "projects/majara.html",
    liveUrl: "https://majara.io",
    image: "assets/majara/landing.png",
    containImage: true,
    badgeCount: 4,
    branchCount: 5
  },
  {
    id: "tlearning",
    logo: "assets/tlearning/logo.svg",
    num: "06",
    domain: "learning.tritapp.net",
    themeClass: "dy-slide-tlearning",
    chromeTheme: "light",
    pageUrl: "projects/tlearning.html",
    liveUrl: "https://learning.tritapp.net",
    image: "assets/tlearning/desk.jpg",
    containImage: true,
    badgeCount: 4
  }
];

function projectText(id, field) {
  const lang = getPortfolioLang();
  return lookup(MAIN_I18N, lang, `project.${id}.${field}`) || "";
}

function renderIndexAndSlides() {
  const indexList = document.getElementById("projectIndexList");
  const scroller = document.getElementById("dyScroller");
  if (!indexList || !scroller) return;

  indexList.innerHTML = PROJECTS.map(
    (p, idx) => `
      <li>
        <a href="#slide-${p.id}" class="dy-index-row" data-goto="${idx + 1}">
          <span class="dy-index-name" data-i18n="project.${p.id}.name">${projectText(p.id, "name")}</span>
          <span class="dy-index-meta"><span data-digits>${p.num}</span> — <span data-i18n="project.${p.id}.category">${projectText(p.id, "category")}</span></span>
        </a>
      </li>
    `
  ).join("");

  const slidesHtml = PROJECTS.map(
    (p, idx) => `
      <section
        class="dy-slide dy-project-slide ${p.themeClass}"
        id="slide-${p.id}"
        data-slide-index="${idx + 1}"
        data-chrome-theme="${p.chromeTheme}"
        data-i18n-attr="aria-label:project.${p.id}.slide"
        aria-label="${projectText(p.id, "slide")}"
      >
        <div class="dy-project-grid">
          <div class="dy-project-left">
            <span class="dy-chapter-kicker" data-i18n="project.${p.id}.kicker">${projectText(p.id, "kicker")}</span>
            <div class="dy-number-row">
              <div class="dy-giant-number" aria-hidden="true" data-digits>${p.num}</div>
              <img class="dy-app-logo" src="${p.logo}" data-i18n-attr="alt:project.${p.id}.logoAlt" alt="${projectText(p.id, "logoAlt")}" />
            </div>
            <h2 class="dy-project-display-name" data-i18n="project.${p.id}.name">${projectText(p.id, "name")}</h2>
            <span class="dy-project-fa-name" data-i18n="project.${p.id}.sub">${projectText(p.id, "sub")}</span>
            ${p.clientLogo ? `
            <div class="dy-client-mark">
              <img src="${p.clientLogo}" data-i18n-attr="alt:project.${p.id}.clientAlt" alt="${projectText(p.id, "clientAlt")}" />
              <span data-i18n="project.${p.id}.client">${projectText(p.id, "client")}</span>
            </div>` : ""}
            ${p.branchCount ? `
            <div class="dy-branch-mark">
              <div class="dy-branch-head">
                <span class="dy-branch-count" data-digits>${String(p.branchCount).padStart(2, "0")}</span>
                <span class="dy-branch-label" data-i18n="project.${p.id}.branchesLabel">${projectText(p.id, "branchesLabel")}</span>
              </div>
              <ul class="dy-branch-list" data-i18n-attr="aria-label:project.${p.id}.branchesAria" aria-label="${projectText(p.id, "branchesAria")}">
                ${Array.from({ length: p.branchCount }, (_, i) => `
                  <li>
                    <span class="dy-branch-index" data-digits>${String(i + 1).padStart(2, "0")}</span>
                    <span data-i18n="project.${p.id}.branch${i}">${projectText(p.id, `branch${i}`)}</span>
                  </li>`).join("")}
              </ul>
            </div>` : ""}

            <div class="dy-project-badges">
              ${Array.from({ length: p.badgeCount }, (_, i) => `<span class="dy-project-pill" data-i18n="project.${p.id}.badge${i}">${projectText(p.id, `badge${i}`)}</span>`).join("")}
            </div>

            <div class="dy-project-actions">
              <a href="${p.pageUrl}" class="dy-open-project-btn">
                <span data-i18n="project.open">${lookup(MAIN_I18N, getPortfolioLang(), "project.open")}</span>
                <span class="dy-open-arrow" aria-hidden="true"></span>
              </a>
              <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="dy-live-link" dir="ltr">
                ${p.domain}
              </a>
            </div>
          </div>

          <div class="dy-project-right">
            <div class="dy-vertical-stem" aria-hidden="true"></div>
            <p class="dy-project-summary" data-i18n="project.${p.id}.summary">${projectText(p.id, "summary")}</p>
            <a href="${p.pageUrl}" class="dy-visual-frame-link" data-i18n-attr="aria-label:project.${p.id}.slide" aria-label="${projectText(p.id, "slide")}">
              <div class="dy-visual-frame-inner ${p.containImage ? "is-contain" : ""}">
                <img src="${p.image}" data-i18n-attr="alt:project.${p.id}.alt" alt="${projectText(p.id, "alt")}" loading="lazy" />
              </div>
              <div class="dy-frame-caption">
                <span data-i18n="project.${p.id}.role">${projectText(p.id, "role")}</span>
                <span data-i18n="project.enter">${lookup(MAIN_I18N, getPortfolioLang(), "project.enter")}</span>
              </div>
            </a>
            <div class="dy-vertical-stem" aria-hidden="true"></div>
          </div>
        </div>
      </section>
    `
  ).join("");

  const contactIndex = PROJECTS.length + 1;
  const contactHtml = `
    <section
      class="dy-slide dy-slide-contact"
      id="slide-contact"
      data-slide-index="${contactIndex}"
      data-chrome-theme="cream"
      data-i18n-attr="aria-label:contact.slideTitle"
    >
      <div class="dy-contact-stage">
        <p class="dy-contact-kicker" data-i18n="contact.kicker"></p>
        <div class="dy-contact-number" aria-hidden="true" data-digits>${String(contactIndex).padStart(2, "0")}</div>
        <h2 class="dy-contact-title" data-i18n="contact.slideTitle"></h2>
        <p class="dy-contact-body" data-i18n="contact.body"></p>
        <a class="dy-telegram-btn dy-telegram-btn-lg" href="https://t.me/asapouya" data-i18n-attr="href:contact.href" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 4 3 11l6 2.5M21 4l-3 16-9-6.5M21 4 9 13.500V20l3.500-4"/></svg>
          <span data-i18n="contact.button"></span>
        </a>
        <span class="dy-contact-handle" dir="ltr">@asapouya</span>
      </div>
    </section>
  `;

  scroller.insertAdjacentHTML("beforeend", slidesHtml + contactHtml);
}

function refreshOpenArrows() {
  const arrow = getPortfolioLang() === "fa" ? "←" : "→";
  document.querySelectorAll(".dy-open-arrow").forEach((el) => {
    el.textContent = arrow;
  });
}

function refreshSlideCounter() {
  const counter = document.getElementById("slideCounter");
  if (!counter) return;
  const active = document.querySelector(".dy-rail-dot.is-active");
  const idx = active ? [...document.querySelectorAll(".dy-rail-dot")].indexOf(active) : 0;
  const total = String(PROJECTS.length + 1).padStart(2, "0");
  const value = `${String(Math.max(idx, 0)).padStart(2, "0")} / ${total}`;
  counter.dataset.digitsValue = value;
  counter.textContent = formatDigits(value);
}

function setupScrollObserver() {
  const chrome = document.getElementById("dyChrome");
  const rail = document.getElementById("dyRail");
  const slides = [...document.querySelectorAll(".dy-slide")];
  const dots = [...document.querySelectorAll(".dy-rail-dot")];

  let activeIndex = 0;

  function applyActive(idx) {
    activeIndex = idx;
    const activeSlide = slides[idx];
    if (!activeSlide) return;

    if (rail) rail.dataset.theme = activeSlide.dataset.chromeTheme || "light";

    dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
    refreshSlideCounter();
  }

  // The header takes its colors from the slide directly behind it.
  function applyChrome(slide) {
    if (!chrome) return;
    chrome.dataset.theme = slide.dataset.chromeTheme || "light";
    chrome.style.setProperty("--chrome-bg", getComputedStyle(slide).backgroundColor);
  }

  function watchSlides(rootMargin, onEnter) {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && onEnter(entry.target)),
      { root: document, rootMargin }
    );
    slides.forEach((s) => observer.observe(s));
  }

  // Lines across the viewport, so slides of any height work.
  watchSlides("-50% 0px -50% 0px", (s) => applyActive(Number(s.dataset.slideIndex)));
  watchSlides("-5% 0px -95% 0px", applyChrome);
  watchSlides("0px 0px -15% 0px", (s) => s.classList.add("is-revealed"));
  applyActive(0);
  applyChrome(slides[0]);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function goToSlide(idx) {
    const clamped = Math.max(0, Math.min(slides.length - 1, idx));
    slides[clamped].scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "start" });
  }

  // On short screens a slide can be taller than the viewport: let the keys scroll through it first.
  function hasMoreToShow(direction) {
    const rect = slides[activeIndex].getBoundingClientRect();
    return direction > 0 ? rect.bottom > window.innerHeight + 8 && rect.top <= 8 : rect.top < -8;
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-goto]");
    if (!trigger) return;
    e.preventDefault();
    closeMenu();
    const target = trigger.dataset.goto;
    goToSlide(target === "contact" ? slides.length - 1 : Number(target));
  });

  document.addEventListener("keydown", (e) => {
    const menuOpen = document.getElementById("dyMenuOverlay")?.classList.contains("is-open");
    if (e.key === "Escape" && menuOpen) {
      closeMenu();
      return;
    }
    if (menuOpen) return;
    if (e.key === "ArrowDown" || e.key === "PageDown") {
      if (hasMoreToShow(1)) return;
      e.preventDefault();
      goToSlide(activeIndex + 1);
    } else if (e.key === "ArrowUp" || e.key === "PageUp") {
      if (hasMoreToShow(-1)) return;
      e.preventDefault();
      goToSlide(activeIndex - 1);
    }
  });
}

/* Up / down buttons. They work from the scroll position, so they also reach the
   very end when the last slide is taller than the screen. */
function setupStepButtons() {
  const up = document.getElementById("stepUp");
  const down = document.getElementById("stepDown");
  if (!up || !down) return;

  const slides = [...document.querySelectorAll(".dy-slide")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
  const EDGE = 8;

  // Where a button press is heading, so quick repeated taps each move one more slide.
  let target = null;
  let settleTimer = 0;

  function step(direction) {
    const from = target ?? window.scrollY;
    const tops = slides.map((s) => s.offsetTop);
    const next = direction > 0
      ? tops.find((top) => top > from + EDGE) ?? maxScroll()
      : tops.filter((top) => top < from - EDGE).pop() ?? 0;
    target = Math.min(next, maxScroll());
    window.scrollTo({ top: target, behavior: reducedMotion.matches ? "auto" : "smooth" });
    settle();
  }

  function settle() {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => { target = null; }, 200);
  }

  const group = document.getElementById("dyStep");

  // The buttons take the look of the slide directly behind them.
  function applyTheme() {
    const rect = group.getBoundingClientRect();
    const middle = rect.top + rect.height / 2;
    const behind = slides.find((s) => s.getBoundingClientRect().bottom > middle) || slides[slides.length - 1];
    const name = behind.id.replace("slide-", "");
    if (group.dataset.slide !== name) group.dataset.slide = name;
  }

  function refresh() {
    up.disabled = window.scrollY <= EDGE;
    down.disabled = window.scrollY >= maxScroll() - EDGE;
    applyTheme();
  }

  up.addEventListener("click", () => step(-1));
  down.addEventListener("click", () => step(1));
  window.addEventListener("scroll", () => { settle(); refresh(); }, { passive: true });
  window.addEventListener("resize", refresh);
  window.addEventListener("load", refresh);
  window.addEventListener("touchmove", () => { target = null; }, { passive: true });
  refresh();
}

function menuLabel(open) {
  const lang = getPortfolioLang();
  if (open) return lookup(MAIN_I18N, lang, "chrome.close");
  return lookup(MAIN_I18N, lang, "chrome.menu");
}

function closeMenu() {
  const overlay = document.getElementById("dyMenuOverlay");
  const btn = document.getElementById("menuToggleBtn");
  if (!overlay || !btn) return;
  overlay.classList.remove("is-open");
  overlay.setAttribute("aria-hidden", "true");
  btn.setAttribute("aria-expanded", "false");
  btn.textContent = menuLabel(false);
  document.getElementById("dyChrome")?.classList.remove("is-menu-open");
  document.documentElement.classList.remove("is-menu-open");
}

function setupMenu() {
  const overlay = document.getElementById("dyMenuOverlay");
  const btn = document.getElementById("menuToggleBtn");
  if (!overlay || !btn) return;

  btn.addEventListener("click", () => {
    const open = !overlay.classList.contains("is-open");
    overlay.classList.toggle("is-open", open);
    overlay.setAttribute("aria-hidden", String(!open));
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = menuLabel(open);
    document.getElementById("dyChrome")?.classList.toggle("is-menu-open", open);
    document.documentElement.classList.toggle("is-menu-open", open);
  });
}

function refreshMainLanguageChrome() {
  refreshOpenArrows();
  refreshSlideCounter();
  const overlay = document.getElementById("dyMenuOverlay");
  const btn = document.getElementById("menuToggleBtn");
  if (btn) btn.textContent = menuLabel(overlay?.classList.contains("is-open"));
}

document.addEventListener("DOMContentLoaded", () => {
  renderIndexAndSlides();
  startI18n(MAIN_I18N);
  refreshMainLanguageChrome();
  setupScrollObserver();
  setupStepButtons();
  setupMenu();

  document.addEventListener("portfolio:langchange", () => {
    refreshMainLanguageChrome();
  });
});
