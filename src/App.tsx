import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { GsapShowcaseSection } from './components/sections/GsapShowcaseSection';
import { FeaturedProjectsSection } from './components/sections/FeaturedProjectsSection';
import { AboutSection } from './components/sections/AboutSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { JoinerySpecSection } from './components/sections/JoinerySpecSection';
import { PortfolioSection } from './components/sections/PortfolioSection';
import { IndustriesSection } from './components/sections/IndustriesSection';
import { WhyChooseSection } from './components/sections/WhyChooseSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';
import { CataloguePage } from './components/catalogue/CataloguePage';
import { ProjectLightboxModal } from './components/ui/ProjectLightboxModal';
import { QuoteWizard } from './components/quote/QuoteWizard';
import { QuoteSuccessModal } from './components/quote/QuoteSuccessModal';
import { BrandAssetKitModal } from './components/brand/BrandAssetKitModal';
import { AdminLoginModal } from './components/admin/AdminLoginModal';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { getCompanyConfig } from './data/companyConfig';
import {
  CatalogueItem,
  CompanyConfig,
  JoinerySpecProduct,
  PortfolioCategory,
  PortfolioItem,
  QuotationEnquiry,
} from './types';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = [
  'home',
  'catalogue-showcase',
  'featured',
  'about',
  'services',
  'portfolio',
  'industries',
  'why-us',
  'contact',
];

const SECTION_TITLES: Record<string, string> = {
  home: 'AFRI FITTERS | Custom Carpentry, Cabinetry & Commercial Interior Fitting',
  'catalogue-showcase': 'Architectural Motion Gallery | AFRI FITTERS',
  featured: 'Featured Architectural Joinery | AFRI FITTERS',
  about: 'About Us – Bespoke Carpentry & Fit-Out Specialists | AFRI FITTERS',
  services: 'Our Services – Hospitality, Residential & Shopfitting | AFRI FITTERS',
  portfolio: 'Project Portfolio & Digital Showroom | AFRI FITTERS',
  industries: 'Industries We Serve across Gauteng | AFRI FITTERS',
  'why-us': 'Why Choose Afri Fitters | Craftsmanship & Precision',
  contact: 'Request a Quotation | 77 Wilmington Crescent, Lyndhurst | AFRI FITTERS',
  catalogue: 'Master Product & Installation Catalogue (93 Pieces) | AFRI FITTERS',
};

export function App() {
  const [viewMode, setViewMode] = useState<'showroom' | 'catalogue' | 'admin'>(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#catalogue') {
      return 'catalogue';
    }
    return 'showroom';
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedPortfolioCategory, setSelectedPortfolioCategory] =
    useState<PortfolioCategory>('All');

  // Catalogue page state
  const [catalogueCategory, setCatalogueCategory] = useState<PortfolioCategory>('All');
  const [catalogueInspectedItem, setCatalogueInspectedItem] =
    useState<CatalogueItem | null>(null);

  // Portfolio Lightbox state
  const [lightboxProject, setLightboxProject] = useState<PortfolioItem | null>(null);
  const [lightboxList, setLightboxList] = useState<PortfolioItem[]>([]);

  // Enquiry prefill state
  const [prefilledProjectType, setPrefilledProjectType] = useState<string>('');
  const [prefilledDescription, setPrefilledDescription] = useState<string>('');

  // Enterprise Modals (Quote Wizard, Quote Success, Brand Kit, Admin Login)
  const [quoteWizardOpen, setQuoteWizardOpen] = useState<boolean>(false);
  const [wizardInitialService, setWizardInitialService] = useState<string | null>(null);
  const [wizardInitialSpec, setWizardInitialSpec] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [submittedEnquiry, setSubmittedEnquiry] = useState<QuotationEnquiry | null>(null);
  const [brandKitOpen, setBrandKitOpen] = useState<boolean>(false);
  const [adminLoginOpen, setAdminLoginOpen] = useState<boolean>(false);

  // Canonical Company Configuration state
  const [companyConfig, setCompanyConfig] = useState<CompanyConfig>(() =>
    getCompanyConfig()
  );

  // Sync browser hash (#catalogue) for natural Back/Forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#catalogue') {
        setViewMode('catalogue');
        setActiveSection('catalogue');
        document.title = SECTION_TITLES.catalogue;
      } else if (viewMode === 'catalogue') {
        setViewMode('showroom');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [viewMode]);

  // Scroll-spy & dynamic SEO title synchronization when in Showroom view
  useEffect(() => {
    if (viewMode !== 'showroom') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          const id = visible[0].target.id;
          setActiveSection(id);
          if (SECTION_TITLES[id]) {
            document.title = SECTION_TITLES[id];
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [viewMode]);

  // Subtle architectural scroll-reveal transitions in Showroom view
  useEffect(() => {
    if (viewMode !== 'showroom') return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('section:not(#home)').forEach((sec) => {
        gsap.fromTo(
          sec,
          { opacity: 0.92, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [viewMode]);

  const openCataloguePage = (
    category: PortfolioCategory = 'All',
    inspectItem: CatalogueItem | null = null
  ) => {
    setCatalogueCategory(category);
    setCatalogueInspectedItem(inspectItem);
    setViewMode('catalogue');
    setActiveSection('catalogue');
    document.title = SECTION_TITLES.catalogue;
    if (window.location.hash !== '#catalogue') {
      window.history.pushState(null, '', '#catalogue');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSection = (sectionId: string) => {
    if (sectionId === 'catalogue') {
      openCataloguePage('All', null);
      return;
    }

    if (viewMode !== 'showroom') {
      setViewMode('showroom');
      if (window.location.hash === '#catalogue') {
        window.history.pushState(null, '', window.location.pathname);
      }
      setTimeout(() => {
        setActiveSection(sectionId);
        if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document
            .getElementById(sectionId)
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return;
    }

    setActiveSection(sectionId);
    if (SECTION_TITLES[sectionId]) {
      document.title = SECTION_TITLES[sectionId];
    }
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategoryAndScroll = (category: PortfolioCategory) => {
    setSelectedPortfolioCategory(category);
    navigateToSection('portfolio');
  };

  const openQuoteWizard = (
    prefillService?: string | null,
    prefillSpec?: { id: string; name: string } | null
  ) => {
    setWizardInitialService(prefillService || null);
    setWizardInitialSpec(prefillSpec || null);
    setQuoteWizardOpen(true);
  };

  const handleEnquireTopic = (projectType: string, contextTitle?: string) => {
    setPrefilledProjectType(projectType);
    if (contextTitle) {
      setPrefilledDescription(
        `I would like to request a quotation for a custom project similar to "${contextTitle}". Please advise on consultation and site measurement availability.`
      );
    }
    openQuoteWizard(
      projectType,
      contextTitle ? { id: 'SHOWROOM-REF', name: contextTitle } : null
    );
  };

  const handleRequestCatalogueQuote = (items: CatalogueItem[]) => {
    if (items.length === 0) {
      openQuoteWizard(null, null);
      return;
    }
    const codesSummary = items
      .map((i) => `${i.code} (${i.title})`)
      .join('; ');
    openQuoteWizard(items[0].category, {
      id: items.map((i) => i.code).join(', '),
      name:
        items.length === 1
          ? `${items[0].code}: ${items[0].title}`
          : `${items.length} Catalogue Items: ${codesSummary.slice(0, 120)}${
              codesSummary.length > 120 ? '...' : ''
            }`,
    });
  };

  const handleSelectSpecForQuote = (spec: JoinerySpecProduct) => {
    openQuoteWizard(spec.division, {
      id: spec.modelCode,
      name: `${spec.modelCode} — ${spec.name}`,
    });
  };

  // Dedicated Admin ERP Operations View
  if (viewMode === 'admin') {
    return (
      <AdminDashboard
        onExitAdmin={() => setViewMode('showroom')}
        onCompanyConfigUpdated={(updated) => setCompanyConfig(updated)}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0D0D0F] text-[#FAF7F2]">
      <Navbar
        activeSection={viewMode === 'catalogue' ? 'catalogue' : activeSection}
        companyConfig={companyConfig}
        onNavigate={navigateToSection}
        onOpenQuote={(srv) => openQuoteWizard(srv || null, null)}
        onOpenBrandKit={() => setBrandKitOpen(true)}
        onOpenAdmin={() => setAdminLoginOpen(true)}
      />

      {viewMode === 'catalogue' ? (
        <main className="flex-1">
          <CataloguePage
            companyConfig={companyConfig}
            initialCategory={catalogueCategory}
            initialInspectedItem={catalogueInspectedItem}
            onBackToShowroom={() => navigateToSection('home')}
            onRequestCatalogueQuote={handleRequestCatalogueQuote}
          />
        </main>
      ) : (
        <main className="flex-1">
          {/* A. HOMEPAGE HERO (10-SLIDE GSAP ANIMATED SHOWCASE) */}
          <HeroSection
            onOpenQuote={() => openQuoteWizard(null, null)}
            onExploreWork={() => navigateToSection('portfolio')}
            onOpenCatalogue={() => openCataloguePage('All', null)}
          />

          {/* GSAP DUAL-RAIL KINETIC ARCHITECTURAL GALLERY & CATALOGUE PREVIEW */}
          <GsapShowcaseSection
            onOpenCataloguePage={(cat) => openCataloguePage(cat || 'All', null)}
            onInspectCatalogueItem={(item) => openCataloguePage('All', item)}
          />

          {/* FEATURED ARCHITECTURAL SHOWCASE */}
          <FeaturedProjectsSection
            onSelectCategory={handleSelectCategoryAndScroll}
            onEnquireTopic={(cat, title) => handleEnquireTopic(cat, title)}
          />

          {/* B. ABOUT US */}
          <AboutSection onEnquire={() => openQuoteWizard(null, null)} />

          {/* C. OUR SERVICES */}
          <ServicesSection
            onViewPortfolioCategory={handleSelectCategoryAndScroll}
            onRequestServiceQuote={(serviceTitle) =>
              openQuoteWizard(serviceTitle, null)
            }
          />

          {/* EXPANDABLE ARCHITECT & QS JOINERY TECHNICAL SPEC CATALOGUE */}
          <JoinerySpecSection onSelectSpecForQuote={handleSelectSpecForQuote} />

          {/* D. PROJECT PORTFOLIO SHOWROOM (24 CURATED HIGHLIGHTS) */}
          <PortfolioSection
            selectedCategory={selectedPortfolioCategory}
            onSelectCategory={setSelectedPortfolioCategory}
            onOpenProject={(project, list) => {
              setLightboxList(list);
              setLightboxProject(project);
            }}
          />

          {/* INDUSTRIES WE SERVE ACROSS GAUTENG */}
          <IndustriesSection
            onOpenQuote={(sectorTopic) => openQuoteWizard(sectorTopic, null)}
          />

          {/* E. WHY CHOOSE AFRI FITTERS */}
          <WhyChooseSection onEnquire={() => openQuoteWizard(null, null)} />

          {/* F. CONTACT US (LYNDHURST HEAD OFFICE & VALIDATED ENQUIRY) */}
          <ContactSection
            companyConfig={companyConfig}
            prefilledProjectType={prefilledProjectType}
            prefilledDescription={prefilledDescription}
            onOpenQuoteWizard={(srv) => openQuoteWizard(srv || null, null)}
            onQuickEnquirySuccess={(enquiry) => setSubmittedEnquiry(enquiry)}
          />
        </main>
      )}

      <Footer
        companyConfig={companyConfig}
        onNavigate={navigateToSection}
        onSelectPortfolioCategory={handleSelectCategoryAndScroll}
        onOpenQuote={() => openQuoteWizard(null, null)}
        onOpenBrandKit={() => setBrandKitOpen(true)}
        onOpenAdmin={() => setAdminLoginOpen(true)}
      />

      {/* Interactive Portfolio Lightbox Modal */}
      <ProjectLightboxModal
        project={lightboxProject}
        projectList={lightboxList}
        companyConfig={companyConfig}
        onClose={() => setLightboxProject(null)}
        onSelectProject={(proj) => setLightboxProject(proj)}
        onRequestSimilar={(project) => {
          setLightboxProject(null);
          handleEnquireTopic(project.category, project.title);
        }}
      />

      {/* 4-Step POPIA-Compliant Commercial & Residential Quote Wizard */}
      <QuoteWizard
        isOpen={quoteWizardOpen}
        onClose={() => setQuoteWizardOpen(false)}
        initialService={wizardInitialService}
        initialSpecItem={wizardInitialSpec}
        onSuccess={(enquiry) => {
          setQuoteWizardOpen(false);
          setSubmittedEnquiry(enquiry);
        }}
      />

      {/* Quotation Confirmation & WhatsApp Dispatch Modal */}
      <QuoteSuccessModal
        enquiry={submittedEnquiry}
        companyConfig={companyConfig}
        onClose={() => setSubmittedEnquiry(null)}
        onOpenAdmin={() => {
          setSubmittedEnquiry(null);
          setAdminLoginOpen(true);
        }}
      />

      {/* Corporate Brand Identity & Asset Guidelines Modal */}
      <BrandAssetKitModal
        isOpen={brandKitOpen}
        onClose={() => setBrandKitOpen(false)}
      />

      {/* Admin Operations & BOQ Costing Portal Login */}
      <AdminLoginModal
        isOpen={adminLoginOpen}
        onClose={() => setAdminLoginOpen(false)}
        onLoginSuccess={() => {
          setAdminLoginOpen(false);
          setViewMode('admin');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}

export default App;
