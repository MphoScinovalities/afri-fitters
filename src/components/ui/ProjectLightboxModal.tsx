'use client';

import React, { useEffect } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ArrowUpRight,
  MessageCircle,
  Info,
} from 'lucide-react';
import { PortfolioItem } from '@/types';
import { COMPANY_DETAILS } from '@/lib/constants';
import { buildWhatsAppEnquiryUrl } from '@/data/companyConfig';

interface ProjectLightboxModalProps {
  project: PortfolioItem | null;
  projectList: PortfolioItem[];
  onClose: () => void;
  onSelectProject: (project: PortfolioItem) => void;
  onRequestSimilar: (project: PortfolioItem) => void;
}

/**
 * PROJECT LIGHTBOX MODAL
 * STRICT RULE: ZERO WRITING OVERLAID ON THE PHOTOGRAPH STAGE.
 */
export function ProjectLightboxModal({
  project,
  projectList,
  onClose,
  onSelectProject,
  onRequestSimilar,
}: ProjectLightboxModalProps) {
  const currentIndex = project
    ? projectList.findIndex((item) => item.id === project.id)
    : -1;

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && projectList.length > 1) {
        onSelectProject(projectList[(currentIndex + 1) % projectList.length]);
      } else if (e.key === 'ArrowLeft' && projectList.length > 1) {
        onSelectProject(
          projectList[(currentIndex - 1 + projectList.length) % projectList.length]
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, currentIndex, projectList, onClose, onSelectProject]);

  if (!project) return null;

  const whatsappUrl = buildWhatsAppEnquiryUrl(COMPANY_DETAILS.contact.whatsappNumber, {
    projectType: project.category,
    description: `Enquiring about a custom project similar to "${project.title}" (${project.environment}).`,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-charcoal-950/90 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl bg-white border border-ivory-300 rounded-sm overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left 8 Cols: 100% Pure Unobstructed Photograph Stage — ZERO Text on Image */}
        <div className="lg:col-span-8 relative bg-charcoal-950 flex items-center justify-center min-h-[280px] sm:min-h-[440px] max-h-[58vh] lg:max-h-[92vh]">
          <img
            src={project.image}
            alt={project.title}
            className="max-w-full max-h-[56vh] lg:max-h-[88vh] object-contain"
          />

          {projectList.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onSelectProject(
                    projectList[(currentIndex - 1 + projectList.length) % projectList.length]
                  )
                }
                aria-label="Previous project"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-sm bg-white/90 hover:bg-bronze-400 text-charcoal-950 border border-ivory-300 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onSelectProject(projectList[(currentIndex + 1) % projectList.length])
                }
                aria-label="Next project"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-sm bg-white/90 hover:bg-bronze-400 text-charcoal-950 border border-ivory-300 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Right 4 Cols: All Specifications & Metadata Strictly Outside the Picture */}
        <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between overflow-y-auto space-y-6 bg-ivory-100">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-ivory-300">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-bronze-600">
                Project {currentIndex + 1} of {projectList.length}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project detail"
                className="p-2 rounded-sm bg-white hover:bg-ivory-200 border border-ivory-300 text-charcoal-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-charcoal-500 font-bold">
                {project.category} • {project.environment}
              </span>
              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-charcoal-950 mt-1 leading-tight"
              >
                {project.title}
              </h3>
            </div>

            <p className="text-sm text-charcoal-700 leading-relaxed">
              {project.summary}
            </p>

            <div className="space-y-2 pt-2 border-t border-ivory-300">
              <span className="font-mono text-[11px] uppercase tracking-wider font-bold text-charcoal-900 block">
                Scope &amp; Craft Highlights
              </span>
              {project.scopeHighlights.map((hl) => (
                <div key={hl} className="flex items-start gap-2 text-xs text-charcoal-800">
                  <CheckCircle2 className="w-3.5 h-3.5 text-bronze-600 shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-ivory-300">
              <span className="font-mono text-[11px] uppercase tracking-wider font-bold text-charcoal-900 block mb-2">
                Materials &amp; Finishes
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.materials.map((m) => (
                  <span
                    key={m}
                    className="px-2.5 py-1 rounded-sm bg-white border border-ivory-300 text-xs text-charcoal-800"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {project.attribution === 'Design Direction Reference' && (
              <div className="p-3 bg-bronze-50 border border-bronze-300 rounded-sm flex items-start gap-2 text-[11px] text-charcoal-700">
                <Info className="w-3.5 h-3.5 text-bronze-600 shrink-0 mt-0.5" />
                <span>
                  {project.attributionNote ||
                    'Design capability reference illustrating bespoke commercial joinery specification.'}
                </span>
              </div>
            )}
          </div>

          <div className="space-y-2.5 pt-4 border-t border-ivory-300">
            <button
              type="button"
              onClick={() => onRequestSimilar(project)}
              className="w-full py-3.5 px-5 rounded-sm bg-bronze-400 hover:bg-bronze-300 text-charcoal-950 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Request Quote for Similar Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-5 rounded-sm bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
