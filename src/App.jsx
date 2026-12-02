import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import JobApplicationModal from './components/JobApplicationModal';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import JobsPage from './pages/JobsPage';
import TeamPage from './pages/TeamPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTargetJob, setModalTargetJob] = useState(null);
  const [modalDefaultService, setModalDefaultService] = useState('Overseas Job Recruitment');

  const navigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenConsultation = (options = {}) => {
    setModalTargetJob(null);
    if (options.service) setModalDefaultService(options.service);
    setModalOpen(true);
  };

  const handleApplyJob = (job) => {
    setModalTargetJob(job);
    setModalOpen(true);
  };

  const handleNavigateContact = (service) => {
    setModalDefaultService(service || 'General Consultation');
    navigate('contact');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onOpenConsultation={handleOpenConsultation}
            onNavigatePage={navigate}
            onApplyJob={handleApplyJob}
          />
        );
      case 'about':
        return <AboutPage onOpenConsultation={handleOpenConsultation} />;
      case 'services':
        return (
          <ServicesPage
            onOpenConsultation={handleOpenConsultation}
            onNavigateContact={handleNavigateContact}
          />
        );
      case 'jobs':
        return (
          <JobsPage
            onApplyJob={handleApplyJob}
            onNavigateContact={handleNavigateContact}
          />
        );
      case 'team':
        return <TeamPage onOpenConsultation={handleOpenConsultation} />;
      case 'contact':
        return <ContactPage />;
      default:
        return (
          <HomePage
            onOpenConsultation={handleOpenConsultation}
            onNavigatePage={navigate}
            onApplyJob={handleApplyJob}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#020b1f] text-slate-800 flex flex-col font-sans selection:bg-[#0088ff] selection:text-white overflow-x-hidden">
      {/* Sticky Dark Navbar with active page indicator */}
      <Navbar
        onOpenConsultation={handleOpenConsultation}
        currentPage={currentPage}
        onNavigatePage={navigate}
      />

      {/* Page Content */}
      <main className="flex-1">
        {renderPage()}
      </main>

      {/* Footer */}
      <Footer onNavigatePage={navigate} />

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Job Application / Consultation Modal — submits via WhatsApp */}
      <JobApplicationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        targetJob={modalTargetJob}
        defaultService={modalDefaultService}
      />
    </div>
  );
}
