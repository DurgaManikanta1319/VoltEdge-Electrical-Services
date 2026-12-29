import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor({ themeMode = 'blue' }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [hidden, setHidden] = useState(true);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if ('ontouchstart' in window) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let animId;

    const onMouseMove = (e) => {
      setHidden(false);
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      const target = e.target;
      setHovered(Boolean(target.closest('button, a, input, select, textarea')));
    };

    const onMouseLeave = () => setHidden(true);

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${hovered ? 1.5 : 1})`;
      }
      animId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    loop();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [hovered]);

  if (hidden) return null;

  const accent = themeMode === 'blue' ? '#00e5ff' : '#ff6600';

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      <div
        ref={dotRef}
        className="fixed -top-1 -left-1 w-2 h-2 rounded-full"
        style={{ backgroundColor: accent, boxShadow: `0 0 10px ${accent}` }}
      />
      <div
        ref={ringRef}
        className="fixed -top-4 -left-4 w-8 h-8 rounded-full border transition-transform duration-150"
        style={{ borderColor: accent, opacity: 0.55 }}
      />
    </div>
  );
}
