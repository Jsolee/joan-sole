import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Joan Solé, fullstack developer in Barcelona";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function portrait() {
  "use cache";
  const png = await readFile(join(process.cwd(), "public/og/portrait.png"));
  return `data:image/png;base64,${png.toString("base64")}`;
}

export default async function Image() {
  const src = await portrait();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0b0d17",
          color: "#f1f1ea",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, flex: 1 }}>
          <div style={{ display: "flex", fontSize: 24, color: "#dcff4f" }}>joan-sole.com</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 150, letterSpacing: -3, lineHeight: 0.9 }}>Joan</span>
            <span style={{ fontSize: 150, letterSpacing: -3, lineHeight: 0.9 }}>Solé</span>
            <span style={{ fontSize: 30, color: "#a9b0c9", marginTop: 36 }}>Fullstack developer, Barcelona</span>
            <span style={{ fontSize: 30, color: "#a9b0c9", marginTop: 4 }}>AI products, club ticketing, App Store apps</span>
          </div>
        </div>
        <img src={src} width={448} height={560} alt="" style={{ position: "absolute", right: 24, bottom: 0 }} />
      </div>
    ),
    size,
  );
}
