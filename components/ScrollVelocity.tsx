'use client';

import { useEffect, useRef, useState } from 'react';

interface ScrollVelocityProps {
  texts: string[];
  velocity?: number;
  className?: string;
  direction?: 'left' | 'right';
  separator?: string;
}

const ScrollVelocity: React.FC<ScrollVelocityProps> = ({
  texts,
  velocity = 1,
  className = '',
  direction = 'left',
  separator = ' • '
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollVelocity, setScrollVelocity] = useState(velocity);
  const animationRef = useRef<number>();
  const positionRef = useRef(0);
  const colorRef = useRef(0);

  // Create repeated text string
  const repeatedText = new Array(10).fill(texts.join(separator)).join(separator);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = Math.min(scrollY / maxScroll, 1);
      
      // Increase velocity based on scroll progress (more scroll = faster text)
      const dynamicVelocity = velocity + (scrollProgress * velocity * 3);
      setScrollVelocity(dynamicVelocity);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [velocity]);

  useEffect(() => {
    const animate = () => {
      if (containerRef.current) {
        positionRef.current += scrollVelocity * (direction === 'left' ? -1 : 1);
        
        // Update color with random HSL
        colorRef.current += 0.01;
        const hue = (colorRef.current * 0.5) % 1;
        const randomColor = `hsl(${hue * 360}, 70%, 70%)`;
        
        // Reset position when text has scrolled completely
        const textWidth = containerRef.current.scrollWidth / 2;
        if (Math.abs(positionRef.current) >= textWidth) {
          positionRef.current = 0;
        }
        
        containerRef.current.style.transform = `translateX(${positionRef.current}px)`;
        containerRef.current.style.color = randomColor;
      }
      
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [scrollVelocity, direction]);

  return (
    <div className={`scroll-velocity-container overflow-hidden whitespace-nowrap ${className}`}>
      <div
        ref={containerRef}
        className="scroll-velocity-text inline-block"
        style={{ willChange: 'transform' }}
      >
        {repeatedText}
      </div>
    </div>
  );
};

export default ScrollVelocity;
