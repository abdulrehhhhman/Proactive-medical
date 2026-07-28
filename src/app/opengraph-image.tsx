import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FAF6EE",
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            color: "#0F4C4C",
            textAlign: "center",
          }}
        >
          Proactive Recovery Living
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 32,
            color: "#D97C4F",
          }}
        >
          A safe place to start again.
        </div>
      </div>
    ),
    { ...size }
  );
}
