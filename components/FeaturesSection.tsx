'use client';

import { useLanguage } from '@/contexts/LanguageContext';

const FeaturesSection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl inline-block">
            {t.features.mainTitle}
          </h2>
          <p className="text-xl text-white/80 max-w-4xl mx-auto leading-relaxed bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl">
            {t.features.mainDescription}
          </p>
        </div>

        {/* Objectifs et Mission Section - Style BRICS PAY */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Objectifs Panel - Bleu comme BRICS PAY */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 hover:scale-105 transition-all duration-300 shadow-xl">
            <div className="text-center mb-6">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl">{t.features.objectivesTitle}</h3>
            </div>
            <div className="text-white/90 leading-relaxed">
              <p className="mb-6 text-lg">
                {t.features.objectivesDescription}
              </p>
              <ul className="space-y-3">
                {t.features.objectivesItems.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-white mr-3 mt-1">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Mission Panel - Gris clair comme BRICS PAY */}
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 hover:scale-105 transition-all duration-300 shadow-xl">
            <div className="text-center mb-6">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">{t.features.missionTitle}</h3>
            </div>
            <div className="text-gray-700 leading-relaxed">
              <p className="mb-6 text-lg">
                {t.features.missionDescription}
              </p>
              <ul className="space-y-3">
                {t.features.missionItems.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-blue-600 mr-3 mt-1">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Section Pourquoi DCARD - Style BRICS PAY */}
        <div className="bg-white/95 backdrop-blur-md rounded-2xl p-8 mb-12 shadow-xl">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">
            {t.features.whyDcardTitle}
          </h3>
          <div className="text-lg text-gray-700 leading-relaxed mb-8 max-w-4xl mx-auto">
            <p className="mb-4">
              {t.features.whyDcardIntro}
            </p>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>
                  {t.features.whyDcardODD[0].split('(')[0]}(
                  <a href="https://sdgs.un.org/goals/goal8" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">{t.features.whyDcardODD[0].match(/\(([^)]+)\)/)?.[1]}</a>
                  )
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>
                  {t.features.whyDcardODD[1].split('(')[0]}(
                  <a href="https://sdgs.un.org/goals/goal9" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">{t.features.whyDcardODD[1].match(/\(([^)]+)\)/)?.[1]}</a>
                  )
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>
                  {t.features.whyDcardODD[2].split('(')[0]}(
                  <a href="https://sdgs.un.org/goals/goal10" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">{t.features.whyDcardODD[2].match(/\(([^)]+)\)/)?.[1]}</a>
                  )
                </span>
              </li>
            </ul>
            <p>
              {t.features.whyDcardConclusion}
            </p>
          </div>
        </div>

        {/* 4 Avantages en grille 2x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Simplicité */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
            <div className="text-4xl mb-4 text-center">🌍</div>
            <h4 className="text-xl font-bold text-white mb-3 text-center bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl">{t.features.simplicityTitle}</h4>
            <p className="text-white/80 text-center leading-relaxed">
              {t.features.simplicityText}
            </p>
          </div>

          {/* Confiance */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
            <div className="text-4xl mb-4 text-center">🤝</div>
            <h4 className="text-xl font-bold text-white mb-3 text-center bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl">{t.features.trustTitle}</h4>
            <p className="text-white/80 text-center leading-relaxed">
              {t.features.trustText}
            </p>
          </div>

          {/* Proximité */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
            <div className="text-4xl mb-4 text-center">💬</div>
            <h4 className="text-xl font-bold text-white mb-3 text-center bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl">{t.features.proximityTitle}</h4>
            <p className="text-white/80 text-center leading-relaxed">
              {t.features.proximityText}
            </p>
          </div>

          {/* Impact local */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
            <div className="text-4xl mb-4 text-center">💡</div>
            <h4 className="text-xl font-bold text-white mb-3 text-center bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl">{t.features.impactTitle}</h4>
            <p className="text-white/80 text-center leading-relaxed">
              {t.features.impactText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
