import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import markdownItFootnote from "markdown-it-footnote";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets/fonts": "assets/fonts" });
  eleventyConfig.addPassthroughCopy({ "src/assets/css": "assets/css" });
  eleventyConfig.addPassthroughCopy({ "src/assets/js": "assets/js" });
  eleventyConfig.addPassthroughCopy({ "src/assets/svg": "assets/svg" });
  eleventyConfig.addPassthroughCopy({ "src/assets/gorseller": "assets/gorseller" });
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });
  eleventyConfig.addPassthroughCopy({ "src/favicon.svg": "favicon.svg" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });

  // Dipnotlar: metinde [^1], altta [^1]: Kaynak
  eleventyConfig.amendLibrary("md", (md) => {
    md.use(markdownItFootnote);
    md.renderer.rules.footnote_block_open = () =>
      '<section class="dipnotlar" aria-label="Dipnotlar">\n<h2>Dipnotlar</h2>\n<ol>\n';
    md.renderer.rules.footnote_block_close = () => "</ol>\n</section>\n";
    md.renderer.rules.footnote_caption = (tokens, idx) => {
      const m = tokens[idx].meta;
      return String(m.id + 1) + (m.subId > 0 ? ":" + m.subId : "");
    };
  });

  // Yazılara eklenen fotoğrafları küçült (webp + uygun boyutlar)
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp", "auto"],
    widths: [720, 1440],
    failOnError: false,
    htmlOptions: {
      imgAttributes: { loading: "lazy", decoding: "async", sizes: "(min-width: 760px) 720px, 100vw" },
    },
  });

  eleventyConfig.addGlobalData("surum", () => Date.now().toString(36));
  eleventyConfig.addGlobalData("yil", () => new Date().getFullYear());

  // Yazılar: src/yazilar/*.md, yeniden eskiye; taslaklar hariç
  eleventyConfig.addCollection("yazilar", (api) =>
    api.getFilteredByGlob("src/yazilar/*.md")
      .filter((p) => !p.data.taslak)
      .sort((a, b) => b.date - a.date)
  );

  eleventyConfig.addCollection("kategoriler", (api) => {
    const sayac = new Map();
    for (const p of api.getFilteredByGlob("src/yazilar/*.md")) {
      if (p.data.taslak || !p.data.kategori) continue;
      const k = String(p.data.kategori).trim();
      sayac.set(k, (sayac.get(k) || 0) + 1);
    }
    return [...sayac.entries()]
      .sort((a, b) => a[0].localeCompare(b[0], "tr"))
      .map(([ad, adet]) => ({ ad, adet }));
  });

  const trTarih = new Intl.DateTimeFormat("tr-TR", {
    day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Istanbul",
  });
  const trYil = new Intl.DateTimeFormat("tr-TR", { year: "numeric", timeZone: "Europe/Istanbul" });
  eleventyConfig.addFilter("trTarih", (d) => trTarih.format(new Date(d)));
  eleventyConfig.addFilter("trYil", (d) => trYil.format(new Date(d)));
  eleventyConfig.addFilter("isoTarih", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("rfcTarih", (d) => new Date(d).toUTCString());
  eleventyConfig.addFilter("ilk", (arr, n) => (arr || []).slice(0, n));

  eleventyConfig.addFilter("ozet", (html, n = 200) => {
    const t = String(html || "")
      .replace(/<sup class="footnote-ref">.*?<\/sup>/g, "")
      .replace(/<section class="dipnotlar"[\s\S]*<\/section>/, "")
      .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + "…" : t;
  });

  eleventyConfig.addFilter("okumaSuresi", (html) => {
    const kelime = String(html || "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(kelime / 200));
  });

  // Fihrist numaraları: I, II, III …
  eleventyConfig.addFilter("roma", (n) => {
    const t = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"],
      [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
    let s = "", x = Number(n);
    for (const [v, r] of t) while (x >= v) { s += r; x -= v; }
    return s;
  });

  // Yazıları yıllara göre gruplar: [{ yil: "2026", yazilar: [...] }, …]
  eleventyConfig.addFilter("yillaraGore", (yazilar) => {
    const gruplar = [];
    for (const y of yazilar || []) {
      const yil = trYil.format(new Date(y.date));
      let g = gruplar[gruplar.length - 1];
      if (!g || g.yil !== yil) {
        const onceki = gruplar.reduce((t, x) => t + x.yazilar.length, 0);
        g = { yil, yazilar: [], baslangic: onceki + 1 };
        gruplar.push(g);
      }
      g.yazilar.push(y);
    }
    return gruplar;
  });

  eleventyConfig.addFilter("kategoriAdres", (k) => "/yazilar/?kategori=" + encodeURIComponent(k));

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
