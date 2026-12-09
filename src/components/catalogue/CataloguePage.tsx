'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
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
  Trash2,
} from 'lucide-react';
import { MASTER_CATALOGUE_ITEMS } from '@/data/catalogueData';
import { PORTFOLIO_CATEGORIES } from '@/data/afriFittersData';
import { COMPANY_DETAILS } from '@/lib/constants';
import { buildWhatsAppEnquiryUrl } from '@/data/companyConfig';
import { CatalogueItem, PortfolioCategory } from '@/types';
import { useQuoteModal } from '@/components/layout/PageShell';

interface CataloguePageProps {
  initialCode?: string | null;
}

/**
 * COMPLETE 93-PIECE MASTER CATALOGUE VIEW
 * Includes ALL 93 cleaned & HD-mastered user photographs (CAT-001..CAT-093).
 * STRICT RULE: ZERO WRITING, ZERO BADGES, AND ZERO SCRIMS OVERLAID ON ANY PICTURE!
 */
export function CataloguePage({ initialCode = null }: CataloguePageProps) {
  const { openQuoteModal } = useQuoteModal();

  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'editorial' | 'schedule'>('grid');
  const [shortlistIds, setShortlistIds] = useState<string[]>([]);
  const [lightboxItem, setLightboxItem] = useState<CatalogueItem | null>(null);

  useEffect(() => {
    if (initialCode) {
      const matched = MASTER_CATALOGUE_ITEMS.find(
        (i) => i.code.toLowerCase() === initialCode.toLowerCase()
      );
      if (matched) setLightboxItem(matched);
    }
  }, [initialCode]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: MASTER_CATALOGUE_ITEMS.length };
    for (const item of MASTER_CATALOGUE_ITEMS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MASTER_CATALOGUE_ITEMS.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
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

  const requestQuoteForItems = (items: CatalogueItem[]) => {
    if (items.length === 0) {
      openQuoteModal(null, null);
      return;
    }
    const codes = items.map((i) => i.code).join(', ');
    const titles =
      items.length === 1
        ? `${items[0].code}: ${items[0].title}`
        : `${items.length} Catalogue Pieces (${codes})`;
    openQuoteModal(items[0].category, { id: codes, name: titles });
  };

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
    <div className="bg-ivory-100 text-charcoal-950 pb-24">
      {/* Sticky Filter & Search Toolbar */}
      <div className="sticky top-[96px] z-30 bg-ivory-100/96 backdrop-blur-md border-b border-ivory-300 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-3.5">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-bronze-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search CAT-001..CAT-093, reception, kitchen, bar, shopfitting, oak, quartz..."
                className="w-full pl-10 pr-9 py-2.5 rounded-sm bg-white border border-ivory-300 focus:border-bronze-500 text-xs sm:text-sm text-charcoal-950 placeholder:text-charcoal-400 outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-500 hover:text-charcoal-950 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Count, Print & Layout Mode */}
            <div className="flex flex-wrap items-center justify-between md:justify-end gap-3">
              <span className="font-mono text-xs text-charcoal-700">
                Showing <strong className="text-bronze-700">{filteredItems.length}</strong> of{' '}
                {MASTER_CATALOGUE_ITEMS.length} items
              </span>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm bg-white hover:bg-ivory-200 border border-ivory-300 text-xs font-mono font-bold text-charcoal-900 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-bronze-600" />
                <span className="hidden sm:inline">Print Schedule</span>
              </button>

              <div
                className="inline-flex rounded-sm bg-white border border-ivory-300 p-0.5"
                role="group"
                aria-label="Catalogue layout mode"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`px-2.5 py-1.5 rounded-sm text-xs font-mono font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-charcoal-950 text-ivory-50'
                      : 'text-charcoal-700 hover:text-charcoal-950'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('editorial')}
                  className={`px-2.5 py-1.5 rounded-sm text-xs font-mono font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                    viewMode === 'editorial'
                      ? 'bg-charcoal-950 text-ivory-50'
                      : 'text-charcoal-700 hover:text-charcoal-950'
                  }`}
                >
                  <Columns2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Large</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('schedule')}
                  className={`px-2.5 py-1.5 rounded-sm text-xs font-mono font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                    viewMode === 'schedule'
                      ? 'bg-charcoal-950 text-ivory-50'
                      : 'text-charcoal-700 hover:text-charcoal-950'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">QS Index</span>
                </button>
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const count = categoryCounts[cat] || 0;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-sm text-xs font-mono uppercase tracking-wider font-bold whitespace-nowrap transition-colors flex items-center gap-1.5 border cursor-pointer ${
                    active
                      ? 'bg-charcoal-950 text-ivory-50 border-charcoal-950'
                      : 'bg-white text-charcoal-800 border-ivory-300 hover:border-bronze-400'
                  }`}
                >
                  <span>{cat === 'All' ? 'All Catalogue Items' : cat}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-sm text-[10px] ${
                      active
                        ? 'bg-bronze-400 text-charcoal-950'
                        : 'bg-ivory-200 text-bronze-700'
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

      {/* Catalogue Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {filteredItems.length === 0 ? (
          <div className="p-12 bg-white border border-ivory-300 rounded-sm text-center space-y-4">
            <h3 className="font-display text-2xl font-bold text-charcoal-950">
              No matching catalogue items found
            </h3>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-5 py-2.5 rounded-sm bg-bronze-400 text-charcoal-950 text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : viewMode === 'schedule' ? (
          /* QS Schedule Table */
          <div className="bg-white border border-ivory-300 rounded-sm overflow-x-auto shadow-architectural">
            <table className="w-full text-left border-collapse min-w-[860px]">
              <thead>
                <tr className="bg-charcoal-950 text-ivory-50 text-[11px] font-mono uppercase tracking-wider">
                  <th className="py-3.5 px-4 w-24">Plate</th>
                  <th className="py-3.5 px-4 w-28">Code</th>
                  <th className="py-3.5 px-4">Installation &amp; Sector</th>
                  <th className="py-3.5 px-4">Materials &amp; Configuration</th>
                  <th className="py-3.5 px-4 w-36">Lead Time</th>
                  <th className="py-3.5 px-4 w-40 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200 text-sm">
                {filteredItems.map((item) => {
                  const isSelected = shortlistIds.includes(item.id);
                  return (
                    <tr key={item.id} className="hover:bg-ivory-100 transition-colors">
                      <td className="p-3">
                        <button
                          type="button"
                          onClick={() => setLightboxItem(item)}
                          className="w-20 h-14 rounded-sm overflow-hidden border border-ivory-300 block cursor-pointer"
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      </td>
                      <td className="p-3 font-mono text-xs font-bold text-bronze-700">
                        {item.code}
                      </td>
                      <td className="p-3">
                        <button
                          type="button"
                          onClick={() => setLightboxItem(item)}
                          className="font-bold text-charcoal-950 hover:text-bronze-600 text-left cursor-pointer"
                        >
                          {item.title}
                        </button>
                        <div className="text-xs text-charcoal-600 mt-0.5">
                          {item.category} • {item.application}
                        </div>
                      </td>
                      <td className="p-3 text-xs text-charcoal-700">
                        <div>{item.materials.join(' • ')}</div>
                        <div className="text-[11px] text-charcoal-500 mt-0.5">
                          {item.dimensionsSpec}
                        </div>
                      </td>
                      <td className="p-3 font-mono text-xs text-charcoal-800">
                        {item.leadTime}
                      </td>
                      <td className="p-3 text-right">
                        <button
                          type="button"
                          onClick={() => toggleShortlist(item.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-400'
                              : 'bg-bronze-100 hover:bg-bronze-400 text-bronze-800 hover:text-charcoal-950 border border-bronze-400'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Selected</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>Shortlist</span>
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
          /* Visual Grid (3-Col) or Large Editorial (2-Col) — ZERO WRITING ON PICTURES! */
          <div
            className={`grid gap-7 ${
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
                  className={`group bg-white rounded-sm border overflow-hidden flex flex-col justify-between float-card-shadow transition-colors ${
                    isSelected
                      ? 'border-emerald-600 ring-1 ring-emerald-500'
                      : 'border-ivory-300 hover:border-bronze-500'
                  }`}
                >
                  <div>
                    {/* 100% Pure Unobstructed Photograph — ZERO Badges or Writing Overlaid! */}
                    <div
                      onClick={() => setLightboxItem(item)}
                      className={`relative overflow-hidden bg-ivory-200 border-b border-ivory-300 cursor-pointer ${
                        viewMode === 'editorial' ? 'aspect-[16/11]' : 'aspect-[4/3]'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={`${item.code} - ${item.title}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    {/* All Codes, Categories, Titles & Materials Strictly Below the Picture */}
                    <div className="p-5 sm:p-6 space-y-2.5">
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-ivory-200 font-mono text-xs">
                        <span className="font-bold text-bronze-700">{item.code}</span>
                        <span className="text-[11px] uppercase tracking-wider text-charcoal-500 font-semibold">
                          {item.category}
                        </span>
                      </div>

                      <h2
                        onClick={() => setLightboxItem(item)}
                        className="font-display text-xl sm:text-2xl font-bold text-charcoal-950 leading-snug group-hover:text-bronze-600 transition-colors cursor-pointer"
                      >
                        {item.title}
                      </h2>

                      <p className="text-xs text-charcoal-700">
                        <strong className="text-charcoal-900">Application:</strong>{' '}
                        {item.application}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.materials.map((mat) => (
                          <span
                            key={mat}
                            className="px-2 py-0.5 rounded-sm bg-ivory-100 border border-ivory-300 text-[11px] text-charcoal-800"
                          >
                            {mat}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2 text-[11px] font-mono text-charcoal-500 flex items-center justify-between">
                        <span className="truncate pr-2">{item.dimensionsSpec}</span>
                        <span className="text-bronze-700 font-bold shrink-0">
                          {item.leadTime}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-5 sm:px-6 py-3.5 border-t border-ivory-200 bg-ivory-100/60 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleShortlist(item.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-sm text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-400'
                          : 'bg-white hover:bg-ivory-200 text-charcoal-900 border border-ivory-300'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Shortlisted</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5 text-bronze-600" />
                          <span>Shortlist</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => requestQuoteForItems([item])}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-bronze-400 hover:bg-bronze-300 text-charcoal-950 text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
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

      {/* Floating Multi-Item Shortlist Bar */}
      {shortlistedItems.length > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 max-w-4xl mx-auto">
          <div className="p-4 sm:px-6 rounded-sm bg-charcoal-950 text-ivory-50 border border-bronze-400 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 overflow-hidden w-full sm:w-auto">
              <div className="flex -space-x-2 shrink-0">
                {shortlistedItems.slice(0, 4).map((it) => (
                  <img
                    key={it.id}
                    src={it.image}
                    alt={it.code}
                    className="w-10 h-10 rounded-sm object-cover border-2 border-charcoal-950"
                  />
                ))}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-bronze-300">
                  {shortlistedItems.length} Catalogue{' '}
                  {shortlistedItems.length === 1 ? 'Piece' : 'Pieces'} Selected
                </div>
                <div className="text-xs font-mono text-ivory-200/80 truncate">
                  {shortlistedItems.map((i) => i.code).join(', ')}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end shrink-0">
              <button
                type="button"
                onClick={() => setShortlistIds([])}
                className="px-3 py-2.5 rounded-sm bg-charcoal-850 hover:bg-charcoal-800 text-xs font-mono text-ivory-200 flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
              <button
                type="button"
                onClick={() => requestQuoteForItems(shortlistedItems)}
                className="px-5 py-2.5 rounded-sm bg-bronze-400 hover:bg-bronze-300 text-charcoal-950 text-xs font-mono font-extrabold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
              >
                <span>Request Quote ({shortlistedItems.length})</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen HD Lightbox — ZERO Writing Overlaid on the Image Stage */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-charcoal-950/90 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-6xl bg-white border border-ivory-300 rounded-sm overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Pure Image Stage — Zero Overlaid Text */}
            <div className="lg:col-span-8 relative bg-charcoal-950 flex items-center justify-center min-h-[280px] sm:min-h-[450px] max-h-[58vh] lg:max-h-[92vh]">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="max-w-full max-h-[56vh] lg:max-h-[88vh] object-contain"
              />

              {filteredItems.length > 1 && lightboxIndex >= 0 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem(
                        filteredItems[
                          (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                        ]
                      )
                    }
                    aria-label="Previous catalogue photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-sm bg-white/90 hover:bg-bronze-400 text-charcoal-950 border border-ivory-300 flex items-center justify-center transition-colors cursor-pointer"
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
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-sm bg-white/90 hover:bg-bronze-400 text-charcoal-950 border border-ivory-300 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Specification Sidebar Strictly Outside the Picture */}
            <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between overflow-y-auto space-y-6 bg-ivory-100">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-ivory-300">
                  <span className="font-mono text-xs font-bold text-bronze-700">
                    {lightboxItem.code} • Item {lightboxItem.indexNumber} of{' '}
                    {MASTER_CATALOGUE_ITEMS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxItem(null)}
                    aria-label="Close catalogue preview"
                    className="p-2 rounded-sm bg-white hover:bg-ivory-200 border border-ivory-300 text-charcoal-900 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-charcoal-500 font-bold">
                    {lightboxItem.category}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-charcoal-950 mt-1 leading-tight">
                    {lightboxItem.title}
                  </h3>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-ivory-300 text-xs text-charcoal-800">
                  <div>
                    <span className="text-charcoal-500 font-mono uppercase block">
                      Target Environment
                    </span>
                    <strong>{lightboxItem.application}</strong>
                  </div>
                  <div>
                    <span className="text-charcoal-500 font-mono uppercase block">
                      Dimensions &amp; Configuration
                    </span>
                    <strong>{lightboxItem.dimensionsSpec}</strong>
                  </div>
                  <div>
                    <span className="text-charcoal-500 font-mono uppercase block">
                      Estimated Workshop Lead Time
                    </span>
                    <strong className="text-bronze-700 font-mono">
                      {lightboxItem.leadTime}
                    </strong>
                  </div>
                </div>

                <div className="pt-2 border-t border-ivory-300">
                  <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-charcoal-900 block mb-2">
                    Materials &amp; Hardware
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {lightboxItem.materials.map((m) => (
                      <span
                        key={m}
                        className="px-2.5 py-1 rounded-sm bg-white border border-ivory-300 text-xs text-charcoal-800"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-ivory-300">
                <button
                  type="button"
                  onClick={() => {
                    const item = lightboxItem;
                    setLightboxItem(null);
                    requestQuoteForItems([item]);
                  }}
                  className="w-full py-3.5 rounded-sm bg-bronze-400 hover:bg-bronze-300 text-charcoal-950 text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request Quote for {lightboxItem.code}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => toggleShortlist(lightboxItem.id)}
                    className="py-2.5 px-3 rounded-sm bg-white hover:bg-ivory-200 border border-ivory-300 text-xs font-bold text-charcoal-900 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {shortlistIds.includes(lightboxItem.id) ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Shortlisted</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5 text-bronze-600" />
                        <span>Shortlist</span>
                      </>
                    )}
                  </button>

                  <a
                    href={buildWhatsAppEnquiryUrl(COMPANY_DETAILS.contact.whatsappNumber, {
                      projectType: `${lightboxItem.code} (${lightboxItem.category})`,
                      description: `Please quote on catalogue item ${lightboxItem.code}: ${lightboxItem.title}.`,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-sm bg-emerald-700 hover:bg-emerald-600 text-xs font-bold text-white flex items-center justify-center gap-1.5"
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
}
