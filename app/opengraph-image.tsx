import { ImageResponse } from "next/og";
import { SITE } from "@/lib/data";

// Required so the image is generated during `output: "export"` builds
// (GitHub Pages). Harmless in normal dev/Vercel serving.
export const dynamic = "force-static";

export const alt = "Elias Akpa — Software Engineer | Python & Go Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 84px",
          background: "#0a0c10",
          color: "#e2e8f0",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            color: "#5b8cff",
            fontSize: 26,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#34d399",
            }}
          />
          {SITE.location} · Open to opportunities
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 84,
            fontWeight: 700,
            lineHeight: 1.05,
            color: "#f8fafc",
          }}
        >
          Elias Akpa
        </div>
        <div style={{ marginTop: 18, fontSize: 34, color: "#94a3b8" }}>
          Building Digital Solutions Through Code.
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 24,
            color: "#64748b",
            fontFamily: "monospace",
          }}
        >
          Python · Go · JavaScript — github.com/eakpa90
        </div>
      </div>
    ),
    { ...size },
  );
}
