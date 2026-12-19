// Lists every image under /public narrower than 2000px. Run: node scripts/check-images.mjs
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";

function size(buf) {
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const m = buf[i + 1];
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)];
      i += 2 + buf.readUInt16BE(i + 2);
    }
  } else if (buf.toString("ascii", 1, 4) === "PNG") return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
  return null;
}
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const low = [];
for (const f of walk("public")) {
  if (![".jpg", ".jpeg", ".png"].includes(extname(f).toLowerCase())) continue;
  const s = size(readFileSync(f));
  if (s && s[0] < 2000 && f !== join("public", "logo.png")) low.push(`${s[0]}x${s[1]}  ${f}`);
}
console.warn(low.length ? `WARNING: ${low.length} image(s) under 2000px wide:\n${low.join("\n")}` : "All images are at least 2000px wide.");
