const COS = Math.cos(Math.PI / 6), SIN = 0.5, OX = 902, OY = Number(document.getElementById("layers").dataset.y ?? 302);
const at = (u, v, z) => [OX + (u - v) * COS, OY + (u + v) * SIN - z].map((n) => n.toFixed(1)).join(" ");
const round = (u, v, w, h, r, z) =>
  `M${at(u + r, v, z)}L${at(u + w - r, v, z)}Q${at(u + w, v, z)} ${at(u + w, v + r, z)}L${at(u + w, v + h - r, z)}Q${at(u + w, v + h, z)} ${at(u + w - r, v + h, z)}L${at(u + r, v + h, z)}Q${at(u, v + h, z)} ${at(u, v + h - r, z)}L${at(u, v + r, z)}Q${at(u, v, z)} ${at(u + r, v, z)}Z`;
const line = (u1, v1, u2, v2, z) => `<path d="M${at(u1, v1, z)}L${at(u2, v2, z)}"/>`;
const plate = (u, v, w, h, r, z, fill, depth = 10) => {
  let s = "";
  for (let d = depth; d > 0; d -= 1) s += `<path d="${round(u, v, w, h, r, z - d)}" fill="#080d0b" stroke="#080d0b"/>`;
  return s + `<path d="${round(u, v, w, h, r, z)}" fill="${fill}"/>`;
};
