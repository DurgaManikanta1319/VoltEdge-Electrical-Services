import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [hidden, setHidden] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    // Disable on mobile/touch screens
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    setHidden(false);

    const mouse = { x: 0, y: 0 };
    const ring = { x: 0, y: 0 };
    const dot = { x: 0, y: 0 };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);

    const handleMouseOver = (e) => {
      // Scale cursor if hovering clickable elements
      const target = e.target;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('clickable') ||
        target.closest('.clickable')
      ) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    let animationId;
    const updateCursor = () => {
      // Lerp (Linear Interpolation) for smooth tracking
      // Inner dot: very fast
      dot.x += (mouse.x - dot.x) * 0.3;
      dot.y += (mouse.y - dot.y) * 0.3;

      // Outer ring: slower for delayed trailing effect
      ring.x += (mouse.x - ring.x) * 0.15;
      ring.y += (mouse.y - ring.y) * 0.15;

      if (dotRef.current) {
        dotRef.current.style.left = `${dot.x}px`;
        dotRef.current.style.top = `${dot.y}px`;
      }
      if (ringRef.current) {
        ringRef.current.style.left = `${ring.x}px`;
        ringRef.current.style.top = `${ring.y}px`;
      }

      animationId = requestAnimationFrame(updateCursor);
    };

    updateCursor();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationId);
    };
  }, []);

  if (hidden) return null;

  return (
    <>
      {/* Outer Glow Ring */}
      <div
        ref={ringRef}
        className={`custom-cursor fixed pointer-events-none rounded-full border-2 z-[99999] -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ease-out ${
          clicked 
            ? 'border-electric-orange scale-75 bg-electric-orange/10' 
            : hovered 
              ? 'border-electric-blue scale-150 bg-electric-blue/5' 
              : 'border-electric-blue scale-100 bg-transparent'
        }`}
        style={{
          width: hovered ? '40px' : '24px',
          height: hovered ? '40px' : '24px',
          boxShadow: clicked 
            ? '0 0 15px rgba(255, 102, 0, 0.6)' 
            : hovered 
              ? '0 0 20px rgba(0, 229, 255, 0.5)' 
              : '0 0 8px rgba(0, 229, 255, 0.2)'
        }}
      />
      {/* Inner Spark Dot */}
      <div
        ref={dotRef}
        className={`custom-cursor-dot fixed pointer-events-none rounded-full z-[99999] -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ${
          clicked 
            ? 'bg-electric-blue w-2 h-2 shadow-[0_0_12px_#00e5ff]' 
            : hovered 
              ? 'bg-electric-orange w-3.5 h-3.5 shadow-[0_0_15px_#ff6600]' 
              : 'bg-electric-orange w-1.5 h-1.5 shadow-[0_0_8px_#ff6600]'
        }`}
      />
    </>
  );
}
