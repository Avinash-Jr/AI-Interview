"use client";

import { useMemo } from "react";

type Star = {
  id: number;
  top: string;
  left: string;
  size: number;
  delay: string;
  duration: string;
  opacity: number;
};

const STAR_COUNT = 80;

export function StarfieldBackground() {
  const stars = useMemo<Star[]>(() => {
    return Array.from({ length: STAR_COUNT }).map((_, index) => ({
      id: index,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: 1 + Math.random() * 2,
      delay: `${Math.random() * 4}s`,
      duration: `${14 + Math.random() * 10}s`,
      opacity: 0.2 + Math.random() * 0.6
    }));
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(79,70,229,0.24),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(8,47,73,0.55),_rgba(15,23,42,1))]" />
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
            animationDuration: star.duration,
            opacity: star.opacity
          }}
        />
      ))}
    </div>
  );
}

