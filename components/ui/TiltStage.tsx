"use client";

import { ReactNode, useRef } from "react";

interface TiltStageProps {
  children: ReactNode;
  className?: string;
  /** Max tilt in degrees around the vertical axis (left/right). */
  maxY?: number;
  /** Max tilt in degrees around the horizontal axis (up/down). */
  maxX?: number;
}

/**
 * Gives its children a gentle 3D lean toward the cursor. Mouse pointers only,
 * so touch scrolling never triggers it; eases back flat when the cursor leaves.
 * Disabled for reduced motion via the motion-reduce variant.
 */
export default function TiltStage({ children, className = "", maxY = 8, maxX = 6 }: TiltStageProps) {
  const inner = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !inner.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    inner.current.style.setProperty("--ry", `${x * maxY}deg`);
    inner.current.style.setProperty("--rx", `${-y * maxX}deg`);
  };
  const onLeave = () => {
    inner.current?.style.setProperty("--ry", "0deg");
    inner.current?.style.setProperty("--rx", "0deg");
  };

  return (
    <div onPointerMove={onMove} onPointerLeave={onLeave} className={className} style={{ perspective: "1400px" }}>
      <div
        ref={inner}
        className="relative transition-transform duration-300 ease-out motion-reduce:!transform-none"
        style={{ transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))", transformStyle: "preserve-3d" }}
      >
        {children}
      </div>
    </div>
  );
}
