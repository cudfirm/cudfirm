/**
 * CUDFIRM Phase 6.4 — isolated public theme manager.
 * Does not modify or depend on the internals of js/script.js.
 */
(() => {
  "use strict";

  const PRESETS = {
    // Luxe palette: sampled from the two reference images (see css/luxe-tokens.css).
    default: { primary: "#282726", secondary: "#323131", accent: "#CBB48F", background: "#888685", text: "#141312" },
    minimal: { primary: "#1F1E1D", secondary: "#4D4C4B", accent: "#B39976", background: "#D7C8B0", text: "#141312" },
    corporate: { primary: "#323131", secondary: "#4D4C4B", accent: "#927754", background: "#CBB48F", text: "#050404" },
    creative: { primary: "#533E27", secondary: "#927754", accent: "#E6D0AC", background: "#F3E6D2", text: "#141312" },
    dark: { primary: "#171614", secondary: "#1A1917", accent: "#D9B78C", background: "#080808", text: "#F6EED8" },
  };
  // Colours the old green theme saved: treated as "not customised" so the luxe tokens win.
  const LEGACY = new Set(["#0B3D2E","#1A6B4A","#C8922A","#F5F0E6","#3A4035","#20241F","#667065","#B18A4A","#F7F7F4","#30352F",
    "#153B5B","#2F678E","#C7902E","#F2F5F7","#26333D","#542A68","#9A3F7A","#E39A35","#FFF6EC","#372C39","#10271F","#23543D","#D4A84E","#060E08","#D4EAD8"]);

  const FONT_HEADINGS = {
    syne: "'Syne', sans-serif",
    dm_sans: "'DM Sans', system-ui, sans-serif",
    georgia: "Georgia, 'Times New Roman', serif",
  };
  const FONT_BODIES = {
    dm_sans: "'DM Sans', system-ui, sans-serif",
    system: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    georgia: "Georgia, 'Times New Roman', serif",
  };

  const isHex = (value) => /^#[0-9a-f]{6}$/i.test(String(value || ""));
  const valueOr = (value, fallback) => isHex(value) && !LEGACY.has(String(value).toUpperCase()) ? value : fallback;

  function apply(settings = {}) {
    const root = document.documentElement;
    const presetName = PRESETS[settings.theme_preset] ? settings.theme_preset : "default";
    const preset = PRESETS[presetName];
    const primary = valueOr(settings.theme_primary_color, preset.primary);
    const secondary = valueOr(settings.theme_secondary_color, preset.secondary);
    const accent = valueOr(settings.theme_accent_color, preset.accent);
    const background = valueOr(settings.theme_background_color, preset.background);
    const text = valueOr(settings.theme_text_color, preset.text);

    root.dataset.themePreset = presetName;
    root.dataset.themeSpacing = settings.theme_spacing || "comfortable";
    root.dataset.themeShadow = settings.theme_shadow || "medium";
    root.dataset.themeRadius = settings.theme_radius || "medium";
    root.dataset.themeContainer = settings.theme_container_width || "wide";
    root.dataset.themeButton = settings.theme_button_style || "rounded";

    const isCustom = (key, preset) => isHex(settings[key]) && !LEGACY.has(String(settings[key]).toUpperCase()) && settings[key].toUpperCase() !== preset.toUpperCase();
    const TOKENS = {
      theme_primary_color: ["--n-forest", "--primary-color"],
      theme_secondary_color: ["--n-jade"],
      theme_accent_color: ["--n-gold"],
      theme_background_color: ["--n-cream", "--background-main", "--background-color"],
      theme_text_color: ["--n-body", "--text-color"],
    };
    const PRESET_KEY = { theme_primary_color: "primary", theme_secondary_color: "secondary", theme_accent_color: "accent", theme_background_color: "background", theme_text_color: "text" };
    Object.keys(TOKENS).forEach((key) => {
      TOKENS[key].forEach((token) => {
        if (isCustom(key, preset[PRESET_KEY[key]])) root.style.setProperty(token, settings[key]);
        else root.style.removeProperty(token);   // stylesheet (mode-aware luxe tokens) wins
      });
    });
    root.style.setProperty("--theme-heading-font", FONT_HEADINGS[settings.theme_heading_font] || FONT_HEADINGS.syne);
    root.style.setProperty("--theme-body-font", FONT_BODIES[settings.theme_body_font] || FONT_BODIES.dm_sans);

    const mode = settings.theme_mode || "light";
    if (mode === "dark") root.setAttribute("data-theme", "dark");
    if (mode === "light") root.setAttribute("data-theme", "light");
    if (mode === "visitor") {
      try {
        const stored = localStorage.getItem("cudfirm_theme");
        if (stored === "dark" || stored === "light") root.setAttribute("data-theme", stored);
      } catch (_) {}
    }

    let custom = document.getElementById("cudfirmCustomThemeCss");
    if (!custom) {
      custom = document.createElement("style");
      custom.id = "cudfirmCustomThemeCss";
      document.head.appendChild(custom);
    }
    custom.textContent = typeof settings.custom_css === "string" ? settings.custom_css.slice(0, 12000) : "";
  }

  function previewSettings() {
    try {
      if (!new URLSearchParams(location.search).has("theme-preview")) return null;
      const raw = sessionStorage.getItem("cudfirm_theme_preview");
      return raw ? JSON.parse(raw) : null;
    } catch (_) { return null; }
  }

  const preview = previewSettings();
  if (preview) {
    apply(preview);
    return;
  }

  const ready = window.CMSReady && typeof window.CMSReady.then === "function"
    ? window.CMSReady
    : Promise.resolve();

  ready.then(() => apply((window.CMS && window.CMS.siteSettings) || {})).catch(() => apply({}));

  window.CUDFIRMTheme = { apply, PRESETS };
})();
