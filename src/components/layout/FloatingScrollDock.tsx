'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, MessageSquare, PhoneCall, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { COMPANY_DETAILS } from '@/lib/constants';

interface FloatingScrollDockProps {
  onOpenQuote?: () => void;
}

export function FloatingScrollDock({ onOpenQuote }: FloatingScrollDockProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setIsVisible(scrollY > 300);

      if (docHeight > 0) {
        const progress = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <aside
      aria-label="Floating quick navigation and contact dock"
      className={cn(
        'fixed bottom-5 right-4 sm:right-6 z-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] transform print:hidden',
        isVisible
          ? 'translate-y-0 opacity-100 pointer-events-auto scale-100'
          : 'translate-y-12 opacity-0 pointer-events-none scale-95'
      )}
    >
      <div className="flex items-center gap-2 p-2 bg-ivory-100/95 backdrop-blur-md border border-bronze-400 rounded-sm shadow-[0_12px_32px_rgba(33,28,24,0.18)] hover:border-bronze-500 transition-all">
        {onOpenQuote ? (
          <button
            type="button"
            onClick={onOpenQuote}
            className="flex items-center gap-2 px-4 py-2 rounded-sm bg-bronze-400 text-charcoal-950 font-bold text-xs uppercase tracking-wider shadow-sm hover:bg-bronze-300 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-charcoal-950" />
            <span className="hidden sm:inline">Request Quote</span>
            <span className="sm:hidden">Quote</span>
          </button>
        ) : (
          <Link
            href="/contact"
            className="flex items-center gap-2 px-4 py-2 rounded-sm bg-bronze-400 text-charcoal-950 font-bold text-xs uppercase tracking-wider shadow-sm hover:bg-bronze-300 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-charcoal-950" />
            <span className="hidden sm:inline">Request Quote</span>
            <span className="sm:hidden">Quote</span>
          </Link>
        )}

        <a
          href={`${COMPANY_DETAILS.contact.whatsappUrl}?text=${encodeURIComponent(
            'Hello AfriFitters, I would like to request a carpentry / interior-fitting quotation.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-sm bg-emerald-700 hover:bg-emerald-600 text-white flex items-center justify-center transition-transform hover:scale-105 shadow-sm"
          title={`WhatsApp Desk (${COMPANY_DETAILS.contact.mobileDisplay})`}
          aria-label="Chat with AfriFitters on WhatsApp"
        >
          <MessageSquare className="w-4 h-4" />
        </a>

        <a
          href={`tel:${COMPANY_DETAILS.contact.officeTel}`}
          className="w-9 h-9 rounded-sm bg-white hover:bg-bronze-100 text-bronze-600 hover:text-charcoal-950 border border-ivory-300 flex items-center justify-center transition-transform hover:scale-105 shadow-sm"
          title={`Landline: ${COMPANY_DETAILS.contact.officeDisplay}`}
          aria-label="Call AfriFitters Office"
        >
          <PhoneCall className="w-4 h-4" />
        </a>

        <div className="w-px h-5 bg-ivory-300 mx-0.5" />

        <button
          type="button"
          onClick={scrollToTop}
          className="relative w-9 h-9 rounded-sm bg-white hover:bg-bronze-100 text-charcoal-900 hover:text-bronze-600 flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
          title={`Back to top (${Math.round(scrollProgress)}% scrolled)`}
          aria-label="Scroll back to top"
        >
          <svg
            className="absolute inset-0 w-9 h-9 -rotate-90 pointer-events-none"
            viewBox="0 0 32 32"
          >
            <circle
              cx="16"
              cy="16"
              r="13.5"
              stroke="#EAE3D7"
              strokeWidth="2"
              fill="none"
            />
            <circle
              cx="16"
              cy="16"
              r="13.5"
              stroke="#9E7D4E"
              strokeWidth="2.2"
              fill="none"
              strokeDasharray={85}
              strokeDashoffset={85 - (85 * scrollProgress) / 100}
              className="transition-[stroke-dashoffset] duration-150"
            />
          </svg>
          <ChevronUp className="w-4 h-4 relative z-10" />
        </button>
      </div>
    </aside>
  );
}
