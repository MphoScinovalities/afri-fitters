'use client';

import React, { useEffect, useState } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  UploadCloud,
  AlertCircle,
} from 'lucide-react';
import { QuotationEnquiry } from '../../types';
import { submitEnquiry } from '../../lib/erpStore';

interface QuoteWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (enquiry: QuotationEnquiry) => void;
  initialSpecItem?: { id: string; name: string } | null;
  initialService?: string | null;
}

const JOINERY_CATEGORIES = [
  {
    key: 'Hospitality Fitting',
    label: 'Hospitality Fitting (Hotel Receptions, Bars & Banquettes)',
  },
  {
    key: 'Residential Carpentry',
    label: 'Residential Carpentry (Kitchens, Wardrobes & Studies)',
  },
  {
    key: 'Commercial Shopfitting',
    label: 'Commercial Shopfitting (Malls, Retail Counters & Displays)',
  },
  {
    key: 'Reception & Front Desk Installations',
    label: 'Reception & Cinema Ticketing / Self-Service Counters',
  },
  {
    key: 'Custom Cabinetry & Joinery',
    label: 'Custom Cabinetry, Glass Vitrines & Pause Stations',
  },
  {
    key: 'Specialised Interior Fittings',
    label: 'Illuminated Counters, Fluted Screens & Bulkheads',
  },
];

export const QuoteWizard: React.FC<QuoteWizardProps> = ({
  isOpen,
  onClose,
  onSuccess,
  initialSpecItem,
  initialService,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Step 1: Contact
  const [name, setName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [email, setEmail] = useState('');
  const [telephone, setTelephone] = useState('');
  const [jobTitle, setJobTitle] = useState('');

  // Step 2: Site & Facility
  const [province, setProvince] = useState('Gauteng');
  const [city, setCity] = useState('Johannesburg / Sandton & Rosebank');
  const [facilityType, setFacilityType] = useState(
    'Commercial (Shopping Mall / Retail / Corporate Office)'
  );
  const [spaceProfile, setSpaceProfile] = useState('');
  const [projectDescription, setProjectDescription] = useState('');

  // Step 3: Joinery Scope
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    'Reception & Front Desk Installations',
  ]);
  const [estimatedUnits, setEstimatedUnits] = useState<number>(2);
  const [estimatedAreaM2, setEstimatedAreaM2] = useState<number>(120);
  const [preferredFinish, setPreferredFinish] = useState(
    'Fluted Oak / Walnut Veneer + Engineered Quartz + Warm LED'
  );
  const [installationType, setInstallationType] =
    useState<QuotationEnquiry['installationType']>('New Custom Fit-Out');

  // Step 4: Timeline, Attachments & POPIA
  const [requiredDate, setRequiredDate] = useState(
    new Date(Date.now() + 25 * 86400000).toISOString().split('T')[0]
  );
  const [siteMeasureRequired, setSiteMeasureRequired] = useState<boolean>(true);
  const [lightingAndPowerRequired, setLightingAndPowerRequired] = useState<boolean>(true);
  const [budgetRange, setBudgetRange] = useState<string>('R100,000 – R250,000');
  const [popiaConsent, setPopiaConsent] = useState<boolean>(true);
  const [uploadedFiles, setUploadedFiles] = useState<
    { name: string; size: string; type: string }[]
  >([]);

  useEffect(() => {
    if (!isOpen) return;
    setCurrentStep(1);
    setFormError(null);
    if (initialService) {
      const matched = JOINERY_CATEGORIES.find((c) =>
        initialService.toLowerCase().includes(c.key.toLowerCase().split(' ')[0])
      );
      if (matched) {
        setSelectedCategories([matched.key]);
      }
    }
    if (initialSpecItem) {
      setProjectDescription(
        `Requesting commercial quotation for ${initialSpecItem.name} (Codes: ${initialSpecItem.id}).`
      );
    } else if (initialService) {
      setProjectDescription(`Custom quotation request regarding ${initialService}.`);
    }
  }, [isOpen, initialService, initialSpecItem]);

  if (!isOpen) return null;

  const handleCategoryToggle = (cat: string) => {
    if (selectedCategories.includes(cat)) {
      if (selectedCategories.length > 1) {
        setSelectedCategories(selectedCategories.filter((c) => c !== cat));
      }
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setUploadedFiles((prev) => [
        ...prev,
        {
          name: file.name,
          size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
          type: file.type || 'Architectural Document',
        },
      ]);
    }
  };

  const handleNext = () => {
    setFormError(null);
    if (currentStep === 1) {
      if (!name.trim() || !organisation.trim() || !email.trim() || !telephone.trim()) {
        setFormError('Please complete all required contact fields.');
        return;
      }
      if (!email.includes('@')) {
        setFormError('Please enter a valid email address.');
        return;
      }
    } else if (currentStep === 2) {
      if (!city.trim() || !projectDescription.trim()) {
        setFormError('Please provide the project suburb and brief scope description.');
        return;
      }
    } else if (currentStep === 3) {
      if (selectedCategories.length === 0) {
        setFormError('Please select at least one carpentry or shopfitting category.');
        return;
      }
    }
    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setFormError(null);
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!popiaConsent) {
      setFormError('You must agree to the POPIA Data Protection consent to submit.');
      return;
    }

    setIsSubmitting(true);
    setFormError(null);

    const saved = await submitEnquiry({
      name: name.trim(),
      organisation: organisation.trim(),
      email: email.trim(),
      telephone: telephone.trim(),
      jobTitle: jobTitle.trim(),
      province,
      city,
      facilityType,
      spaceProfile: spaceProfile.trim() || `${city} Interior Fit-Out`,
      projectDescription: projectDescription.trim(),
      selectedCategories,
      selectedSpecItem: initialSpecItem || undefined,
      estimatedUnits,
      estimatedAreaM2,
      preferredFinish,
      installationType,
      requiredDate,
      siteMeasureRequired,
      lightingAndPowerRequired,
      budgetRange,
      uploadedFiles,
      popiaConsent,
    });

    setIsSubmitting(false);
    onSuccess(saved);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-wizard-title"
    >
      <div className="relative w-full max-w-3xl max-h-[92vh] bg-[#FAF7F2] text-[#141416] rounded-sm shadow-2xl flex flex-col overflow-hidden border border-[#C59B6D]/40">
        {/* Header */}
        <div className="px-6 py-5 bg-[#0D0D0F] text-[#FAF7F2] flex items-center justify-between border-b border-white/10">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C59B6D]" />
              <span className="text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#C59B6D] font-bold">
                Afri Fitters Commercial Quotation System
              </span>
            </div>
            <h3 id="quote-wizard-title" className="font-display text-2xl font-semibold text-[#FAF7F2] mt-0.5">
              Custom Carpentry &amp; Interior Fit-Out Quote Request
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Quote Wizard"
            className="p-2 text-white/70 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="bg-[#EFE9DD] px-6 py-3 border-b border-[#DFD6C5]">
          <div className="flex items-center justify-between text-xs font-bold text-[#6E655B]">
            <span className={currentStep >= 1 ? 'text-[#9B6B43]' : ''}>1. Contact</span>
            <span>→</span>
            <span className={currentStep >= 2 ? 'text-[#9B6B43]' : ''}>2. Site Location</span>
            <span>→</span>
            <span className={currentStep >= 3 ? 'text-[#9B6B43]' : ''}>3. Joinery Specs</span>
            <span>→</span>
            <span className={currentStep >= 4 ? 'text-[#9B6B43]' : ''}>4. Drawings &amp; POPIA</span>
          </div>
          <div className="w-full bg-[#DCD2C0] h-1.5 rounded-full mt-2 overflow-hidden">
            <div
              className="bg-[#9B6B43] h-full transition-all duration-300"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>
        </div>

        {formError && (
          <div className="mx-6 mt-4 p-3 rounded-sm bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        {/* Wizard Body */}
        <div className="p-6 overflow-y-auto flex-1 text-sm text-[#141416]">
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="border-b border-[#E4DDD0] pb-2">
                <h4 className="font-bold text-base text-[#141416]">
                  Step 1: Client &amp; Organisation Details
                </h4>
                <p className="text-xs text-[#645D54]">
                  Provide primary project manager, architect, procurement, or homeowner contact details.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#3C3731] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Andries Leemisa"
                    className="w-full p-2.5 rounded-sm bg-white border border-[#D8CFC0] text-xs focus:border-[#9B6B43] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3C3731] mb-1">
                    Company / Venue / Homeowner *
                  </label>
                  <input
                    type="text"
                    value={organisation}
                    onChange={(e) => setOrganisation(e.target.value)}
                    placeholder="e.g. Horizon Hotel Group / Private Residence"
                    className="w-full p-2.5 rounded-sm bg-white border border-[#D8CFC0] text-xs focus:border-[#9B6B43] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3C3731] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. projects@company.co.za"
                    className="w-full p-2.5 rounded-sm bg-white border border-[#D8CFC0] text-xs focus:border-[#9B6B43] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3C3731] mb-1">
                    Telephone / Mobile Number *
                  </label>
                  <input
                    type="tel"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    placeholder="e.g. 083 432 8394"
                    className="w-full p-2.5 rounded-sm bg-white border border-[#D8CFC0] text-xs focus:border-[#9B6B43] outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#3C3731] mb-1">
                    Role / Capacity (Optional)
                  </label>
                  <input
                    type="text"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. Interior Architect / Centre Manager / Property Developer / Homeowner"
                    className="w-full p-2.5 rounded-sm bg-white border border-[#D8CFC0] text-xs focus:border-[#9B6B43] outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="border-b border-[#E4DDD0] pb-2">
                <h4 className="font-bold text-base text-[#141416]">
                  Step 2: Project Site &amp; Environment
                </h4>
                <p className="text-xs text-[#645D54]">
                  Specify installation region across Gauteng or South Africa and venue type.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#3C3731] mb-1">
                    Province *
                  </label>
                  <select
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className="w-full p-2.5 rounded-sm bg-white border border-[#D8CFC0] text-xs focus:border-[#9B6B43] outline-none"
                  >
                    <option value="Gauteng">Gauteng (Primary Lyndhurst Workshop Hub)</option>
                    <option value="Western Cape">Western Cape (National Project Rollout)</option>
                    <option value="KwaZulu-Natal">KwaZulu-Natal (National Project Rollout)</option>
                    <option value="North West / Limpopo / Mpumalanga">Surrounding Provinces (Lodge &amp; Commercial)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3C3731] mb-1">
                    City / Gauteng Operational Node *
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full p-2.5 rounded-sm bg-white border border-[#D8CFC0] text-xs focus:border-[#9B6B43] outline-none"
                  >
                    <option value="Johannesburg / Sandton & Rosebank">Johannesburg (Lyndhurst, Sandton, Rosebank, Randburg)</option>
                    <option value="Johannesburg / CBD & South">Johannesburg (CBD, Fourways, Roodepoort, South)</option>
                    <option value="Ekurhuleni / Bedfordview & Kempton Park">Ekurhuleni (Bedfordview, Kempton Park, Edenvale)</option>
                    <option value="Ekurhuleni / Boksburg, Benoni & Germiston">Ekurhuleni (Boksburg, Benoni, Germiston, Alberton)</option>
                    <option value="Pretoria / Centurion & Menlyn">Pretoria / Tshwane (Menlyn, Centurion, Pretoria East)</option>
                    <option value="Pretoria / CBD & Hatfield">Pretoria / Tshwane (CBD, Hatfield, Rosslyn)</option>
                    <option value="Midrand & Waterfall Corridor">Midrand &amp; Waterfall City Corridor</option>
                    <option value="Vaal Triangle">Vaal Triangle (Vereeniging, Vanderbijlpark)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3C3731] mb-1">
                    Environment / Sector Type *
                  </label>
                  <select
                    value={facilityType}
                    onChange={(e) => setFacilityType(e.target.value)}
                    className="w-full p-2.5 rounded-sm bg-white border border-[#D8CFC0] text-xs focus:border-[#9B6B43] outline-none"
                  >
                    <option value="Hospitality (Hotel / Lodge / Restaurant / Bar)">Hospitality (Hotel / Lodge / Restaurant / Bar)</option>
                    <option value="Commercial (Shopping Mall / Retail / Corporate Office)">Commercial (Shopping Mall / Retail / Corporate Office)</option>
                    <option value="Cinema & Entertainment Concourse">Cinema &amp; Entertainment Concourse</option>
                    <option value="Residential Home / Luxury Estate">Residential Home / Luxury Estate</option>
                    <option value="Multi-Unit Residential Development">Multi-Unit Property Development</option>
                    <option value="Health Club / Medical / Institutional">Health Club / Medical / Institutional Lobby</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3C3731] mb-1">
                    Room / Zone Name
                  </label>
                  <input
                    type="text"
                    value={spaceProfile}
                    onChange={(e) => setSpaceProfile(e.target.value)}
                    placeholder="e.g. Main Reception Lobby, Kitchen & Scullery, Mall Kiosk"
                    className="w-full p-2.5 rounded-sm bg-white border border-[#D8CFC0] text-xs focus:border-[#9B6B43] outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#3C3731] mb-1">
                    Project Description &amp; Functional Objectives *
                  </label>
                  <textarea
                    rows={3}
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    placeholder="Describe required reception counters, kitchen/wardrobe units, POS stations, glass display cabinets, dimensions, and aesthetic goals..."
                    className="w-full p-2.5 rounded-sm bg-white border border-[#D8CFC0] text-xs focus:border-[#9B6B43] outline-none resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="border-b border-[#E4DDD0] pb-2">
                <h4 className="font-bold text-base text-[#141416]">
                  Step 3: Carpentry Divisions &amp; Material Finishes
                </h4>
                <p className="text-xs text-[#645D54]">
                  Select all joinery divisions applicable to your project scope.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3C3731] mb-2">
                  Required Joinery &amp; Fitting Divisions (Select all that apply) *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {JOINERY_CATEGORIES.map((item) => {
                    const isChecked = selectedCategories.includes(item.key);
                    return (
                      <button
                        type="button"
                        key={item.key}
                        onClick={() => handleCategoryToggle(item.key)}
                        className={`p-3 rounded-sm border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                          isChecked
                            ? 'bg-[#9B6B43]/12 border-[#9B6B43] text-[#141416]'
                            : 'bg-white border-[#D8CFC0] text-[#575048]'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center border shrink-0 ${
                            isChecked
                              ? 'bg-[#9B6B43] border-[#9B6B43] text-white'
                              : 'border-[#C4B9A8]'
                          }`}
                        >
                          {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </div>
                        <span className="font-medium leading-snug">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-[#3C3731] mb-1">
                    Estimated Counter / Cabinet Units
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="200"
                    value={estimatedUnits}
                    onChange={(e) => setEstimatedUnits(Number(e.target.value))}
                    className="w-full p-2.5 rounded-sm bg-white border border-[#D8CFC0] text-xs focus:border-[#9B6B43] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3C3731] mb-1">
                    Approximate Zone Area (m²)
                  </label>
                  <input
                    type="number"
                    min="5"
                    step="10"
                    value={estimatedAreaM2}
                    onChange={(e) => setEstimatedAreaM2(Number(e.target.value))}
                    className="w-full p-2.5 rounded-sm bg-white border border-[#D8CFC0] text-xs focus:border-[#9B6B43] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3C3731] mb-1">
                    Fit-Out Scope Type
                  </label>
                  <select
                    value={installationType}
                    onChange={(e) => setInstallationType(e.target.value as QuotationEnquiry['installationType'])}
                    className="w-full p-2.5 rounded-sm bg-white border border-[#D8CFC0] text-xs focus:border-[#9B6B43] outline-none"
                  >
                    <option value="New Custom Fit-Out">New Turnkey Custom Fit-Out</option>
                    <option value="Refurbishment / Upgrade">Refurbishment / Interior Upgrade</option>
                    <option value="Multi-Unit Rollout">Multi-Unit / Franchise Rollout</option>
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <label className="block text-xs font-semibold text-[#3C3731] mb-1">
                    Preferred Timber, Countertop &amp; Glazing Palette
                  </label>
                  <select
                    value={preferredFinish}
                    onChange={(e) => setPreferredFinish(e.target.value)}
                    className="w-full p-2.5 rounded-sm bg-white border border-[#D8CFC0] text-xs focus:border-[#9B6B43] outline-none"
                  >
                    <option value="Fluted Oak / Walnut Veneer + Engineered Quartz + Warm LED">
                      Fluted Oak / Walnut Veneer + Engineered Quartz + Warm LED
                    </option>
                    <option value="Matte Charcoal & Super-White Handleless + Waterfall Stone">
                      Matte Charcoal &amp; Super-White Handleless + Waterfall Stone
                    </option>
                    <option value="Thermoformed Solid Surface + Recessed Linear LED Strips">
                      Thermoformed Solid Surface + Recessed Linear LED Strips (Commercial/Cinema)
                    </option>
                    <option value="Solid African Hardwood + Framed Glass Display Vitrines">
                      Solid African Hardwood + Framed Glass Display Vitrines
                    </option>
                    <option value="Need Designer Guidance & Sample Board">
                      Need Material Sample Board &amp; Estimator Guidance
                    </option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-4">
              <div className="border-b border-[#E4DDD0] pb-2">
                <h4 className="font-bold text-base text-[#141416]">
                  Step 4: Schedule, Floorplans &amp; POPIA Consent
                </h4>
                <p className="text-xs text-[#645D54]">
                  Confirm target handover date, site measurement coordination, and attachments.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#3C3731] mb-1">
                    Target Installation / Handover Date
                  </label>
                  <input
                    type="date"
                    value={requiredDate}
                    onChange={(e) => setRequiredDate(e.target.value)}
                    className="w-full p-2.5 rounded-sm bg-white border border-[#D8CFC0] text-xs focus:border-[#9B6B43] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3C3731] mb-1">
                    Estimated Budget Allocation (Optional)
                  </label>
                  <select
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="w-full p-2.5 rounded-sm bg-white border border-[#D8CFC0] text-xs focus:border-[#9B6B43] outline-none"
                  >
                    <option value="Under R50,000">Under R50,000</option>
                    <option value="R50,000 – R100,000">R50,000 – R100,000</option>
                    <option value="R100,000 – R250,000">R100,000 – R250,000</option>
                    <option value="R250,000 – R500,000">R250,000 – R500,000</option>
                    <option value="R500,000+ (Turnkey Commercial Fit-Out)">
                      R500,000+ (Turnkey Commercial / Multi-Unit Fit-Out)
                    </option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <label className="p-3 bg-white rounded-sm border border-[#D8CFC0] flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={siteMeasureRequired}
                    onChange={(e) => setSiteMeasureRequired(e.target.checked)}
                    className="mt-0.5 rounded accent-[#9B6B43]"
                  />
                  <div className="text-xs">
                    <span className="font-bold text-[#141416] block">
                      On-Site Laser Measurement Required
                    </span>
                    <span className="text-[#645D54]">
                      Site survey &amp; material sample presentation across Gauteng
                    </span>
                  </div>
                </label>

                <label className="p-3 bg-white rounded-sm border border-[#D8CFC0] flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={lightingAndPowerRequired}
                    onChange={(e) => setLightingAndPowerRequired(e.target.checked)}
                    className="mt-0.5 rounded accent-[#9B6B43]"
                  />
                  <div className="text-xs">
                    <span className="font-bold text-[#141416] block">
                      Integrated LED Lighting &amp; POS Power Cutouts
                    </span>
                    <span className="text-[#645D54]">
                      Recessed LED channels, drivers &amp; flush desk power docks
                    </span>
                  </div>
                </label>
              </div>

              {/* File Upload */}
              <div>
                <label className="block text-xs font-semibold text-[#3C3731] mb-1">
                  Attach Site Photos, Architectural Drawings or Elevations (Optional)
                </label>
                <div className="border-2 border-dashed border-[#CFC4B2] bg-white rounded-sm p-4 text-center">
                  <UploadCloud className="w-7 h-7 text-[#9B6B43] mx-auto mb-1" />
                  <p className="text-xs text-[#5E574F]">
                    Attach floorplans, CAD PDFs, or reference space photographs
                  </p>
                  <input
                    type="file"
                    id="afriQuoteFileInput"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="afriQuoteFileInput"
                    className="mt-2 inline-block px-3.5 py-1.5 bg-[#EFE9DD] hover:bg-[#E4DAC8] text-xs font-bold text-[#141416] rounded-lg cursor-pointer transition-colors"
                  >
                    Browse Files
                  </label>

                  {uploadedFiles.length > 0 && (
                    <div className="mt-3 text-left space-y-1">
                      {uploadedFiles.map((f, i) => (
                        <div
                          key={i}
                          className="text-xs bg-[#FAF7F2] p-2 rounded border border-[#DFD6C5] flex items-center justify-between"
                        >
                          <span className="font-medium truncate max-w-xs">{f.name}</span>
                          <span className="text-[#786F65] font-mono-tech text-[11px]">{f.size}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* POPIA Compliance */}
              <div className="pt-2 border-t border-[#E4DDD0]">
                <label className="p-3.5 bg-[#EFE9DD]/75 rounded-sm border border-[#C59B6D]/50 flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={popiaConsent}
                    onChange={(e) => setPopiaConsent(e.target.checked)}
                    className="mt-1 rounded accent-[#9B6B43]"
                  />
                  <div className="text-xs text-[#3C3731] leading-relaxed">
                    <strong className="text-[#141416] block">
                      POPIA Compliance Consent (Act No. 4 of 2013) *
                    </strong>
                    I consent to Afri Fitters (Pty) Ltd processing the submitted contact and project data solely for preparing custom carpentry &amp; shopfitting quotations, scheduling site measurements, and project delivery. Your information is never sold or shared with unauthorised third parties.
                  </div>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="px-6 py-4 bg-[#EFE9DD] border-t border-[#DFD6C5] flex items-center justify-between">
          <div>
            {currentStep > 1 && (
              <button
                type="button"
                onClick={handleBack}
                disabled={isSubmitting}
                className="px-4 py-2 text-xs font-semibold text-[#3C3731] hover:bg-[#E2D9C8] rounded-sm transition-colors flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 text-xs font-semibold text-[#645D54] hover:text-[#141416] transition-colors cursor-pointer"
            >
              Cancel
            </button>

            {currentStep < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-2.5 bg-[#0D0D0F] hover:bg-[#26221E] text-[#FAF7F2] text-xs font-bold rounded-sm shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C59B6D]" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-7 py-2.5 bg-[#C59B6D] hover:bg-[#D5B084] text-[#0D0D0F] text-xs font-extrabold uppercase tracking-[0.1em] rounded-sm shadow-lg transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span>{isSubmitting ? 'Registering Enquiry...' : 'Submit Quotation Request'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
