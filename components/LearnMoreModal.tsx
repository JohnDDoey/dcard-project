'use client';

import { useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

interface LearnMoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  communityCount: number;
  onJoinClick: () => void;
}

const LearnMoreModal: React.FC<LearnMoreModalProps> = ({
  isOpen,
  onClose,
  communityCount,
  onJoinClick
}) => {
  const { t } = useLanguage();
  
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="flex min-h-full items-start justify-center p-2 sm:p-4 pt-4 sm:pt-8">
        {/* Modal Content */}
        <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-6 md:p-8 border border-white/20 max-w-4xl w-full my-4 sm:my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/60 hover:text-white transition-colors duration-300 hover:scale-110 z-10"
          aria-label="Close modal"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Content */}
        <div className="space-y-6 sm:space-y-8">
          {/* Why DCARD Section */}
          <section>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6">{t.modal.whyDcard}</h2>
            <div className="text-white/80 text-base sm:text-lg leading-relaxed">
              <p>
                {t.modal.whyDcardText}
              </p>
            </div>
          </section>

          {/* Our Solution Section */}
          <section>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4 sm:mb-6">{t.modal.ourSolution}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
                <h4 className="text-white font-semibold mb-2">No Hidden Fees</h4>
                <p className="text-white/70 text-sm">What you send is what they get.</p>
              </div>

              <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-white font-semibold mb-2">Simple & Secure</h4>
                <p className="text-white/70 text-sm">Made for trust.</p>
              </div>

              <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h4 className="text-white font-semibold mb-2">Community-First</h4>
                <p className="text-white/70 text-sm">We grow together, transparently.</p>
              </div>
            </div>
          </section>

          {/* Our Journey Section */}
          <section>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4 sm:mb-6">{t.modal.ourJourney}</h3>
            <p className="text-white/80 text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
              {t.modal.ourJourneyText}
            </p>
          </section>

          {/* Community & Trust Section */}
          <section>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4 sm:mb-6">{t.modal.communityTrust}</h3>
            <p className="text-white/80 text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
              Already <span className="text-purple-400 font-bold">{communityCount}</span> {t.modal.communityTrustText}
            </p>
          </section>

          {/* CTA Section */}
          <section className="text-center pt-4">
            <button
              onClick={() => {
                onJoinClick();
                onClose();
              }}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
👉 {t.modal.joinJourneyButton}
            </button>
          </section>
        </div>
        </div>
      </div>
    </div>
  );
};

export default LearnMoreModal;
