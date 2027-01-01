(function () {
  var root = document.documentElement;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  var forcedColors = window.matchMedia("(forced-colors: active)");
  var reduceTransparency = window.matchMedia("(prefers-reduced-transparency: reduce)");
  var canClip = window.CSS && CSS.supports && CSS.supports("clip-path", 'path("M0 0 L1 1 Z")');
  var slideThemes = [
    ["dy-slide-intro", "intro"],
    ["dy-slide-talashim", "talashim"],
    ["dy-slide-bapet", "bapet"],
    ["dy-slide-didnegar", "didnegar"],
    ["dy-slide-hanooz", "hanooz"],
    ["dy-slide-majara", "majara"],
    ["dy-slide-tlearning", "tlearning"],
    ["dy-slide-contact", "contact"]
  ];

  function pageTheme() {
    var path = window.location.pathname;
    if (path.indexOf("talashim") !== -1) {
      return root.classList.contains("dark") ? "talashim" : "talashim-light";
    }
    if (path.indexOf("bapet") !== -1) return "bapet";
    if (path.indexOf("didnegar") !== -1) return "didnegar";
    if (path.indexOf("hanooz") !== -1) return "hanooz-light";
    if (path.indexOf("majara") !== -1) return "majara";
    if (path.indexOf("tlearning") !== -1) return "tlearning";
    return "intro";
  }

  function themeFromSlide(slide) {
    var i;
    if (!slide) return pageTheme();
    for (i = 0; i < slideThemes.length; i += 1) {
      if (slide.classList.contains(slideThemes[i][0])) return slideThemes[i][1];
    }
    return pageTheme();
  }

  function slideAt(px, py) {
    var overlay = document.getElementById("dyMenuOverlay");
    var el;
    var slide;
    var slides;
    var i;
    var rect;

    if (overlay && overlay.getAttribute("aria-hidden") === "false") {
      return document.getElementById("slide-intro");
    }

    el = document.elementFromPoint(px, py);
    slide = el && el.closest ? el.closest(".dy-slide") : null;
    if (slide) return slide;

    slides = document.querySelectorAll(".dy-slide");
    for (i = 0; i < slides.length; i += 1) {
      rect = slides[i].getBoundingClientRect();
      if (py >= rect.top && py < rect.bottom) return slides[i];
    }

    return null;
  }

  function setTheme(theme) {
    root.dataset.cursorTheme = theme;
  }

  setTheme(pageTheme());
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      setTheme(pageTheme());
    });
  }

  if (!finePointer.matches || forcedColors.matches || reduceTransparency.matches || !canClip) {
    return;
  }

  var cursor = document.createElement("div");
  var glass = document.createElement("div");
  var interactiveSelector = "a[href], button:not(:disabled), summary, [role='button']";
  var textSelector = "[contenteditable]:not([contenteditable='false'])";
  var nativeSelector = "input, textarea, select";
  var x = -40;
  var y = -40;
  var frame = 0;
  var visible = false;

  cursor.className = "lg-cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.dataset.theme = "intro";
  glass.className = "lg-cursor-glass";
  cursor.appendChild(glass);

  function mount() {
    if (!document.body) return;
    if (!cursor.isConnected) document.body.appendChild(cursor);
    root.classList.add("has-liquid-cursor");
    applyTheme();
  }

  function applyTheme() {
    var theme = themeFromSlide(slideAt(Math.max(0, x), Math.max(0, y)));
    cursor.dataset.theme = theme;
    setTheme(theme);
  }

  function hotspot() {
    return cursor.classList.contains("is-pointer") ? [12, 3] : [4, 2];
  }

  function paint() {
    var point = hotspot();
    frame = 0;
    cursor.style.transform = "translate3d(" + (x - point[0]) + "px," + (y - point[1]) + "px,0)";
  }

  function updateMode(target) {
    var interactive = target && target.closest && target.closest(interactiveSelector);
    var nativeField = target && target.closest && target.closest(nativeSelector);
    var text = !interactive && !nativeField && target && target.closest && target.closest(textSelector);

    cursor.classList.toggle("is-pointer", Boolean(interactive) && !nativeField);
    cursor.classList.toggle("is-text", Boolean(text));
    cursor.classList.toggle("is-native", Boolean(nativeField));
    root.classList.toggle("is-text-cursor", Boolean(text) || Boolean(nativeField));
    applyTheme();
  }

  function onMove(event) {
    x = event.clientX;
    y = event.clientY;
    if (!visible) {
      visible = true;
      cursor.classList.add("is-visible");
    }
    updateMode(event.target);
    if (!frame) frame = window.requestAnimationFrame(paint);
  }

  function refreshFromPointer() {
    if (!visible) {
      applyTheme();
      return;
    }
    updateMode(document.elementFromPoint(x, y));
  }

  function onLeave() {
    visible = false;
    cursor.classList.remove("is-visible", "is-pressed");
  }

  mount();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  }

  window.addEventListener("mousemove", onMove, { passive: true });
  window.addEventListener("scroll", refreshFromPointer, { passive: true });
  window.addEventListener("mousedown", function () {
    cursor.classList.add("is-pressed");
  });
  window.addEventListener("mouseup", function () {
    cursor.classList.remove("is-pressed");
  });
  document.addEventListener("mouseleave", onLeave);
  window.addEventListener("blur", onLeave);

  if (window.MutationObserver) {
    new MutationObserver(refreshFromPointer).observe(root, {
      attributes: true,
      attributeFilter: ["class"]
    });
  }
})();
