/**
 * Writes the still posters shown in place of the three WebGL scenes
 * (reduced motion, or no WebGL). They are drawn from the same data as the scenes.
 *
 *   node scripts/make-posters.mjs
 *
 * Needs Node 22.18 or newer, which can import the .ts data files directly.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { mapDots, mapMarkers, mapSpan, riskColour, toMap } from "../components/scenes/nigeria.ts";
import { strataColours, strataLayers } from "../components/scenes/strata.ts";
import { heightAt, heroCamera, palette, terrain, waterPoints } from "../components/scenes/terrain.ts";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "media");
mkdirSync(out, { recursive: true });

const n = (value) => Number(value.toFixed(1));
const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => a.map((value, index) => Math.round(value + (b[index] - value) * t));

/* ------------------------------------------------------------------ hero */

function heroPoster() {
  const W = 1600;
  const H = 1200;
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
  const unit = (a) => {
    const length = Math.hypot(...a);
    return a.map((value) => value / length);
  };

  const eye = heroCamera.position;
  const forward = unit(sub(heroCamera.target, eye));
  const right = unit(cross(forward, [0, 1, 0]));
  const up = cross(right, forward);
  const tan = Math.tan(((heroCamera.fov / 2) * Math.PI) / 180);
  const scale = H / (2 * tan);

  const project = (point) => {
    const d = sub(point, eye);
    const depth = dot(d, forward);
    if (depth < 0.4) return null;
    return {
      x: W / 2 + (dot(d, right) / depth) * scale,
      y: H / 2 - (dot(d, up) / depth) * scale,
      depth,
    };
  };

  const low = [20, 81, 168];
  const high = [143, 196, 255];
  const parts = [];

  for (let row = 0; row < terrain.rows; row += 2) {
    const z = terrain.far + ((terrain.near - terrain.far) * row) / (terrain.rows - 1);
    for (let col = 0; col < terrain.cols; col += 2) {
      const x = -terrain.width / 2 + (terrain.width * col) / (terrain.cols - 1);
      const y = heightAt(x, z);
      const p = project([x, y, z]);
      if (!p || p.x < -10 || p.x > W + 10 || p.y < -10 || p.y > H + 10) continue;
      const fade = smoothstep(21, 7, p.depth) * smoothstep(0.5, 3, p.depth);
      if (fade < 0.03) continue;
      const [r, g, b] = mix(low, high, smoothstep(-0.7, 0.9, y));
      const radius = Math.max((0.02 * scale) / p.depth, 0.7);
      parts.push(
        `<circle cx="${n(p.x)}" cy="${n(p.y)}" r="${n(radius)}" fill="rgb(${r},${g},${b})" opacity="${(fade * 0.75).toFixed(2)}"/>`,
      );
    }
  }

  for (const point of waterPoints) {
    const y = heightAt(point.x, point.z) + 0.06;
    const base = project([point.x, y, point.z]);
    if (!base) continue;
    const colour = point.tone === "alert" ? palette.amber : palette.aqua;
    const flatten = Math.abs(eye[1] - y) / base.depth;
    for (const [size, opacity] of [
      [0.75, 0.22],
      [0.4, 0.5],
    ]) {
      const rx = (size * scale) / base.depth;
      parts.push(
        `<ellipse cx="${n(base.x)}" cy="${n(base.y)}" rx="${n(rx)}" ry="${n(rx * flatten)}" fill="none" stroke="${colour}" stroke-width="1.5" opacity="${opacity}"/>`,
      );
    }
    parts.push(
      `<circle cx="${n(base.x)}" cy="${n(base.y)}" r="${n((0.07 * scale) / base.depth)}" fill="${colour}"/>`,
    );
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
<rect width="${W}" height="${H}" fill="${palette.ink}"/>
${parts.join("\n")}
</svg>
`;
}

/* ---------------------------------------------------------------- strata */

function strataPoster() {
  const W = 800;
  const H = 800;
  const cx = W / 2;
  const rx = 190;
  const ry = 52;
  const unit = 125;
  const total = strataLayers.reduce((sum, layer) => sum + layer.height, 0);
  const top = (H - total * unit) / 2;
  const parts = [];
  let y = top;
  let aquiferMiddle = 0;
  let aquiferBottom = 0;

  const shade = (hex, amount) => {
    const value = parseInt(hex.slice(1), 16);
    const channel = (shift) =>
      Math.max(0, Math.min(255, Math.round(((value >> shift) & 255) * amount)));
    return `rgb(${channel(16)},${channel(8)},${channel(0)})`;
  };

  // Painted back to front: each layer is a side wall with a rounded base, then a lid.
  const drawn = strataLayers.map((layer) => {
    const from = y;
    y += layer.height * unit;
    return { ...layer, from, to: y };
  });

  for (const layer of [...drawn].reverse()) {
    const colour = strataColours[layer.id];
    const from = layer.from + 3;
    parts.push(
      `<path d="M${cx - rx} ${n(from)} L${cx - rx} ${n(layer.to)} A${rx} ${ry} 0 0 0 ${cx + rx} ${n(layer.to)} L${cx + rx} ${n(from)} Z" fill="${shade(colour, 0.78)}"/>`,
      `<ellipse cx="${cx}" cy="${n(from)}" rx="${rx}" ry="${ry}" fill="${colour}"/>`,
    );
    if (layer.id === "aquifer") {
      aquiferMiddle = (layer.from + layer.to) / 2;
      aquiferBottom = layer.to;
    }
  }

  parts.push(
    `<ellipse cx="${cx}" cy="${n(aquiferMiddle)}" rx="${rx + 26}" ry="${ry + 8}" fill="none" stroke="${strataColours.aquifer}" stroke-width="2" opacity="0.6"/>`,
    `<line x1="${cx}" y1="${n(top - 46)}" x2="${cx}" y2="${n(aquiferBottom - 20)}" stroke="#eef4f6" stroke-width="7" stroke-linecap="round"/>`,
    `<circle cx="${cx}" cy="${n(aquiferBottom - 20)}" r="11" fill="${strataColours.aquifer}"/>`,
  );

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
${parts.join("\n")}
</svg>
`;
}

/* ------------------------------------------------------------------- map */

function mapPoster() {
  const W = 1000;
  const H = 800;
  const unit = Math.min(W / (mapSpan.width + 1.5), H / (mapSpan.height + 0.5));
  const at = ([x, y]) => [W / 2 + x * unit, H / 2 - y * unit];
  const parts = [];

  for (const point of mapDots()) {
    const [x, y] = at(point);
    parts.push(`<circle cx="${n(x)}" cy="${n(y)}" r="3.4" fill="#2f6fd0" opacity="0.8"/>`);
  }

  for (const marker of mapMarkers) {
    const [x, y] = at(toMap(marker.lon, marker.lat));
    const colour = riskColour[marker.risk];
    const reach = marker.risk === "high" ? 30 : 20;
    parts.push(
      `<circle cx="${n(x)}" cy="${n(y)}" r="${reach}" fill="none" stroke="${colour}" stroke-width="1.5" opacity="0.4"/>`,
      `<circle cx="${n(x)}" cy="${n(y)}" r="${marker.risk === "high" ? 9 : 7}" fill="${colour}"/>`,
    );
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
${parts.join("\n")}
</svg>
`;
}

for (const [name, svg] of [
  ["hero-poster.svg", heroPoster()],
  ["strata-poster.svg", strataPoster()],
  ["map-poster.svg", mapPoster()],
]) {
  writeFileSync(join(out, name), svg);
  console.log(`${name}  ${(svg.length / 1024).toFixed(0)} KB`);
}
