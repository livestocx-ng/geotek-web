import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { brand } from "@/content/site";

export const alt = `${brand.name} — ${brand.tagline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(
    join(process.cwd(), "public/brand/geotek-logo.png"),
  );
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f4f8fb",
          padding: "72px",
        }}
      >
        <img src={logoSrc} width={460} height={104} alt="" />
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 980 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              color: "#12344a",
              lineHeight: 1.05,
            }}
          >
            {brand.tagline}
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 28,
              lineHeight: 1.4,
              color: "#3d5a6c",
            }}
          >
            {brand.description}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
