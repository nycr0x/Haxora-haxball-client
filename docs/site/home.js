(() => {
  const isEn = document.documentElement.lang === "en";

  // Preserve legacy ?lang=en redirects on the Turkish root
  const url = new URL(window.location.href);
  if (!isEn && url.searchParams.get("lang") === "en") {
    const anchors = {
      "#indir": "#download",
      "#haxora-nedir": "#about",
      "#ozellikler": "#features",
      "#kurulum": "#install",
      "#sss": "#faq",
      "#surum": "#release",
    };
    url.pathname = url.pathname.replace(/(?:index\.html)?$/, "en/");
    url.searchParams.delete("lang");
    url.hash = anchors[url.hash] || "";
    window.location.replace(url.href);
    return;
  }

  // Theme toggle (matches Haxora client dark/light topbar toggle)
  const themeBtn = document.querySelector("[data-theme-toggle]");
  const applyTheme = (theme) => {
    if (theme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    if (themeBtn) {
      const nextLabel = theme === "light"
        ? (isEn ? "Switch to dark theme" : "Koyu temaya geç")
        : (isEn ? "Switch to light theme" : "Açık temaya geç");
      themeBtn.setAttribute("aria-pressed", String(theme === "light"));
      themeBtn.setAttribute("aria-label", nextLabel);
      themeBtn.setAttribute("title", nextLabel);
    }
  };

  let savedTheme = "dark";
  try {
    if (localStorage.getItem("haxora-site-theme") === "light") savedTheme = "light";
  } catch {}
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      try { localStorage.setItem("haxora-site-theme", next); } catch {}
    });
  }

  // Mobile navigation toggle
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector(".site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.getAttribute("data-open") === "true";
      nav.setAttribute("data-open", String(!open));
      menuBtn.setAttribute("aria-expanded", String(!open));
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.setAttribute("data-open", "false");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Lightbox modal for inspecting real app screenshots at full resolution
  let lightbox = null;
  let lastTrigger = null;

  const ensureLightbox = () => {
    if (lightbox) return lightbox;
    const el = document.createElement("div");
    el.className = "lightbox";
    el.hidden = true;
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.innerHTML =
      '<div class="lightbox-inner">' +
        '<div class="lightbox-top">' +
          '<strong data-lb-title></strong>' +
          '<button type="button" class="lightbox-close" data-lb-close>' +
            (isEn ? "Close" : "Kapat") + ' <kbd>Esc</kbd>' +
          "</button>" +
        "</div>" +
        '<div class="lightbox-img-wrap"><img data-lb-img alt="" /></div>' +
      "</div>";
    document.body.appendChild(el);

    const close = () => {
      el.hidden = true;
      document.body.style.overflow = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
    };

    el.querySelector("[data-lb-close]").addEventListener("click", close);
    el.addEventListener("click", (e) => { if (e.target === el) close(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !el.hidden) close();
    });

    lightbox = { el, close };
    return lightbox;
  };

  const openLightbox = (src, title, alt, trigger) => {
    const lb = ensureLightbox();
    lastTrigger = trigger || document.activeElement;
    const img = lb.el.querySelector("[data-lb-img]");
    img.src = src;
    img.alt = alt || title || "";
    lb.el.querySelector("[data-lb-title]").textContent = title || "";
    lb.el.hidden = false;
    document.body.style.overflow = "hidden";
    lb.el.querySelector("[data-lb-close]").focus();
  };

  // Interactive Haxora Client Showcase Window
  const viewer = document.querySelector("[data-screen-viewer]");
  if (viewer) {
    const tabList = viewer.querySelector("[data-screen-tabs]");
    const tabs = Array.from(tabList.querySelectorAll("[data-screen-tab]"));
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
    const zoomActiveBtn = viewer.querySelector("[data-zoom-active]");
    let activeIndex = 0;

    function selectTab(index) {
      activeIndex = index;
      tabs.forEach((tab, i) => {
        const selected = i === index;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        if (panels[i]) panels[i].hidden = !selected;
      });
    }

    tabList.setAttribute("role", "tablist");
    tabs.forEach((tab, index) => {
      tab.setAttribute("role", "tab");
      if (panels[index]) {
        panels[index].setAttribute("role", "tabpanel");
        panels[index].setAttribute("aria-labelledby", tab.id);
      }
      tab.addEventListener("click", () => selectTab(index));
      tab.addEventListener("keydown", (event) => {
        const nextIndex = {
          ArrowLeft: (index + tabs.length - 1) % tabs.length,
          ArrowRight: (index + 1) % tabs.length,
          Home: 0,
          End: tabs.length - 1,
        }[event.key];
        if (nextIndex === undefined) return;
        event.preventDefault();
        selectTab(nextIndex);
        tabs[nextIndex].focus();
      });
    });

    if (zoomActiveBtn) {
      zoomActiveBtn.addEventListener("click", () => {
        const panel = panels[activeIndex];
        const img = panel && panel.querySelector("img");
        if (!img) return;
        openLightbox(img.src, panel.dataset.screenTitle || tabs[activeIndex].textContent.trim(), img.alt, zoomActiveBtn);
      });
    }

    viewer.querySelectorAll(".shot-stage img").forEach((img) => {
      img.addEventListener("click", () => {
        const panel = img.closest("[data-screen-panel]");
        openLightbox(img.src, (panel && panel.dataset.screenTitle) || img.alt, img.alt, img);
      });
    });

    selectTab(0);
    viewer.dataset.enhanced = "";
    tabList.hidden = false;
  }

  // Click-to-zoom on feature section screenshots
  document.querySelectorAll(".shot-frame").forEach((frame) => {
    const img = frame.querySelector("img");
    if (!img) return;
    const title = frame.dataset.shotTitle || img.alt;
    img.addEventListener("click", () => openLightbox(img.src, title, img.alt, img));
    const btn = frame.querySelector(".zoom-hint");
    if (btn) btn.addEventListener("click", () => openLightbox(img.src, title, img.alt, btn));
  });

  // Copy buttons (PowerShell SHA-256 verification command)
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = isEn ? "Copied" : "Kopyalandı";
        btn.setAttribute("data-copied", "true");
        setTimeout(() => {
          btn.textContent = original;
          btn.removeAttribute("data-copied");
        }, 1800);
      } catch {
        // Fallback selection if clipboard API is unavailable
        const range = document.createRange();
        const codeEl = btn.previousElementSibling;
        if (codeEl) {
          range.selectNodeContents(codeEl);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        }
      }
    });
  });

  // Live GitHub release metadata (tag + asset sizes)
  const versionEls = document.querySelectorAll("[data-release-version]");
  const linkEls = document.querySelectorAll("[data-release-link]");
  const sizeEls = document.querySelectorAll("[data-asset-size]");
  if (!versionEls.length && !linkEls.length && !sizeEls.length) return;

  fetch("https://api.github.com/repos/nycr0x/Haxora-haxball-client/releases/latest")
    .then((response) => (response.ok ? response.json() : null))
    .then((release) => {
      const tag = release && release.tag_name;
      if (!/^v?\d+\.\d+\.\d+$/.test(tag || "")) return;
      const cleanVer = tag.replace(/^v/, "");
      const releaseUrl = "https://github.com/nycr0x/Haxora-haxball-client/releases/tag/" + encodeURIComponent(tag);

      versionEls.forEach((el) => {
        el.textContent = el.dataset.versionFormat === "short" ? "v" + cleanVer : "Haxora " + cleanVer;
      });
      linkEls.forEach((el) => {
        el.href = releaseUrl;
      });

      if (Array.isArray(release.assets)) {
        const sizes = new Map();
        release.assets.forEach((a) => {
          if (a && a.name && typeof a.size === "number") {
            sizes.set(a.name, (a.size / (1024 * 1024)).toFixed(1) + " MB");
          }
        });
        sizeEls.forEach((el) => {
          const val = sizes.get(el.getAttribute("data-asset-size"));
          if (val) el.textContent = val;
        });
      }
    })
    .catch(() => {});
})();
