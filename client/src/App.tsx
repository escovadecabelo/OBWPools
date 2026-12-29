import { lazy, Suspense, useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { isPortalPath } from './lib/leadGuard';

const SiteApp = lazy(() => import('./apps/site/SiteApp'));
const PortalApp = lazy(() => import('./apps/portal/PortalApp'));

function resolveInitialMode(): 'landing' | 'app' {
  if (import.meta.env.VITE_APP_TARGET === 'portal' || Capacitor.isNativePlatform()) {
    return 'app';
  }
  return isPortalPath(window.location.pathname) ? 'app' : 'landing';
}

export function App() {
  const [viewMode, setViewMode] = useState<'landing' | 'app'>(resolveInitialMode);

  useEffect(() => {
    if (import.meta.env.VITE_APP_TARGET === 'portal' || Capacitor.isNativePlatform()) {
      return;
    }
    const onPopState = () => {
      setViewMode(isPortalPath(window.location.pathname) ? 'app' : 'landing');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: '#050b14' }} />}>
      {viewMode === 'landing' ? <SiteApp /> : <PortalApp />}
    </Suspense>
  );
}

export default App;
