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
import { CompanyConfig, PortfolioItem } from '../../types';
import { buildWhatsAppEnquiryUrl } from '../../data/companyConfig';

interface ProjectLightboxModalProps {
  project: PortfolioItem | null;
  projectList: PortfolioItem[];
  companyConfig: CompanyConfig;
  onClose: () => void;
  onSelectProject: (project: PortfolioItem) => void;
  onRequestSimilar: (project: PortfolioItem) => void;
  onOpenConfig: () => void;
}

export const ProjectLightboxModal: React.FC<ProjectLightboxModalProps> = ({
  project,
  projectList,
  companyConfig,
  onClose,
  onSelectProject,
  onRequestSimilar,
  onOpenConfig,
}) => {
  const currentIndex = project
    ? projectList.findIndex((item) => item.id === project.id)
    : -1;

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && projectList.length > 1) {
        const nextIdx = (currentIndex + 1) % projectList.length;
        onSelectProject(projectList[nextIdx]);
      } else if (e.key === 'ArrowLeft' && projectList.length > 1) {
        const prevIdx = (currentIndex - 1 + projectList.length) % projectList.length;
        onSelectProject(projectList[prevIdx]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, currentIndex, projectList, onClose, onSelectProject]);

  if (!project) return null;

  const handlePrev = () => {
    if (projectList.length <= 1) return;
    const prevIdx = (currentIndex - 1 + projectList.length) % projectList.length;
    onSelectProject(projectList[prevIdx]);
  };

  const handleNext = () => {
    if (projectList.length <= 1) return;
    const nextIdx = (currentIndex + 1) % projectList.length;
    onSelectProject(projectList[nextIdx]);
  };

  const whatsappUrl = buildWhatsAppEnquiryUrl(companyConfig.whatsappNumber, {
    projectType: project.category,
    description: `Enquiring about custom specification inspired by "${project.title}" (${project.environment}).`,
  });

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl rounded-2xl overflow-hidden bg-[#141519] border border-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.85)] grid grid-cols-1 lg:grid-cols-12 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left High-Resolution Image Viewer (7 Columns) */}
        <div className="lg:col-span-7 relative bg-[#09090B] flex items-center justify-center min-h-[300px] sm:min-h-[460px] lg:min-h-[580px]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full max-h-[75vh] object-contain"
          />

          {/* Counter Pill */}
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 font-mono-tech text-xs text-[#FAF7F2]">
            {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(projectList.length).padStart(2, '0')}
          </div>

          {/* Prev / Next Controls */}
          {projectList.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous showroom item"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-[#C59B6D] text-[#FAF7F2] hover:text-[#0D0D0F] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next showroom item"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-[#C59B6D] text-[#FAF7F2] hover:text-[#0D0D0F] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Right Architectural Specification Panel (5 Columns) */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 max-h-[85vh] overflow-y-auto">
          <div className="space-y-5">
            {/* Top Bar */}
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C59B6D] block">
                  {project.category}
                </span>
                <span className="inline-block px-2.5 py-0.5 rounded bg-white/8 border border-white/12 font-mono-tech text-[10px] text-[#D8B48A]">
                  {project.attribution}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project viewer"
                className="w-9 h-9 rounded-lg bg-white/8 hover:bg-white/15 border border-white/15 flex items-center justify-center text-[#FAF7F2] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Title & Summary */}
            <div>
              <h3
                id="lightbox-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF7F2] leading-tight"
              >
                {project.title}
              </h3>
              <p className="font-mono-tech text-xs text-[#FAF7F2]/55 mt-1">
                Environment: {project.environment}
              </p>
              <p className="text-sm text-[#FAF7F2]/80 leading-relaxed mt-3">
                {project.summary}
              </p>
            </div>

            {/* Materials */}
            <div>
              <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#C59B6D] mb-2.5">
                Materials &amp; Finishes
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.materials.map((mat) => (
                  <span
                    key={mat}
                    className="px-3 py-1 rounded-md bg-white/[0.05] border border-white/10 text-xs text-[#FAF7F2]/85"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>

            {/* Joinery Scope */}
            <div>
              <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#C59B6D] mb-2.5">
                Joinery &amp; Fitting Highlights
              </h4>
              <ul className="space-y-2">
                {project.scopeHighlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#FAF7F2]/80"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C59B6D] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ownership / Reference Transparency Callout */}
            {project.attribution === 'Design Direction Reference' && (
              <div className="p-3.5 rounded-xl bg-[#C59B6D]/8 border border-[#C59B6D]/25 flex items-start gap-2.5 text-xs text-[#FAF7F2]/75 leading-relaxed">
                <Info className="w-4 h-4 text-[#C59B6D] shrink-0 mt-0.5" />
                <span>
                  {project.attributionNote ||
                    'Presented as architectural design inspiration demonstrating Afri Fitters custom joinery, counter fabrication, and interior-fitting capabilities.'}
                </span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-white/10 space-y-2.5">
            <button
              type="button"
              onClick={() => onRequestSimilar(project)}
              className="w-full py-3.5 px-5 rounded-xl bg-[#C59B6D] hover:bg-[#D5B084] text-[#0D0D0F] text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Enquire About a Similar Custom Build</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-semibold uppercase tracking-[0.13em] flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Discuss on WhatsApp</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenConfig}
                className="w-full py-3 px-5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-[#FAF7F2]/75 text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Configure WhatsApp Number for Instant Chat</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
