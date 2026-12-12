// Prints the site's I18N and ARTWORKS tables (from assets/main.js) as JSON, for the static Arabic page build.
import fs from "node:fs"; import vm from "node:vm";
const src = fs.readFileSync(process.argv[2], "utf8");
const grab = (name) => { const s = src.indexOf(`const ${name} =`); let i = src.indexOf("=", s) + 1, d = 0, j = i;
  for (; j < src.length; j++) { const c = src[j]; if (c === "[" || c === "{") d++; else if (c === "]" || c === "}") { d--; if (d === 0) break; } }
  return src.slice(i, j + 1) + (src.slice(j + 1).match(/^\s*\.map\([\s\S]*?\);/)?.[0].replace(/;$/, "") || ""); };
const ctx = {}; vm.createContext(ctx);
const I18N = vm.runInContext("(" + grab("I18N") + ")", ctx);
const ARTWORKS = vm.runInContext("(" + grab("ARTWORKS") + ")", ctx);
const plain = o => Object.fromEntries(Object.entries(o).filter(([, v]) => typeof v !== "function"));
console.log(JSON.stringify({ en: plain(I18N.en), ar: plain(I18N.ar), arts: ARTWORKS }));
