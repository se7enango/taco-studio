import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { bodyChars, displayChars } from "../../scripts/site-chars";

function missing(font: string, needed: string): string {
  const manifest = new Set(readFileSync(join(import.meta.dir, `../app/fonts/${font}.chars.txt`), "utf8"));
  return [...needed].filter((char) => !manifest.has(char)).join("");
}

// 실패하면: bun run font:subset 으로 글꼴을 다시 만드세요(scripts/subset-fonts.ts 맨 위 안내 참고).
describe("글꼴 서브셋에 사이트의 모든 글자가 들어 있다", () => {
  test("제목용 명조", () => expect(missing("noto-serif-kr-display", displayChars())).toBe(""));
  test("본문용 고딕", () => expect(missing("noto-sans-kr-body", bodyChars())).toBe(""));
});
