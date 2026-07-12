import React from "react";

interface VideoTextProps {
  src: string;
  children: React.ReactNode;
  className?: string;
  heightClassName?: string;
}

export function VideoText({ src, children, className = "", heightClassName = "h-[70px] md:h-[90px]" }: VideoTextProps) {
  return (
    <div className={`relative w-full ${heightClassName} overflow-hidden rounded-lg bg-black ${className}`}>
      {/* Mask Wrapper using pure physical mix-blend-multiply overlay */}
      <div className="relative w-full h-full flex items-center">
        {/* Mask layer has a solid black background, with the bold mask-shape drawn in stark white.
            Using mix-blend-multiply, anything over true white lets the video below render completely,
            while all solid black surrounding areas mask out the background. */}
        <div className="absolute inset-0 bg-black z-10 flex items-center justify-start mix-blend-multiply pointer-events-none select-none">
          <span className="text-white text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase font-sans pl-1">
            {children}
          </span>
        </div>
        
        {/* Embedded background video running in loops */}
        <video
          autoPlay
          loop
          muted
          playsInline
          src={src}
          className="absolute inset-0 w-full h-full object-cover z-0 filter saturate-120 select-none pointer-events-none"
        />
      </div>
    </div>
  );
}
