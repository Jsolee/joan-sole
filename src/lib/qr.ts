import { encode } from "uqr";

// QR codes are drawn at build time; no encoder ships to the browser.
export function qrPath(text: string) {
  const { data, size } = encode(text, { ecc: "M", border: 0 });
  let d = "";
  data.forEach((row, y) => row.forEach((on, x) => on && (d += `M${x} ${y}h1v1h-1z`)));
  return { size, d };
}

export function qrCells(text: string) {
  const { data, size } = encode(text, { ecc: "L", border: 0 });
  const cells: [number, number][] = [];
  data.forEach((row, y) => row.forEach((on, x) => on && cells.push([x, y])));
  return { size, cells };
}
