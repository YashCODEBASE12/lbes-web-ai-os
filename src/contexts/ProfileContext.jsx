import React, { createContext, useContext, useState } from 'react';

const ProfileContext = createContext();

export const ProfileProvider = ({ children }) => {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('lbes_trading_profile');
    return saved ? JSON.parse(saved) : null;
  });
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [successTransitionProfile, setSuccessTransitionProfile] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [tempProfile, setTempProfile] = useState({ traderType: null });

  const openOnboarding = () => {
    setIsOnboardingOpen(true);
    setCurrentStep(1);
    setTempProfile({ traderType: null });
  };

  const closeOnboarding = () => setIsOnboardingOpen(false);

  const updateTempProfile = (updates) => {
    setTempProfile((prev) => ({ ...prev, ...updates }));
  };

  const resetOnboarding = () => {
    setIsOnboardingOpen(false);
    setCurrentStep(1);
    setTempProfile({ traderType: null });
  };

  const saveProfile = (profileData, options = {}) => {
    const fullProfile = {
      ...tempProfile,
      ...profileData,
      createdAt: profile?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setProfile(fullProfile);
    localStorage.setItem('lbes_trading_profile', JSON.stringify(fullProfile));
    resetOnboarding();

    if (options.showSuccessTransition) {
      setSuccessTransitionProfile(fullProfile);
    }

    return fullProfile;
  };

  const clearProfile = () => {
    setProfile(null);
    localStorage.removeItem('lbes_trading_profile');
  };

  const finishSuccessTransition = () => {
    setSuccessTransitionProfile(null);
    window.location.hash = 'analyze';
  };

  return (
    <ProfileContext.Provider
      value={{
        profile,
        successTransitionProfile,
        isOnboardingOpen,
        currentStep,
        tempProfile,
        openOnboarding,
        closeOnboarding,
        updateTempProfile,
        saveProfile,
        clearProfile,
        finishSuccessTransition,
        setCurrentStep,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within ProfileProvider');
  }
  return context;
};
