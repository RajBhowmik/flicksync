import { useEffect, useRef } from "react";

export default function CursorTrail() {
  const dotRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;
    let mx = 0, my = 0;

    function onMove(e) {
      mx = e.clientX;
      my = e.clientY;
      dot.style.setProperty("--mx", `${mx}px`);
      dot.style.setProperty("--my", `${my}px`);
      dot.style.opacity = "1";
    }

    function onLeave() {
      dot.style.opacity = "0";
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      className="pointer-events-none fixed z-[9999] rounded-full opacity-0"
      style={{
        width: 24,
        height: 24,
        background: "var(--brand-soft)",
        left: "var(--mx, -100px)",
        top: "var(--my, -100px)",
        transform: "translate(-50%, -50%)",
        transition: "left 200ms var(--ease-hover), top 200ms var(--ease-hover), opacity 600ms var(--ease-exit)",
        filter: "blur(4px)",
      }}
    />
  );
}