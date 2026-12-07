export const dynamic = "force-static";

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "The Unmuted Experience: We will not be muted! 23 December 2026";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function flyerDataUrl(): Promise<string | null> {
  try {
    const buf = await readFile(join(process.cwd(), "public/images/concert/event-flyer.jpg"));
    return `data:image/jpeg;base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const flyer = await flyerDataUrl();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: 0,
          color: "#f2f4ff",
          background: "radial-gradient(70% 90% at 85% 10%, rgba(122,60,255,0.55), transparent 60%), radial-gradient(60% 80% at 10% 100%, rgba(47,107,255,0.45), transparent 60%), #04050a",
        }}
      >
        {flyer ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={flyer} alt="" width={630} height={630} style={{ width: 630, height: 630 }} />
        ) : null}
        <div style={{ display: "flex", flexDirection: "column", padding: flyer ? "0 56px" : 80, flex: 1 }}>
          <div style={{ fontSize: 22, letterSpacing: 8, color: "#5b8cff", display: "flex" }}>THE UNMUTED EXPERIENCE</div>
          <div style={{ fontSize: flyer ? 92 : 150, fontWeight: 900, lineHeight: 0.95, marginTop: 20, display: "flex", flexDirection: "column" }}>
            <span>WE WILL NOT</span>
            <span>BE MUTED!</span>
          </div>
          <div style={{ fontSize: 26, marginTop: 32, color: "#9aa1c2", display: "flex" }}>23 December 2026 · Nungua, Accra</div>
        </div>
      </div>
    ),
    size,
  );
}
