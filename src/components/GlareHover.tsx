import React, { useState, useRef, MouseEvent } from "react";

interface GlareHoverProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  key?: React.Key;
}

export function GlareHover({ children, className = "", duration = 600 }: GlareHoverProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    // Subtle 3D tilt effect inspired by MagicUI/high-end hover cards
    const tiltX = (y - 50) * -0.15; // Limit rotation to -7.5 to 7.5 deg
    const tiltY = (x - 50) * 0.15;

    setGlarePos({ x, y });
    setRotate({ x: tiltX, y: tiltY });
    setOpacity(0.25); // Bright shining spotlight glow
  };

  const handleMouseLeave = () => {
    setOpacity(0);
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-all ease-out ${className}`}
      style={{
        transitionDuration: `${duration}ms`,
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transformStyle: "preserve-3d"
      }}
    >
      {/* Dynamic light refraction glare overlay */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-30"
        style={{
          opacity,
          background: `radial-gradient(circle 200px at ${glarePos.x}% ${glarePos.y}%, rgba(249, 115, 22, 0.4) 0%, rgba(249, 115, 22, 0.1) 40%, transparent 80%)`,
          mixBlendMode: "screen"
        }}
      />
      {/* Subtle border reflection */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-20 rounded-[inherit] border border-[#F97316]/20 group-hover:border-[#F97316]/40"
        style={{
          opacity,
          background: `radial-gradient(circle 180px at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.15) 0%, transparent 70%)`
        }}
      />
      {children}
    </div>
  );
}
