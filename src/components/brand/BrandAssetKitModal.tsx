import React, { useState } from 'react';
import {
  X,
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  Palette,
  Type,
  Layers,
} from 'lucide-react';
import { AfriFittersLogo } from './AfriFittersLogo';
import { getCompanyConfig } from '../../data/companyConfig';

interface BrandAssetKitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrandAssetKitModal: React.FC<BrandAssetKitModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'logos' | 'colors' | 'typography' | 'social'>('logos');
  const config = getCompanyConfig();

  if (!isOpen) return null;

  const copyToClipboard = (hex: string, name: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(name);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const brandColors = [
    {
      name: 'Charcoal Black',
      hex: '#0D0D0F',
      role: 'Primary Architectural Canvas, Headers & Showroom Framing',
    },
    {
      name: 'Architectural Slate',
      hex: '#151619',
      role: 'Elevated Card Surfaces, Modals & Structural Containers',
    },
    {
      name: 'Brushed Champagne Bronze',
      hex: '#C59B6D',
      role: 'Primary Brand Accent, Mitered Monogram & Call-to-Action Buttons',
    },
    {
      name: 'Natural African Walnut',
      hex: '#9B6B43',
      role: 'Warm Timber Craft Highlights, Badges & Editorial Rules',
    },
    {
      name: 'Warm Architectural Ivory',
      hex: '#FAF7F2',
      role: 'Light Editorial Spreads, High-Contrast Typography & Clean Space',
    },
    {
      name: 'Gallery Warm Sand',
      hex: '#F4EFE6',
      role: 'Secondary Light Surface, Borders & Specification Cards',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#FAF7F2] text-[#141416] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-[#C59B6D]/40">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#0D0D0F] text-[#FAF7F2]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#C59B6D]/20 flex items-center justify-center border border-[#C59B6D]/45">
              <Layers className="w-4 h-4 text-[#C59B6D]" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-[#FAF7F2]">
                Afri Fitters Brand Identity &amp; Asset Guidelines
              </h3>
              <p className="text-xs text-[#FAF7F2]/65">
                Crafting Spaces. Creating Experiences. — Corporate Design System
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-white/70 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto border-b border-[#DFD6C5] px-6 bg-[#EFE9DD]">
          {[
            { id: 'logos', label: 'Logo Suite', icon: <Layers className="w-4 h-4" /> },
            { id: 'colors', label: 'Colour Palette', icon: <Palette className="w-4 h-4" /> },
            { id: 'typography', label: 'Typography', icon: <Type className="w-4 h-4" /> },
            { id: 'social', label: 'Social Brand Assets', icon: <ExternalLink className="w-4 h-4" /> },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id as typeof activeTab)}
              className={`py-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                activeTab === t.id
                  ? 'border-[#9B6B43] text-[#9B6B43]'
                  : 'border-transparent text-[#5E574F] hover:text-[#141416]'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === 'logos' && (
            <div className="space-y-6">
              <div className="p-4 bg-white rounded-xl border border-[#E2D9C8] text-xs sm:text-sm text-[#3C3731] leading-relaxed">
                <strong className="text-[#141416]">Architectural Rationale:</strong> The Afri Fitters emblem frames a precision geometric <strong>&ldquo;AF&rdquo;</strong> monogram within four 45-degree mitered joinery corners—symbolising cabinetmaker accuracy, structural alignment, and refined contemporary African interior architecture.
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 bg-[#0D0D0F] border border-white/10 rounded-xl flex flex-col justify-between">
                  <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#C59B6D] mb-4">
                    1. Primary Reversed Horizontal (Dark Showroom Surfaces)
                  </div>
                  <div className="py-6 flex items-center justify-center">
                    <AfriFittersLogo variant="light" size="lg" />
                  </div>
                  <div className="text-xs text-[#FAF7F2]/55 mt-2 border-t border-white/10 pt-2">
                    Usage: Primary website header, dark architectural presentations &amp; signage.
                  </div>
                </div>

                <div className="p-6 bg-white border border-[#E2D9C8] rounded-xl flex flex-col justify-between">
                  <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#9B6B43] mb-4">
                    2. Editorial Light Surface Horizontal
                  </div>
                  <div className="py-6 flex items-center justify-center">
                    <AfriFittersLogo variant="dark" size="lg" />
                  </div>
                  <div className="text-xs text-[#645D54] mt-2 border-t border-[#EFE9DD] pt-2">
                    Usage: Printed BOQ quotations, invoices, architectural drawings &amp; letterheads.
                  </div>
                </div>

                <div className="p-6 bg-white border border-[#E2D9C8] rounded-xl flex flex-col justify-between">
                  <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#9B6B43] mb-4">
                    3. Centered Stacked Crest
                  </div>
                  <div className="py-6 flex items-center justify-center">
                    <AfriFittersLogo variant="stacked" size="md" />
                  </div>
                  <div className="text-xs text-[#645D54] mt-2 border-t border-[#EFE9DD] pt-2">
                    Usage: Workshop uniform embroidery, cabinet maker brass plates &amp; stamps.
                  </div>
                </div>

                <div className="p-6 bg-[#EFE9DD] border border-[#DFD6C5] rounded-xl flex flex-col justify-between">
                  <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#684326] mb-4">
                    4. Standalone Miter-Joint Monogram &amp; Favicon
                  </div>
                  <div className="py-6 flex items-center justify-center gap-6">
                    <AfriFittersLogo variant="mark-only" size="lg" />
                    <AfriFittersLogo variant="mark-only" size="md" />
                    <AfriFittersLogo variant="mark-only" size="sm" />
                  </div>
                  <div className="text-xs text-[#645D54] mt-2 border-t border-[#DFD6C5] pt-2">
                    Usage: Browser favicon, WhatsApp business avatar &amp; drawing title-blocks.
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'colors' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {brandColors.map((color) => (
                <div
                  key={color.name}
                  className="border border-[#E2D9C8] rounded-xl overflow-hidden shadow-xs bg-white"
                >
                  <div
                    className="h-20 w-full relative border-b border-black/5"
                    style={{ backgroundColor: color.hex }}
                  >
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-[10px] font-mono-tech font-bold bg-black/55 text-white">
                      {color.hex}
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="font-bold text-sm text-[#141416]">{color.name}</div>
                    <div className="text-xs text-[#645D54] mt-0.5 leading-snug">{color.role}</div>
                    <div className="mt-3 flex items-center justify-between pt-2 border-t border-[#EFE9DD]">
                      <span className="font-mono-tech text-xs text-[#3C3731]">{color.hex}</span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(color.hex, color.name)}
                        className="p-1.5 hover:bg-[#EFE9DD] rounded text-[#645D54] hover:text-[#9B6B43] cursor-pointer"
                        title="Copy HEX"
                      >
                        {copiedColor === color.name ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'typography' && (
            <div className="space-y-4">
              <div className="p-6 bg-white border border-[#E2D9C8] rounded-xl space-y-2">
                <div className="text-xs font-mono-tech font-bold text-[#9B6B43] uppercase tracking-wider">
                  Editorial Display Serif
                </div>
                <h4 className="font-display text-3xl sm:text-4xl font-semibold text-[#141416]">
                  Cormorant Garamond — Crafting Spaces. Creating Experiences.
                </h4>
                <p className="text-xs sm:text-sm text-[#645D54]">
                  Used for hero statements, architectural section headers, and luxury interior storytelling.
                </p>
              </div>

              <div className="p-6 bg-white border border-[#E2D9C8] rounded-xl space-y-2">
                <div className="text-xs font-mono-tech font-bold text-[#9B6B43] uppercase tracking-wider">
                  Architectural Grotesque Sans &amp; Technical Monospace
                </div>
                <h4 className="font-sans-arch text-2xl font-bold text-[#141416]">
                  Plus Jakarta Sans + JetBrains Mono
                </h4>
                <p className="text-xs sm:text-sm text-[#645D54]">
                  Clean geometric readability for navigation, BOQ specifications, material tags, and quotation forms.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'social' && (
            <div className="space-y-5">
              <div className="border border-[#E2D9C8] rounded-xl overflow-hidden bg-white">
                <div className="bg-[#EFE9DD] px-4 py-2 text-xs font-bold text-[#5E574F] border-b border-[#DFD6C5]">
                  Corporate LinkedIn / Facebook Cover Banner
                </div>
                <div className="relative h-44 bg-gradient-to-r from-[#0D0D0F] via-[#1C1814] to-[#4A3522] p-6 flex items-center justify-between text-[#FAF7F2] overflow-hidden">
                  <div className="relative z-10 max-w-lg">
                    <AfriFittersLogo variant="light" />
                    <h5 className="font-display text-2xl font-semibold text-[#FAF7F2] mt-2">
                      Crafting Spaces. Creating Experiences.
                    </h5>
                    <p className="text-xs text-[#C59B6D] mt-1 font-mono-tech">
                      Johannesburg • Pretoria • Gauteng • {config.telephone}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#EFE9DD] border-t border-[#DFD6C5] flex items-center justify-between text-xs text-[#5E574F]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>{config.legalCompanyName} Brand Standards</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#0D0D0F] text-[#FAF7F2] rounded-lg font-semibold hover:bg-[#26221E] cursor-pointer"
          >
            Close Guidelines
          </button>
        </div>
      </div>
    </div>
  );
};
