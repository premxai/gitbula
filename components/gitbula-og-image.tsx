/* eslint-disable @next/next/no-img-element */
import nebulaBackground from "@/public/images/gitbula-dawn-nebula-og.png";

function BrandMark() {
  return (
    <svg width="68" height="68" viewBox="0 0 128 128" fill="none">
      <defs>
        <radialGradient
          id="og-core"
          cx="0"
          cy="0"
          r="1"
          gradientTransform="translate(64 64) rotate(90) scale(38)"
        >
          <stop stopColor="#FFF5D8" />
          <stop offset=".28" stopColor="#FFBC9F" />
          <stop offset=".58" stopColor="#7465EE" />
          <stop offset="1" stopColor="#10256F" />
        </radialGradient>
      </defs>
      <path
        d="M64 19c3 27 8 40 37 45-29 4-34 18-37 45-3-27-8-41-37-45 29-5 34-18 37-45Z"
        fill="url(#og-core)"
        stroke="#24347D"
        strokeWidth="1.5"
      />
      <circle cx="101" cy="33" r="8" fill="#7768E7" />
      <circle cx="25" cy="96" r="7" fill="#F3A5AB" />
    </svg>
  );
}

export function GitbulaOgImage({
  origin,
  username,
}: {
  origin: string;
  username?: string;
}) {
  const title = username
    ? `${username.slice(0, 24)}'s star nebula`
    : "Your GitHub stars,\nbeautifully organized";
  const description = username
    ? "Explore a searchable, filterable collection of starred repositories."
    : "Turn any public GitHub star collection into a searchable, shareable Gitbula.";

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        background: "#fffaf4",
        color: "#15223d",
        fontFamily: "Georgia, serif",
      }}
    >
      <img
        src={`${origin}${nebulaBackground.src}`}
        alt=""
        width="1200"
        height="630"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "780px",
          padding: "58px 0 54px 68px",
          background: "rgba(255,250,244,0.9)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <BrandMark />
          <span
            style={{
              fontSize: "38px",
              fontWeight: 600,
              letterSpacing: "-1.2px",
              color: "#10256f",
            }}
          >
            Gitbula
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              marginBottom: "18px",
              fontFamily: "Arial, sans-serif",
              fontSize: "17px",
              fontWeight: 700,
              letterSpacing: "3.2px",
              textTransform: "uppercase",
              color: "#5d55e7",
            }}
          >
            The nebula of your GitHub stars
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: "690px",
              whiteSpace: "pre-line",
              fontSize: username ? "67px" : "64px",
              lineHeight: 0.98,
              letterSpacing: "-2.6px",
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: "620px",
              marginTop: "24px",
              fontFamily: "Arial, sans-serif",
              fontSize: "23px",
              lineHeight: 1.4,
              color: "#4f5b73",
            }}
          >
            {description}
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          right: "44px",
          bottom: "40px",
          display: "flex",
          alignItems: "center",
          border: "1px solid rgba(255,255,255,0.7)",
          borderRadius: "999px",
          padding: "11px 18px",
          background: "rgba(255,255,255,0.7)",
          fontFamily: "Arial, sans-serif",
          fontSize: "17px",
          fontWeight: 600,
          color: "#26345f",
        }}
      >
        gitbula.xyz
      </div>
    </div>
  );
}
