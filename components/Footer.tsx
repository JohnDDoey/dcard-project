'use client';

import { FaFacebookF, FaInstagram, FaDiscord } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  
  return (
    <footer className="relative z-10 bg-black/20 backdrop-blur-md border-t border-white/10 mt-20 text-center">
      <div className="container mx-auto px-6 py-8">
        {/* Social Media Icons */}
        <div className="flex justify-center space-x-6 mb-4">
          {/* TikTok - En sourdine pour le moment
          <a
            href="https://www.tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transform hover:scale-125 transition-transform duration-300"
          >
            <FaTiktok size={24} color="white" />
          </a>
          */}
          <a
            href="https://www.facebook.com/profile.php?id=61580771969007"
            target="_blank"
            rel="noopener noreferrer"
            className="transform hover:scale-125 transition-transform duration-300"
          >
            <FaFacebookF size={24} color="#1877F2" />
          </a>
          <a
            href="https://www.instagram.com/dcard_world/"
            target="_blank"
            rel="noopener noreferrer"
            className="transform hover:scale-125 transition-transform duration-300"
          >
            <FaInstagram size={24} color="#E4405F" />
          </a>
          <a
            href="https://x.com/Dcard_world"
            target="_blank"
            rel="noopener noreferrer"
            className="transform hover:scale-125 transition-transform duration-300"
          >
            <FaXTwitter size={24} color="white" />
          </a>
          {/* Discord - En sourdine pour le moment
          <a
            href="https://discord.gg/dcard"
            target="_blank"
            rel="noopener noreferrer"
            className="transform hover:scale-125 transition-transform duration-300"
            title="Join our Discord"
          >
            <FaDiscord size={24} color="#5865F2" />
          </a>
          */}
        </div>

        {/* Copyright Text */}
        <div className="mb-4 text-white/70">
          &copy; {t.footer.copyright} {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
