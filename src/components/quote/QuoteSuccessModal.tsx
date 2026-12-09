'use client';

import React from 'react';
import {
  CheckCircle2,
  X,
  ShieldCheck,
  Download,
  ArrowRight,
  MessageSquare,
} from 'lucide-react';
import { CompanyConfig, QuotationEnquiry } from '../../types';
import { buildWhatsAppEnquiryUrl } from '../../data/companyConfig';

interface QuoteSuccessModalProps {
  enquiry: QuotationEnquiry | null;
  companyConfig: CompanyConfig;
  onClose: () => void;
  onOpenAdmin: () => void;
}

export const QuoteSuccessModal: React.FC<QuoteSuccessModalProps> = ({
  enquiry,
  companyConfig,
  onClose,
  onOpenAdmin,
}) => {
  if (!enquiry) return null;

  const whatsappUrl = buildWhatsAppEnquiryUrl(companyConfig.whatsappNumber, {
    name: enquiry.name,
    organisation: enquiry.organisation,
    projectType: enquiry.selectedCategories.join(', '),
    description: `${enquiry.projectDescription} (Location: ${enquiry.city})`,
    referenceCode: enquiry.id,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-2xl bg-[#FAF7F2] text-[#141416] rounded-sm shadow-2xl overflow-hidden border border-[#C59B6D]/45">
        {/* Top Confirmation Banner */}
        <div className="bg-gradient-to-r from-[#0D0D0F] via-[#1C1814] to-[#43301F] p-8 text-[#FAF7F2] text-center relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close confirmation"
            className="absolute top-4 right-4 p-2 text-white/70 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-15 h-15 rounded-full bg-emerald-500/20 border-2 border-emerald-400 mx-auto flex items-center justify-center mb-3">
            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
          </div>

          <span className="text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#C59B6D] font-bold">
            Project Quotation Enquiry Registered
          </span>
          <h3 className="font-display text-3xl font-semibold text-[#FAF7F2] mt-1">
            Reference: {enquiry.id}
          </h3>
          <p className="text-xs text-[#FAF7F2]/75 mt-1">
            Logged with Afri Fitters Joinery Estimations ({companyConfig.physicalAddress})
          </p>
        </div>

        {/* Summary Body */}
        <div className="p-6 sm:p-8 space-y-5 text-sm">
          <div className="p-4 bg-white rounded-sm border border-[#E2D9C8] space-y-2.5 text-xs">
            <div className="flex justify-between items-center pb-2 border-b border-[#EFE9DD]">
              <span className="text-[#6E655B] font-mono-tech">Client / Organisation</span>
              <span className="font-bold text-[#141416]">
                {enquiry.name} • {enquiry.organisation}
              </span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-[#EFE9DD]">
              <span className="text-[#6E655B] font-mono-tech">Site Location</span>
              <span className="font-semibold text-[#2A2622]">
                {enquiry.city}, {enquiry.province}
              </span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-[#EFE9DD]">
              <span className="text-[#6E655B] font-mono-tech">Project Scope</span>
              <span className="font-semibold text-[#2A2622]">
                {enquiry.facilityType} ({enquiry.estimatedAreaM2} m²)
              </span>
            </div>
            <div className="flex justify-between items-center gap-4">
              <span className="text-[#6E655B] font-mono-tech shrink-0">Divisions</span>
              <span className="font-bold text-[#9B6B43] text-right">
                {enquiry.selectedCategories.join(', ')}
              </span>
            </div>
          </div>

          {/* Gauteng Next Steps */}
          <div className="space-y-2.5">
            <h4 className="font-mono-tech font-bold text-[11px] uppercase tracking-[0.15em] text-[#6E655B]">
              What Happens Next (Gauteng Turnaround SLA):
            </h4>
            <div className="space-y-2 text-xs text-[#3C3731]">
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#0D0D0F] text-[#C59B6D] flex items-center justify-center font-bold text-[10px] shrink-0">
                  1
                </span>
                <span>
                  <strong>Estimator Review:</strong> Our master joinery estimator reviews your spatial brief and finish requirements within 4 business hours.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#0D0D0F] text-[#C59B6D] flex items-center justify-center font-bold text-[10px] shrink-0">
                  2
                </span>
                <span>
                  <strong>Laser Site Measure &amp; Samples:</strong> We contact you at{' '}
                  <span className="font-mono-tech font-semibold text-[#141416]">{enquiry.telephone}</span>{' '}
                  to confirm on-site measurement and timber/stone sample viewing.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#0D0D0F] text-[#C59B6D] flex items-center justify-center font-bold text-[10px] shrink-0">
                  3
                </span>
                <span>
                  <strong>Itemized ZAR BOQ Proposal:</strong> You receive a formal quotation detailing cabinetry, countertops, LED hardware, fitting labour, and 15% VAT.
                </span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-50 rounded-sm border border-emerald-200 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-900">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>POPIA Consent Verified • Synced to Afri Fitters Operations Queue</span>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:underline"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Send Ref to WhatsApp ({companyConfig.emergencyHotline})</span>
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#EFE9DD] border-t border-[#DFD6C5] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="text-xs text-[#9B6B43] hover:underline font-bold flex items-center gap-1 cursor-pointer"
          >
            <span>Track in Admin Operations Portal</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 bg-white border border-[#D8CFC0] text-[#3C3731] rounded-sm text-xs font-semibold hover:bg-gray-50 flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Print Summary</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 bg-[#0D0D0F] text-[#FAF7F2] rounded-sm text-xs font-bold hover:bg-[#26221E] cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
