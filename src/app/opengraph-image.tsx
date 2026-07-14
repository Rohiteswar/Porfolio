import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const runtime = "edge";
export const alt = `${site.name} — ${site.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Dynamic OG card: carbon black, volt-lime HUD, uppercase display type. */
export default async function Image() {
  const nodes = [
    [150, 120], [320, 90], [520, 160], [740, 100], [960, 150],
    [1080, 260], [980, 420], [780, 500], [560, 460], [340, 520],
    [180, 430], [110, 280],
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "linear-gradient(135deg, #050607 0%, #0a0c0d 60%, #050607 100%)",
          position: "relative",
          padding: "80px",
        }}
      >
        {/* faint node constellation */}
        {nodes.map(([x, y], i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: i % 3 === 0 ? 8 : 5,
              height: i % 3 === 0 ? 8 : 5,
              borderRadius: 99,
              background: i % 4 === 0 ? "#c8f169" : "#6fe0d8",
              opacity: i % 4 === 0 ? 0.9 : 0.3,
              boxShadow: i % 4 === 0 ? "0 0 24px 4px rgba(200,241,105,0.45)" : "none",
            }}
          />
        ))}

        {/* HUD corner brackets */}
        <div style={{ position: "absolute", top: 48, left: 48, width: 34, height: 34, borderLeft: "4px solid #c8f169", borderTop: "4px solid #c8f169", opacity: 0.8 }} />
        <div style={{ position: "absolute", bottom: 48, right: 48, width: 34, height: 34, borderRight: "4px solid #c8f169", borderBottom: "4px solid #c8f169", opacity: 0.8 }} />

        <div
          style={{
            display: "flex",
            color: "#c8f169",
            fontSize: 22,
            letterSpacing: 10,
            textTransform: "uppercase",
          }}
        >
          [ Applied AI × Full-Stack Engineer ]
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 30,
            color: "#e7eae4",
            fontSize: 84,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: -1,
            lineHeight: 1.05,
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 30,
            color: "#9aa39e",
            fontSize: 27,
            maxWidth: 900,
            lineHeight: 1.5,
          }}
        >
          High-throughput backends · payments & trading infrastructure ·
          on-chain systems — a life story in seven chapters.
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 6,
            background: "linear-gradient(90deg, transparent, #c8f169, transparent)",
            opacity: 0.75,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
