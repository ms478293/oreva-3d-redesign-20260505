import { useRef, useEffect } from 'react';

interface MarqueeProps {
  children: React.ReactNode;
  speed?: number;
  direction?: 'left' | 'right';
  pauseOnHover?: boolean;
  className?: string;
}

export default function Marquee({ children, speed = 40, direction = 'left', pauseOnHover = true, className = '' }: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    if (!container || !content) return;

    let animationId: number;
    let progress = 0;
    const contentWidth = content.scrollWidth / 2;

    const animate = () => {
      const delta = speed / 60;
      progress += direction === 'left' ? delta : -delta;
      if (progress >= contentWidth) progress = 0;
      if (progress <= -contentWidth) progress = 0;
      content.style.transform = `translateX(${-progress}px)`;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    const onMouseEnter = () => {
      if (pauseOnHover) cancelAnimationFrame(animationId);
    };
    const onMouseLeave = () => {
      if (pauseOnHover) animationId = requestAnimationFrame(animate);
    };

    container.addEventListener('mouseenter', onMouseEnter);
    container.addEventListener('mouseleave', onMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      container.removeEventListener('mouseenter', onMouseEnter);
      container.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [speed, direction, pauseOnHover]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <div ref={contentRef} className="flex w-max">
        {children}
        {children}
      </div>
    </div>
  );
}
