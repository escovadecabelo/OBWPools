import React from 'react';
import { LandingPage } from '../../features/landing/LandingPage';
import { PrivacyPolicyPage } from '../../features/landing/PrivacyPolicyPage';

export const SiteApp: React.FC = () => {
  const path = typeof window !== 'undefined' ? window.location.pathname : '/';
  if (path === '/privacy' || path === '/privacy/') {
    return <PrivacyPolicyPage />;
  }
  return <LandingPage />;
};

export default SiteApp;
