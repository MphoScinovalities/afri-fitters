'use client';

import React, { useState } from 'react';
import {
  PhoneCall,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  CheckCircle2,
  ShieldCheck,
  FileCheck,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { COMPANY_DETAILS } from '@/lib/constants';
import { PROJECT_TYPES } from '@/data/afriFittersData';
import { submitEnquiry } from '@/lib/erpStore';
import { buildWhatsAppEnquiryUrl } from '@/data/companyConfig';
import { useQuoteModal } from '@/components/layout/PageShell';

export function ContactSection() {
  const { openQuoteModal } = useQuoteModal();

  const [name, setName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      setError('Please enter a valid telephone or mobile number.');
      return;
    }
    if (!description.trim() || description.trim().length < 10) {
      setError('Please briefly describe your carpentry, cabinetry, or interior-fitting scope.');
      return;
    }

    setError(null);
    setIsSubmitting(true);
    const saved = await submitEnquiry({
      name: name.trim(),
      organisation: organisation.trim() || 'Direct Client Enquiry',
      email: email.trim(),
      telephone: phone.trim(),
      province: 'Gauteng',
      city: 'Johannesburg / Gauteng',
      facilityType: projectType,
      spaceProfile: projectType,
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
    setSubmittedRef(saved.id);
  };

  const whatsappUrl = buildWhatsAppEnquiryUrl(COMPANY_DETAILS.contact.whatsappNumber, {
    name: name.trim(),
    organisation: organisation.trim(),
    projectType,
    description: description.trim(),
    referenceCode: submittedRef || undefined,
  });

  return (
    <section
      id="contact"
      aria-labelledby="contact-section-heading"
      className="py-20 sm:py-28 bg-ivory-100 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left 5 Columns: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-5 h-[1.5px] bg-bronze-400 inline-block" />
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-bronze-600 font-bold">
                  Start Your Project
                </span>
              </div>
              <h2
                id="contact-section-heading"
                className="text-3xl sm:text-4xl lg:text-[2.85rem] font-display font-bold text-charcoal-950 leading-[1.08]"
              >
                Request a Carpentry or{' '}
                <span className="italic font-semibold text-bronze-600">
                  Fit-Out Quotation.
                </span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-charcoal-700 leading-relaxed">
                Share your architectural drawings, measurements, or project brief with our Lyndhurst, Johannesburg estimating team for a structured site assessment and proposal.
              </p>
            </div>

            <div className="space-y-3.5">
              {/* Landline & Direct Call */}
              <div className="p-5 rounded-sm bg-white border border-ivory-300 hover:border-bronze-400 flex items-start gap-4 float-card-shadow transition-colors">
                <div className="w-11 h-11 rounded-sm bg-bronze-100 border border-bronze-400 flex items-center justify-center shrink-0 text-bronze-700">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-charcoal-500 block">
                    Landline &amp; Direct Call Numbers
                  </span>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-0.5">
                    <a
                      href={`tel:${COMPANY_DETAILS.contact.officeTel}`}
                      className="font-display text-xl font-bold text-charcoal-950 hover:text-bronze-600 transition-colors"
                    >
                      {COMPANY_DETAILS.contact.officeDisplay}
                    </a>
                    <span className="text-ivory-400">•</span>
                    <a
                      href={`tel:${COMPANY_DETAILS.contact.mobileTel}`}
                      className="font-display text-xl font-bold text-bronze-700 hover:text-charcoal-950 transition-colors"
                    >
                      {COMPANY_DETAILS.contact.mobileDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-sm bg-white border border-ivory-300 hover:border-emerald-600 flex items-start gap-4 float-card-shadow transition-colors group block"
              >
                <div className="w-11 h-11 rounded-sm bg-emerald-50 border border-emerald-400 flex items-center justify-center shrink-0 text-emerald-700">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-charcoal-500 block">
                    WhatsApp Project Desk
                  </span>
                  <span className="font-display text-xl font-bold text-charcoal-950 group-hover:text-emerald-700 transition-colors block mt-0.5">
                    {COMPANY_DETAILS.contact.mobileDisplay}
                  </span>
                  <span className="text-xs text-charcoal-600">
                    Share site photos, dimensions &amp; quick quotation enquiries
                  </span>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${COMPANY_DETAILS.contact.email}`}
                className="p-5 rounded-sm bg-white border border-ivory-300 hover:border-bronze-400 flex items-start gap-4 float-card-shadow transition-colors group block"
              >
                <div className="w-11 h-11 rounded-sm bg-bronze-100 border border-bronze-400 flex items-center justify-center shrink-0 text-bronze-700">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-charcoal-500 block">
                    Email &amp; Architectural Drawings
                  </span>
                  <span className="font-sans text-base font-bold text-charcoal-950 group-hover:text-bronze-600 transition-colors break-all block mt-0.5">
                    {COMPANY_DETAILS.contact.email}
                  </span>
                </div>
              </a>

              {/* Workshop Location */}
              <a
                href={COMPANY_DETAILS.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-sm bg-white border border-ivory-300 hover:border-bronze-400 flex items-start gap-4 float-card-shadow transition-colors group block"
              >
                <div className="w-11 h-11 rounded-sm bg-bronze-100 border border-bronze-400 flex items-center justify-center shrink-0 text-bronze-700">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-charcoal-500 block">
                    Workshop &amp; Headquarters
                  </span>
                  <span className="text-sm font-bold text-charcoal-950 group-hover:text-bronze-600 transition-colors block mt-0.5">
                    77 Wilmington Crescent, Lyndhurst, Johannesburg
                  </span>
                  <span className="text-xs text-charcoal-600 flex items-center gap-1.5 mt-1">
                    <Clock className="w-3.5 h-3.5 text-bronze-600" />
                    <span>Mon – Fri: 07:30 – 17:00 | Gauteng &amp; South Africa</span>
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right 7 Columns: Validated Enquiry Form */}
          <div className="lg:col-span-7">
            {!submittedRef ? (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-ivory-300 rounded-sm p-6 sm:p-10 shadow-architectural space-y-5"
              >
                <div className="pb-5 border-b border-ivory-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-charcoal-950">
                      Submit Project Enquiry
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal-600 mt-0.5">
                      Complete the brief below or open our detailed 4-step commercial specification wizard.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openQuoteModal(projectType, null)}
                    className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-bronze-100 hover:bg-bronze-400 text-bronze-700 hover:text-charcoal-950 border border-bronze-400 text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <FileCheck className="w-4 h-4" />
                    <span>4-Step BOQ Wizard</span>
                  </button>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-sm bg-rose-50 border border-rose-300 text-xs text-rose-800 flex items-center gap-2 font-medium"
                  >
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="af-name"
                      className="block text-xs font-mono font-bold uppercase text-charcoal-800 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="af-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full bg-ivory-100 border border-ivory-300 rounded-sm px-4 py-3 text-sm text-charcoal-950 placeholder:text-charcoal-400 focus:outline-none focus:border-bronze-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="af-org"
                      className="block text-xs font-mono font-bold uppercase text-charcoal-800 mb-1.5"
                    >
                      Company / Venue / Residence
                    </label>
                    <input
                      id="af-org"
                      type="text"
                      value={organisation}
                      onChange={(e) => setOrganisation(e.target.value)}
                      placeholder="Company, venue, or suburb"
                      className="w-full bg-ivory-100 border border-ivory-300 rounded-sm px-4 py-3 text-sm text-charcoal-950 placeholder:text-charcoal-400 focus:outline-none focus:border-bronze-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="af-email"
                      className="block text-xs font-mono font-bold uppercase text-charcoal-800 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="af-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.co.za"
                      className="w-full bg-ivory-100 border border-ivory-300 rounded-sm px-4 py-3 text-sm text-charcoal-950 placeholder:text-charcoal-400 focus:outline-none focus:border-bronze-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="af-phone"
                      className="block text-xs font-mono font-bold uppercase text-charcoal-800 mb-1.5"
                    >
                      Telephone / Mobile Number *
                    </label>
                    <input
                      id="af-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="083 432 8394"
                      className="w-full bg-ivory-100 border border-ivory-300 rounded-sm px-4 py-3 text-sm text-charcoal-950 placeholder:text-charcoal-400 focus:outline-none focus:border-bronze-500"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="af-type"
                    className="block text-xs font-mono font-bold uppercase text-charcoal-800 mb-1.5"
                  >
                    Project Category *
                  </label>
                  <select
                    id="af-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full bg-ivory-100 border border-ivory-300 rounded-sm px-4 py-3 text-sm text-charcoal-950 focus:outline-none focus:border-bronze-500"
                  >
                    {PROJECT_TYPES.map((pt) => (
                      <option key={pt} value={pt}>
                        {pt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="af-desc"
                    className="block text-xs font-mono font-bold uppercase text-charcoal-800 mb-1.5"
                  >
                    Project Scope &amp; Requirements *
                  </label>
                  <textarea
                    id="af-desc"
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe required counters, cabinetry, shopfitting scope, preferred timber or stone finishes, and site location..."
                    className="w-full bg-ivory-100 border border-ivory-300 rounded-sm p-4 text-sm text-charcoal-950 placeholder:text-charcoal-400 focus:outline-none focus:border-bronze-500 resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="py-3.5 px-7 rounded-sm bg-bronze-400 hover:bg-bronze-300 text-charcoal-950 font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-colors flex items-center justify-center gap-2.5 shadow-sm cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Quotation Enquiry'}</span>
                  </button>

                  <span className="text-xs text-charcoal-600 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-bronze-600 shrink-0" />
                    <span>POPIA-compliant confidential intake</span>
                  </span>
                </div>
              </form>
            ) : (
              <div className="bg-white border border-emerald-500/60 rounded-sm p-8 sm:p-12 text-center shadow-architectural space-y-5 animate-fade-in">
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <span className="font-mono text-xs uppercase tracking-widest text-bronze-600 font-bold block">
                  Enquiry Logged • Reference {submittedRef}
                </span>

                <h3 className="font-display text-3xl font-bold text-charcoal-950">
                  Thank You, {name}
                </h3>

                <p className="text-sm sm:text-base text-charcoal-700 max-w-lg mx-auto leading-relaxed">
                  Your project brief for <strong>{projectType}</strong> has been registered. Our Lyndhurst estimating desk will review your requirements and contact you at <strong>{phone}</strong>.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-6 rounded-sm bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send Reference via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setName('');
                      setOrganisation('');
                      setEmail('');
                      setPhone('');
                      setDescription('');
                    }}
                    className="py-3 px-6 rounded-sm border border-ivory-300 hover:border-bronze-400 text-charcoal-900 text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
