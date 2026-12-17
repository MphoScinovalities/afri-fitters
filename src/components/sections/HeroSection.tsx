'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Hammer,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useQuoteModal } from '@/components/layout/PageShell';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type HeroTransitionStyle =
  | 'vertical-louvers'
  | 'diagonal-polygon'
  | 'center-french-doors'
  | 'architectural-iris'
  | 'bronze-blade-sweep'
  | 'rising-elevation'
  | 'horizontal-venetian'
  | 'horizon-curtain';

interface CleanHeroSlide {
  id: string;
  code: string;
  division: string;
  dynamicHeadline: string;
  title: string;
  materials: string;
  image: string;
  alt: string;
  transitionStyle: HeroTransitionStyle;
  transitionLabel: string;
  panOrigin: { xPercent: number; yPercent: number };
}

/**
 * 8 Pure Architectural Joinery Slides — Each paired with its own unique Cinematic GSAP Transition!
 * STRICT INVARIANT: ZERO WRITING OVERLAID ON ANY PICTURE.
 */
const CLEAN_HERO_SLIDES: CleanHeroSlide[] = [
  {
    id: 'curved-stone-reception',
    code: 'CAT-040',
    division: 'Reception & Commercial Interiors',
    dynamicHeadline: 'For Corporate Receptions.',
    title: 'Sculpted Curved Quartz & Fluted Oak Reception Counter',
    materials: 'Veined Engineered Quartz • Solid Fluted Oak • Acoustic Wall Battens',
    image: '/images/hero/hero-curved-reception.webp',
    alt: 'Custom curved veined quartz and fluted oak reception counter in a corporate lobby',
    transitionStyle: 'vertical-louvers',
    transitionLabel: '5-Blade Timber Louver Shutter',
    panOrigin: { xPercent: -2.8, yPercent: -1.6 },
  },
  {
    id: 'illuminated-island-bar',
    code: 'CAT-054',
    division: 'Specialised Illuminated Fittings',
    dynamicHeadline: 'For Illuminated Lounge Bars.',
    title: 'Under-Lit Geometric Bar Counter & Perforated Feature Screen',
    materials: 'CNC Geometric Fascia • Concealed Linear LED • Solid Surface Countertop',
    image: '/images/hero/hero-illuminated-island.webp',
    alt: 'Illuminated geometric bar island counter with warm concealed LED strip lighting',
    transitionStyle: 'diagonal-polygon',
    transitionLabel: 'Diagonal Architectural Wipe',
    panOrigin: { xPercent: 2.6, yPercent: 2.2 },
  },
  {
    id: 'hospitality-dining-joinery',
    code: 'CAT-050',
    division: 'Hospitality Environments',
    dynamicHeadline: 'For Hospitality Dining Rooms.',
    title: 'Curved Leather Banquettes, Ceiling Lattice & Timber Wall Panelling',
    materials: 'Hardwood Wall Battens • Overhead Timber Grid • Contract Booth Upholstery',
    image: '/images/hero/hero-hospitality-dining.webp',
    alt: 'Hospitality dining room featuring curved leather banquettes and overhead timber ceiling lattice',
    transitionStyle: 'center-french-doors',
    transitionLabel: 'Center-Split Cabinet Aperture',
    panOrigin: { xPercent: -3.0, yPercent: 1.5 },
  },
  {
    id: 'luxury-walnut-kitchen',
    code: 'CAT-010',
    division: 'Residential Custom Carpentry',
    dynamicHeadline: 'For Luxury Home Kitchens.',
    title: 'Walnut, Frosted Glass & Waterfall Quartz Designer Kitchen',
    materials: 'Warm Walnut Framing • Waterfall White Quartz • Floating Hardwood Shelves',
    image: '/images/hero/hero-luxury-kitchen.webp',
    alt: 'Contemporary designer kitchen with walnut cabinetry, frosted glass upper doors, and waterfall quartz peninsula',
    transitionStyle: 'architectural-iris',
    transitionLabel: 'Framing Iris Focus Expand',
    panOrigin: { xPercent: 2.4, yPercent: -1.8 },
  },
  {
    id: 'charcoal-lobby-joinery',
    code: 'CAT-077',
    division: 'Commercial Reception Suites',
    dynamicHeadline: 'For Executive Office Lobbies.',
    title: 'Matte-Charcoal Waterfall Desk & Full-Wall Structural Timber Joinery',
    materials: 'Mitered Matte Anthracite Counter • Structural Timber Wall Cabinetry',
    image: '/images/hero/hero-charcoal-timber-lobby.webp',
    alt: 'Matte charcoal waterfall reception desk paired with floor-to-ceiling timber wall cabinetry',
    transitionStyle: 'bronze-blade-sweep',
    transitionLabel: 'Champagne-Bronze Blade Sweep',
    panOrigin: { xPercent: -2.6, yPercent: -1.4 },
  },
  {
    id: 'coffered-pos-counter',
    code: 'CAT-072',
    division: 'Commercial Shopfitting',
    dynamicHeadline: 'For Flagship Shopfitting.',
    title: 'Multi-Tone Hardwood Slat Counter & 3D Coffered Timber Bulkhead',
    materials: 'Stained Multi-Tone Hardwood Strips • Geometric Ceiling Grid • Dark Stone Top',
    image: '/images/hero/hero-coffered-restaurant-pos.webp',
    alt: 'Commercial restaurant service counter built from horizontal multi-tone hardwood slats beneath a coffered ceiling',
    transitionStyle: 'rising-elevation',
    transitionLabel: 'Floor-to-Ceiling Elevation Wipe',
    panOrigin: { xPercent: 2.2, yPercent: -2.6 },
  },
  {
    id: 'concourse-vitrine-counter',
    code: 'CAT-078',
    division: 'Shopping Centre Installations',
    dynamicHeadline: 'For Retail & Mall Concourses.',
    title: 'High-Gloss Slatted Concourse Counter & Curved Glass Display Vitrine',
    materials: 'High-Gloss Black Horizontal Slats • Chrome Reveal Strips • Glass Showcase',
    image: '/images/hero/hero-cinema-pastry-bar.webp',
    alt: 'Shopping centre concourse cafe counter with gloss black slats and curved glass display case',
    transitionStyle: 'horizontal-venetian',
    transitionLabel: '4-Slat Horizontal Venetian Shutter',
    panOrigin: { xPercent: 3.0, yPercent: 1.4 },
  },
  {
    id: 'bolstered-curved-desk',
    code: 'CAT-079',
    division: 'Bespoke Front-Desk Architecture',
    dynamicHeadline: 'For Sculpted Front Desks.',
    title: 'Curved Triple-Bolster Upholstered Access Reception Station',
    materials: 'Tight-Radius Curved Subframe • Upholstered Bolsters • Solid White Worktop',
    image: '/images/hero/hero-bolstered-teal-desk.webp',
    alt: 'Custom curved reception desk featuring three horizontal upholstered bolsters and white worktop',
    transitionStyle: 'horizon-curtain',
    transitionLabel: 'Top-Down Horizon Curtain Settle',
    panOrigin: { xPercent: -2.2, yPercent: 2.0 },
  },
];

const SLIDE_DURATION_SEC = 4.4;

/**
 * HERO SECTION WITH 8 DISTINCT CINEMATIC GSAP TRANSITIONS + 8 LAYERED GSAP MOTION SYSTEMS:
 * 1. 5-Blade Vertical Timber Louver Shutter Choreography (Mount, Replay & Slide 01)
 * 2. Diagonal Architectural Polygon Wipe + Crane Pan (Slide 02)
 * 3. Center-Split Cabinet Door Aperture + Lateral Tracking Shot (Slide 03)
 * 4. Architectural Framing Iris Expand + Focus Contrast Pull (Slide 04)
 * 5. Champagne-Bronze Light Blade Sweep + Depth Recede (Slide 05)
 * 6. Floor-to-Ceiling Rising Elevation Wipe + Ceiling Tilt (Slide 06)
 * 7. 4-Panel Horizontal Venetian Slat Shutter Choreography (Slide 07)
 * 8. Top-Down Horizon Curtain Settle + Continuous Dolly-Pan, 3D Masked Word Roll,
 *    SVG Drafting Corner Reticle Draw, Cursor-Reactive 3D Tilt Stage, Dual Timeline Bars,
 *    and ScrollTrigger Multi-Plane Hero Parallax!
 *
 * STRICT INVARIANT: ZERO WRITING OVERLAID ON ANY PICTURE!
 */
export function HeroSection() {
  const { openQuoteModal } = useQuoteModal();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const tiltCardRef = useRef<HTMLDivElement>(null);
  const ambientOrbRef = useRef<HTMLDivElement>(null);

  // Transient Cinematic Shutter Layers (sit only during transition, vanish completely to leave 100% pure photo)
  const verticalLouversRef = useRef<HTMLDivElement>(null);
  const horizontalVenetiansRef = useRef<HTMLDivElement>(null);
  const bronzeSweepBladeRef = useRef<HTMLDivElement>(null);

  const dynamicWordsWrapRef = useRef<HTMLSpanElement>(null);
  const dynamicRuleRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  const slideWrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const thumbProgressRefs = useRef<(HTMLDivElement | null)[]>([]);

  const prevIndexRef = useRef<number>(0);
  const isInitialMountRef = useRef<boolean>(true);
  const progressTweenRef = useRef<gsap.core.Tween | null>(null);
  const thumbTweenRef = useRef<gsap.core.Tween | null>(null);
  const transitionTlRef = useRef<gsap.core.Timeline | null>(null);

  const activeSlide = CLEAN_HERO_SLIDES[activeIndex];

  // Replayable Full Opening Cinema Choreography (5-Blade Vertical Louvers + 3D Masked Words + SVG Corner Draw)
  const playOpeningSequence = useCallback(() => {
    if (typeof window === 'undefined' || !sectionRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const louvers = verticalLouversRef.current?.querySelectorAll('.gsap-v-louver');
    const openingTl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    if (verticalLouversRef.current && louvers && louvers.length > 0) {
      gsap.set(verticalLouversRef.current, { autoAlpha: 1 });
      gsap.set(louvers, { scaleY: 1 });
      openingTl.to(louvers, {
        scaleY: 0,
        transformOrigin: (i: number) => (i % 2 === 0 ? 'top center' : 'bottom center'),
        duration: 1.05,
        stagger: 0.075,
        ease: 'expo.inOut',
        onComplete: () => {
          if (verticalLouversRef.current) {
            gsap.set(verticalLouversRef.current, { autoAlpha: 0 });
          }
        },
      });
    }

    openingTl
      .fromTo(
        '.gsap-corner-reticle',
        { strokeDasharray: 64, strokeDashoffset: 64, opacity: 0 },
        { strokeDashoffset: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: 'power3.out' },
        0.18
      )
      .fromTo(
        '.gsap-hero-kicker',
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.65 },
        0.14
      )
      .fromTo(
        '.gsap-hero-static-word',
        { yPercent: 120, rotateZ: 2.4, opacity: 0 },
        {
          yPercent: 0,
          rotateZ: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.065,
          ease: 'expo.out',
        },
        0.2
      )
      .fromTo(
        '.gsap-hero-stagger-block',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.09, ease: 'power3.out' },
        0.44
      );
  }, []);

  // 1. Mount Setup + Opening Cinema + ScrollTrigger Multi-Plane Hero Parallax
  useEffect(() => {
    if (typeof window === 'undefined' || !sectionRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (slideWrapRefs.current[0]) {
      gsap.set(slideWrapRefs.current[0], {
        zIndex: 20,
        opacity: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
      });
    }
    for (let i = 1; i < CLEAN_HERO_SLIDES.length; i++) {
      if (slideWrapRefs.current[i]) {
        gsap.set(slideWrapRefs.current[i], {
          zIndex: 1,
          opacity: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
        });
      }
    }

    if (horizontalVenetiansRef.current) {
      gsap.set(horizontalVenetiansRef.current, { autoAlpha: 0 });
    }
    if (bronzeSweepBladeRef.current) {
      gsap.set(bronzeSweepBladeRef.current, { autoAlpha: 0, xPercent: -105 });
    }

    if (prefersReducedMotion) {
      if (verticalLouversRef.current) gsap.set(verticalLouversRef.current, { autoAlpha: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      playOpeningSequence();

      // ScrollTrigger Multi-Plane Hero Exit Parallax
      gsap.to(rightColRef.current, {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.65,
        },
      });

      gsap.to(leftColRef.current, {
        yPercent: -4,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.65,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [playOpeningSequence]);

  // 2. Cursor-Reactive 3D Architectural Perspective Stage & Floating Ambient Light Orb
  useEffect(() => {
    if (typeof window === 'undefined' || !sectionRef.current || !tiltCardRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    const card = tiltCardRef.current;
    const orb = ambientOrbRef.current;

    gsap.set(card, { transformPerspective: 1400, transformStyle: 'preserve-3d' });

    const rX = gsap.quickTo(card, 'rotationX', { duration: 0.65, ease: 'power3.out' });
    const rY = gsap.quickTo(card, 'rotationY', { duration: 0.65, ease: 'power3.out' });
    const orbX = orb ? gsap.quickTo(orb, 'x', { duration: 1.1, ease: 'power2.out' }) : null;
    const orbY = orb ? gsap.quickTo(orb, 'y', { duration: 1.1, ease: 'power2.out' }) : null;

    const handleMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      const rect = section.getBoundingClientRect();
      const normX = (e.clientX - rect.left) / rect.width - 0.5;
      const normY = (e.clientY - rect.top) / rect.height - 0.5;
      rY(normX * 4.4);
      rX(-normY * 3.6);
      if (orbX && orbY) {
        orbX(normX * 150);
        orbY(normY * 95);
      }
    };

    const handleLeave = () => {
      rX(0);
      rY(0);
      if (orbX && orbY) {
        orbX(0);
        orbY(0);
      }
    };

    section.addEventListener('mousemove', handleMove);
    section.addEventListener('mouseleave', handleLeave);
    return () => {
      section.removeEventListener('mousemove', handleMove);
      section.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  // 3. Execute the 8 Distinct Cinematic GSAP Transitions + Continuous Camera Dolly-Pan + Synced Word Roll
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const incomingSlide = CLEAN_HERO_SLIDES[activeIndex];
    const incomingWrap = slideWrapRefs.current[activeIndex];
    const incomingImg = imgRefs.current[activeIndex];
    const prevIdx = prevIndexRef.current;
    const outgoingWrap = slideWrapRefs.current[prevIdx];
    const outgoingImg = imgRefs.current[prevIdx];

    if (transitionTlRef.current) {
      transitionTlRef.current.kill();
    }

    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      if (!prefersReducedMotion && incomingImg) {
        gsap.fromTo(
          incomingImg,
          {
            scale: 1.16,
            xPercent: incomingSlide.panOrigin.xPercent,
            yPercent: incomingSlide.panOrigin.yPercent,
          },
          {
            scale: 1.02,
            xPercent: 0,
            yPercent: 0,
            duration: SLIDE_DURATION_SEC + 0.8,
            ease: 'sine.out',
          }
        );
      }
    } else if (prevIdx !== activeIndex && incomingWrap && incomingImg) {
      // Reset transient shutter overlays cleanly before starting new transition
      if (verticalLouversRef.current) gsap.set(verticalLouversRef.current, { autoAlpha: 0 });
      if (horizontalVenetiansRef.current) gsap.set(horizontalVenetiansRef.current, { autoAlpha: 0 });
      if (bronzeSweepBladeRef.current) gsap.set(bronzeSweepBladeRef.current, { autoAlpha: 0 });

      slideWrapRefs.current.forEach((el, idx) => {
        if (!el) return;
        if (idx !== activeIndex && idx !== prevIdx) {
          gsap.killTweensOf(el);
          gsap.set(el, { zIndex: 1, opacity: 0 });
        }
      });

      if (prefersReducedMotion) {
        if (outgoingWrap) gsap.set(outgoingWrap, { zIndex: 1, opacity: 0 });
        gsap.set(incomingWrap, {
          zIndex: 20,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
        });
      } else {
        gsap.killTweensOf(incomingWrap);
        gsap.killTweensOf(incomingImg);

        if (outgoingWrap) {
          gsap.killTweensOf(outgoingWrap);
          gsap.set(outgoingWrap, {
            zIndex: 10,
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
          });
        }
        if (outgoingImg) {
          gsap.to(outgoingImg, {
            scale: 0.96,
            duration: 1.05,
            ease: 'power3.inOut',
          });
        }

        const tl = gsap.timeline({
          onComplete: () => {
            if (outgoingWrap && prevIdx !== activeIndex) {
              gsap.set(outgoingWrap, { zIndex: 1, opacity: 0 });
            }
          },
        });
        transitionTlRef.current = tl;

        switch (incomingSlide.transitionStyle) {
          // CINEMATIC TRANSITION #1: 5-Blade Vertical Timber Louver Shutter Close & Part
          case 'vertical-louvers': {
            const louvers = verticalLouversRef.current?.querySelectorAll('.gsap-v-louver');
            if (verticalLouversRef.current && louvers && louvers.length > 0) {
              gsap.set(verticalLouversRef.current, { autoAlpha: 1 });
              gsap.set(louvers, { scaleY: 0 });
              tl.to(louvers, {
                scaleY: 1,
                transformOrigin: (i: number) => (i % 2 === 0 ? 'bottom center' : 'top center'),
                duration: 0.44,
                stagger: 0.045,
                ease: 'power3.in',
              })
                .add(() => {
                  gsap.set(incomingWrap, {
                    zIndex: 20,
                    opacity: 1,
                    clipPath: 'inset(0% 0% 0% 0%)',
                  });
                })
                .to(louvers, {
                  scaleY: 0,
                  transformOrigin: (i: number) => (i % 2 === 0 ? 'top center' : 'bottom center'),
                  duration: 0.62,
                  stagger: 0.055,
                  ease: 'expo.out',
                })
                .set(verticalLouversRef.current, { autoAlpha: 0 });
            }
            break;
          }

          // CINEMATIC TRANSITION #2: Diagonal Architectural Polygon Wipe
          case 'diagonal-polygon': {
            gsap.set(incomingWrap, {
              zIndex: 20,
              opacity: 1,
              clipPath: 'polygon(0% 0%, 0% 0%, -25% 100%, -25% 100%)',
            });
            tl.to(incomingWrap, {
              clipPath: 'polygon(0% 0%, 130% 0%, 100% 100%, 0% 100%)',
              duration: 1.08,
              ease: 'expo.inOut',
            });
            break;
          }

          // CINEMATIC TRANSITION #3: Center-Split Cabinet Door Aperture
          case 'center-french-doors': {
            gsap.set(incomingWrap, {
              zIndex: 20,
              opacity: 1,
              clipPath: 'inset(0% 50% 0% 50%)',
            });
            tl.to(incomingWrap, {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.05,
              ease: 'expo.inOut',
            });
            break;
          }

          // CINEMATIC TRANSITION #4: Architectural Framing Iris Expand + Focus Contrast Pull
          case 'architectural-iris': {
            gsap.set(incomingWrap, {
              zIndex: 20,
              opacity: 1,
              clipPath: 'inset(26% 30% 26% 30%)',
            });
            gsap.set(incomingImg, { filter: 'contrast(1.14) brightness(0.88)' });
            tl.to(incomingWrap, {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.08,
              ease: 'expo.inOut',
            }).to(
              incomingImg,
              {
                filter: 'contrast(1) brightness(1)',
                duration: 1.1,
                ease: 'power2.out',
              },
              0
            );
            break;
          }

          // CINEMATIC TRANSITION #5: Champagne-Bronze Light Blade Sweep
          case 'bronze-blade-sweep': {
            gsap.set(incomingWrap, {
              zIndex: 20,
              opacity: 1,
              clipPath: 'inset(0% 100% 0% 0%)',
            });
            if (bronzeSweepBladeRef.current) {
              gsap.set(bronzeSweepBladeRef.current, { autoAlpha: 1, xPercent: -105 });
              tl.to(
                bronzeSweepBladeRef.current,
                {
                  xPercent: 420,
                  duration: 1.05,
                  ease: 'expo.inOut',
                  onComplete: () => {
                    if (bronzeSweepBladeRef.current) {
                      gsap.set(bronzeSweepBladeRef.current, { autoAlpha: 0 });
                    }
                  },
                },
                0
              );
            }
            tl.to(
              incomingWrap,
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: 1.05,
                ease: 'expo.inOut',
              },
              0.04
            );
            break;
          }

          // CINEMATIC TRANSITION #6: Floor-to-Ceiling Rising Elevation Wipe
          case 'rising-elevation': {
            gsap.set(incomingWrap, {
              zIndex: 20,
              opacity: 1,
              clipPath: 'inset(100% 0% 0% 0%)',
            });
            tl.to(incomingWrap, {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.06,
              ease: 'expo.inOut',
            });
            break;
          }

          // CINEMATIC TRANSITION #7: 4-Slat Horizontal Venetian Shutter Choreography
          case 'horizontal-venetian': {
            const slats = horizontalVenetiansRef.current?.querySelectorAll('.gsap-h-slat');
            if (horizontalVenetiansRef.current && slats && slats.length > 0) {
              gsap.set(horizontalVenetiansRef.current, { autoAlpha: 1 });
              gsap.set(slats, { scaleX: 0 });
              tl.to(slats, {
                scaleX: 1,
                transformOrigin: (i: number) => (i % 2 === 0 ? 'left center' : 'right center'),
                duration: 0.42,
                stagger: 0.045,
                ease: 'power3.in',
              })
                .add(() => {
                  gsap.set(incomingWrap, {
                    zIndex: 20,
                    opacity: 1,
                    clipPath: 'inset(0% 0% 0% 0%)',
                  });
                })
                .to(slats, {
                  scaleX: 0,
                  transformOrigin: (i: number) => (i % 2 === 0 ? 'right center' : 'left center'),
                  duration: 0.6,
                  stagger: 0.055,
                  ease: 'expo.out',
                })
                .set(horizontalVenetiansRef.current, { autoAlpha: 0 });
            }
            break;
          }

          // CINEMATIC TRANSITION #8: Top-Down Horizon Curtain Settle
          case 'horizon-curtain': {
            gsap.set(incomingWrap, {
              zIndex: 20,
              opacity: 1,
              clipPath: 'inset(0% 0% 100% 0%)',
            });
            tl.to(incomingWrap, {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.06,
              ease: 'expo.inOut',
            });
            break;
          }
        }

        // Continuous Camera Dolly-Pan & Ken-Burns Lens Motion across the slide duration
        gsap.fromTo(
          incomingImg,
          {
            scale: 1.16,
            xPercent: incomingSlide.panOrigin.xPercent,
            yPercent: incomingSlide.panOrigin.yPercent,
          },
          {
            scale: 1.02,
            xPercent: 0,
            yPercent: 0,
            duration: SLIDE_DURATION_SEC + 0.9,
            ease: 'sine.out',
          }
        );

        // Pulse SVG corner drafting reticles on every slide transition
        gsap.fromTo(
          '.gsap-corner-reticle',
          { opacity: 0.3 },
          { opacity: 1, duration: 0.65, ease: 'power2.out' }
        );
      }
    }

    prevIndexRef.current = activeIndex;

    // Synchronized 3D Masked Word-by-Word Dynamic Headline Roll & Bronze Underline Sweep
    if (!prefersReducedMotion && dynamicWordsWrapRef.current) {
      const words = dynamicWordsWrapRef.current.querySelectorAll('.gsap-dynamic-word');
      gsap.killTweensOf(words);
      gsap.fromTo(
        words,
        { yPercent: 118, rotateX: -38, opacity: 0 },
        {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.06,
          ease: 'expo.out',
        }
      );
    }

    if (!prefersReducedMotion && dynamicRuleRef.current) {
      gsap.killTweensOf(dynamicRuleRef.current);
      gsap.fromTo(
        dynamicRuleRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.85, ease: 'expo.out', delay: 0.08 }
      );
    }

    // Metadata Caption Block Glide below the picture
    if (!prefersReducedMotion && metaRef.current) {
      gsap.killTweensOf(metaRef.current);
      gsap.fromTo(
        metaRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }
      );
    }

    // Dual Live GSAP Progress Timelines (Main Master Progress Bar + Active Thumbnail Bottom Fill)
    if (progressTweenRef.current) progressTweenRef.current.kill();
    if (thumbTweenRef.current) thumbTweenRef.current.kill();

    thumbProgressRefs.current.forEach((bar, idx) => {
      if (!bar) return;
      gsap.set(bar, { scaleX: idx === activeIndex && isPaused ? 1 : 0 });
    });

    if (progressRef.current) {
      gsap.set(progressRef.current, { scaleX: 0 });
      if (!isPaused) {
        const activeThumbBar = thumbProgressRefs.current[activeIndex];
        if (activeThumbBar) {
          thumbTweenRef.current = gsap.to(activeThumbBar, {
            scaleX: 1,
            duration: SLIDE_DURATION_SEC,
            ease: 'none',
          });
        }

        progressTweenRef.current = gsap.to(progressRef.current, {
          scaleX: 1,
          duration: SLIDE_DURATION_SEC,
          ease: 'none',
          onComplete: () => {
            setActiveIndex((prev) => (prev + 1) % CLEAN_HERO_SLIDES.length);
          },
        });
      }
    }

    return () => {
      if (progressTweenRef.current) progressTweenRef.current.kill();
      if (thumbTweenRef.current) thumbTweenRef.current.kill();
    };
  }, [activeIndex, isPaused]);

  const goToSlide = useCallback((nextIdx: number) => {
    setActiveIndex(nextIdx);
  }, []);

  const handlePrev = () => {
    goToSlide((activeIndex - 1 + CLEAN_HERO_SLIDES.length) % CLEAN_HERO_SLIDES.length);
  };

  const handleNext = () => {
    goToSlide((activeIndex + 1) % CLEAN_HERO_SLIDES.length);
  };

  const dynamicWords = activeSlide.dynamicHeadline.split(' ');

  return (
    <section
      ref={sectionRef}
      aria-label="AfriFitters Architectural Joinery & Interior Fitting Introduction"
      className="relative bg-ivory-100 border-b border-ivory-300 architectural-grid-bg pt-8 sm:pt-11 lg:pt-14 pb-12 sm:pb-16 overflow-hidden"
    >
      {/* Cursor-Reactive Ambient Champagne Light Parallax */}
      <div
        ref={ambientOrbRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[8%] w-[540px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(197,168,128,0.24)_0%,rgba(197,168,128,0)_70%)] blur-2xl will-change-transform"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-11 items-center">
          {/* LEFT 5 COLUMNS: Staggered Editorial Copy & Slide-Synced 3D Word Roll (Outside the Picture!) */}
          <div ref={leftColRef} className="lg:col-span-5 space-y-6 will-change-transform">
            <div className="gsap-hero-kicker inline-flex items-center gap-2.5 px-3 py-1.5 rounded-sm bg-bronze-100 border border-bronze-400">
              <span className="w-2 h-2 rounded-full bg-bronze-600 animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] font-bold text-bronze-700">
                AfriSMME Hub Specialist Division
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[3.45rem] leading-[1.07] font-display font-bold text-charcoal-950 tracking-tight">
              <span className="block overflow-hidden pb-1">
                <span className="gsap-hero-static-word inline-block mr-3 will-change-transform">
                  Precision
                </span>
                <span className="gsap-hero-static-word inline-block will-change-transform">
                  Carpentry,
                </span>
              </span>

              <span className="block overflow-hidden pb-1">
                <span className="gsap-hero-static-word inline-block mr-3 will-change-transform">
                  Custom
                </span>
                <span className="gsap-hero-static-word inline-block will-change-transform">
                  Cabinetry
                </span>
              </span>

              {/* Dynamic Slide-Synced GSAP 3D Word Roll Line */}
              <span className="block pt-0.5 min-h-[1.24em]">
                <span
                  ref={dynamicWordsWrapRef}
                  className="inline-flex flex-wrap gap-x-2.5 overflow-hidden pb-1 italic font-semibold text-bronze-600"
                >
                  {dynamicWords.map((word, wIdx) => (
                    <span
                      key={`${activeSlide.id}-${wIdx}`}
                      className="gsap-dynamic-word inline-block will-change-transform"
                    >
                      {word}
                    </span>
                  ))}
                </span>
                <span
                  ref={dynamicRuleRef}
                  aria-hidden="true"
                  className="block h-[2px] w-40 bg-gradient-to-r from-bronze-600 via-bronze-400 to-transparent origin-left mt-1 will-change-transform"
                />
              </span>
            </h1>

            <p className="gsap-hero-stagger-block text-base sm:text-lg text-charcoal-700 leading-relaxed max-w-xl">
              AfriFitters designs, fabricates, and installs bespoke reception desks, commercial shopfitting, hospitality bars, restaurant banquettes, and custom residential cabinetry across Johannesburg, Pretoria, and South Africa.
            </p>

            {/* Primary & Secondary Magnetic GSAP CTAs */}
            <div className="gsap-hero-stagger-block flex flex-wrap items-center gap-3.5 pt-1">
              <Button
                variant="primary"
                size="lg"
                withArrow
                onClick={() => openQuoteModal(null, null)}
              >
                Request a Quote
              </Button>

              <Button variant="secondary" size="lg" href="/services">
                Explore Our Services
              </Button>
            </div>

            {/* Operational Credentials */}
            <div className="gsap-hero-stagger-block pt-4 border-t border-ivory-300 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-medium text-charcoal-800">
              <div className="flex items-center gap-2">
                <Hammer className="w-4 h-4 text-bronze-600 shrink-0" />
                <span>Lyndhurst Workshop Pre-Assembled</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Phased Commercial &amp; Home Fitting</span>
              </div>
            </div>
          </div>

          {/* RIGHT 7 COLUMNS: 3D Perspective Architectural Cinema Stage — ZERO WRITING ON PICTURES! */}
          <div ref={rightColRef} className="lg:col-span-7 will-change-transform">
            <div
              ref={tiltCardRef}
              className="relative bg-white p-3 sm:p-4 border border-ivory-300 rounded-sm shadow-[0_22px_50px_-14px_rgba(33,28,24,0.16)] will-change-transform"
            >
              {/* Animated SVG Architectural Drafting Corner Reticles (On Outer White Mat — Never on Photo!) */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute top-1 left-1 w-5 h-5 text-bronze-500"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M2 16V2H16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="gsap-corner-reticle"
                />
              </svg>
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute top-1 right-1 w-5 h-5 text-bronze-500"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M8 2H22V16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="gsap-corner-reticle"
                />
              </svg>
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 left-1 w-5 h-5 text-bronze-500"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M2 8V22H16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="gsap-corner-reticle"
                />
              </svg>
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 right-1 w-5 h-5 text-bronze-500"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M22 8V22H8"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="gsap-corner-reticle"
                />
              </svg>

              {/* PURE PHOTOGRAPH CINEMA STAGE — ZERO WRITING, ZERO BADGES, ZERO SCRIMS ON PICTURES */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal-950 rounded-sm">
                {CLEAN_HERO_SLIDES.map((slide, idx) => (
                  <div
                    key={slide.id}
                    ref={(el) => {
                      slideWrapRefs.current[idx] = el;
                    }}
                    aria-hidden={idx !== activeIndex}
                    className="absolute inset-0 overflow-hidden will-change-[clip-path,opacity]"
                    style={{
                      opacity: idx === 0 ? 1 : 0,
                      zIndex: idx === 0 ? 20 : 1,
                    }}
                  >
                    <img
                      ref={(el) => {
                        imgRefs.current[idx] = el;
                      }}
                      src={slide.image}
                      alt={slide.alt}
                      loading={idx < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="w-full h-full object-cover object-center will-change-transform"
                    />
                  </div>
                ))}

                {/* Transient Shutter Layer A: 5-Blade Vertical Timber Louvers */}
                <div
                  ref={verticalLouversRef}
                  aria-hidden="true"
                  className="absolute inset-0 z-30 grid grid-cols-5 pointer-events-none"
                >
                  {[0, 1, 2, 3, 4].map((blade) => (
                    <div
                      key={blade}
                      className="gsap-v-louver h-full w-full bg-charcoal-950 border-r border-bronze-400/30 will-change-transform"
                    />
                  ))}
                </div>

                {/* Transient Shutter Layer B: 4-Slat Horizontal Venetian Shutters */}
                <div
                  ref={horizontalVenetiansRef}
                  aria-hidden="true"
                  className="absolute inset-0 z-30 grid grid-rows-4 pointer-events-none opacity-0"
                >
                  {[0, 1, 2, 3].map((slat) => (
                    <div
                      key={slat}
                      className="gsap-h-slat h-full w-full bg-charcoal-950 border-b border-bronze-400/30 will-change-transform"
                    />
                  ))}
                </div>

                {/* Transient Shutter Layer C: Champagne-Bronze Light Blade Sweep */}
                <div
                  ref={bronzeSweepBladeRef}
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1/4 z-30 bg-gradient-to-r from-transparent via-bronze-400/85 to-transparent pointer-events-none opacity-0 will-change-transform"
                />
              </div>

              {/* Live GSAP Master Timeline Sweep Bar (Outside & Below Picture) */}
              <div className="w-full h-[3px] bg-ivory-200 mt-3 overflow-hidden">
                <div
                  ref={progressRef}
                  className="h-full w-full bg-gradient-to-r from-bronze-600 via-bronze-400 to-bronze-600 origin-left will-change-transform"
                />
              </div>

              {/* Architectural Caption & Cinema Reel Controls Bar (Strictly Below the Picture!) */}
              <div className="pt-3 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div ref={metaRef} className="min-w-0 will-change-transform">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono uppercase tracking-wider text-bronze-600 font-bold">
                    <span>
                      {String(activeIndex + 1).padStart(2, '0')} /{' '}
                      {String(CLEAN_HERO_SLIDES.length).padStart(2, '0')}
                    </span>
                    <span className="text-ivory-400">•</span>
                    <span>{activeSlide.division}</span>
                    <span className="text-ivory-400">•</span>
                    <span className="text-charcoal-500">{activeSlide.code}</span>
                  </div>
                  <p className="font-display text-lg sm:text-xl font-bold text-charcoal-950 truncate mt-0.5">
                    {activeSlide.title}
                  </p>
                  <p className="text-xs text-charcoal-600 truncate">
                    {activeSlide.materials}
                  </p>
                </div>

                {/* Cinema Reel Controls (Replay Opening, Pause/Play, Prev, Next) */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={playOpeningSequence}
                    title="Replay opening architectural louver sequence"
                    aria-label="Replay opening architectural louver sequence"
                    className="w-9 h-9 rounded-sm bg-ivory-100 hover:bg-bronze-100 border border-ivory-300 hover:border-bronze-400 text-charcoal-900 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-bronze-600" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    aria-label={isPaused ? 'Resume cinematic reel' : 'Pause cinematic reel'}
                    className="w-9 h-9 rounded-sm bg-ivory-100 hover:bg-bronze-100 border border-ivory-300 hover:border-bronze-400 text-charcoal-900 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isPaused ? (
                      <Play className="w-3.5 h-3.5 text-bronze-600" />
                    ) : (
                      <Pause className="w-3.5 h-3.5 text-bronze-600" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project photograph"
                    className="w-9 h-9 rounded-sm bg-ivory-100 hover:bg-bronze-400 border border-ivory-300 hover:border-bronze-500 text-charcoal-950 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project photograph"
                    className="w-9 h-9 rounded-sm bg-ivory-100 hover:bg-bronze-400 border border-ivory-300 hover:border-bronze-500 text-charcoal-950 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 8-Slide Pure Thumbnail Filmstrip with Individual Live GSAP Progress Underlines */}
              <div className="mt-3 pt-3 border-t border-ivory-200 grid grid-cols-8 gap-1.5">
                {CLEAN_HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div key={slide.id} className="space-y-1">
                      <button
                        type="button"
                        onClick={() => goToSlide(idx)}
                        title={`0${idx + 1}: ${slide.transitionLabel}`}
                        aria-label={`Select slide ${idx + 1}: ${slide.title}`}
                        className={`block w-full relative aspect-[4/3] overflow-hidden rounded-sm border transition-all duration-300 cursor-pointer ${
                          isActive
                            ? 'border-bronze-600 ring-2 ring-bronze-400 opacity-100 -translate-y-0.5 shadow-sm'
                            : 'border-ivory-300 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={slide.image}
                          alt={slide.alt}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </button>
                      <div className="h-[2px] w-full bg-ivory-200 overflow-hidden">
                        <div
                          ref={(el) => {
                            thumbProgressRefs.current[idx] = el;
                          }}
                          className="h-full w-full bg-bronze-600 origin-left scale-x-0 will-change-transform"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
