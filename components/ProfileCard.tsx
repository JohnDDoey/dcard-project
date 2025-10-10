'use client';

import { useRef, useState } from 'react';

interface ProfileCardProps {
  name: string;
  title: string;
  handle: string;
  status: 'Online' | 'Offline' | 'Away';
  contactText: string;
  avatarUrl?: string;
  showUserInfo?: boolean;
  enableTilt?: boolean;
  enableMobileTilt?: boolean;
  onContactClick?: () => void;
  className?: string;
}

const ProfileCard: React.FC<ProfileCardProps> = ({
  name,
  title,
  handle,
  status,
  contactText,
  avatarUrl,
  showUserInfo = true,
  enableTilt = true,
  enableMobileTilt = false,
  onContactClick,
  className = ''
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableTilt || !cardRef.current) return;
    if (!enableMobileTilt && window.innerWidth <= 768) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    const rotateX = (mouseY / rect.height) * 10;
    const rotateY = -(mouseX / rect.width) * 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${isHovered ? 1.05 : 1})`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    
    setIsHovered(false);
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Online': return 'bg-green-500';
      case 'Away': return 'bg-yellow-500';
      case 'Offline': return 'bg-gray-500';
      default: return 'bg-green-500';
    }
  };

  return (
    <div className={`profile-card-container ${className}`}>
      <div
        ref={cardRef}
        className="profile-card bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 cursor-pointer transition-transform duration-200 ease-out"
        style={{ transformStyle: 'preserve-3d' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
      >
        {/* Avatar and Status */}
        <div className="flex items-center mb-4">
          <div className="relative">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={name}
                className="w-16 h-16 rounded-full object-cover border-2 border-white/20"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center border-2 border-white/20">
                <span className="text-white text-2xl font-bold">
                  {name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </span>
              </div>
            )}
            
            {/* Status indicator */}
            <div className={`absolute -bottom-1 -right-1 w-5 h-5 ${getStatusColor(status)} rounded-full border-2 border-white`}></div>
          </div>
          
          <div className="ml-4 flex-1">
            <h3 className="text-white text-xl font-bold">{name}</h3>
            <p className="text-white/70 text-sm">{title}</p>
            <p className="text-white/50 text-xs">@{handle}</p>
          </div>
        </div>

        {/* User Info */}
        {showUserInfo && (
          <div className="mb-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-white/60">Status</span>
              <span className={`text-sm font-medium ${
                status === 'Online' ? 'text-green-400' : 
                status === 'Away' ? 'text-yellow-400' : 'text-gray-400'
              }`}>
                {status}
              </span>
            </div>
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

export default ProfileCard;


