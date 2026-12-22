/**
 * 소개서 페이지(/brochure)를 PDF로 인쇄해 public/taco-studio-brochure.pdf에 저장합니다.
 * site.ts나 pages.ts의 문구를 고치면 다시 실행해 주세요. Chrome이 필요합니다.
 *
 *   bun run build && bun run start      # 다른 터미널에서 띄워 두고
 *   bun run brochure                    # 주소가 다르면 뒤에 붙입니다: bun run brochure http://localhost:3100
 */

import { spawnSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { join } from "node:path";

const base = process.argv[2] ?? "http://localhost:3000";
const output = join(import.meta.dir, "../public/taco-studio-brochure.pdf");
const chrome = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((path) => path && existsSync(path));

if (!chrome) {
  console.error("Chrome을 찾지 못했습니다. CHROME_PATH 환경 변수에 실행 파일 경로를 넣어 주세요.");
  process.exit(1);
}

const page = await fetch(`${base}/brochure`).catch(() => null);
if (!page?.ok) {
  console.error(`${base}/brochure 를 열 수 없습니다. 서버를 먼저 띄워 주세요.`);
  process.exit(1);
}

const result = spawnSync(
  chrome,
  ["--headless", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=15000", `--print-to-pdf=${output}`, `${base}/brochure`],
  { stdio: "ignore" },
);
if (result.status !== 0) {
  console.error("PDF를 만들지 못했습니다.");
  process.exit(1);
}
console.log(`${(statSync(output).size / 1024).toFixed(0)}KB: ${output}`);
