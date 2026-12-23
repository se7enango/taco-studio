import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { DISPLAY_TEXT } from "../src/content/display-text";

/** 두 글꼴 서브셋에 담을 글자. subset-fonts.ts가 글꼴을 만들 때, display-text.test.ts가 빠진 글자를 찾을 때 씁니다. */

const SRC = join(import.meta.dir, "../src");

// 제목·본문 안의 영문·숫자·문장부호도 같은 글꼴로 그리도록 기본 라틴 문자를 함께 넣습니다.
const LATIN = Array.from({ length: 0x7e - 0x20 + 1 }, (_, i) => String.fromCharCode(0x20 + i)).join("");

const unique = (text: string) => [...new Set(text)].filter((char) => char === " " || !/\s/.test(char)).sort().join("");

/** 제목용 명조: font-display로 그리는 문구 */
export function displayChars(): string {
  return unique(`${DISPLAY_TEXT.join("")}${LATIN}‘’“”·…`);
}

/** 본문용 고딕: src의 소스 파일에 적힌 모든 글자. 주석의 글자도 들어가지만 몇 KB 차이라 가려내지 않습니다. */
export function bodyChars(): string {
  const files = readdirSync(SRC, { recursive: true, encoding: "utf8" }).filter((file) => /\.tsx?$/.test(file) && !file.includes(".test."));
  return unique(files.map((file) => readFileSync(join(SRC, file), "utf8")).join("") + LATIN);
}
