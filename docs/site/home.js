(() => {
  const url = new URL(window.location.href);
  if (document.documentElement.lang === "tr" && url.searchParams.get("lang") === "en") {
    const anchors = {
      "#indir": "#download", "#haxora-nedir": "#about", "#ozellikler": "#features",
      "#kurulum": "#install", "#sss": "#faq", "#surum": "#release",
    };
    url.pathname = url.pathname.replace(/(?:index\.html)?$/, "en/");
    url.searchParams.delete("lang");
    url.hash = anchors[url.hash] || "";
    window.location.replace(url.href);
    return;
  }

  const viewer = document.querySelector("[data-screen-viewer]");
  if (viewer) {
    const tabList = viewer.querySelector("[data-screen-tabs]");
    const tabs = Array.from(tabList.querySelectorAll("[data-screen-tab]"));
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

    function selectTab(index) {
      tabs.forEach((tab, i) => {
        const selected = i === index;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[i].hidden = !selected;
      });
    }

    tabList.setAttribute("role", "tablist");
    tabs.forEach((tab, index) => {
      tab.setAttribute("role", "tab");
      panels[index].setAttribute("role", "tabpanel");
      panels[index].setAttribute("aria-labelledby", tab.id);
      panels[index].tabIndex = 0;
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
    selectTab(0);
    viewer.dataset.enhanced = "";
    tabList.hidden = false;
  }

  const version = document.querySelector("[data-release-version]");
  const link = document.querySelector("[data-release-link]");
  if (!version || !link) return;

  fetch("https://api.github.com/repos/nycr0x/Haxora-haxball-client/releases/latest")
    .then((response) => response.ok ? response.json() : null)
    .then((release) => {
      const tag = release?.tag_name;
      if (!/^v?\d+\.\d+\.\d+$/.test(tag || "")) return;
      version.textContent = "Haxora " + tag.replace(/^v/, "");
      link.href = "https://github.com/nycr0x/Haxora-haxball-client/releases/tag/" + encodeURIComponent(tag);
    })
    .catch(() => {});
})();
