import fs from "node:fs";

const map = {
  "1678dc": "primary",
  "3d4147": "gray-700",
  "041326": "primary-900",
  "fcb315": "tertiary",
  "5a6169": "gray",
  "777": "secondary",
  "777777": "secondary",
  "a06600": "tertiary-600",
  "214f8d": "primary-800",
};

for (const f of ["src/LandingPage.tsx", "src/PlansSection.tsx"]) {
  let n = 0;
  const out = fs.readFileSync(f, "utf8").replace(/\btext-\[#([0-9a-fA-F]{3,6})\]/g, (m, h) => {
    const t = map[h.toLowerCase()];
    if (!t) return m;
    n++;
    return "text-pp-palette-" + t;
  });
  fs.writeFileSync(f, out);
  console.log(f, n);
}
