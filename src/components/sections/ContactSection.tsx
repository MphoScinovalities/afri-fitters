import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Send,
  AlertCircle,
  FileCheck,
} from 'lucide-react';
import { CompanyConfig, QuotationEnquiry } from '../../types';
import { PROJECT_TYPES } from '../../data/afriFittersData';
import { submitEnquiry } from '../../lib/erpStore';
import { buildWhatsAppEnquiryUrl } from '../../data/companyConfig';

interface ContactSectionProps {
  companyConfig: CompanyConfig;
  prefilledProjectType: string;
  prefilledDescription: string;
  onOpenQuoteWizard: (prefillService?: string) => void;
  onQuickEnquirySuccess: (enquiry: QuotationEnquiry) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  companyConfig,
  prefilledProjectType,
  prefilledDescription,
  onOpenQuoteWizard,
  onQuickEnquirySuccess,
}) => {
  const [name, setName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState(prefilledProjectType || PROJECT_TYPES[0]);
  const [description, setDescription] = useState(prefilledDescription || '');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  React.useEffect(() => {
    if (prefilledProjectType) {
      const matched = PROJECT_TYPES.find((pt) =>
        pt.toLowerCase().includes(prefilledProjectType.toLowerCase().split(' ')[0])
      );
      if (matched) setProjectType(matched);
    }
  }, [prefilledProjectType]);

  React.useEffect(() => {
    if (prefilledDescription) {
      setDescription(prefilledDescription);
    }
  }, [prefilledDescription]);

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your full name or contact person.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!phone.trim() || phone.replace(/[^\d]/g, '').length < 7) {
      setError('Please enter a valid contact telephone or mobile number.');
      return;
    }
    if (!description.trim() || description.trim().length < 12) {
      setError('Please describe your carpentry, cabinetry, or shopfitting requirements.');
      return;
    }

    setIsSubmitting(true);
    const saved = await submitEnquiry({
      name: name.trim(),
      organisation: organisation.trim() || 'Private Client',
      email: email.trim(),
      telephone: phone.trim(),
      province: 'Gauteng',
      city: 'Johannesburg / Gauteng',
      facilityType: projectType,
      spaceProfile: 'Custom Interior Fit-Out',
      projectDescription: description.trim(),
      selectedCategories: [projectType],
      estimatedUnits: 1,
      estimatedAreaM2: 60,
      preferredFinish: 'Custom Timber, Stone & Hardware Specification',
      installationType: 'New Custom Fit-Out',
      requiredDate: new Date(Date.now() + 21 * 86400000).toISOString().split('T')[0],
      siteMeasureRequired: true,
      lightingAndPowerRequired: true,
      budgetRange: 'To Be Assessed on Site',
      popiaConsent: true,
    });
    setIsSubmitting(false);
    setName('');
    setOrganisation('');
    setEmail('');
    setPhone('');
    setDescription('');
    onQuickEnquirySuccess(saved);
  };

  const whatsappDirectUrl = buildWhatsAppEnquiryUrl(companyConfig.whatsappNumber, {
    name: name.trim(),
    organisation: organisation.trim(),
    projectType,
    description: description.trim(),
  });

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-28 bg-[#0D0D0F] text-[#FAF7F2] bg-slatted-pattern border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C59B6D]/12 text-[#C59B6D] border border-[#C59B6D]/30 text-xs font-mono-tech font-semibold uppercase tracking-[0.18em]">
            <Phone className="w-3.5 h-3.5" />
            <span>Direct Joinery &amp; Shopfitting Desk</span>
          </div>

          <h2
            id="contact-heading"
            className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF7F2] leading-[1.08]"
          >
            Contact Our{' '}
            <span className="italic font-medium text-[#D8B48A]">Gauteng Workshop &amp; Team.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#FAF7F2]/70 leading-relaxed max-w-2xl mx-auto">
            Schedule an on-site laser measurement, request an itemized Bill of Quantities quotation, or share site drawings directly with our Lyndhurst, Johannesburg estimators.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Canonical Company Contact Cards (5 Columns) */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            {/* Landline & Direct Call Numbers */}
            <div className="p-6 bg-[#151619] rounded-2xl border border-white/10 hover:border-[#C59B6D] transition-all duration-300 flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-[#0D0D0F] border border-[#C59B6D]/35 text-[#C59B6D] flex items-center justify-center group-hover:bg-[#C59B6D] group-hover:text-[#0D0D0F] transition-all shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1.5 flex-1">
                <div className="text-[11px] font-mono-tech font-semibold uppercase tracking-wider text-[#FAF7F2]/50">
                  Landline &amp; Direct Call Numbers
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a
                    href={`tel:${companyConfig.telephone.replace(/\s+/g, '')}`}
                    className="text-lg sm:text-xl font-extrabold text-[#FAF7F2] hover:text-[#C59B6D] transition-colors"
                    title="Call Landline"
                  >
                    {companyConfig.telephone}
                  </a>
                  <span className="text-white/25">•</span>
                  <a
                    href={`tel:${companyConfig.emergencyHotline.replace(/\s+/g, '')}`}
                    className="text-lg sm:text-xl font-extrabold text-[#D8B48A] hover:text-[#FAF7F2] transition-colors"
                    title="Call Mobile Desk"
                  >
                    {companyConfig.emergencyHotline}
                  </a>
                </div>
                <div className="text-xs text-[#FAF7F2]/55">
                  Landline (011) &amp; direct mobile call line for estimations &amp; site visits
                </div>
              </div>
            </div>

            {/* WhatsApp & Mobile Dispatch Hotline */}
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-[#151619] rounded-2xl border border-white/10 hover:border-emerald-500 transition-all duration-300 flex items-start gap-4 group"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center group-hover:bg-emerald-500 transition-all shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-mono-tech font-semibold uppercase tracking-wider text-emerald-400">
                  WhatsApp &amp; Site Enquiries Hotline
                </div>
                <div className="text-xl font-extrabold text-[#FAF7F2] group-hover:text-emerald-400 transition-colors mt-0.5">
                  {companyConfig.emergencyHotline}
                </div>
                <div className="text-xs text-[#FAF7F2]/55 mt-1">
                  Instant site photo sharing, drawings &amp; rapid quotes
                </div>
              </div>
            </a>

            {/* Official Email */}
            <a
              href={`mailto:${companyConfig.email}`}
              className="p-6 bg-[#151619] rounded-2xl border border-white/10 hover:border-[#C59B6D] transition-all duration-300 flex items-start gap-4 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0D0D0F] border border-[#C59B6D]/35 text-[#C59B6D] flex items-center justify-center group-hover:bg-[#C59B6D] group-hover:text-[#0D0D0F] transition-all shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-mono-tech font-semibold uppercase tracking-wider text-[#FAF7F2]/50">
                  Official Tender &amp; Email Inquiries
                </div>
                <div className="text-base sm:text-lg font-bold text-[#FAF7F2] group-hover:text-[#C59B6D] transition-colors mt-0.5 break-all">
                  {companyConfig.email}
                </div>
                <div className="text-xs text-[#FAF7F2]/55 mt-1">
                  Formal RFPs, architectural floorplans &amp; BOQ specs
                </div>
              </div>
            </a>

            {/* Physical Workshop & Office */}
            <a
              href={companyConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-[#151619] rounded-2xl border border-white/10 hover:border-[#C59B6D]/60 transition-all flex items-start gap-4 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0D0D0F] border border-[#C59B6D]/35 text-[#C59B6D] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-mono-tech font-semibold uppercase tracking-wider text-[#FAF7F2]/50">
                  Physical Workshop &amp; Office
                </div>
                <div className="text-sm font-bold text-[#FAF7F2] group-hover:text-[#C59B6D] transition-colors mt-0.5 leading-snug">
                  {companyConfig.physicalAddress}
                </div>
                <div className="text-xs text-[#FAF7F2]/55 mt-1.5 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C59B6D]" />
                  <span>Mon – Fri: 07:30 – 17:00 | Gauteng &amp; National</span>
                </div>
              </div>
            </a>
          </div>

          {/* Right Column: Validated Quick Enquiry Form + 4-Step Commercial Wizard Trigger (7 Columns) */}
          <div className="lg:col-span-7 bg-[#151619] rounded-3xl p-6 sm:p-10 border border-white/12 shadow-2xl flex flex-col justify-between space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#C59B6D]">
                  Direct Quotation Intake
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF7F2] mt-0.5">
                  Submit Project Brief Online
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onOpenQuoteWizard(projectType)}
                className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C59B6D]/15 hover:bg-[#C59B6D] text-[#C59B6D] hover:text-[#0D0D0F] border border-[#C59B6D]/40 text-xs font-bold uppercase tracking-[0.1em] transition-all cursor-pointer"
              >
                <FileCheck className="w-4 h-4" />
                <span>4-Step Commercial BOQ Wizard</span>
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/35 text-xs text-rose-300 flex items-center gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleQuickSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#FAF7F2]/75 mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Andries Leemisa"
                    className="w-full px-4 py-3 rounded-xl bg-[#0D0D0F] border border-white/15 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/30 focus:outline-none focus:border-[#C59B6D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-org"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#FAF7F2]/75 mb-1.5"
                  >
                    Company / Property (Optional)
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={organisation}
                    onChange={(e) => setOrganisation(e.target.value)}
                    placeholder="e.g. Sandton Hospitality Group"
                    className="w-full px-4 py-3 rounded-xl bg-[#0D0D0F] border border-white/15 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/30 focus:outline-none focus:border-[#C59B6D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#FAF7F2]/75 mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@company.co.za"
                    className="w-full px-4 py-3 rounded-xl bg-[#0D0D0F] border border-white/15 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/30 focus:outline-none focus:border-[#C59B6D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#FAF7F2]/75 mb-1.5"
                  >
                    Phone / Mobile Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="083 432 8394"
                    className="w-full px-4 py-3 rounded-xl bg-[#0D0D0F] border border-white/15 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/30 focus:outline-none focus:border-[#C59B6D]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-type"
                  className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#FAF7F2]/75 mb-1.5"
                >
                  Type of Project *
                </label>
                <select
                  id="contact-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#0D0D0F] border border-white/15 text-sm text-[#FAF7F2] focus:outline-none focus:border-[#C59B6D]"
                >
                  {PROJECT_TYPES.map((pt) => (
                    <option key={pt} value={pt} className="bg-[#151619]">
                      {pt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-desc"
                  className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#FAF7F2]/75 mb-1.5"
                >
                  Project Description *
                </label>
                <textarea
                  id="contact-desc"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your required counters, cabinetry, shopfitting scope, preferred wood/stone finishes, and location..."
                  className="w-full px-4 py-3 rounded-xl bg-[#0D0D0F] border border-white/15 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/30 focus:outline-none focus:border-[#C59B6D] resize-y"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#FAF7F2]/75 pt-1">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>POPIA Compliant Commercial Intake</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C59B6D] shrink-0" />
                  <span>24-Hour Gauteng Quotation Turnaround</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-4 px-7 bg-gradient-to-r from-[#C59B6D] to-[#D8B48A] hover:from-[#D8B48A] hover:to-[#C59B6D] text-[#0D0D0F] font-extrabold text-xs sm:text-sm uppercase tracking-[0.14em] rounded-xl shadow-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Registering Enquiry...' : 'Submit Project Enquiry'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 px-5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 border border-emerald-500/45 text-emerald-300 hover:text-white font-bold text-xs uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
