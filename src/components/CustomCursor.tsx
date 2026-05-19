import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [variant, setVariant] = useState<'default' | 'link' | 'image'>('default');
  const [isTouch, setIsTouch] = useState(false);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const rafId = useRef<number>(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const checkDevice = () => {
      const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
      const isSmallScreen = window.innerWidth < 1024; // Menyesuaikan dengan breakpoint lg Tailwind
      setIsTouch(isTouchDevice || isSmallScreen);
    };
    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  useEffect(() => {
    if (isTouch || prefersReduced || !cursorRef.current) return;

    const handleMouseMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest('a') || el.closest('button') || el.closest('input') || el.closest('textarea') || el.closest('select')) {
        setVariant('link');
      } else if (el.closest('img')) {
        setVariant('image');
      } else {
        setVariant('default');
      }
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      pos.current.x = lerp(pos.current.x, target.current.x, 0.15);
      pos.current.y = lerp(pos.current.y, target.current.y, 0.15);
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }
      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(rafId.current);
    };
  }, [isTouch, prefersReduced]);

  if (isTouch || prefersReduced) return null;

  const size = variant === 'default' ? 20 : variant === 'link' ? 48 : 64;
  const opacity = variant === 'default' ? 0.5 : 0.7;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference hidden lg:block"
      style={{
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        borderRadius: '50%',
        border: variant === 'default' ? '1px solid rgba(212, 175, 55, 0.8)' : 'none',
        background: variant !== 'default' ? 'rgba(212, 175, 55, 0.15)' : 'transparent',
        backdropFilter: variant !== 'default' ? 'blur(2px)' : 'none',
        opacity,
        transition: 'width 0.3s ease, height 0.3s ease, margin 0.3s ease, background 0.3s ease, border 0.3s ease',
        willChange: 'transform',
      }}
      aria-hidden="true"
    />
  );
}
