import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 32,
          background: "#07080D",
          border: "3px solid #38D9F9",
          color: "#F5F7FA",
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        GD
      </div>
    ),
    size,
  );
}
