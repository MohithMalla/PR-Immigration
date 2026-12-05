import React from 'react';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import CountriesSection from '../components/CountriesSection';
import HomeJobsPreview from '../components/HomeJobsPreview';
import TestimonialsSection from '../components/TestimonialsSection';
import TeamSection from '../components/TeamSection';
import OperationsGallery from '../components/OperationsGallery';
import DirectConsultationSection from '../components/DirectConsultationSection';

export default function HomePage({
  onOpenConsultation,
  onNavigatePage,
  onApplyJob,
  onNavigateServiceCategory,
}) {
  const handleExploreServices = () => {
    if (onNavigatePage) onNavigatePage('services');
  };

  return (
    <div className="w-full">
      {/* 1. Hero Section matching reference */}
      <Hero
        onExploreServices={handleExploreServices}
        onOpenConsultation={onOpenConsultation}
      />

      {/* 2. Who We Are - An Overseas Recruitment Partner You Can Rely On */}
      <AboutSection
        onOpenConsultation={onOpenConsultation}
        onNavigatePage={onNavigatePage}
      />

      {/* 3. Comprehensive Workforce Solutions - Our Core Recruitment Services */}
      <ServicesSection
        onOpenConsultation={onOpenConsultation}
        onNavigatePage={onNavigatePage}
        onNavigateServiceCategory={onNavigateServiceCategory}
      />

      {/* 4. Global Placement Network - Countries We Actively Recruit For */}
      <CountriesSection
        onNavigatePage={onNavigatePage}
        onOpenConsultation={onOpenConsultation}
      />

      {/* 5. Verified Overseas Openings - Latest International Opportunities */}
      <HomeJobsPreview
        onApplyJob={onApplyJob}
        onNavigatePage={onNavigatePage}
      />

      {/* 6. Verified Success Stories - Trusted by Thousands of Placed Professionals */}
      <TestimonialsSection />

      {/* 7. Founder & Our Professional Team */}
      <TeamSection
        onNavigatePage={onNavigatePage}
        onOpenConsultation={onOpenConsultation}
      />

      {/* 8. Field Operations & Milestone Glimpses - Deployment & Operations Gallery */}
      <OperationsGallery
        onOpenConsultation={onOpenConsultation}
      />

      {/* 8. Direct Global Consultation - Ready to Advance Your International Career? */}
      <DirectConsultationSection
        onOpenConsultation={onOpenConsultation}
        onNavigatePage={onNavigatePage}
      />
    </div>
  );
}
