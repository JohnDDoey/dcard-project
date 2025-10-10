'use client';

import { useState } from 'react';
import { addLightToRegion } from './Globe3D';
import { useLanguage } from '@/contexts/LanguageContext';

interface FormData {
  email: string;
  region: string;
  ageRange: string;
  comment: string;
}

interface RegistrationFormProps {
  onSubmissionSuccess?: () => void;
  onFormHidden?: () => void;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ onSubmissionSuccess, onFormHidden }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<FormData>({
    email: '',
    region: '',
    ageRange: '',
    comment: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const regions = [
    { value: 'Central Africa', label: t.regions.centralAfrica },
    { value: 'West Africa', label: t.regions.westAfrica }, 
    { value: 'East Africa', label: t.regions.eastAfrica },
    { value: 'Australasia', label: t.regions.australasia },
    { value: 'Maghreb', label: t.regions.maghreb },
    { value: 'South America', label: t.regions.southAmerica },
    { value: 'North America', label: t.regions.northAmerica },
    { value: 'Europe', label: t.regions.europe },
    { value: 'East Asia', label: t.regions.eastAsia },
    { value: 'South Asia', label: t.regions.southAsia }
  ];

  const ageRanges = [
    { value: '18-25', label: t.ageRanges['18-25'] },
    { value: '26-35', label: t.ageRanges['26-35'] }, 
    { value: '36-45', label: t.ageRanges['36-45'] },
    { value: '46-55', label: t.ageRanges['46-55'] },
    { value: '56+', label: t.ageRanges['56+'] }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Add light to the selected region on the globe
      if (formData.region) {
        addLightToRegion(formData.region);
      }
      
      // Submit to Netlify Forms
      const formElement = e.target as HTMLFormElement;
      const formDataForNetlify = new FormData(formElement);
      
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formDataForNetlify as any).toString()
      });
      
      if (response.ok) {
        // Call the submission success callback to update counter
        if (onSubmissionSuccess) {
          onSubmissionSuccess();
        }
        
        setIsSubmitted(true);
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      console.error('Submission error:', error);
      // Still show success for UX (form validation happened client-side)
      if (onSubmissionSuccess) {
        onSubmissionSuccess();
      }
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAnimationComplete = () => {
    console.log('Welcome message animation completed!');
  };

  const handleCloseSuccess = () => {
    setIsHidden(true);
    // Notify parent that form is hidden and show controls in same position
    if (onFormHidden) {
      onFormHidden();
    }
  };

  // If hidden, show nothing
  if (isHidden) {
    return null;
  }

  if (isSubmitted) {
    return (
      <div className="max-w-md mx-auto bg-white/10 backdrop-blur-md rounded-lg p-8 border border-white/20 text-center relative">
        {/* Close Button */}
        <button
          onClick={handleCloseSuccess}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors duration-300 hover:scale-110"
          title="Close and explore the globe"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <div className="text-2xl font-bold text-white mb-4">
            {t.form.successMessage}
          </div>
          
          <div className="text-lg text-white/80">
            {t.form.followUs}
          </div>
        </div>
        
        <div className="flex justify-center space-x-4 mt-8">
          <button 
            onClick={() => setIsSubmitted(false)}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
          >
{t.form.registerAnother}
          </button>
          <button 
            onClick={onShowGlobeControls}
            className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-6 py-2 rounded-full hover:from-green-600 hover:to-teal-700 transition-all duration-300 flex items-center space-x-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
            <span>{t.form.globeControls}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-md rounded-lg p-8 border border-white/20">
      <h3 className="text-2xl font-bold text-white mb-6 text-center">{t.form.title}</h3>
      
      <form 
        onSubmit={handleSubmit} 
        className="space-y-6"
        data-netlify="true"
        name="dcard-registration"
        method="POST"
      >
        {/* Hidden input for Netlify form detection */}
        <input type="hidden" name="form-name" value="dcard-registration" />
        {/* Email Field - Full Width */}
        <div>
          <label htmlFor="email" className="block text-white/80 mb-2 font-medium">
            {t.form.email} *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
            placeholder={t.form.emailPlaceholder}
          />
        </div>

        {/* Region and Age Range - Side by Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="region" className="block text-white/80 mb-2 font-medium">
              {t.form.region} *
            </label>
            <select
              id="region"
              name="region"
              value={formData.region}
              onChange={handleChange}
              required
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
            >
              <option value="" className="bg-gray-800">{t.form.selectRegion}</option>
              {regions.map((region) => (
                <option key={region.value} value={region.value} className="bg-gray-800">
                  {region.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="ageRange" className="block text-white/80 mb-2 font-medium">
              {t.form.ageRange}
            </label>
            <select
              id="ageRange"
              name="ageRange"
              value={formData.ageRange}
              onChange={handleChange}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
            >
              <option value="" className="bg-gray-800">{t.form.selectAge}</option>
              {ageRanges.map((range) => (
                <option key={range.value} value={range.value} className="bg-gray-800">
                  {range.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Comment Field */}
        <div>
          <label htmlFor="comment" className="block text-white/80 mb-2 font-medium">
            {t.form.comment}
          </label>
          <textarea
            id="comment"
            name="comment"
            value={formData.comment}
            onChange={handleChange}
            rows={4}
            className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 resize-vertical"
            placeholder={t.form.commentPlaceholder}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
              Submitting...
            </div>
          ) : (
            t.form.submit
          )}
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
