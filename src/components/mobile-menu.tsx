"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * 휴대폰 메뉴의 여닫이. JavaScript 없이도 열리도록 <details>로 만들고, 닫는 동작만 스크립트로 더합니다.
 * 메뉴 밖이나 메뉴 안의 링크, Esc를 누르거나 포커스가 다른 곳으로 옮겨 가면 닫습니다.
 */
export function MobileMenu({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const menu = ref.current;
    if (!menu) return;
    const isOutside = (target: EventTarget | null) => target instanceof Node && !menu.contains(target);

    const onPointerDown = (event: PointerEvent) => {
      if (isOutside(event.target)) menu.open = false;
    };
    const onFocusOut = (event: FocusEvent) => {
      if (isOutside(event.relatedTarget)) menu.open = false;
    };
    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest("a")) menu.open = false;
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menu.open) return;
      const hadFocus = menu.contains(document.activeElement);
      menu.open = false;
      if (hadFocus) menu.querySelector("summary")?.focus();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    menu.addEventListener("focusout", onFocusOut);
    menu.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      menu.removeEventListener("focusout", onFocusOut);
      menu.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <details ref={ref} className={className}>
      {children}
    </details>
  );
}
