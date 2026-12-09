'use client';

import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '@/data/afriFittersData';
import { PortfolioCategory, PortfolioItem } from '@/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CinematicImageReveal } from '@/components/ui/CinematicImageReveal';
import { ProjectLightboxModal } from '@/components/ui/ProjectLightboxModal';
import { useQuoteModal } from '@/components/layout/PageShell';

/**
 * PORTFOLIO / PROJECTS GALLERY
 * STRICT RULE: ZERO WRITING OVERLAID ON ANY PICTURE!
 */
export function PortfolioSection() {
  const { openQuoteModal } = useQuoteModal();
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [lightboxProject, setLightboxProject] = useState<PortfolioItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="py-20 sm:py-26 bg-ivory-100 border-b border-ivory-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Project Portfolio"
          title="Curated Carpentry & Interior-Fitting"
          highlightedTitle="Installations."
          description="Filter by sector and click any installation photograph to inspect full-resolution craftsmanship, material specifications, and scope details."
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-ivory-300">
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-sm text-xs font-mono uppercase tracking-wider font-bold transition-colors border cursor-pointer ${
                  active
                    ? 'bg-charcoal-950 text-ivory-50 border-charcoal-950'
                    : 'bg-white text-charcoal-800 border-ivory-300 hover:border-bronze-400 hover:text-bronze-700'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 24-Project Grid — Pure Unobstructed Photographs Above Crisp Metadata Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id}
              className="bg-white border border-ivory-300 hover:border-bronze-500 rounded-sm overflow-hidden flex flex-col justify-between float-card-shadow transition-colors"
            >
              {/* Pure Photograph Frame — Zero Text Overlaid */}
              <CinematicImageReveal
                src={project.image}
                alt={project.title}
                aspectRatio="editorial"
                wipeDirection={idx % 3 === 0 ? 'up' : 'left'}
                onClick={() => setLightboxProject(project)}
                className="border-0 border-b border-ivory-300 rounded-none"
              />

              {/* Specification Block Strictly Below the Picture */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider">
                    <span className="font-bold text-bronze-600">{project.category}</span>
                    <span className="text-charcoal-500">{project.environment}</span>
                  </div>

                  <h3
                    onClick={() => setLightboxProject(project)}
                    className="font-display text-xl sm:text-2xl font-bold text-charcoal-950 hover:text-bronze-600 transition-colors leading-snug cursor-pointer"
                  >
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed line-clamp-2">
                    {project.summary}
                  </p>

                  <p className="pt-1 text-xs font-mono text-charcoal-500 truncate">
                    {project.materials.join(' • ')}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-ivory-200 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setLightboxProject(project)}
                    className="text-xs font-mono font-bold uppercase tracking-wider text-charcoal-800 hover:text-bronze-600 transition-colors cursor-pointer"
                  >
                    Inspect Details
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      openQuoteModal(project.category, {
                        id: project.id.toUpperCase(),
                        name: project.title,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-ivory-100 hover:bg-bronze-400 text-charcoal-950 border border-ivory-300 hover:border-bronze-500 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <span>Quote</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectLightboxModal
        project={lightboxProject}
        projectList={filteredProjects}
        onClose={() => setLightboxProject(null)}
        onSelectProject={(proj) => setLightboxProject(proj)}
        onRequestSimilar={(proj) => {
          setLightboxProject(null);
          openQuoteModal(proj.category, {
            id: proj.id.toUpperCase(),
            name: proj.title,
          });
        }}
      />
    </section>
  );
}
