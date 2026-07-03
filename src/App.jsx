import React, { useEffect, useState } from 'react';
import { ProfileProvider } from './contexts/ProfileContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkflowSection from './components/WorkflowSection';
import WhyLBESSection from './components/WhyLBESSection';
import WhoUsesSection from './components/WhoUsesSection';
import FinalCTASection from './components/FinalCTASection';
import ProfileOnboarding from './components/ProfileOnboarding';
import ProfileSuccessTransition from './components/ProfileSuccessTransition';
import Analyze from './components/Analyze';

const GlobalBackground = () => (
  <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-[#05060B]">
    {/* Layer 2: Soft purple radial gradients */}
    <div className="absolute top-0 left-0 w-full h-[800px] bg-[radial-gradient(ellipse_at_top_left,rgba(79,70,229,0.12),transparent_70%)]" />
    <div className="absolute top-1/3 right-0 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.08),transparent_60%)] transform translate-x-1/3" />
    
    {/* Layer 3: Blue ambient glow */}
    <div className="absolute bottom-1/4 left-0 w-[1000px] h-[600px] bg-[radial-gradient(ellipse_at_left,rgba(6,182,212,0.06),transparent_60%)] transform -translate-x-1/4" />
    
    {/* Layer 4: Large blurred light blobs */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] animate-pulse-glow" />

    {/* Layer 5: Subtle grid */}
    <div className="absolute inset-0 bg-grid-pattern opacity-40" />

    {/* Layer 6: Low-opacity noise texture */}
    <div className="absolute inset-0 noise-overlay mix-blend-overlay" />

    {/* Layer 7: Soft vignette */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(5,6,11,0.6)_100%)]" />
  </div>
);

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const handleRouteChange = () => {
      setCurrentPage(window.location.hash.slice(1) || 'home');
    };

    window.addEventListener('hashchange', handleRouteChange);
    handleRouteChange();
    return () => window.removeEventListener('hashchange', handleRouteChange);
  }, []);

  if (currentPage === 'analyze') {
    return (
      <>
        <GlobalBackground />
        <Analyze />
      </>
    );
  }

  return (
    <>
      <GlobalBackground />
      <Navbar />
      <main className="relative z-0">
        <Hero />
        <WorkflowSection />
        <WhyLBESSection />
        <WhoUsesSection />
        <FinalCTASection />
      </main>
    </>
  );
}

function App() {
  return (
    <ProfileProvider>
      <AppContent />
      <ProfileOnboarding />
      <ProfileSuccessTransition />
    </ProfileProvider>
  );
}

export default App;
