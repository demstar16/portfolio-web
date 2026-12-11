import { useEffect, useState } from "react";

/** Types `text` out one character at a time. Shows it instantly for reduced motion. */
export function useTypewriter(text: string, speed = 85, delay = 350) {
  const [out, setOut] = useState("");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOut(text);
      return;
    }
    let i = 0;
    let timer: number;
    const tick = () => {
      i += 1;
      setOut(text.slice(0, i));
      if (i < text.length) timer = window.setTimeout(tick, speed + Math.random() * 60);
    };
    timer = window.setTimeout(tick, delay);
    return () => window.clearTimeout(timer);
  }, [text, speed, delay]);
  return out;
}
