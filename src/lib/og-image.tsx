import { ImageResponse } from "next/og";
import { SITE } from "@/content/site";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * 이미지에 들어가는 글자만 담은 Noto Serif KR 조각을 빌드 시점에 받아 옵니다.
 * 서버에서 요청하면 Google Fonts가 satori가 읽을 수 있는 TTF로 응답합니다.
 */
async function loadKoreanFont(text: string): Promise<ArrayBuffer | null> {
  try {
    // 응답이 없어도 빌드가 멈추지 않도록 시간 제한을 둡니다.
    const signal = AbortSignal.timeout(10_000);
    const cssRes = await fetch(
      `https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400&text=${encodeURIComponent(text)}`,
      { signal },
    );
    if (!cssRes.ok) return null;
    const url = (await cssRes.text()).match(/src: url\((https:\/\/fonts\.gstatic\.com\/.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const fontRes = await fetch(url, { signal });
    return fontRes.ok ? await fontRes.arrayBuffer() : null;
  } catch {
    return null;
  }
}

/** 링크 공유 이미지. 폰트를 받지 못하면 빌드가 깨지지 않도록 라틴 문자만으로 만듭니다. */
export async function renderOgImage(title: readonly string[], footnote: string) {
  const font = await loadKoreanFont([...title, footnote].join(""));
  const lines = font ? title : [SITE.name, SITE.domain];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "88px 96px",
          background: "#0a0a0a",
          fontFamily: font ? "Noto Serif KR" : "serif",
        }}
      >
        <div style={{ display: "flex", width: 64, height: 6, background: "#e3b778" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {lines.map((line, i) => (
            <div
              key={line}
              style={{ fontSize: 64, lineHeight: 1.35, color: i === 0 ? "#fafafa" : "#d4d4d4", letterSpacing: "-0.02em", wordBreak: "keep-all" }}
            >
              {line}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#a3a3a3" }}>{font ? footnote : "On-premise AI, SI, SM"}</div>
      </div>
    ),
    { ...OG_SIZE, fonts: font ? [{ name: "Noto Serif KR", data: font, weight: 400, style: "normal" }] : undefined },
  );
}
