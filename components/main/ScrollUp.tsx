"use client";

import { useEffect, useState } from "react";
import { MdKeyboardArrowUp } from "react-icons/md";

export default function ScrollUp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className={[
        "fixed bottom-6 right-6 z-50",
        "flex h-11 w-11 items-center justify-center",
        "rounded-full bg-blue-600 text-white shadow-lg",
        "transition-all hover:bg-blue-700 active:scale-90",
      ].join(" ")}
    >
      <MdKeyboardArrowUp className="text-2xl" />
    </button>
  );
}
