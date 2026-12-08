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
