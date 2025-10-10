'use client';

import { useEffect, useState } from 'react';

interface CounterProps {
  value: number;
  places: number[];
  fontSize?: number;
  padding?: number;
  gap?: number;
  textColor?: string;
  fontWeight?: number;
  className?: string;
}

const Counter: React.FC<CounterProps> = ({
  value,
  places,
  fontSize = 80,
  padding = 5,
  gap = 10,
  textColor = 'white',
  fontWeight = 900,
  className = ''
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('counter-container');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000; // 2 seconds
    const startTime = Date.now();
    const startValue = displayValue;

    const animate = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      
      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(startValue + (value - startValue) * easeOut);
      
      setDisplayValue(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value, isVisible]);

  const formatNumber = (num: number): string[] => {
    const numStr = num.toString().padStart(places.length, '0');
    return numStr.split('');
  };

  const digits = formatNumber(displayValue);

  return (
    <div 
      id="counter-container"
      className={`counter-container flex items-center justify-center ${className}`}
      style={{ gap: `${gap}px` }}
    >
      {digits.map((digit, index) => (
        <div
          key={index}
          className="counter-digit flex items-center justify-center bg-white/10 backdrop-blur-md rounded-lg border border-white/20"
          style={{
            fontSize: `${fontSize}px`,
            fontWeight: fontWeight,
            color: textColor,
            padding: `${padding}px`,
            minWidth: `${fontSize * 0.8}px`,
            height: `${fontSize * 1.2}px`,
            lineHeight: 1,
          }}
        >
          {digit}
        </div>
      ))}
    </div>
  );
};

export default Counter;


