'use client';

import Layout from '@/components/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import ElectricBorder from '@/components/ElectricBorder';
import { useState } from 'react';

interface RetailContentProps {
  showModal: boolean;
  setShowModal: (show: boolean) => void;
}

function RetailContent({ showModal, setShowModal }: RetailContentProps) {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen">
        {/* Hero Section */}
        <section className="py-12 px-6 relative">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Left Column - Text */}
              <div className="relative z-10">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl">
                  {t.retail.heroTitle}
                  <span className="block text-purple-400">{t.retail.heroSubtitle}</span>
                </h1>
                
                <p className="text-xl text-white/90 mb-6 leading-relaxed">
                  {t.retail.heroDescription}
                </p>

                {/* App Download Section */}
                <div className="space-y-6">
                  {/* App Download Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
                    <button 
                      onClick={() => setShowModal(true)}
                      className="group flex items-center bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-xl border border-white/20 hover:bg-white/20 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                      <div className="flex items-center">
                        <svg className="w-8 h-8 mr-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                        </svg>
                        <div className="text-left">
                          <div className="text-xs opacity-80">{t.retail.appStore.downloadOn}</div>
                          <div className="text-base font-semibold">App Store</div>
                        </div>
                      </div>
                    </button>
                    
                    <button 
                      onClick={() => setShowModal(true)}
                      className="group flex items-center bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-xl border border-white/20 hover:bg-white/20 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                      <div className="flex items-center">
                        <svg className="w-8 h-8 mr-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                        </svg>
                        <div className="text-left">
                          <div className="text-xs opacity-80">{t.retail.appStore.availableOn}</div>
                          <div className="text-base font-semibold">Google Play</div>
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Available Soon Message - Intégré dans la section */}
                  {showModal && (
                    <div className="bg-gradient-to-r from-blue-500/20 to-purple-600/20 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl animate-in fade-in-0 slide-in-from-top-2 duration-300">
                      <div className="text-center">
                        <div className="text-4xl mb-4">📱</div>
                        <h3 className="text-xl font-bold text-white mb-3">
                          {t.retail.appStore.availableSoon.title}
                        </h3>
                        <p className="text-white/90 mb-4">
                          {t.retail.appStore.availableSoon.message}
                        </p>
                        <button
                          onClick={() => setShowModal(false)}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-300"
                        >
                          {t.retail.appStore.availableSoon.gotIt}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column - Phone Mockups */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative">
                  {/* Phone Stack */}
                  <div className="relative w-64 h-96">
                    {/* Phone 1 - Top */}
                    <div className="absolute top-0 left-0 w-48 h-72 bg-white rounded-3xl shadow-2xl border-8 border-gray-800">
                      <div className="bg-gradient-to-br from-purple-500 to-blue-600 h-full rounded-2xl p-4 flex flex-col justify-center items-center text-white">
                        <div className="text-2xl font-bold mb-2">{t.retail.phoneMockup.amount}</div>
                        <div className="w-20 h-20 bg-white/20 rounded-lg flex items-center justify-center mb-4">
                          <div className="w-16 h-16 bg-white/30 rounded"></div>
                        </div>
                        <div className="text-sm">{t.retail.phoneMockup.scannerQR}</div>
                      </div>
                    </div>
                    
                    {/* Phone 2 - Middle */}
                    <div className="absolute top-8 right-0 w-48 h-72 bg-white rounded-3xl shadow-2xl border-8 border-gray-800">
                      <div className="bg-gray-50 h-full rounded-2xl p-4">
                        <div className="text-gray-800 font-semibold mb-4">{t.retail.phoneMockup.cards}</div>
                        <div className="space-y-3">
                          <div className="flex items-center bg-white rounded-lg p-3 shadow-sm">
                            <div className="w-8 h-5 bg-blue-600 rounded mr-3"></div>
                            <span className="text-sm">{t.retail.phoneMockup.visa}</span>
                          </div>
                          <div className="flex items-center bg-white rounded-lg p-3 shadow-sm">
                            <div className="w-8 h-5 bg-red-600 rounded mr-3"></div>
                            <span className="text-sm">{t.retail.phoneMockup.mastercard}</span>
                          </div>
                          <div className="flex items-center bg-white rounded-lg p-3 shadow-sm">
                            <div className="w-8 h-5 bg-green-600 rounded mr-3"></div>
                            <span className="text-sm">{t.retail.phoneMockup.dcard}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Phone 3 - Bottom */}
                    <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-48 h-72 bg-white rounded-3xl shadow-2xl border-8 border-gray-800">
                      <div className="bg-gray-50 h-full rounded-2xl p-4">
                        <div className="text-gray-800 font-semibold mb-4">{t.retail.phoneMockup.accounts}</div>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center bg-white rounded-lg p-3 shadow-sm">
                            <span className="text-sm">{t.retail.phoneMockup.usd}</span>
                            <span className="text-sm font-semibold">$1,250</span>
                          </div>
                          <div className="flex justify-between items-center bg-white rounded-lg p-3 shadow-sm">
                            <span className="text-sm">{t.retail.phoneMockup.eur}</span>
                            <span className="text-sm font-semibold">€850</span>
                          </div>
                          <div className="flex justify-between items-center bg-white rounded-lg p-3 shadow-sm">
                            <span className="text-sm">{t.retail.phoneMockup.xof}</span>
                            <span className="text-sm font-semibold">750,000</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits for Merchants & Economies */}
        <section className="py-12 px-6 bg-black/45 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl inline-block">
                {t.retail.benefitsTitle}
              </h2>
              <p className="text-xl text-white/90 max-w-3xl mx-auto">
                {t.retail.benefitsDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
              <div className="text-center max-w-xs">
                <div className="text-4xl mb-4">💼</div>
                <h3 className="text-xl font-semibold text-white mb-2">{t.retail.benefit1Title}</h3>
                <p className="text-white/80 text-sm">{t.retail.benefit1Text}</p>
              </div>
              
              <div className="text-center max-w-xs">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-xl font-semibold text-white mb-2">{t.retail.benefit2Title}</h3>
                <p className="text-white/80 text-sm">{t.retail.benefit2Text}</p>
              </div>
              
              <div className="text-center max-w-xs">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-xl font-semibold text-white mb-2">{t.retail.benefit3Title}</h3>
                <p className="text-white/80 text-sm">{t.retail.benefit3Text}</p>
              </div>
              
              <div className="text-center max-w-xs">
                <div className="text-4xl mb-4">🌱</div>
                <h3 className="text-xl font-semibold text-white mb-2">{t.retail.benefit4Title}</h3>
                <p className="text-white/80 text-sm">{t.retail.benefit4Text}</p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works - Two Workflows */}
        <section className="py-12 px-6 bg-black/45 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl inline-block">
                {t.retail.howItWorksTitle}
              </h2>
              <p className="text-xl text-white/80 mb-8">
                {t.retail.howItWorksSubtitle}
              </p>
            </div>

            {/* Workflow Digital */}
            <ElectricBorder
              color="#7df9ff"
              speed={1}
              chaos={0.5}
              thickness={2}
              style={{ borderRadius: 24 }}
              className="mb-16"
            >
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center justify-center mb-8">
                  <div className="bg-gradient-to-r from-purple-500 to-blue-600 rounded-full p-3">
                    <div className="text-2xl">💻</div>
                  </div>
                  <h3 className="text-2xl font-bold text-white ml-4 bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl">{t.retail.workflowDigitalTitle}</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">01</div>
                  <h4 className="text-lg font-semibold text-white mb-2">{t.retail.step1Signup}</h4>
                  <p className="text-white/80 text-sm">{t.retail.step1SignupDesc}</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">02</div>
                  <h4 className="text-lg font-semibold text-white mb-2">{t.retail.step2Verify}</h4>
                  <p className="text-white/80 text-sm">{t.retail.step2VerifyDesc}</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">03</div>
                  <h4 className="text-lg font-semibold text-white mb-2">{t.retail.step3Create}</h4>
                  <p className="text-white/80 text-sm">{t.retail.step3CreateDesc}</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-yellow-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">04</div>
                  <h4 className="text-lg font-semibold text-white mb-2">{t.retail.step4Receive}</h4>
                  <p className="text-white/80 text-sm">{t.retail.step4ReceiveDesc}</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">05</div>
                  <h4 className="text-lg font-semibold text-white mb-2">{t.retail.step5Use}</h4>
                  <p className="text-white/80 text-sm">{t.retail.step5UseDesc}</p>
                </div>
              </div>

                <div className="max-w-2xl mx-auto p-4 bg-blue-500/20 rounded-lg border border-blue-400/30">
                  <p className="text-white/90 text-center">
                    {t.retail.digitalWorkflowMessage}
                  </p>
                </div>
              </div>
            </ElectricBorder>

            {/* Workflow Physique */}
            <ElectricBorder
              color="#ffd700"
              speed={1.2}
              chaos={0.6}
              thickness={2}
              style={{ borderRadius: 24 }}
            >
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center justify-center mb-8">
                  <div className="bg-gradient-to-r from-green-500 to-yellow-500 rounded-full p-3">
                    <div className="text-2xl">🏪</div>
                  </div>
                  <h3 className="text-2xl font-bold text-white ml-4 bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl">{t.retail.workflowPhysicalTitle}</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">01</div>
                  <h4 className="text-lg font-semibold text-white mb-2">{t.retail.step1Get}</h4>
                  <p className="text-white/80 text-sm">{t.retail.step1GetDesc}</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">02</div>
                  <h4 className="text-lg font-semibold text-white mb-2">{t.retail.step2Activate}</h4>
                  <p className="text-white/80 text-sm">{t.retail.step2ActivateDesc}</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">03</div>
                  <h4 className="text-lg font-semibold text-white mb-2">{t.retail.step3Give}</h4>
                  <p className="text-white/80 text-sm">{t.retail.step3GiveDesc}</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-yellow-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">04</div>
                  <h4 className="text-lg font-semibold text-white mb-2">{t.retail.step4UsePhysical}</h4>
                  <p className="text-white/80 text-sm">{t.retail.step4UsePhysicalDesc}</p>
                </div>
              </div>

                <div className="max-w-2xl mx-auto p-4 bg-green-500/20 rounded-lg border border-green-400/30">
                  <p className="text-white/90 text-center">
                    {t.retail.physicalWorkflowMessage}
                  </p>
                </div>
              </div>
            </ElectricBorder>
          </div>
        </section>

        {/* Final Message */}
        <section className="py-12 px-6 bg-black/45 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-r from-blue-500/20 to-purple-600/20 backdrop-blur-md rounded-2xl p-12 border border-white/20">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl">
                {t.retail.finalMessage}
              </h2>
            </div>
          </div>
        </section>
      </div>
  );
}

export default function RetailPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <Layout>
      <RetailContent showModal={showModal} setShowModal={setShowModal} />
    </Layout>
  );
}
