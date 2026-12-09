'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { cn } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'dark' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  isExternal?: boolean;
  withArrow?: boolean;
  magnetic?: boolean;
  icon?: React.ReactNode;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  isExternal,
  withArrow = false,
  magnetic = true,
  icon,
  className,
  ...props
}: ButtonProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!magnetic || typeof window === 'undefined') return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !wrapRef.current) return;

    const el = wrapRef.current;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      xTo(relX * 0.16);
      yTo(relY * 0.18);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [magnetic]);

  const baseStyles =
    'inline-flex items-center justify-center font-bold transition-colors duration-300 rounded-sm select-none focus:outline-none focus:ring-2 focus:ring-bronze-400 focus:ring-offset-2 focus:ring-offset-ivory-100 active:scale-[0.99] cursor-pointer';

  const sizeStyles = {
    sm: 'text-xs uppercase tracking-wider py-2.5 px-4 gap-2',
    md: 'text-xs sm:text-sm uppercase tracking-wider py-3.5 px-6 gap-2.5',
    lg: 'text-xs sm:text-sm uppercase tracking-widest py-4 px-7 gap-2.5 font-extrabold',
  }[size];

  const variantStyles = {
    primary:
      'bg-bronze-400 hover:bg-bronze-300 text-charcoal-950 border border-bronze-500/60 shadow-sm hover:shadow-bronze-glow',
    secondary:
      'bg-white hover:bg-ivory-200 text-charcoal-950 border border-charcoal-950/20 hover:border-bronze-500 shadow-sm',
    dark:
      'bg-charcoal-950 hover:bg-charcoal-850 text-ivory-50 border border-charcoal-950 hover:border-bronze-400 shadow-sm',
    outline:
      'bg-transparent border border-bronze-500/70 hover:bg-bronze-400 text-bronze-700 hover:text-charcoal-950',
    ghost:
      'bg-transparent hover:bg-ivory-200 text-charcoal-900 hover:text-bronze-600',
  }[variant];

  const inner = (
    <span ref={wrapRef} className="inline-flex items-center justify-center gap-2.5">
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {withArrow && (
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
      )}
    </span>
  );

  const combinedClasses = cn(baseStyles, sizeStyles, variantStyles, 'group', className);

  if (href) {
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses}>
        {inner}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {inner}
    </button>
  );
}
