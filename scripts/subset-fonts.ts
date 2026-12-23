/**
 * 제목용 명조(Noto Serif KR)와 본문용 고딕(Noto Sans KR)을 사이트에 쓰인 글자만 남겨 줄입니다.
 * 문구를 바꿨을 때 `bun test`의 글꼴 검사가 실패하면 다시 실행해 주세요.
 *
 *   pip install fonttools brotli
 *   curl -L -o /tmp/serif.ttf "https://raw.githubusercontent.com/google/fonts/main/ofl/notoserifkr/NotoSerifKR%5Bwght%5D.ttf"
 *   curl -L -o /tmp/sans.ttf "https://raw.githubusercontent.com/google/fonts/main/ofl/notosanskr/NotoSansKR%5Bwght%5D.ttf"
 *   # 쓰는 굵기만 남겨 크기를 더 줄입니다(1분 정도 걸립니다).
 *   fonttools varLib.instancer /tmp/serif.ttf wght=400:500 -o /tmp/serif-400-500.ttf
 *   fonttools varLib.instancer /tmp/sans.ttf wght=400:700 -o /tmp/sans-400-700.ttf
 *   bun run font:subset /tmp/serif-400-500.ttf /tmp/sans-400-700.ttf
 */

import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { bodyChars, displayChars } from "./site-chars";

const FONTS = join(import.meta.dir, "../src/app/fonts");

function subset(source: string, name: string, chars: string): boolean {
  const output = join(FONTS, `${name}.woff2`);
  const workdir = mkdtempSync(join(tmpdir(), "subset-"));
  try {
    const textFile = join(workdir, "chars.txt");
    writeFileSync(textFile, chars);
    const result = spawnSync(
      "pyftsubset",
      [source, `--text-file=${textFile}`, "--flavor=woff2", "--layout-features=*", "--no-hinting", `--output-file=${output}`],
      { stdio: "inherit" },
    );
    if (result.error) console.error(`pyftsubset을 실행하지 못했습니다(${result.error.message}). 'pip install fonttools brotli'로 설치해 주세요.`);
    if (result.status !== 0) return false;
  } finally {
    rmSync(workdir, { recursive: true, force: true });
  }
  // 테스트(src/content/display-text.test.ts)가 이 목록으로 빠진 글자를 찾습니다.
  writeFileSync(join(FONTS, `${name}.chars.txt`), chars);
  console.log(`${name}: 글자 ${[...chars].length}개, ${(statSync(output).size / 1024).toFixed(1)}KB`);
  return true;
}

const [serif, sans] = process.argv.slice(2);
if (!serif || !sans) {
  console.error("사용법: bun run font:subset <명조 400-500.ttf> <고딕 400-700.ttf>");
  process.exit(1);
}
const ok = subset(serif, "noto-serif-kr-display", displayChars()) && subset(sans, "noto-sans-kr-body", bodyChars());
process.exit(ok ? 0 : 1);
