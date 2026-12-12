import { ImageResponse } from "next/og";

export const alt = "Mehmet Eren Korkmaz | Founder of Adsenza Agency & AI Engineer";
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
          padding: "80px",
          background: "linear-gradient(135deg, #080a0f 0%, #0f172a 60%, #0b3a5c 100%)",
          color: "#f7f8fb"
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, textTransform: "uppercase", color: "#7cc4ef" }}>
          mehmeterenkorkmaz.com
        </div>
        <div style={{ marginTop: 28, fontSize: 88, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>
          Mehmet Eren Korkmaz
        </div>
        <div style={{ marginTop: 28, fontSize: 40, fontWeight: 600, color: "#ffffff" }}>
          Founder of Adsenza Agency
        </div>
        <div style={{ marginTop: 18, fontSize: 30, color: "#a4adbe" }}>
          Software Engineer · AI Engineer · Digital Growth
        </div>
      </div>
    ),
    size
  );
}
