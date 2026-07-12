import { useRef, useEffect, useState, useMemo, useId, FC, PointerEvent } from 'react';

interface CurvedLoopProps {
  marqueeText?: string;
  speed?: number;
  className?: string;
  curveAmount?: number;
  direction?: 'left' | 'right';
  interactive?: boolean;
  fontSize?: string;
  height?: string;
}

const CurvedLoop: FC<CurvedLoopProps> = ({
  marqueeText = 'CYBERSECURITY RESEARCH ✦ PENETRATION TESTING ✦ ETHICAL HACKER ✦ ',
  speed = 1, // slower speed by default
  className,
  curveAmount = 250, // slightly flatter curve for better aesthetic balance by default
  direction = 'left',
  interactive = false, // default to non-interactive for calmer backgrounds unless specified
  fontSize = 'text-[2.5rem]',
  height = 'h-[100px]'
}) => {
  const text = useMemo(() => {
    const hasTrailing = /\s|\u00A0$/.test(marqueeText);
    return (hasTrailing ? marqueeText.replace(/\s+$/, '') : marqueeText) + '\u00A0';
  }, [marqueeText]);

  const measureRef = useRef<SVGTextElement | null>(null);
  const textPathRef = useRef<SVGTextPathElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const [spacing, setSpacing] = useState(0);
  const offsetRef = useRef(0);
  const uid = useId();
  const pathId = `curve-${uid}`;
  const pathD = `M-100,75 Q500,${75 + curveAmount} 1540,75`;

  const dragRef = useRef(false);
  const lastXRef = useRef(0);
  const dirRef = useRef<'left' | 'right'>(direction);
  const velRef = useRef(0);

  const totalText = useMemo(() => {
    if (!spacing) return text;
    const count = Math.ceil(3000 / spacing) + 4;
    return Array(count).fill(text).join('');
  }, [spacing, text]);

  const ready = spacing > 0;

  useEffect(() => {
    const measure = () => {
      if (measureRef.current) {
        const len = measureRef.current.getComputedTextLength();
        if (len > 0 && Math.abs(len - spacing) > 0.5) {
          setSpacing(len);
        }
      }
    };

    measure();
    if (document.fonts?.ready) {
      document.fonts.ready.then(measure);
    }
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [text, className, fontSize, spacing]);

  useEffect(() => {
    if (!spacing || !ready) return;
    let frame = 0;

    const step = () => {
      if (!dragRef.current && textPathRef.current) {
        const delta = dirRef.current === 'right' ? speed : -speed;
        let newOffset = offsetRef.current + delta;
        const wrapPoint = spacing;

        if (newOffset <= -wrapPoint) newOffset += wrapPoint;
        if (newOffset > 0) newOffset -= wrapPoint;

        offsetRef.current = newOffset;
        textPathRef.current.setAttribute('startOffset', `${newOffset}px`);
      }
      frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [spacing, speed, ready]);

  const onPointerDown = (e: PointerEvent) => {
    if (!interactive) return;
    dragRef.current = true;
    lastXRef.current = e.clientX;
    velRef.current = 0;
    try {
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    } catch (err) {}
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!interactive || !dragRef.current || !textPathRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    velRef.current = dx;

    let newOffset = offsetRef.current + dx;
    const wrapPoint = spacing;
    if (newOffset <= -wrapPoint) newOffset += wrapPoint;
    if (newOffset > 0) newOffset -= wrapPoint;

    offsetRef.current = newOffset;
    textPathRef.current.setAttribute('startOffset', `${newOffset}px`);
  };

  const endDrag = () => {
    if (!interactive) return;
    dragRef.current = false;
    if (Math.abs(velRef.current) > 0.2) {
      dirRef.current = velRef.current > 0 ? 'right' : 'left';
    }
  };

  const cursorStyle = interactive ? (dragRef.current ? 'grabbing' : 'grab') : 'auto';

  return (
    <div
      className={`${height} flex items-center justify-center w-full overflow-hidden`}
      style={{ visibility: ready ? 'visible' : 'hidden', cursor: cursorStyle }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
    >
      <svg
        className={`select-none min-w-[750px] sm:min-w-0 w-full overflow-visible block aspect-[100/12] ${fontSize} font-bold uppercase leading-none`}
        viewBox="0 0 1440 120"
      >
        <text ref={measureRef} xmlSpace="preserve" className={className || 'font-mono font-medium'} style={{ visibility: 'hidden', opacity: 0, pointerEvents: 'none' }}>
          {text}
        </text>
        <defs>
          <path ref={pathRef} id={pathId} d={pathD} fill="none" stroke="transparent" />
        </defs>
        {ready && (
          <text xmlSpace="preserve" className={`${className || 'fill-[#F97316] font-mono font-medium'}`}>
            <textPath ref={textPathRef} href={`#${pathId}`} xmlSpace="preserve">
              {totalText}
            </textPath>
          </text>
        )}
      </svg>
    </div>
  );
};

export default CurvedLoop;
