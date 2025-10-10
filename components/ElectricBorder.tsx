// CREDIT
// Component inspired by @BalintFerenczy on X
// https://codepen.io/BalintFerenczy/pen/KwdoyEN

'use client';

import { useEffect, useRef, CSSProperties, ReactNode, useState } from 'react';

interface ElectricBorderProps {
  children: ReactNode;
  color?: string;
  speed?: number;
  chaos?: number;
  thickness?: number;
  style?: CSSProperties;
  className?: string;
}

const ElectricBorder: React.FC<ElectricBorderProps> = ({
  children,
  color = '#7df9ff',
  speed = 1,
  chaos = 0.5,
  thickness = 2,
  style = {},
  className = ''
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({ width: rect.width, height: rect.height });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    
    // Force update after a short delay to ensure container is rendered
    const timeoutId = setTimeout(updateDimensions, 100);

    return () => {
      window.removeEventListener('resize', updateDimensions);
      clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    if (dimensions.width === 0 || dimensions.height === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = dimensions.width;
    canvas.height = dimensions.height;

    let time = 0;

    const animate = () => {
      if (!canvas || !ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const width = canvas.width;
      const height = canvas.height;
      const padding = thickness * 2;

      // Number of points for smooth animation
      const numPoints = 150;
      const points: { x: number; y: number }[] = [];

      // Generate points around the rectangle border with wave effect
      for (let i = 0; i < numPoints; i++) {
        const progress = i / numPoints;
        const perimeter = 2 * (width + height - 4 * padding);
        const distance = progress * perimeter;
        
        let x = 0, y = 0;
        const topWidth = width - 2 * padding;
        const sideHeight = height - 2 * padding;

        if (distance < topWidth) {
          // Top edge
          x = padding + distance;
          y = padding;
        } else if (distance < topWidth + sideHeight) {
          // Right edge
          x = width - padding;
          y = padding + (distance - topWidth);
        } else if (distance < 2 * topWidth + sideHeight) {
          // Bottom edge
          x = width - padding - (distance - topWidth - sideHeight);
          y = height - padding;
        } else {
          // Left edge
          x = padding;
          y = height - padding - (distance - 2 * topWidth - sideHeight);
        }

        // Add multiple sine waves for electric/chaotic effect
        const waveOffset1 = Math.sin(time * speed * 2 + i * 0.3) * chaos * 15;
        const waveOffset2 = Math.cos(time * speed * 3 + i * 0.2) * chaos * 10;
        const waveOffset3 = Math.sin(time * speed * 1.5 + i * 0.4) * chaos * 8;
        
        const totalOffset = waveOffset1 + waveOffset2 + waveOffset3;
        
        // Calculate perpendicular offset direction
        const centerX = width / 2;
        const centerY = height / 2;
        const angle = Math.atan2(y - centerY, x - centerX);
        
        x += Math.cos(angle) * totalOffset;
        y += Math.sin(angle) * totalOffset;

        points.push({ x, y });
      }

      // Draw the electric border with multiple layers for depth
      for (let layer = 0; layer < 4; layer++) {
        ctx.shadowBlur = 20 + layer * 8;
        ctx.shadowColor = color;
        ctx.strokeStyle = color;
        ctx.globalAlpha = 1 - layer * 0.2;
        ctx.lineWidth = thickness + layer * 1.2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        
        for (let i = 1; i < points.length; i++) {
          ctx.lineTo(points[i].x, points[i].y);
        }
        ctx.closePath();
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      time += 0.05;
      animationRef.current = requestAnimationFrame(animate);
    };

    // Start animation after a small delay
    const startTimeout = setTimeout(() => {
      animate();
    }, 50);

    return () => {
      clearTimeout(startTimeout);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [dimensions, color, speed, chaos, thickness]);

  return (
    <div 
      ref={containerRef}
      className={`relative ${className}`}
      style={style}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ 
          width: '100%', 
          height: '100%',
          borderRadius: style?.borderRadius || 0,
          ...style
        }}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default ElectricBorder;

