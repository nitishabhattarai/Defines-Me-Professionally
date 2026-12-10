import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const alt = `${profile.name}, Senior Frontend Engineer and freelance web developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "#f8f7f3",
          borderBottom: "28px solid #1f6070",
          color: "#1a2433",
        }}
      >
        <div style={{ fontSize: 30, color: "#1f6070" }}>
          Kathmandu, Nepal
        </div>
        <div style={{ fontSize: 86, marginTop: 24 }}>{profile.name}</div>
        <div style={{ fontSize: 40, marginTop: 20, color: "#525c6b" }}>
          Senior Frontend Engineer · Freelance Web Developer
        </div>
        <div style={{ fontSize: 30, marginTop: 48, color: "#525c6b" }}>
          Next.js · React · Angular · TypeScript
        </div>
      </div>
    ),
    size,
  );
}
