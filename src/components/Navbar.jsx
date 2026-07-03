import React from 'react';
import Button from './Button';
import { useProfile } from '../contexts/ProfileContext';

export default function Navbar() {
  const { openOnboarding } = useProfile();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-[#05060B]/70 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
      <div className="flex items-center gap-2">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 7.5V16.5L12 22L22 16.5V7.5L12 2Z" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 22V12" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 12L2 7.5" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 12L22 7.5" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M16 10.5L12 12.5L8 10.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className="text-xl font-bold tracking-tight text-white">LBES</span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
        <a href="#" className="hover:text-white transition-colors duration-200">Features</a>
        <a href="#" className="hover:text-white transition-colors duration-200">How It Works</a>
        <a href="#" className="hover:text-white transition-colors duration-200">LBES Lab</a>
        <a href="#" className="hover:text-white transition-colors duration-200">Pricing</a>
        <a href="#" className="hover:text-white transition-colors duration-200 flex items-center gap-1">
          Resources
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="text" className="text-sm font-medium hidden sm:block">Log in</Button>
        <Button variant="primary" className="text-sm py-2 px-5 rounded-md" onClick={openOnboarding}>Build My Profile</Button>
      </div>
    </nav>
  );
}
