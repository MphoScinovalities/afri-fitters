import React, { useEffect, useState } from 'react';
import {
  Send,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  SlidersHorizontal,
  RotateCcw,
} from 'lucide-react';
import { CompanyConfig, EnquirySubmission } from '../../types';
import { PROJECT_TYPES } from '../../data/afriFittersData';
import { buildWhatsAppEnquiryUrl } from '../../data/companyConfig';

interface ContactSectionProps {
  companyConfig: CompanyConfig;
  prefilledProjectType: string;
  prefilledDescription: string;
  onOpenConfig: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  description?: string;
}

const ENQUIRIES_STORAGE_KEY = 'afri_fitters_enquiries_v1';

export const ContactSection: React.FC<ContactSectionProps> = ({
  companyConfig,
  prefilledProjectType,
  prefilledDescription,
  onOpenConfig,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [description, setDescription] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<EnquirySubmission | null>(null);
  const [whatsappNotice, setWhatsappNotice] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledProjectType) {
      const matched = PROJECT_TYPES.find((pt) =>
        pt.toLowerCase().includes(prefilledProjectType.toLowerCase().split(' ')[0])
      );
      if (matched) {
        setProjectType(matched);
      }
      setSubmittedRecord(null);
    }
  }, [prefilledProjectType]);

  useEffect(() => {
    if (prefilledDescription) {
      setDescription(prefilledDescription);
      setSubmittedRecord(null);
    }
  }, [prefilledDescription]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name or company contact name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsCount = phone.replace(/[^\d]/g, '').length;
    if (!phone.trim() || digitsCount < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number (at least 7 digits).';
    }
    if (!projectType) {
      nextErrors.projectType = 'Please select the type of project.';
    }
    if (!description.trim() || description.trim().length < 15) {
      nextErrors.description =
        'Please briefly describe your project scope, dimensions, or site requirements (min 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setWhatsappNotice(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    const refNumber = `AF-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;

    const record: EnquirySubmission = {
      id: `${Date.now()}`,
      referenceCode: refNumber,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      projectType,
      description: description.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      if (companyConfig.enquiryWebhookUrl) {
        await fetch(companyConfig.enquiryWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(record),
        });
      }
    } catch {
      // Preserve offline/local capture even if external webhook is unreachable
    }

    try {
      const existingRaw = window.localStorage.getItem(ENQUIRIES_STORAGE_KEY);
      const existing: EnquirySubmission[] = existingRaw ? JSON.parse(existingRaw) : [];
      window.localStorage.setItem(
        ENQUIRIES_STORAGE_KEY,
        JSON.stringify([record, ...existing].slice(0, 50))
      );
    } catch {
      // Ignore localStorage quota issues
    }

    setIsSubmitting(false);
    setSubmittedRecord(record);
  };

  const handleWhatsAppEnquiry = () => {
    setWhatsappNotice(null);
    const url = buildWhatsAppEnquiryUrl(companyConfig.whatsappNumber, {
      name: name.trim() || submittedRecord?.name,
      projectType: projectType || submittedRecord?.projectType,
      description: description.trim() || submittedRecord?.description,
      referenceCode: submittedRecord?.referenceCode,
    });

    if (!url) {
      setWhatsappNotice(
        'WhatsApp phone number is currently set to a configurable placeholder. Click "Configure Contact Details" to enter the official Afri Fitters WhatsApp number.'
      );
      return;
    }

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setProjectType(PROJECT_TYPES[0]);
    setDescription('');
    setErrors({});
    setSubmittedRecord(null);
    setWhatsappNotice(null);
  };

  const hasConfirmedPhone = !companyConfig.phoneDisplay.startsWith('[');
  const hasConfirmedEmail = !companyConfig.emailDisplay.startsWith('[');

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 lg:py-28 bg-[#0D0D0F] text-[#FAF7F2] bg-slatted-pattern"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#C59B6D] block">
            Contact &amp; Project Enquiries
          </span>
          <h2
            id="contact-heading"
            className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF7F2] leading-[1.08]"
          >
            Start Your Custom{' '}
            <span className="italic font-medium text-[#D8B48A]">Carpentry &amp; Fit-Out Brief.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FAF7F2]/70 leading-relaxed">
            Share your residential, hospitality, or commercial project details below to request a tailored quotation or site consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Configurable Direct Channels (5 Columns) */}
          <div className="lg:col-span-5 space-y-4">
            {/* WhatsApp Direct Card */}
            <div className="p-6 rounded-2xl bg-[#151619] border border-emerald-500/30 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center text-emerald-400">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-emerald-400">
                      Instant WhatsApp Channel
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#FAF7F2]">
                      WhatsApp Project Desk
                    </h3>
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#FAF7F2]/75 leading-relaxed">
                Send site photographs, architectural drawings, or counter dimensions directly via WhatsApp for rapid scoping.
              </p>

              <button
                type="button"
                onClick={handleWhatsAppEnquiry}
                className="w-full py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  {companyConfig.whatsappNumber
                    ? `WhatsApp Enquiry (+${companyConfig.whatsappNumber})`
                    : 'WhatsApp Enquiry (Configurable)'}
                </span>
              </button>

              {whatsappNotice && (
                <div
                  role="status"
                  className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200 space-y-2"
                >
                  <p>{whatsappNotice}</p>
                  <button
                    type="button"
                    onClick={onOpenConfig}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#C59B6D] underline cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Configure Official Contact Details</span>
                  </button>
                </div>
              )}
            </div>

            {/* Configurable Company Contact Details Cards */}
            <div className="p-6 rounded-2xl bg-[#151619] border border-white/10 space-y-5">
              <div className="flex items-center justify-between border-b border-white/8 pb-3.5">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#C59B6D]">
                  Company Contact Details
                </span>
                <button
                  type="button"
                  onClick={onOpenConfig}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#FAF7F2]/70 hover:text-[#C59B6D] transition-colors cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Configure</span>
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#C59B6D] shrink-0 mt-1" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#FAF7F2]/50">
                      Telephone
                    </p>
                    {hasConfirmedPhone ? (
                      <a
                        href={`tel:${companyConfig.phoneDisplay.replace(/\s+/g, '')}`}
                        className="text-sm font-semibold text-[#FAF7F2] hover:text-[#C59B6D]"
                      >
                        {companyConfig.phoneDisplay}
                      </a>
                    ) : (
                      <p className="text-xs font-mono-tech text-[#FAF7F2]/65">
                        {companyConfig.phoneDisplay}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#C59B6D] shrink-0 mt-1" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#FAF7F2]/50">
                      Email Enquiries
                    </p>
                    {hasConfirmedEmail ? (
                      <a
                        href={`mailto:${companyConfig.emailDisplay}`}
                        className="text-sm font-semibold text-[#FAF7F2] hover:text-[#C59B6D] break-all"
                      >
                        {companyConfig.emailDisplay}
                      </a>
                    ) : (
                      <p className="text-xs font-mono-tech text-[#FAF7F2]/65">
                        {companyConfig.emailDisplay}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#C59B6D] shrink-0 mt-1" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#FAF7F2]/50">
                      Workshop &amp; Showroom
                    </p>
                    <p className="text-xs font-mono-tech text-[#FAF7F2]/65">
                      {companyConfig.workshopLocation}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#C59B6D] shrink-0 mt-1" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#FAF7F2]/50">
                      Operating Hours
                    </p>
                    <p className="text-xs text-[#FAF7F2]/75">{companyConfig.operatingHours}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Project Enquiry Form (7 Columns) */}
          <div className="lg:col-span-7 p-6 sm:p-10 rounded-2xl bg-[#151619] border border-white/12 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            {submittedRecord ? (
              <div className="py-6 space-y-6" role="status" aria-live="polite">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-7 h-7" />
                </div>

                <div className="space-y-2">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#C59B6D]">
                    Enquiry Logged • Ref {submittedRecord.referenceCode}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF7F2]">
                    Thank You, {submittedRecord.name}.
                  </h3>
                  <p className="text-sm text-[#FAF7F2]/75 leading-relaxed max-w-xl">
                    Your enquiry for <strong className="text-[#FAF7F2]">{submittedRecord.projectType}</strong> has been prepared and saved under reference{' '}
                    <span className="font-mono-tech text-[#D8B48A]">{submittedRecord.referenceCode}</span>. You can also forward this brief directly via WhatsApp or email below.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1.5 text-xs text-[#FAF7F2]/75">
                  <p>
                    <span className="text-[#FAF7F2]/50">Contact:</span> {submittedRecord.email} • {submittedRecord.phone}
                  </p>
                  <p>
                    <span className="text-[#FAF7F2]/50">Project Summary:</span> {submittedRecord.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleWhatsAppEnquiry}
                    className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Reference via WhatsApp</span>
                  </button>

                  {hasConfirmedEmail && (
                    <a
                      href={`mailto:${companyConfig.emailDisplay}?subject=${encodeURIComponent(
                        `Afri Fitters Enquiry [${submittedRecord.referenceCode}] - ${submittedRecord.projectType}`
                      )}&body=${encodeURIComponent(
                        `Name: ${submittedRecord.name}\nPhone: ${submittedRecord.phone}\nEmail: ${submittedRecord.email}\nProject Type: ${submittedRecord.projectType}\n\nProject Description:\n${submittedRecord.description}`
                      )}`}
                      className="px-6 py-3.5 rounded-xl bg-[#C59B6D] hover:bg-[#D5B084] text-[#0D0D0F] text-xs font-bold uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email Client</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-5 py-3.5 rounded-xl bg-white/6 hover:bg-white/12 border border-white/15 text-[#FAF7F2]/80 text-xs font-semibold uppercase tracking-[0.12em] inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Submit Another Enquiry</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block font-mono-tech text-[11px] uppercase tracking-[0.15em] text-[#FAF7F2]/80 mb-2"
                    >
                      Full Name / Company *
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="e.g. Thabo Mokoena / Horizon Hospitality"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={`w-full px-4 py-3.5 rounded-xl bg-[#0D0D0F] border text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/30 focus:outline-none focus:border-[#C59B6D] transition-colors ${
                        errors.name ? 'border-rose-500/80' : 'border-white/15'
                      }`}
                    />
                    {errors.name && (
                      <p id="error-name" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block font-mono-tech text-[11px] uppercase tracking-[0.15em] text-[#FAF7F2]/80 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="name@company.co.za"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`w-full px-4 py-3.5 rounded-xl bg-[#0D0D0F] border text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/30 focus:outline-none focus:border-[#C59B6D] transition-colors ${
                        errors.email ? 'border-rose-500/80' : 'border-white/15'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block font-mono-tech text-[11px] uppercase tracking-[0.15em] text-[#FAF7F2]/80 mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+27 82 000 0000"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`w-full px-4 py-3.5 rounded-xl bg-[#0D0D0F] border text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/30 focus:outline-none focus:border-[#C59B6D] transition-colors ${
                        errors.phone ? 'border-rose-500/80' : 'border-white/15'
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Type of Project */}
                  <div>
                    <label
                      htmlFor="enquiry-project-type"
                      className="block font-mono-tech text-[11px] uppercase tracking-[0.15em] text-[#FAF7F2]/80 mb-2"
                    >
                      Type of Project *
                    </label>
                    <select
                      id="enquiry-project-type"
                      name="projectType"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0D0D0F] border border-white/15 text-sm text-[#FAF7F2] focus:outline-none focus:border-[#C59B6D] transition-colors"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-[#151619] text-[#FAF7F2]">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Project Description */}
                <div>
                  <label
                    htmlFor="enquiry-description"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.15em] text-[#FAF7F2]/80 mb-2"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="enquiry-description"
                    name="description"
                    rows={4}
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }));
                    }}
                    placeholder="Tell us about your space, required cabinetry or counters, preferred finishes (timber, stone, glass, LED lighting), and target timeline..."
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'error-description' : undefined}
                    className={`w-full px-4 py-3.5 rounded-xl bg-[#0D0D0F] border text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/30 focus:outline-none focus:border-[#C59B6D] transition-colors resize-y ${
                      errors.description ? 'border-rose-500/80' : 'border-white/15'
                    }`}
                  />
                  {errors.description && (
                    <p id="error-description" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.description}</span>
                    </p>
                  )}
                </div>

                {/* Submit & WhatsApp Action Row */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-4 px-7 rounded-xl bg-[#C59B6D] hover:bg-[#D5B084] disabled:opacity-60 text-[#0D0D0F] text-xs font-bold uppercase tracking-[0.15em] flex items-center justify-center gap-2.5 transition-all shadow-[0_10px_28px_rgba(197,155,109,0.28)] cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppEnquiry}
                    className="py-4 px-6 rounded-xl bg-white/[0.05] hover:bg-emerald-600/20 border border-white/15 hover:border-emerald-500/50 text-[#FAF7F2] hover:text-emerald-300 text-xs font-semibold uppercase tracking-[0.13em] flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>Enquire via WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
