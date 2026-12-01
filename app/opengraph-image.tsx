import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Eco Wood Soul — A beleza da madeira. A inteligência da tecnologia.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          alignItems: "center",
          backgroundColor: "#102b23",
          color: "#f3f0e8",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -100,
            top: -180,
            width: 720,
            height: 1000,
            display: "flex",
            transform: "rotate(20deg)",
            background: "linear-gradient(90deg, #183b30 0%, #244b3d 58%, #315744 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 116,
            top: -60,
            width: 18,
            height: 760,
            display: "flex",
            transform: "rotate(20deg)",
            backgroundColor: "#b78a61",
            opacity: 0.8,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 166,
            top: -60,
            width: 8,
            height: 760,
            display: "flex",
            transform: "rotate(20deg)",
            backgroundColor: "#d2b18c",
            opacity: 0.7,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 34,
            display: "flex",
            border: "1px solid rgba(243, 240, 232, 0.24)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            marginLeft: 92,
            maxWidth: 790,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 52 }}>
            <div style={{ display: "flex", gap: 5, alignItems: "flex-end", height: 42 }}>
              <div style={{ width: 7, height: 27, backgroundColor: "#b78a61" }} />
              <div style={{ width: 7, height: 36, backgroundColor: "#d2b18c" }} />
              <div style={{ width: 7, height: 30, backgroundColor: "#b78a61" }} />
              <div style={{ width: 7, height: 40, backgroundColor: "#d2b18c" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: 4 }}>ECO WOOD SOUL</span>
              <span style={{ fontSize: 10, letterSpacing: 3, color: "#c7c7b9" }}>SOLUÇÕES ARQUITETÔNICAS</span>
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 17, letterSpacing: 5, color: "#d2b18c", marginBottom: 22 }}>
            NATUREZA · DESIGN · DURABILIDADE
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 64, lineHeight: 1.08, fontWeight: 500, letterSpacing: -2 }}>
            <span>A beleza da madeira.</span>
            <span style={{ color: "#d2b18c", fontStyle: "italic" }}>A inteligência da tecnologia.</span>
          </div>
          <div style={{ display: "flex", marginTop: 32, fontSize: 21, color: "#e0ded4", letterSpacing: 0.3 }}>
            Fachadas · Decks · Ripados · Revestimentos
          </div>
        </div>
        <div style={{ position: "absolute", right: 72, bottom: 60, display: "flex", fontSize: 13, letterSpacing: 3, color: "#d2b18c" }}>
          ECOWOODSOUL.COM.BR
        </div>
      </div>
    ),
    size,
  );
}
