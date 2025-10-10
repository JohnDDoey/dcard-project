'use client';

import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import Globe3D from './Globe3D';
import { LanguageProvider } from '@/contexts/LanguageContext';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <LanguageProvider>
      {/* Fixed Header */}
      <Header />
      
      <div className="min-h-screen flex flex-col relative">
        {/* 3D Globe Background */}
        <Globe3D />
        
        {/* Content Overlay */}
        <div className="content-overlay min-h-screen flex flex-col">
          <main className="flex-grow pt-20">
            {children}
          </main>
          <Footer />
        </div>
      </div>
    </LanguageProvider>
  );
};

export default Layout;
