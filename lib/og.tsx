import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

export function ogImage(title: string, line: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#fbfafe", color: "#252238" }}>
        <div style={{ display: "flex", gap: 16 }}>
          {["#e4ddfb", "#cdefe0", "#ffdccb", "#d3e7fc", "#ffedb8"].map((c) => <div key={c} style={{ width: 72, height: 72, borderRadius: 22, background: c }} />)}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.1, letterSpacing: -3 }}>{title}</div>
          <div style={{ fontSize: 34, marginTop: 24, color: "#575270" }}>{line}</div>
        </div>
        <div style={{ fontSize: 30, color: "#5b45b8" }}>{site.title}</div>
      </div>
    ),
    ogSize,
  );
}
