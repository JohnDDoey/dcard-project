'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import RegistrationForm from './RegistrationForm';
import Counter from './Counter';
import ProfileCard from './ProfileCard';
import Stepper from './Stepper';
import LearnMoreModal from './LearnMoreModal';
import FeaturesSection from './FeaturesSection';
import { zoomIntoGlobe } from './Globe3D';

const HeroSection = () => {
  const { t } = useLanguage();
  const [submissionCount, setSubmissionCount] = useState(1);
  const [showLearnMore, setShowLearnMore] = useState(false);
  const [isFormHidden, setIsFormHidden] = useState(false);
  const [showEmptySpace, setShowEmptySpace] = useState(false);
  const [hideHeroText, setHideHeroText] = useState(false);

  const handleAnimationComplete = () => {
    console.log('Hero title animation completed!');
  };

  const handleJoinClick = () => {
    zoomIntoGlobe();
    // Scroll to the form
    const formElement = document.getElementById('registration-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmission = () => {
    setSubmissionCount(prev => prev + 1);
  };


  const handleFormHidden = () => {
    // When form is hidden, just mark form as hidden (no globe controls)
    setIsFormHidden(true);
  };


  const handleContactClick = () => {
    console.log('Contact John Doey clicked');
    // You can add contact functionality here
  };

  const handleLearnMoreClick = () => {
    setShowLearnMore(true);
  };

  const handleCloseLearnMore = () => {
    setShowLearnMore(false);
  };



  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 relative">
      <div className="w-full text-center">
        <div className="w-full mx-auto">
          {/* Hero Text Section - Can be hidden */}
          {!hideHeroText && (
            <div className="transition-all duration-500 ease-out opacity-100 transform translate-y-0">
              {/* Main Headline */}
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight text-center">
                <div className="mb-2 bg-black/20 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl inline-block">
                  {t.hero.welcome}
                  <span className="block text-purple-400">DCARD</span>
                  <span className="block text-2xl md:text-3xl text-purple-300 font-medium italic mt-2">
                    {t.hero.slogan}
                  </span>
                </div>
              </h1>

          {/* Subtitle */}
          <div className="mb-4 text-center">
            <div className="mb-2 text-xl md:text-2xl text-white/80 font-medium leading-relaxed">
              {t.hero.subtitle1}
            </div>
            <div className="text-xl md:text-2xl text-white/80 font-medium leading-relaxed">
              {t.hero.subtitle2}
            </div>
          </div>

          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button 
              onClick={handleJoinClick}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                {t.hero.joinJourney}
              </button>
            <button 
              onClick={handleLearnMoreClick}
              className="border-2 border-white/30 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
              {t.hero.learnMore}
            </button>
          </div>
            </div>
          )}

          {/* Show Hero Text Button when hidden */}
          {hideHeroText && (
            <div className="mb-12 transition-all duration-500 ease-out opacity-100 transform translate-y-0 animate-fade-in">
              <button
                onClick={() => setHideHeroText(false)}
                className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all duration-200 backdrop-blur-sm border border-white/20 hover:scale-105"
              >
{t.hero.showWelcomeSection}
              </button>
            </div>
          )}
          
          {/* Registration Form - Now first after hero text */}
          <div id="registration-form" className="mt-16 mb-16">
            {!isFormHidden && (
              <RegistrationForm 
                onSubmissionSuccess={handleFormSubmission}
                onFormHidden={handleFormHidden}
              />
            )}
          </div>

          {/* Project Roadmap Stepper - Now after form */}
          <div className="mb-16">
            <Stepper 
              currentStep={1} 
              className="max-w-4xl mx-auto"
              title={t.stepper.projectRoadmap}
              steps={[
                { title: t.stepper.businessModel, subtitle: t.stepper.businessModelDesc },
                { title: t.stepper.businessPlan, subtitle: t.stepper.businessPlanDesc },
                { title: t.stepper.presentationMockup, subtitle: t.stepper.presentationMockupDesc },
                { title: t.stepper.validationFeedback, subtitle: t.stepper.validationFeedbackDesc }
              ]}
            />
          </div>

          {/* New Features Section */}
          <FeaturesSection />

          {/* Profile Card and Counter Section - Row Layout */}
          <div className="mt-12 mb-8">
            <div className="flex flex-col md:flex-row items-center justify-center gap-12">
              {/* Community Counter - FIRST on mobile, RIGHT on medium+ */}
              <div className="text-center order-1 md:order-2">
                <h3 className="text-xl md:text-2xl text-white/80 font-medium mb-4">
                  {t.counter.communityMembers}
                </h3>
                <Counter
                  value={submissionCount}
                  places={[100, 10, 1]}
                  fontSize={60}
                  padding={8}
                  gap={8}
                  textColor="white"
                  fontWeight={900}
                  className="justify-center"
                />
              </div>

              {/* Founder Profile Card - SECOND on mobile, LEFT on medium+ */}
              <ProfileCard
                name={t.counter.founder}
                title={t.counter.founderTitle}
                handle="johnDoey"
                status="Online"
                contactText={t.counter.contactFounder}
                showUserInfo={true}
                enableTilt={true}
                enableMobileTilt={false}
                onContactClick={handleContactClick}
                className="w-64 order-2 md:order-1"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Learn More Modal */}
      <LearnMoreModal
        isOpen={showLearnMore}
        onClose={handleCloseLearnMore}
        communityCount={submissionCount}
        onJoinClick={handleJoinClick}
      />
    </section>
  );
};

export default HeroSection;
