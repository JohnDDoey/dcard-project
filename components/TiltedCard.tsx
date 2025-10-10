'use client';

import { useRef, useEffect, useState, ReactNode } from 'react';

interface TiltedCardProps {
  imageSrc?: string;
  altText?: string;
  captionText?: string;
  containerHeight?: string;
  containerWidth?: string;
  imageHeight?: string;
  imageWidth?: string;
  rotateAmplitude?: number;
  scaleOnHover?: number;
  showMobileWarning?: boolean;
  showTooltip?: boolean;
  displayOverlayContent?: boolean;
  overlayContent?: ReactNode;
  children?: ReactNode;
  className?: string;
}

const TiltedCard: React.FC<TiltedCardProps> = ({
  imageSrc,
  altText = '',
  captionText = '',
  containerHeight = '300px',
  containerWidth = '300px',
  imageHeight = '300px',
  imageWidth = '300px',
  rotateAmplitude = 12,
  scaleOnHover = 1.2,
  showMobileWarning = false,
  showTooltip = true,
  displayOverlayContent = true,
  overlayContent,
  children,
  className = ''
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isMobile) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    const rotateX = (mouseY / rect.height) * rotateAmplitude;
    const rotateY = -(mouseX / rect.width) * rotateAmplitude;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${isHovered ? scaleOnHover : 1})`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    
    setIsHovered(false);
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <div className={`tilted-card-container ${className}`} style={{ height: containerHeight, width: containerWidth }}>
      {showMobileWarning && isMobile && (
        <div className="mobile-warning text-yellow-400 text-sm mb-2 text-center">
          Interactive tilt effect available on desktop
        </div>
      )}
      
      <div
        ref={cardRef}
        className="tilted-card relative cursor-pointer transition-transform duration-200 ease-out"
        style={{
          height: containerHeight,
          width: containerWidth,
          transformStyle: 'preserve-3d',
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
      >
        {/* Background/Image Layer */}
        {imageSrc && (
          <div
            className="absolute inset-0 rounded-lg overflow-hidden shadow-lg"
            style={{
              background: `url(${imageSrc}) center/cover`,
              height: imageHeight,
              width: imageWidth,
            }}
          >
            <img
              src={imageSrc}
              alt={altText}
              className="w-full h-full object-cover opacity-0"
              style={{ height: imageHeight, width: imageWidth }}
            />
          </div>
        )}

        {/* Content Layer */}
        <div className="absolute inset-0 rounded-lg bg-black/20 backdrop-blur-sm border border-white/20">
          {children}
        </div>

        {/* Overlay Content */}
        {displayOverlayContent && overlayContent && (
          <div className="absolute inset-0 flex items-center justify-center text-white z-10">
            {overlayContent}
          </div>
        )}

        {/* Caption */}
        {captionText && (
          <div className="absolute bottom-4 left-4 right-4 text-white text-sm font-medium">
            {captionText}
          </div>
        )}

        {/* Tooltip */}
        {showTooltip && isHovered && !isMobile && (
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-20">
            Interactive Card
          </div>
        )}

        {/* Shine Effect */}
        <div
          className="absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 pointer-events-none"
          style={{
            background: isHovered
              ? 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(255,255,255,0.05) 100%)'
              : 'none',
            opacity: isHovered ? 1 : 0,
          }}
        />
      </div>
    </div>
  );
};

export default TiltedCard;


