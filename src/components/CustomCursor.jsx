import React, { useEffect, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [role="button"], .cursor-pointer, .editorial-card-hover, .hover-pill';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const updateEnabled = () => setEnabled(finePointer.matches);
    updateEnabled();
    finePointer.addEventListener('change', updateEnabled);

    return () => finePointer.removeEventListener('change', updateEnabled);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('custom-cursor-active');
      return;
    }

    document.documentElement.classList.add('custom-cursor-active');

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (target instanceof Element) {
        setIsHovering(Boolean(target.closest(INTERACTIVE_SELECTOR)));
      }
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const cursorScale = isPressed ? 0.85 : isHovering ? 1.18 : 1;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-150 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      <motion.img
        src="./images/custom-cursor.png"
        alt=""
        draggable={false}
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-22%',
          rotate: -18,
          filter: isHovering
            ? 'drop-shadow(0 0 10px rgba(147, 51, 234, 0.7))'
            : 'drop-shadow(0 2px 6px rgba(147, 51, 234, 0.4))',
        }}
        animate={{
          scale: cursorScale,
        }}
        transition={{ duration: 0.14, ease: 'easeOut' }}
        className="fixed top-0 left-0 h-7 w-7 select-none object-contain"
      />
    </div>
  );
}
