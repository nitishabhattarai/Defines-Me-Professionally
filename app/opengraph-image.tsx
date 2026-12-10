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
          background: "#fbfaf7",
          borderBottom: "28px solid #4f39f6",
          color: "#14121f",
        }}
      >
        <div style={{ fontSize: 30, color: "#4f39f6" }}>
          Kathmandu, Nepal
        </div>
        <div style={{ fontSize: 86, marginTop: 24 }}>{profile.name}</div>
        <div style={{ fontSize: 40, marginTop: 20, color: "#57546a" }}>
          Senior Frontend Engineer · Freelance Web Developer
        </div>
        <div style={{ fontSize: 30, marginTop: 48, color: "#57546a" }}>
          Next.js · React · Angular · TypeScript
        </div>
      </div>
    ),
    size,
  );
}
