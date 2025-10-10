'use client';

import Layout from '@/components/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import ElectricBorder from '@/components/ElectricBorder';

function BusinessContent() {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-12 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            {/* Hero Content */}
            <div className="relative z-10 max-w-4xl mx-auto">
              <div className="bg-black/20 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                  {t.business.heroTitle}
                  <span className="block text-purple-400">{t.business.heroSubtitle}</span>
                </h1>
                
                <p className="text-xl text-white/90 mb-6 leading-relaxed">
                  {t.business.heroDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose DCARD Business */}
      <section className="py-12 px-6 bg-black/45 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <div className="bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl inline-block">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {t.business.whyChooseTitle}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl text-center">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-3xl">🌍</div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{t.business.benefit1Title}</h3>
              <p className="text-white/80">{t.business.benefit1Text}</p>
            </div>

            <div className="bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl text-center">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-3xl">⚡</div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{t.business.benefit2Title}</h3>
              <p className="text-white/80">{t.business.benefit2Text}</p>
            </div>

            <div className="bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl text-center">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-3xl">🤝</div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{t.business.benefit3Title}</h3>
              <p className="text-white/80">{t.business.benefit3Text}</p>
            </div>

            <div className="bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl text-center md:col-start-1 lg:col-start-2">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-3xl">💼</div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{t.business.benefit4Title}</h3>
              <p className="text-white/80">{t.business.benefit4Text}</p>
            </div>

            <div className="bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl text-center md:col-start-2 lg:col-start-1 lg:row-start-2">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-3xl">🎯</div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{t.business.benefit5Title}</h3>
              <p className="text-white/80">{t.business.benefit5Text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Two Ways to Work with DCARD */}
      <section className="py-12 px-6 bg-black/45 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <div className="bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl inline-block">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {t.business.twoWaysTitle}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* API DCARD Section */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/30 shadow-2xl">
              <div className="flex items-center justify-center mb-8">
                <div className="bg-gradient-to-r from-purple-500 to-blue-600 rounded-full p-3">
                  <div className="text-2xl">🔗</div>
                </div>
                <h3 className="text-2xl font-bold text-white ml-4 bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl">{t.business.apiSection.title}</h3>
              </div>

              <p className="text-white/90 mb-6">
                {t.business.apiSection.subtitle}
              </p>
              
              <p className="text-white/80 mb-8">
                {t.business.apiSection.description}
              </p>

              <div className="mb-6">
                <h4 className="text-lg font-semibold text-white mb-4">{t.business.apiSection.useCasesTitle}</h4>
                <ul className="space-y-2 text-white/80">
                  <li>• {t.business.apiSection.useCase1}</li>
                  <li>• {t.business.apiSection.useCase2}</li>
                  <li>• {t.business.apiSection.useCase3}</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white mb-4">{t.business.apiSection.advantagesTitle}</h4>
                <ul className="space-y-2 text-white/80">
                  <li>• {t.business.apiSection.advantage1}</li>
                  <li>• {t.business.apiSection.advantage2}</li>
                  <li>• {t.business.apiSection.advantage3}</li>
                </ul>
              </div>
            </div>

            {/* Partner Space Section */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/30 shadow-2xl">
              <div className="flex items-center justify-center mb-8">
                <div className="bg-gradient-to-r from-green-500 to-yellow-500 rounded-full p-3">
                  <div className="text-2xl">🏪</div>
                </div>
                <h3 className="text-2xl font-bold text-white ml-4 bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl">{t.business.partnerSpaceSection.title}</h3>
              </div>

              <p className="text-white/90 mb-6">
                {t.business.partnerSpaceSection.subtitle}
              </p>
              
              <p className="text-white/80 mb-8">
                {t.business.partnerSpaceSection.description}
              </p>

              <div>
                <h4 className="text-lg font-semibold text-white mb-4">{t.business.partnerSpaceSection.advantagesTitle}</h4>
                <ul className="space-y-2 text-white/80">
                  <li>• {t.business.partnerSpaceSection.advantage1}</li>
                  <li>• {t.business.partnerSpaceSection.advantage2}</li>
                  <li>• {t.business.partnerSpaceSection.advantage3}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DCARD Commitments */}
      <section className="py-12 px-6 bg-black/45 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <ElectricBorder
            color="#7df9ff"
            speed={1}
            chaos={0.5}
            thickness={2}
            style={{ borderRadius: 24 }}
            className="mb-10"
          >
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/30 shadow-2xl">
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  {t.business.commitmentsTitle}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">✅</div>
                  <p className="text-white/90">{t.business.commitment1}</p>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">✅</div>
                  <p className="text-white/90">{t.business.commitment2}</p>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">✅</div>
                  <p className="text-white/90">{t.business.commitment3}</p>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">✅</div>
                  <p className="text-white/90">{t.business.commitment4}</p>
                </div>
              </div>

              <div className="mt-10 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  {t.business.summaryTitle}
                </h2>
                <p className="text-xl text-white/90 leading-relaxed">
                  {t.business.summaryText}
                </p>
              </div>
            </div>
          </ElectricBorder>
        </div>
      </section>
    </div>
  );
}

export default function BusinessPage() {
  return (
    <Layout>
      <BusinessContent />
    </Layout>
  );
}