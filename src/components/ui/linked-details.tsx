"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** 주소의 #id로 바로 들어오면 펼쳐지는 <details>. 브라우저는 접힌 채로 위치만 맞춰 주므로 직접 펼칩니다. */
export function LinkedDetails({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const openIfLinked = () => {
      const details = ref.current;
      if (!details || details.open || window.location.hash !== `#${id}`) return;
      details.open = true;
      details.scrollIntoView();
    };
    openIfLinked();
    window.addEventListener("hashchange", openIfLinked);
    return () => window.removeEventListener("hashchange", openIfLinked);
  }, [id]);

  return (
    <details ref={ref} id={id} className={className}>
      {children}
    </details>
  );
}
