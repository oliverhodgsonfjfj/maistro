'use client';

import { useState, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';
import { SupportButton } from '@/components/layout/SupportButton';
import { TourOverlay } from '@/components/tour/TourOverlay';
import { TourHelpButton } from '@/components/tour/TourHelpButton';

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/post-creator': 'Post Creator',
  '/network-builder': 'Network Builder',
  '/mailshot': 'Mailshot',
  '/engagement': 'Engagement',
  '/pod': 'Pod',
  '/community': 'Community',
  '/earn': 'Earn',
};

export default function ShellLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const baseRoute = '/' + (pathname.split('/')[1] || 'dashboard');
  const title = pageTitles[baseRoute] || 'mAIstro';

  const [showTour, setShowTour] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('maistro_tour_complete')) {
      setShowTour(true);
    }
  }, []);

  const handleTourComplete = useCallback(() => {
    setShowTour(false);
  }, []);

  const handleTourSkip = useCallback(() => {
    setShowTour(false);
  }, []);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="ml-[220px] flex flex-1 flex-col">
        <TopBar title={title} />
        <main className="flex-1 p-6">{children}</main>
      </div>
      <SupportButton />
      {showTour && (
        <TourOverlay onComplete={handleTourComplete} onSkip={handleTourSkip} />
      )}
      {!showTour && <TourHelpButton />}
    </div>
  );
}
