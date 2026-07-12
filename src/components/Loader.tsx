import React from "react";

export default function Loader() {
  return (
    <div className="fixed inset-0 bg-[#0A0A0A] z-[9999] flex flex-col items-center justify-center select-none">
      <div className="flex flex-col items-center justify-center space-y-8 max-w-md px-6 text-center">
        {/* Neon Terminal Header */}
        <div className="font-mono text-[10px] md:text-xs text-zinc-500 uppercase tracking-widest animate-pulse flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#F97316] animate-ping"></span>
          <span>ESTABLISHING_SECURE_CONNECTION...</span>
        </div>

        {/* AYUSH SVG Loader letters container */}
        <div className="flex items-center gap-1.5 md:gap-3 py-4">
          <svg height={0} width={0} className="absolute">
            <defs>
              {/* Graduate 1: A (Cyan/Mint) */}
              <linearGradient id="g-a" x1={0} y1={64} x2={0} y2={0} gradientUnits="userSpaceOnUse">
                <stop stopColor="#00E0ED" offset={0} />
                <stop stopColor="#00DA72" offset={1} />
              </linearGradient>

              {/* Graduate 2: Y (Purple/Blue) */}
              <linearGradient id="g-y" x1={0} y1={64} x2={0} y2={0} gradientUnits="userSpaceOnUse">
                <stop stopColor="#973BED" offset={0} />
                <stop stopColor="#007CFF" offset={1} />
              </linearGradient>

              {/* Graduate 3: U (Rotating Gold/Magenta) */}
              <linearGradient id="g-u" x1={0} y1={64} x2={0} y2={0} gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFC800" offset={0} />
                <stop stopColor="#FF00FF" offset={1} />
                <animateTransform
                  attributeName="gradientTransform"
                  type="rotate"
                  from="0 32 32"
                  to="360 32 32"
                  dur="6s"
                  repeatCount="indefinite"
                />
              </linearGradient>

              {/* Graduate 4: S (Red/Orange) */}
              <linearGradient id="g-s" x1={0} y1={64} x2={0} y2={0} gradientUnits="userSpaceOnUse">
                <stop stopColor="#FF4500" offset={0} />
                <stop stopColor="#F97316" offset={1} />
              </linearGradient>

              {/* Graduate 5: H (Pink/Coral) */}
              <linearGradient id="g-h" x1={0} y1={64} x2={0} y2={0} gradientUnits="userSpaceOnUse">
                <stop stopColor="#FF4B91" offset={0} />
                <stop stopColor="#FF7B54" offset={1} />
              </linearGradient>
            </defs>
          </svg>

          {/* Letter A */}
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 64 64" height={56} width={56} className="loader-svg md:w-16 md:h-16">
            <path
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth={7.5}
              stroke="url(#g-a)"
              d="M 12 56 L 32 8 L 52 56 M 19 40 H 45"
              className="loader-dash"
              pathLength={360}
            />
          </svg>

          {/* Letter Y */}
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 64 64" height={56} width={56} className="loader-svg md:w-16 md:h-16">
            <path
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth={7.5}
              stroke="url(#g-y)"
              d="M 10 8 L 32 30 L 54 8 M 32 30 V 56"
              className="loader-dash"
              pathLength={360}
            />
          </svg>

          {/* Letter U */}
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 64 64" height={56} width={56} className="loader-svg md:w-16 md:h-16">
            <path
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth={7.5}
              stroke="url(#g-u)"
              d="M 10 8 V 38 A 22 22 0 0 0 54 38 V 8"
              className="loader-dash"
              pathLength={360}
            />
          </svg>

          {/* Letter S */}
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 64 64" height={56} width={56} className="loader-svg md:w-16 md:h-16">
            <path
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth={7.5}
              stroke="url(#g-s)"
              d="M 48 16 C 48 6, 16 6, 16 22 C 16 34, 48 30, 48 42 C 48 58, 16 58, 16 48"
              className="loader-dash"
              pathLength={360}
            />
          </svg>

          {/* Letter H */}
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 64 64" height={56} width={56} className="loader-svg md:w-16 md:h-16">
            <path
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth={7.5}
              stroke="url(#g-h)"
              d="M 12 8 V 56 M 52 8 V 56 M 12 32 H 52"
              className="loader-dash"
              pathLength={360}
            />
          </svg>
        </div>

        {/* Subtitle system loading bars */}
        <div className="w-48 bg-zinc-900 h-1.5 rounded-full overflow-hidden relative">
          <div className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-[#F97316] to-[#ff8a3d] animate-[scanline_2s_infinite] w-1/3 rounded-full"
            style={{
              animation: "loaderProgress 1.8s ease-in-out infinite"
            }}
          />
        </div>

        {/* CSS for loader specific offset progress */}
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes loaderProgress {
            0% { left: -30%; width: 30%; }
            50% { width: 50%; }
            100% { left: 110%; width: 20%; }
          }
        `}} />
      </div>
    </div>
  );
}
