'use client';

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingScrollDock } from './FloatingScrollDock';
import { QuoteWizard } from '@/components/quote/QuoteWizard';
import { QuoteSuccessModal } from '@/components/quote/QuoteSuccessModal';
import { getCompanyConfig } from '@/data/companyConfig';
import { QuotationEnquiry } from '@/types';

interface QuoteModalContextValue {
  openQuoteModal: (
    service?: string | null,
    specItem?: { id: string; name: string } | null
  ) => void;
}

const QuoteModalContext = createContext<QuoteModalContextValue>({
  openQuoteModal: () => {},
});

export function useQuoteModal() {
  return useContext(QuoteModalContext);
}

export function PageShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const mainRef = useRef<HTMLElement>(null);

  const [wizardOpen, setWizardOpen] = useState(false);
  const [initialService, setInitialService] = useState<string | null>(null);
  const [initialSpec, setInitialSpec] = useState<{ id: string; name: string } | null>(
    null
  );
  const [submittedEnquiry, setSubmittedEnquiry] = useState<QuotationEnquiry | null>(null);
  const [companyConfig] = useState(() => getCompanyConfig());

  const openQuoteModal = (
    service: string | null = null,
    specItem: { id: string; name: string } | null = null
  ) => {
    setInitialService(service);
    setInitialSpec(specItem);
    setWizardOpen(true);
  };

  // Smooth GSAP route entrance transition
  useEffect(() => {
    if (typeof window === 'undefined' || !mainRef.current) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mainRef.current,
        { opacity: 0.88, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, mainRef);

    return () => ctx.revert();
  }, [pathname]);

  return (
    <QuoteModalContext.Provider value={{ openQuoteModal }}>
      <div className="relative min-h-screen bg-ivory-100 text-charcoal-950 flex flex-col">
        <Navbar onOpenQuote={(srv) => openQuoteModal(srv || null, null)} />

        <main ref={mainRef} className="flex-1">
          {children}
        </main>

        <Footer />

        <FloatingScrollDock onOpenQuote={() => openQuoteModal(null, null)} />

        <QuoteWizard
          isOpen={wizardOpen}
          onClose={() => setWizardOpen(false)}
          initialService={initialService}
          initialSpecItem={initialSpec}
          onSuccess={(enquiry) => {
            setWizardOpen(false);
            setSubmittedEnquiry(enquiry);
          }}
        />

        <QuoteSuccessModal
          enquiry={submittedEnquiry}
          companyConfig={companyConfig}
          onClose={() => setSubmittedEnquiry(null)}
          onOpenAdmin={() => setSubmittedEnquiry(null)}
        />
      </div>
    </QuoteModalContext.Provider>
  );
}
