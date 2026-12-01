import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
await mkdir("public/media", { recursive: true });
const ticks = Array.from({ length: 60 }, (_, i) => {
  const a = i * 6;
  return (
    '<g transform="rotate(' +
    a +
    ')"><rect x="' +
    (i % 5 === 0 ? -3 : -1) +
    '" y="-204" width="' +
    (i % 5 === 0 ? 6 : 2) +
    '" height="' +
    (i % 5 === 0 ? 27 : 9) +
    '" fill="url(#gold)"/></g>'
  );
}).join("");
function artwork(width, height, x, y, scale, rotation, light = false) {
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    width +
    '" height="' +
    height +
    '" viewBox="0 0 ' +
    width +
    " " +
    height +
    '"><defs><radialGradient id="bg"><stop stop-color="' +
    (light ? "#e2ddd0" : "#28332b") +
    '"/><stop offset="1" stop-color="' +
    (light ? "#c2bcaf" : "#080e0b") +
    '"/></radialGradient><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#6e6450"/><stop offset=".18" stop-color="#ddc9a4"/><stop offset=".36" stop-color="#998464"/><stop offset=".51" stop-color="#efdfbc"/><stop offset=".7" stop-color="#7f715b"/><stop offset=".87" stop-color="#d2c1a0"/><stop offset="1" stop-color="#605744"/></linearGradient><linearGradient id="rim"><stop stop-color="#181d17"/><stop offset=".25" stop-color="#b0a48a"/><stop offset=".52" stop-color="#e6d8b8"/><stop offset=".7" stop-color="#75654b"/><stop offset="1" stop-color="#3c3b30"/></linearGradient><radialGradient id="dial"><stop stop-color="' +
    (light ? "#e5dfcb" : "#344037") +
    '"/><stop offset=".72" stop-color="' +
    (light ? "#d4ccb8" : "#202b23") +
    '"/><stop offset="1" stop-color="' +
    (light ? "#a69f8b" : "#111a14") +
    '"/></radialGradient><linearGradient id="strap"><stop stop-color="#0b0e0a"/><stop offset=".22" stop-color="#292c22"/><stop offset=".5" stop-color="#161b13"/><stop offset=".85" stop-color="#282c22"/><stop offset="1" stop-color="#090d09"/></linearGradient><linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffffff" stop-opacity=".14"/><stop offset=".45" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#ffffff" stop-opacity=".025"/></linearGradient><filter id="shadow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="30"/></filter></defs><rect width="100%" height="100%" fill="url(#bg)"/><g transform="translate(' +
    x +
    " " +
    y +
    ") rotate(" +
    rotation +
    ") scale(" +
    scale +
    ')"><ellipse cx="30" cy="65" rx="255" ry="390" fill="#000" opacity=".6" filter="url(#shadow)"/><path d="M-133-600H133L145-242H-145Z M-145 242H145L133 600H-133Z" fill="url(#strap)" stroke="#393c2e" stroke-width="2"/><path d="M-115-580V-270 M115-580V-270 M-115 270V580 M115 270V580" stroke="#5e5b46" stroke-width="2" stroke-dasharray="8 6" opacity=".6"/><path d="M-165-195 -160-292 -125-270 -115-205 M165-195 160-292 125-270 115-205 M-165 195 -160 292 -125 270 -115 205 M165 195 160 292 125 270 115 205" fill="url(#gold)" stroke="#6a614a" stroke-width="2"/><rect x="232" y="-22" width="40" height="44" rx="9" fill="url(#gold)"/><path d="M241-18V18M247-20V20M253-20V20M259-18V18" stroke="#534c3c" stroke-width="2"/><circle r="249" cy="8" fill="#3d3b30"/><circle r="247" fill="url(#rim)"/><circle r="238" fill="none" stroke="url(#gold)" stroke-width="9"/><circle r="227" fill="url(#dial)" stroke="#b5a282" stroke-width="3"/><circle r="215" fill="none" stroke="' +
    (light ? "#968c74" : "#66735b") +
    '" stroke-width=".7"/>' +
    ticks +
    '<text y="-80" fill="' +
    (light ? "#5b5748" : "#c8c5ac") +
    '" font-family="Georgia,serif" font-size="25" text-anchor="middle" letter-spacing="7">VELOR</text><text y="-57" fill="' +
    (light ? "#5b5748" : "#9da58f") +
    '" font-family="Arial,sans-serif" font-size="6" text-anchor="middle" letter-spacing="3">ZEITKULTUR</text><circle cy="111" r="43" fill="none" stroke="#7f886c" stroke-width="1"/><circle cy="111" r="36" fill="none" stroke="#7f886c" stroke-width=".5"/>' +
    Array.from(
      { length: 12 },
      (_, i) =>
        '<g transform="translate(0 111) rotate(' +
        i * 30 +
        ')"><path d="M0-33V-28" stroke="#a7a48b" stroke-width="1"/></g>',
    ).join("") +
    '<path d="M0 119V80" stroke="url(#gold)" stroke-width="2"/><circle cy="111" r="3" fill="#bbaa85"/><g transform="rotate(-52)"><path d="M-7 25 -5-123 0-145 5-123 7 25Z" fill="url(#gold)" stroke="#e2d6b2" stroke-width=".6"/><path d="M0 10V-125" stroke="#4f5140" stroke-width="2"/></g><g transform="rotate(57)"><path d="M-4 30 -3-170 0-190 3-170 4 30Z" fill="url(#gold)" stroke="#e9dfc2" stroke-width=".6"/></g><circle r="9" fill="url(#gold)"/><circle r="3" fill="#67604b"/><circle r="225" fill="url(#glass)"/><path d="M-188-149A240 240 0 0 1 165-173" stroke="#f5e9cf" stroke-width="2" fill="none" opacity=".65"/></g></svg>'
  );
}
for (const [name, args] of Object.entries({
  "watch-poster": [1920, 1080, 1330, 550, 1.45, -27, false],
  "watch-detail": [1100, 1200, 550, 600, 1, -18, false],
  "collection-dark": [1000, 1150, 500, 580, 1.14, -17, false],
  "collection-light": [1000, 1150, 500, 580, 1.14, 17, true],
  "atelier-detail": [1200, 1400, 560, 750, 2.8, -32, false],
})) {
  const svg = artwork(...args);
  await sharp(Buffer.from(svg))
    .webp({ quality: 88 })
    .toFile("public/media/" + name + ".webp");
}
console.log("Five original watch studies rendered.");
