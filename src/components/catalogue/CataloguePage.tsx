import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Search,
  LayoutGrid,
  Columns2,
  List,
  Plus,
  Check,
  Printer,
  ChevronLeft,
  ChevronRight,
  X,
  MessageCircle,
  ArrowUpRight,
  BookOpen,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { MASTER_CATALOGUE_ITEMS } from '../../data/catalogueData';
import { PORTFOLIO_CATEGORIES } from '../../data/afriFittersData';
import { buildWhatsAppEnquiryUrl } from '../../data/companyConfig';
import { CatalogueItem, CompanyConfig, PortfolioCategory } from '../../types';

interface CataloguePageProps {
  companyConfig: CompanyConfig;
  initialCategory?: PortfolioCategory;
  initialInspectedItem?: CatalogueItem | null;
  onBackToShowroom: () => void;
  onRequestCatalogueQuote: (selectedItems: CatalogueItem[]) => void;
}

export const CataloguePage: React.FC<CataloguePageProps> = ({
  companyConfig,
  initialCategory = 'All',
  initialInspectedItem = null,
  onBackToShowroom,
  onRequestCatalogueQuote,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'editorial' | 'schedule'>('grid');
  const [shortlistIds, setShortlistIds] = useState<string[]>([]);
  const [lightboxItem, setLightboxItem] = useState<CatalogueItem | null>(
    initialInspectedItem
  );

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    if (initialInspectedItem) {
      setLightboxItem(initialInspectedItem);
    }
  }, [initialInspectedItem]);

  // Count per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: MASTER_CATALOGUE_ITEMS.length };
    for (const item of MASTER_CATALOGUE_ITEMS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  // Filtered items across all 93 entries
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MASTER_CATALOGUE_ITEMS.filter((item) => {
      const catMatch =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.application.toLowerCase().includes(q) ||
        item.materials.some((m) => m.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const shortlistedItems = useMemo(
    () => MASTER_CATALOGUE_ITEMS.filter((i) => shortlistIds.includes(i.id)),
    [shortlistIds]
  );

  const toggleShortlist = (id: string) => {
    setShortlistIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // Keyboard navigation for Catalogue Lightbox
  useEffect(() => {
    if (!lightboxItem) return;
    const currentIdx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight' && filteredItems.length > 1 && currentIdx >= 0) {
        setLightboxItem(filteredItems[(currentIdx + 1) % filteredItems.length]);
      } else if (e.key === 'ArrowLeft' && filteredItems.length > 1 && currentIdx >= 0) {
        setLightboxItem(
          filteredItems[(currentIdx - 1 + filteredItems.length) % filteredItems.length]
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxItem, filteredItems]);

  const lightboxIndex = lightboxItem
    ? filteredItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-[#FAF7F2] pb-28">
      {/* Catalogue Page Hero Banner */}
      <section className="relative bg-gradient-to-b from-[#171513] via-[#111215] to-[#0D0D0F] border-b border-white/10 pt-10 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Top Breadcrumb & Back Action */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackToShowroom}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-[#C59B6D] text-[#FAF7F2] hover:text-[#0D0D0F] border border-white/15 hover:border-[#C59B6D] text-xs font-bold uppercase tracking-[0.13em] transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Main Showroom</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/12 border border-white/15 text-xs font-semibold text-[#FAF7F2]/85 transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-[#D8B48A]" />
                <span>Print / Save PDF Catalogue</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onRequestCatalogueQuote(
                    shortlistedItems.length > 0 ? shortlistedItems : []
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C59B6D] hover:bg-[#D8B48A] text-[#0D0D0F] text-xs font-extrabold uppercase tracking-[0.12em] transition-colors cursor-pointer"
              >
                <span>
                  {shortlistedItems.length > 0
                    ? `Quote Shortlist (${shortlistedItems.length})`
                    : 'Request Custom BOQ'}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Title & KPI Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C59B6D]/15 border border-[#C59B6D]/40">
                <BookOpen className="w-3.5 h-3.5 text-[#D8B48A]" />
                <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D8B48A]">
                  Afri Fitters Master Product &amp; Installation Catalogue • 2026/2027 Edition
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#FAF7F2] leading-[1.05]">
                Complete Architectural Joinery &amp;{' '}
                <span className="italic font-medium text-[#D8B48A]">
                  Shopfitting Catalogue.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#FAF7F2]/75 max-w-3xl leading-relaxed">
                Browse all{' '}
                <strong className="text-[#FAF7F2]">
                  {MASTER_CATALOGUE_ITEMS.length} genuine installations and bespoke pieces
                </strong>{' '}
                across reception desks, cinema &amp; mall self-service counters, hospitality bars, restaurant banquettes, designer kitchens, wardrobes, lockers, and custom cabinetry. Shortlist multiple items to request a consolidated Gauteng Bill of Quantities.
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 text-center">
                <div className="font-mono-tech text-2xl font-extrabold text-[#D8B48A]">
                  {MASTER_CATALOGUE_ITEMS.length}
                </div>
                <div className="text-[11px] text-[#FAF7F2]/65 mt-0.5">
                  Catalogue Pieces
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 text-center">
                <div className="font-mono-tech text-2xl font-extrabold text-[#FAF7F2]">
                  6
                </div>
                <div className="text-[11px] text-[#FAF7F2]/65 mt-0.5">
                  Craft Divisions
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 text-center">
                <div className="font-mono-tech text-2xl font-extrabold text-emerald-400">
                  100%
                </div>
                <div className="text-[11px] text-[#FAF7F2]/65 mt-0.5">
                  Custom Sized
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Filter, Search & View Mode Controls */}
      <div className="sticky top-[102px] z-30 bg-[#0D0D0F]/95 backdrop-blur-xl border-b border-white/10 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-3.5">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-[#C59B6D] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by code (CAT-001..CAT-093), reception, kitchen, bar, cinema, lockers, oak, quartz..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#16181D] border border-white/15 focus:border-[#C59B6D] text-xs sm:text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/40 outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#FAF7F2]/50 hover:text-[#FAF7F2] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Result Counter & Layout Switcher */}
            <div className="flex items-center justify-between md:justify-end gap-3">
              <span className="font-mono-tech text-xs text-[#FAF7F2]/70">
                Showing <strong className="text-[#D8B48A]">{filteredItems.length}</strong> of{' '}
                {MASTER_CATALOGUE_ITEMS.length} items
              </span>

              <div
                className="inline-flex rounded-xl bg-[#16181D] border border-white/12 p-1"
                role="group"
                aria-label="Catalogue layout mode"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  title="3-Column Architectural Grid"
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[#C59B6D] text-[#0D0D0F]'
                      : 'text-[#FAF7F2]/70 hover:text-[#FAF7F2]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('editorial')}
                  title="2-Column Large Editorial Plates"
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    viewMode === 'editorial'
                      ? 'bg-[#C59B6D] text-[#0D0D0F]'
                      : 'text-[#FAF7F2]/70 hover:text-[#FAF7F2]'
                  }`}
                >
                  <Columns2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Large</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('schedule')}
                  title="QS Specification Schedule Table"
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    viewMode === 'schedule'
                      ? 'bg-[#C59B6D] text-[#0D0D0F]'
                      : 'text-[#FAF7F2]/70 hover:text-[#FAF7F2]'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">QS Index</span>
                </button>
              </div>
            </div>
          </div>

          {/* Category Filter Pills with Live Counts */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const count = categoryCounts[cat] || 0;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 border cursor-pointer ${
                    active
                      ? 'bg-[#FAF7F2] text-[#0D0D0F] border-[#FAF7F2] shadow-md font-bold'
                      : 'bg-[#16181D] text-[#FAF7F2]/75 border-white/10 hover:border-[#C59B6D]/50 hover:text-[#FAF7F2]'
                  }`}
                >
                  <span>{cat === 'All' ? 'All Catalogue Items' : cat}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md font-mono-tech text-[10px] ${
                      active
                        ? 'bg-[#0D0D0F] text-[#D8B48A]'
                        : 'bg-white/8 text-[#D8B48A]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Catalogue Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {filteredItems.length === 0 ? (
          <div className="p-12 rounded-3xl bg-[#15161A] border border-white/10 text-center space-y-4">
            <Sparkles className="w-8 h-8 text-[#C59B6D] mx-auto" />
            <h3 className="font-display text-2xl font-semibold text-[#FAF7F2]">
              No matching catalogue items found
            </h3>
            <p className="text-sm text-[#FAF7F2]/65 max-w-md mx-auto">
              Try clearing your search filter or switching to &ldquo;All Catalogue Items&rdquo; to browse all 93 bespoke joinery pieces.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#C59B6D] text-[#0D0D0F] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : viewMode === 'schedule' ? (
          /* Compact QS Specification Schedule View */
          <div className="rounded-2xl border border-white/12 bg-[#141519] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[860px]">
              <thead>
                <tr className="bg-[#1B1D23] border-b border-white/12 text-[11px] font-mono-tech uppercase tracking-wider text-[#D8B48A]">
                  <th className="py-3.5 px-4 w-24">Preview</th>
                  <th className="py-3.5 px-4 w-28">Code</th>
                  <th className="py-3.5 px-4">Installation &amp; Application</th>
                  <th className="py-3.5 px-4">Materials &amp; Dimensions</th>
                  <th className="py-3.5 px-4 w-36">Lead Time</th>
                  <th className="py-3.5 px-4 w-44 text-right">BOQ Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8 text-sm">
                {filteredItems.map((item) => {
                  const isSelected = shortlistIds.includes(item.id);
                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-white/[0.03] transition-colors"
                    >
                      <td className="p-3">
                        <button
                          type="button"
                          onClick={() => setLightboxItem(item)}
                          className="w-20 h-14 rounded-lg overflow-hidden border border-white/15 block cursor-pointer"
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      </td>
                      <td className="p-3 font-mono-tech text-xs font-bold text-[#D8B48A]">
                        {item.code}
                      </td>
                      <td className="p-3">
                        <button
                          type="button"
                          onClick={() => setLightboxItem(item)}
                          className="font-semibold text-[#FAF7F2] hover:text-[#D8B48A] text-left cursor-pointer"
                        >
                          {item.title}
                        </button>
                        <div className="text-xs text-[#FAF7F2]/55 mt-0.5">
                          {item.category} • {item.application}
                        </div>
                      </td>
                      <td className="p-3 text-xs text-[#FAF7F2]/75">
                        <div>{item.materials.join(' • ')}</div>
                        <div className="text-[11px] text-[#FAF7F2]/50 mt-0.5">
                          {item.dimensionsSpec}
                        </div>
                      </td>
                      <td className="p-3 font-mono-tech text-xs text-[#FAF7F2]/80">
                        {item.leadTime}
                      </td>
                      <td className="p-3 text-right">
                        <button
                          type="button"
                          onClick={() => toggleShortlist(item.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                              : 'bg-[#C59B6D]/15 hover:bg-[#C59B6D] text-[#D8B48A] hover:text-[#0D0D0F] border border-[#C59B6D]/35'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Shortlisted</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add to BOQ</span>
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          /* Visual Grid (3-Col) or Large Editorial (2-Col) Cards */
          <div
            className={`grid gap-6 ${
              viewMode === 'editorial'
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {filteredItems.map((item) => {
              const isSelected = shortlistIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className={`group rounded-2xl overflow-hidden bg-[#15171C] border transition-all duration-300 flex flex-col justify-between shadow-[0_14px_36px_rgba(0,0,0,0.38)] ${
                    isSelected
                      ? 'border-emerald-400/70 ring-1 ring-emerald-400/40'
                      : 'border-white/10 hover:border-[#C59B6D]/60'
                  }`}
                >
                  <div>
                    {/* HD Cleaned Photograph */}
                    <div
                      onClick={() => setLightboxItem(item)}
                      className={`relative overflow-hidden bg-[#0A0A0C] cursor-pointer ${
                        viewMode === 'editorial' ? 'h-80 sm:h-96' : 'h-64 sm:h-72'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={`${item.code} - ${item.title}`}
                        loading="lazy"
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#15171C] via-transparent to-black/30 opacity-85" />

                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-md bg-[#0D0D0F]/85 backdrop-blur-md border border-[#C59B6D]/50 font-mono-tech text-xs font-bold text-[#D8B48A]">
                          {item.code}
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-[#0D0D0F]/75 backdrop-blur-md border border-white/15 text-[10px] font-semibold uppercase tracking-wider text-[#FAF7F2]/90">
                          {item.category}
                        </span>
                      </div>

                      <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md text-[10px] font-mono-tech uppercase tracking-wider text-[#D8B48A] opacity-0 group-hover:opacity-100 transition-opacity">
                        Click to Enlarge HD
                      </span>
                    </div>

                    {/* Specification Body */}
                    <div className="p-5 sm:p-6 space-y-3">
                      <h2
                        onClick={() => setLightboxItem(item)}
                        className="font-display text-xl sm:text-2xl font-semibold text-[#FAF7F2] leading-snug group-hover:text-[#D8B48A] transition-colors cursor-pointer"
                      >
                        {item.title}
                      </h2>

                      <p className="text-xs text-[#FAF7F2]/65">
                        <strong className="text-[#FAF7F2]/85">Application:</strong>{' '}
                        {item.application}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.materials.map((mat) => (
                          <span
                            key={mat}
                            className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-[11px] text-[#FAF7F2]/80"
                          >
                            {mat}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2 text-[11px] font-mono-tech text-[#FAF7F2]/55 flex items-center justify-between">
                        <span className="truncate pr-2">{item.dimensionsSpec}</span>
                        <span className="text-[#D8B48A] shrink-0">{item.leadTime}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="px-5 sm:px-6 py-3.5 border-t border-white/10 bg-black/20 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleShortlist(item.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[11px] font-bold uppercase tracking-[0.1em] transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-white/[0.06] hover:bg-white/12 text-[#FAF7F2]/85 border border-white/15'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>In BOQ Shortlist</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5 text-[#D8B48A]" />
                          <span>Shortlist</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onRequestCatalogueQuote([item])}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C59B6D]/18 hover:bg-[#C59B6D] text-[#D8B48A] hover:text-[#0D0D0F] border border-[#C59B6D]/40 text-[11px] font-extrabold uppercase tracking-[0.11em] transition-all cursor-pointer"
                    >
                      <span>Quote {item.code}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating Multi-Item BOQ Shortlist Dock */}
      {shortlistedItems.length > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 max-w-4xl mx-auto">
          <div className="p-4 sm:px-6 rounded-2xl bg-[#161412]/95 backdrop-blur-xl border border-[#C59B6D] shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 overflow-hidden w-full sm:w-auto">
              <div className="flex -space-x-2 shrink-0">
                {shortlistedItems.slice(0, 4).map((it) => (
                  <img
                    key={it.id}
                    src={it.image}
                    alt={it.code}
                    className="w-10 h-10 rounded-lg object-cover border-2 border-[#0D0D0F]"
                  />
                ))}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#D8B48A]">
                  {shortlistedItems.length} Catalogue{' '}
                  {shortlistedItems.length === 1 ? 'Piece' : 'Pieces'} Selected for BOQ
                </div>
                <div className="text-xs font-mono-tech text-[#FAF7F2]/75 truncate">
                  {shortlistedItems.map((i) => i.code).join(', ')}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end shrink-0">
              <button
                type="button"
                onClick={() => setShortlistIds([])}
                className="px-3 py-2.5 rounded-xl bg-white/8 hover:bg-white/15 text-xs font-semibold text-[#FAF7F2]/75 flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
              <button
                type="button"
                onClick={() => onRequestCatalogueQuote(shortlistedItems)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C59B6D] to-[#D8B48A] text-[#0D0D0F] text-xs font-extrabold uppercase tracking-[0.13em] shadow-lg flex items-center gap-2 cursor-pointer"
              >
                <span>Request Quote for Selected ({shortlistedItems.length})</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen HD Catalogue Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-6xl bg-[#141519] border border-[#C59B6D]/40 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image Stage */}
            <div className="lg:col-span-8 relative bg-[#070709] flex items-center justify-center min-h-[300px] sm:min-h-[460px] max-h-[60vh] lg:max-h-[92vh]">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="max-w-full max-h-[58vh] lg:max-h-[88vh] object-contain"
              />

              {filteredItems.length > 1 && lightboxIndex >= 0 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem(
                        filteredItems[
                          (lightboxIndex - 1 + filteredItems.length) %
                            filteredItems.length
                        ]
                      )
                    }
                    aria-label="Previous catalogue photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[#C59B6D] text-[#FAF7F2] hover:text-[#0D0D0F] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem(
                        filteredItems[(lightboxIndex + 1) % filteredItems.length]
                      )
                    }
                    aria-label="Next catalogue photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[#C59B6D] text-[#FAF7F2] hover:text-[#0D0D0F] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <div className="absolute bottom-3 left-3 px-3 py-1 rounded-lg bg-black/75 border border-white/15 font-mono-tech text-xs text-[#D8B48A]">
                {lightboxItem.code} • Item {lightboxItem.indexNumber} of{' '}
                {MASTER_CATALOGUE_ITEMS.length}
              </div>
            </div>

            {/* Specification Sidebar */}
            <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between overflow-y-auto space-y-6 bg-[#15171C]">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-md bg-[#C59B6D]/15 border border-[#C59B6D]/40 font-mono-tech text-xs font-bold text-[#D8B48A]">
                    {lightboxItem.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxItem(null)}
                    aria-label="Close catalogue preview"
                    className="p-2 rounded-lg bg-white/8 hover:bg-white/15 text-[#FAF7F2] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <span className="text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#C59B6D]">
                    {lightboxItem.category}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF7F2] mt-1 leading-tight">
                    {lightboxItem.title}
                  </h3>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-white/10 text-xs text-[#FAF7F2]/80">
                  <div>
                    <span className="text-[#FAF7F2]/50 block">Target Environment</span>
                    <strong>{lightboxItem.application}</strong>
                  </div>
                  <div>
                    <span className="text-[#FAF7F2]/50 block">Dimensions &amp; Configuration</span>
                    <strong>{lightboxItem.dimensionsSpec}</strong>
                  </div>
                  <div>
                    <span className="text-[#FAF7F2]/50 block">Estimated Workshop Lead Time</span>
                    <strong className="text-[#D8B48A] font-mono-tech">
                      {lightboxItem.leadTime}
                    </strong>
                  </div>
                </div>

                <div className="pt-2">
                  <span className="text-[11px] font-mono-tech uppercase tracking-wider text-[#FAF7F2]/50 block mb-2">
                    Materials &amp; Hardware Specification
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {lightboxItem.materials.map((m) => (
                      <span
                        key={m}
                        className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/12 text-xs text-[#FAF7F2]/90"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    const item = lightboxItem;
                    setLightboxItem(null);
                    onRequestCatalogueQuote([item]);
                  }}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#C59B6D] to-[#D8B48A] text-[#0D0D0F] text-xs font-extrabold uppercase tracking-[0.13em] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request BOQ Quote for {lightboxItem.code}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => toggleShortlist(lightboxItem.id)}
                    className="py-2.5 px-3 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-xs font-bold text-[#FAF7F2] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {shortlistIds.includes(lightboxItem.id) ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Shortlisted</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5 text-[#D8B48A]" />
                        <span>Add Shortlist</span>
                      </>
                    )}
                  </button>

                  <a
                    href={buildWhatsAppEnquiryUrl(companyConfig.whatsappNumber, {
                      projectType: `${lightboxItem.code} (${lightboxItem.category})`,
                      description: `Please quote on catalogue item ${lightboxItem.code}: ${lightboxItem.title}.`,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-xs font-bold text-emerald-300 flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
