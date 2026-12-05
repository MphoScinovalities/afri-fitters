import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { FeaturedProjectsSection } from './components/sections/FeaturedProjectsSection';
import { AboutSection } from './components/sections/AboutSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { PortfolioSection } from './components/sections/PortfolioSection';
import { WhyChooseSection } from './components/sections/WhyChooseSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';
import { ProjectLightboxModal } from './components/ui/ProjectLightboxModal';
import { ContactConfigModal } from './components/ui/ContactConfigModal';
import {
  getCompanyConfig,
  resetCompanyConfig,
  saveCompanyConfig,
} from './data/companyConfig';
import { CompanyConfig, PortfolioCategory, PortfolioItem } from './types';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = [
  'home',
  'featured',
  'about',
  'services',
  'portfolio',
  'why-us',
  'contact',
];

const SECTION_TITLES: Record<string, string> = {
  home: 'AFRI FITTERS | Custom Carpentry, Cabinetry & Commercial Interior Fitting',
  featured: 'Featured Architectural Joinery | AFRI FITTERS',
  about: 'About Us – Bespoke Carpentry & Fit-Out Specialists | AFRI FITTERS',
  services: 'Our Services – Hospitality, Residential & Shopfitting | AFRI FITTERS',
  portfolio: 'Project Portfolio & Digital Showroom | AFRI FITTERS',
  'why-us': 'Why Choose Afri Fitters | Craftsmanship & Precision',
  contact: 'Request a Quotation | Contact AFRI FITTERS',
};

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedPortfolioCategory, setSelectedPortfolioCategory] =
    useState<PortfolioCategory>('All');

  // Lightbox state
  const [lightboxProject, setLightboxProject] = useState<PortfolioItem | null>(null);
  const [lightboxList, setLightboxList] = useState<PortfolioItem[]>([]);

  // Enquiry prefill state
  const [prefilledProjectType, setPrefilledProjectType] = useState<string>('');
  const [prefilledDescription, setPrefilledDescription] = useState<string>('');

  // Configurable Company Settings state
  const [companyConfig, setCompanyConfig] = useState<CompanyConfig>(() =>
    getCompanyConfig()
  );
  const [configModalOpen, setConfigModalOpen] = useState<boolean>(false);

  // Scroll-spy & dynamic SEO title synchronization
  useEffect(() => {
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
  }, []);

  // Subtle architectural scroll-reveal transitions
  useEffect(() => {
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
  }, []);

  const navigateToSection = (sectionId: string) => {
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

  const handleEnquireTopic = (projectType: string, contextTitle?: string) => {
    setPrefilledProjectType(projectType);
    if (contextTitle) {
      setPrefilledDescription(
        `I would like to request a quotation for a custom project similar to "${contextTitle}". Please advise on consultation and site measurement availability.`
      );
    }
    navigateToSection('contact');
  };

  const handleRequestSimilarFromLightbox = (project: PortfolioItem) => {
    setLightboxProject(null);
    handleEnquireTopic(project.category, project.title);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0D0D0F] text-[#FAF7F2]">
      <Navbar
        activeSection={activeSection}
        onNavigate={navigateToSection}
        onOpenConfig={() => setConfigModalOpen(true)}
        companyConfig={companyConfig}
      />

      <main className="flex-1">
        {/* A. HOMEPAGE HERO */}
        <HeroSection
          onEnquire={() => navigateToSection('contact')}
          onExploreWork={() => navigateToSection('portfolio')}
        />

        {/* FEATURED ARCHITECTURAL SHOWCASE */}
        <FeaturedProjectsSection
          onSelectCategory={handleSelectCategoryAndScroll}
          onEnquireTopic={(cat, title) => handleEnquireTopic(cat, title)}
        />

        {/* B. ABOUT US */}
        <AboutSection onEnquire={() => navigateToSection('contact')} />

        {/* C. OUR SERVICES */}
        <ServicesSection
          onViewPortfolioCategory={handleSelectCategoryAndScroll}
          onRequestServiceQuote={(serviceTitle) =>
            handleEnquireTopic(serviceTitle, `${serviceTitle} Installation`)
          }
        />

        {/* D. PROJECT PORTFOLIO */}
        <PortfolioSection
          selectedCategory={selectedPortfolioCategory}
          onSelectCategory={setSelectedPortfolioCategory}
          onOpenProject={(project, list) => {
            setLightboxList(list);
            setLightboxProject(project);
          }}
        />

        {/* E. WHY CHOOSE AFRI FITTERS */}
        <WhyChooseSection onEnquire={() => navigateToSection('contact')} />

        {/* F. CONTACT US */}
        <ContactSection
          companyConfig={companyConfig}
          prefilledProjectType={prefilledProjectType}
          prefilledDescription={prefilledDescription}
          onOpenConfig={() => setConfigModalOpen(true)}
        />
      </main>

      <Footer
        companyConfig={companyConfig}
        onNavigate={navigateToSection}
        onSelectPortfolioCategory={handleSelectCategoryAndScroll}
        onOpenConfig={() => setConfigModalOpen(true)}
      />

      {/* Interactive Portfolio Lightbox Modal */}
      <ProjectLightboxModal
        project={lightboxProject}
        projectList={lightboxList}
        companyConfig={companyConfig}
        onClose={() => setLightboxProject(null)}
        onSelectProject={(proj) => setLightboxProject(proj)}
        onRequestSimilar={handleRequestSimilarFromLightbox}
        onOpenConfig={() => {
          setLightboxProject(null);
          setConfigModalOpen(true);
        }}
      />

      {/* Configurable Company Contact Details Modal */}
      <ContactConfigModal
        isOpen={configModalOpen}
        config={companyConfig}
        onClose={() => setConfigModalOpen(false)}
        onSave={(updates) => {
          const updated = saveCompanyConfig(updates);
          setCompanyConfig(updated);
        }}
        onReset={() => {
          const reset = resetCompanyConfig();
          setCompanyConfig(reset);
        }}
      />
    </div>
  );
}

export default App;
