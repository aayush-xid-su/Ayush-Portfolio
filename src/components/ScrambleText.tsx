import React, { useState, useEffect, useRef, useCallback } from "react";

interface ScrambleTextProps {
  text: string;
  className?: string;
  triggerOnMount?: boolean;
}

const GLYPHS = "XX__01#?!@$%&*+=~[]{}<>";

export function ScrambleText({ text, className = "", triggerOnMount = true }: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef<any>(null);
  const textRef = useRef(text);

  // Keep text ref updated to avoid closure traps
  useEffect(() => {
    textRef.current = text;
  }, [text]);

  const startScramble = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    const currentText = textRef.current;
    let iteration = 0;
    const maxIterations = currentText.length;

    intervalRef.current = setInterval(() => {
      setDisplayText(() => {
        return currentText
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            
            if (index < iteration) {
              return currentText[index];
            }
            
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("");
      });

      iteration += 1 / 2.5; // Controls resolution speed (lower = slower reveal)

      if (iteration >= maxIterations) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setDisplayText(currentText);
      }
    }, 25);
  }, []);

  useEffect(() => {
    if (triggerOnMount) {
      // Small delayed start so it looks beautiful right after loading screen fades
      const timeout = setTimeout(startScramble, 200);
      return () => clearTimeout(timeout);
    } else {
      setDisplayText(text);
    }
  }, [text, triggerOnMount, startScramble]);

  // Trigger scramble effect automatically every 5 seconds
  useEffect(() => {
    const periodicTimer = setInterval(() => {
      startScramble();
    }, 5000);

    return () => clearInterval(periodicTimer);
  }, [startScramble]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <span
      onMouseEnter={startScramble}
      className={`inline-block transition-colors duration-200 cursor-default ${className}`}
    >
      {displayText}
    </span>
  );
}

