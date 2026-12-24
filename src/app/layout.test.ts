import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (file: string) => readFileSync(join(import.meta.dir, file), "utf8");

test("부드러운 스크롤을 쓰면 페이지 이동 중에는 끄도록 <html>에 표시한다", () => {
  // 이 표시가 없으면 화면 중간에서 메뉴를 눌렀을 때 새 페이지가 맨 위에서 시작하지 않습니다.
  if (!/scroll-behavior:\s*smooth/.test(read("globals.css"))) return;
  expect(read("layout.tsx")).toMatch(/<html[^>]*\sdata-scroll-behavior="smooth"/);
});
