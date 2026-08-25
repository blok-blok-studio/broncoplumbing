import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const logoUrl = new URL("/icon-512.png", request.url).toString();

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          background: "#0a0a0a",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "Impact, Arial Black, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Blue radial glow top-right */}
        <div
          style={{
            position: "absolute",
            top: "-120px",
            right: "-120px",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(33,150,243,0.35) 0%, transparent 70%)",
          }}
        />
        {/* Blue radial glow bottom-left */}
        <div
          style={{
            position: "absolute",
            bottom: "-80px",
            left: "-80px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(21,101,192,0.25) 0%, transparent 70%)",
          }}
        />
        {/* Subtle grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        {/* Top: wordmark + logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <span
            style={{
              fontSize: "28px",
              letterSpacing: "0.12em",
              color: "#ffffff",
              textTransform: "uppercase",
            }}
          >
            BRONCO{" "}
            <span style={{ color: "#2196f3" }}>PLUMBING</span>
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoUrl}
            alt="Bronco Plumbing logo"
            width={240}
            height={240}
            style={{ display: "block", filter: "drop-shadow(0 12px 32px rgba(33,150,243,0.45))" }}
          />
        </div>

        {/* Middle: main headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", position: "relative" }}>
          <div
            style={{
              fontSize: "96px",
              fontWeight: 900,
              lineHeight: 0.9,
              color: "#ffffff",
              textTransform: "uppercase",
              letterSpacing: "0.01em",
            }}
          >
            Plumbing
          </div>
          <div
            style={{
              fontSize: "96px",
              fontWeight: 900,
              lineHeight: 0.9,
              textTransform: "uppercase",
              letterSpacing: "0.01em",
              background: "linear-gradient(90deg, #1565c0, #2196f3, #42a5f5)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Done Right.
          </div>
          <div
            style={{
              fontSize: "36px",
              color: "rgba(255,255,255,0.65)",
              marginTop: "16px",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            Licensed &amp; Insured · DFW Metroplex · Blue Mound TX
          </div>
        </div>

        {/* Bottom: trust bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "28px",
          }}
        >
          <div style={{ display: "flex", gap: "40px" }}>
            {["Licensed & Insured", "Upfront Pricing", "Same-Day Service"].map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  color: "rgba(255,255,255,0.7)",
                  fontSize: "20px",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                }}
              >
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "#2196f3",
                  }}
                />
                {item}
              </div>
            ))}
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#2196f3",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            (682) 540-5053
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
