// Converte classes arbitrárias em px para classes nativas do Tailwind (valores exatos).
// Uso: node tailwind-native.mjs   (rode a partir da raiz do projeto)
import fs from "node:fs";

const files = ["src/LandingPage.tsx", "src/PlansSection.tsx", "src/App.tsx"];

const rounded = { 5: "sm", 100: "full", 2: "xs", 4: "sm", 6: "md", 8: "lg", 12: "xl", 16: "2xl", 24: "3xl" };
const text = { 12: "xs", 14: "sm", 16: "base", 18: "lg", 20: "xl", 24: "2xl", 30: "3xl", 36: "4xl", 48: "5xl", 60: "6xl", 72: "7xl", 96: "8xl", 128: "9xl" };

const spacing = (px) => (px === 1 ? "px" : px % 2 === 0 ? String(px / 4) : null);

// Prefixo de variante opcional (hover:, md:, etc.) + utilitário + valor em px
const re = /(^|[\s"'`])((?:[\w-]+:)*)(rounded(?:-(?:t|b|l|r|tl|tr|bl|br|s|e|ss|se|es|ee))?|text|gap(?:-x|-y)?|p[xytblrse]?|size|w|h|min-w|min-h|max-w|max-h)-\[(\d+)px\](?=$|[\s"'`])/g;

for (const file of files) {
  const src = fs.readFileSync(file, "utf8");
  let count = 0;
  const out = src.replace(re, (m, lead, variants, util, value) => {
    const px = Number(value);
    let cls = null;
    if (util.startsWith("rounded")) {
      const name = rounded[px];
      if (name) cls = `${util}-${name}`;
    } else if (util === "text") {
      const name = text[px];
      if (name) cls = `text-${name}`;
    } else {
      const s = spacing(px);
      if (s) cls = `${util}-${s}`;
    }
    if (!cls) return m;
    count++;
    return `${lead}${variants}${cls}`;
  });
  fs.writeFileSync(file, out);
  console.log(`${file}: ${count} classes convertidas`);
}
