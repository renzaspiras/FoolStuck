export class ThemeManager {
  constructor() {
    this.list = [
      "default",
      "amber-minimal",
      "amethyst-haze",
      "bold-tech",
      "bubblegum",
      "caffeine",
      "candyland",
      "catppuccin",
      "claude",
      "claymorphism",
      "clean-slate",
      "cosmic-night",
      "cyberpunk",
      "darkmatter",
      "doom-64",
      "elegant-luxury",
      "graphite",
      "kodama-grove",
      "midnight-bloom",
      "mocha-mousse",
      "modern-minimal",
      "mono",
      "nature",
      "neo-brutalism",
      "northern-lights",
      "notebook",
      "ocean-breeze",
      "pastel-dreams",
      "perpetuity",
      "quantum-rose",
      "retro-arcade",
      "sage-garden",
      "soft-pop",
      "solar-dusk",
      "starry-night",
      "sunset-horizon",
      "supabase",
      "t3-chat",
      "tangerine",
      "twitter",
      "vercel",
      "vintage-paper",
      "violet-bloom",
    ];
    this.link = null;
    this._init();
  }

  _init() {
    this.link = document.getElementById("pandastack-theme-link");
    if (!this.link) {
      this.link = document.createElement("link");
      this.link.id = "pandastack-theme-link";
      this.link.rel = "stylesheet";
      document.head.appendChild(this.link);
    }

    // Restore saved theme
    const saved = localStorage.getItem("pandastack-theme");
    if (saved && this.list.includes(saved)) {
      this.set(saved);
    }
  }

  set(name) {
    if (!this.list.includes(name)) {
      console.warn(`Theme '${name}' not found.`);
      return;
    }
    // Set theme path relative to serving root
    this.link.href = `../theme/${name}.css`;
    localStorage.setItem("pandastack-theme", name);
    console.log(`Theme set to: ${name}`);
  }
}

export const theme = new ThemeManager();
