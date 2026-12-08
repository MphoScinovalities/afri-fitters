import React, { useEffect, useState } from 'react';
import {
  FileText,
  Users,
  ShieldCheck,
  Package,
  Settings,
  LogOut,
  Plus,
  CheckCircle2,
  Building2,
  MapPin,
  Database,
  RotateCcw,
} from 'lucide-react';
import {
  CareContract,
  CompanyConfig,
  EnquiryStatus,
  JoinerySpecProduct,
  Quotation,
  QuotationEnquiry,
} from '../../types';
import {
  fetchCareContracts,
  fetchEnquiries,
  fetchJoinerySpecs,
  fetchQuotations,
  isSupabaseConfigured,
  updateEnquiryStatus,
} from '../../lib/erpStore';
import {
  getCompanyConfig,
  resetCompanyConfig,
  saveCompanyConfig,
} from '../../data/companyConfig';
import { AfriFittersLogo } from '../brand/AfriFittersLogo';
import { QuotationEditorModal } from './QuotationEditorModal';

interface AdminDashboardProps {
  onExitAdmin: () => void;
  onCompanyConfigUpdated: (config: CompanyConfig) => void;
}

const ENQUIRY_STATUSES: EnquiryStatus[] = [
  'NEW',
  'QUALIFIED',
  'SITE_MEASURE_SCHEDULED',
  'QUOTATION_ISSUED',
  'APPROVED',
  'IN_WORKSHOP',
  'COMPLETED',
  'CANCELLED',
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onExitAdmin,
  onCompanyConfigUpdated,
}) => {
  const [activeTab, setActiveTab] = useState<
    'enquiries' | 'quotations' | 'contracts' | 'catalogue' | 'settings'
  >('enquiries');

  const [enquiries, setEnquiries] = useState<QuotationEnquiry[]>([]);
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [contracts, setContracts] = useState<CareContract[]>([]);
  const [specs, setSpecs] = useState<JoinerySpecProduct[]>([]);
  const [companyConfig, setCompanyConfig] = useState<CompanyConfig>(getCompanyConfig());
  const [configSavedToast, setConfigSavedToast] = useState(false);

  // Quotation modal state
  const [quoteModalEnquiry, setQuoteModalEnquiry] = useState<QuotationEnquiry | null>(null);
  const [editingQuotation, setEditingQuotation] = useState<Quotation | null>(null);
  const [isQuoteEditorOpen, setIsQuoteEditorOpen] = useState(false);

  const loadAllData = async () => {
    const [enq, quo, con, spc] = await Promise.all([
      fetchEnquiries(),
      fetchQuotations(),
      fetchCareContracts(),
      fetchJoinerySpecs(),
    ]);
    setEnquiries(enq);
    setQuotations(quo);
    setContracts(con);
    setSpecs(spc);
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    await updateEnquiryStatus(id, status);
    await loadAllData();
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = saveCompanyConfig(companyConfig);
    setCompanyConfig(updated);
    onCompanyConfigUpdated(updated);
    setConfigSavedToast(true);
    setTimeout(() => setConfigSavedToast(false), 3000);
  };

  const handleResetSettings = () => {
    const reset = resetCompanyConfig();
    setCompanyConfig(reset);
    onCompanyConfigUpdated(reset);
    setConfigSavedToast(true);
    setTimeout(() => setConfigSavedToast(false), 3000);
  };

  const totalQuotedZar = quotations.reduce((acc, q) => acc + q.totalZar, 0);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#141416] flex flex-col">
      {/* Top Operations Header */}
      <header className="bg-[#0D0D0F] text-[#FAF7F2] border-b border-white/10 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <AfriFittersLogo variant="light" size="sm" />
            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#C59B6D]/15 border border-[#C59B6D]/40 text-[#D8B48A] text-xs font-mono-tech font-semibold">
              <Database className="w-3.5 h-3.5" />
              <span>
                {isSupabaseConfigured
                  ? 'Supabase Cloud ERP Connected'
                  : 'Local ERP Store Active (Supabase Ready)'}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs text-[#FAF7F2]/65">
              Lyndhurst Workshop &amp; Gauteng Fit-Out Operations
            </span>
            <button
              type="button"
              onClick={onExitAdmin}
              className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Return to Showroom</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1 space-y-6">
        {/* KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-[#E2D9C8] shadow-xs">
            <div className="text-xs font-bold text-[#6E655A] uppercase">
              Active Joinery Enquiries
            </div>
            <div className="text-3xl font-extrabold text-[#141416] mt-1 font-mono-tech">
              {enquiries.length}
            </div>
            <div className="text-xs text-[#8B5E3C] font-semibold mt-1">
              Gauteng Commercial &amp; Residential
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E2D9C8] shadow-xs">
            <div className="text-xs font-bold text-[#6E655A] uppercase">
              BOQ Pipeline Value (Incl. VAT)
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#141416] mt-1 font-mono-tech">
              R {totalQuotedZar.toLocaleString('en-ZA')}
            </div>
            <div className="text-xs text-[#5E574E] mt-1">
              {quotations.length} Formal Quotations Issued
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E2D9C8] shadow-xs">
            <div className="text-xs font-bold text-[#6E655A] uppercase">
              Joinery Care &amp; SLA Contracts
            </div>
            <div className="text-3xl font-extrabold text-[#141416] mt-1 font-mono-tech">
              {contracts.length}
            </div>
            <div className="text-xs text-[#8B5E3C] font-semibold mt-1">
              100% Gauteng SLA Compliance
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E2D9C8] shadow-xs">
            <div className="text-xs font-bold text-[#6E655A] uppercase">
              Joinery Spec Systems
            </div>
            <div className="text-3xl font-extrabold text-[#141416] mt-1 font-mono-tech">
              {specs.length}
            </div>
            <div className="text-xs text-[#5E574E] mt-1">
              SANS &amp; Commercial Architectural Standard
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#DDD2C0] pb-3">
          {[
            { id: 'enquiries', label: '1. Enquiries & Leads', icon: Users },
            { id: 'quotations', label: '2. Quotations (BOQ)', icon: FileText },
            { id: 'contracts', label: '3. Care & Maintenance SLAs', icon: ShieldCheck },
            { id: 'catalogue', label: '4. Joinery Spec Catalogue', icon: Package },
            { id: 'settings', label: '5. Company Config', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#0D0D0F] text-[#D8B48A] shadow-sm'
                    : 'bg-white text-[#544E46] border border-[#E2D9C8] hover:border-[#8B5E3C]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: ENQUIRIES */}
        {activeTab === 'enquiries' && (
          <div className="bg-white rounded-2xl border border-[#E2D9C8] shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-[#EFE8DC] flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-[#141416]">
                  Incoming Joinery, Shopfitting &amp; Site Measure Requests
                </h2>
                <p className="text-xs text-[#6E655A]">
                  Convert incoming enquiries directly into formal 15% VAT ZAR Bills of Quantities.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setQuoteModalEnquiry(null);
                  setEditingQuotation(null);
                  setIsQuoteEditorOpen(true);
                }}
                className="px-4 py-2 bg-[#C59B6D] hover:bg-[#D8B48A] text-[#0D0D0F] text-xs font-extrabold uppercase tracking-wider rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Create Blank BOQ Quote</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[820px]">
                <thead>
                  <tr className="bg-[#FAF7F2] border-b border-[#E2D9C8] text-[11px] font-bold uppercase text-[#6E655A]">
                    <th className="py-3 px-4">Reference</th>
                    <th className="py-3 px-4">Client &amp; Property</th>
                    <th className="py-3 px-4">Gauteng Location</th>
                    <th className="py-3 px-4">Joinery Scope &amp; Finish</th>
                    <th className="py-3 px-4">Workflow Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE8DC] text-sm">
                  {enquiries.map((enq) => (
                    <tr key={enq.id} className="hover:bg-[#FAF7F2]/70">
                      <td className="py-3.5 px-4 align-top">
                        <div className="font-mono-tech text-xs font-bold text-[#141416]">
                          {enq.id}
                        </div>
                        <div className="text-[11px] text-[#8A8075]">
                          {new Date(enq.createdAt).toLocaleDateString('en-ZA')}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        <div className="font-bold text-[#141416]">{enq.organisation}</div>
                        <div className="text-xs text-[#544E46]">
                          {enq.name} • {enq.telephone}
                        </div>
                        <div className="text-[11px] text-[#8A8075]">{enq.email}</div>
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        <div className="inline-flex items-center gap-1 text-xs font-medium text-[#3D3831]">
                          <MapPin className="w-3.5 h-3.5 text-[#9B6B43]" />
                          <span>{enq.city}</span>
                        </div>
                        <div className="text-[11px] text-[#6E655A]">{enq.facilityType}</div>
                      </td>
                      <td className="py-3.5 px-4 align-top max-w-xs">
                        <div className="text-xs font-semibold text-[#141416] line-clamp-1">
                          {enq.selectedCategories.join(', ')}
                        </div>
                        <div className="text-[11px] text-[#5E574E] line-clamp-2 mt-0.5">
                          {enq.projectDescription}
                        </div>
                        {enq.siteMeasureRequired && (
                          <span className="inline-block mt-1 px-2 py-0.5 rounded bg-[#C59B6D]/18 text-[#684326] text-[10px] font-bold">
                            Laser Site Measure Requested
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        <select
                          value={enq.status}
                          onChange={(e) =>
                            handleStatusChange(enq.id, e.target.value as EnquiryStatus)
                          }
                          className="text-xs font-bold px-2.5 py-1.5 rounded-lg border border-[#D8CEBE] bg-white text-[#141416]"
                        >
                          {ENQUIRY_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st.replace(/_/g, ' ')}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3.5 px-4 align-top text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setQuoteModalEnquiry(enq);
                            setEditingQuotation(null);
                            setIsQuoteEditorOpen(true);
                          }}
                          className="px-3.5 py-1.5 bg-[#0D0D0F] hover:bg-[#8B5E3C] text-[#FAF7F2] text-xs font-bold rounded-lg transition-colors cursor-pointer"
                        >
                          Prepare Quote
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: QUOTATIONS */}
        {activeTab === 'quotations' && (
          <div className="bg-white rounded-2xl border border-[#E2D9C8] shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-[#EFE8DC] flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#141416]">
                  Formal ZAR Joinery &amp; Shopfitting Quotations (15% SA VAT)
                </h2>
                <p className="text-xs text-[#6E655A]">
                  Edit line items, adjust fabrication &amp; stone allowances, or print official client BOQ proposals.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setQuoteModalEnquiry(null);
                  setEditingQuotation(null);
                  setIsQuoteEditorOpen(true);
                }}
                className="px-4 py-2 bg-[#0D0D0F] hover:bg-[#8B5E3C] text-[#FAF7F2] text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>New Quotation</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="bg-[#FAF7F2] border-b border-[#E2D9C8] text-[11px] font-bold uppercase text-[#6E655A]">
                    <th className="py-3 px-4">Quote ID</th>
                    <th className="py-3 px-4">Client Organisation</th>
                    <th className="py-3 px-4">Issue / Valid Until</th>
                    <th className="py-3 px-4">Total (Incl. 15% VAT)</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE8DC] text-sm">
                  {quotations.map((q) => (
                    <tr key={q.id} className="hover:bg-[#FAF7F2]/70">
                      <td className="py-3.5 px-4 font-mono-tech text-xs font-bold text-[#141416]">
                        {q.id}
                        <div className="text-[10px] text-[#8A8075]">Ref: {q.enquiryRef}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-[#141416]">{q.organisation}</div>
                        <div className="text-xs text-[#5E574E]">
                          {q.customerName} • {q.projectLocation}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#544E46]">
                        <div>Issued: {q.issueDate}</div>
                        <div>Valid: {q.validUntilDate}</div>
                      </td>
                      <td className="py-3.5 px-4 font-mono-tech font-bold text-[#141416]">
                        R {q.totalZar.toLocaleString('en-ZA')}.00
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#C59B6D]/20 text-[#684326]">
                          {q.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setQuoteModalEnquiry(null);
                            setEditingQuotation(q);
                            setIsQuoteEditorOpen(true);
                          }}
                          className="px-3.5 py-1.5 rounded-lg border border-[#D8CEBE] hover:border-[#8B5E3C] text-xs font-bold text-[#141416] cursor-pointer"
                        >
                          Edit / Print BOQ
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: CARE & MAINTENANCE CONTRACTS */}
        {activeTab === 'contracts' && (
          <div className="bg-white rounded-2xl border border-[#E2D9C8] shadow-xs p-6 space-y-4">
            <div>
              <h2 className="text-base font-bold text-[#141416]">
                Commercial Joinery Care &amp; Preventative Maintenance SLAs
              </h2>
              <p className="text-xs text-[#6E655A]">
                Scheduled hinge &amp; runner alignment, LED driver inspection, solid-surface buffing, and commercial counter upkeep across Gauteng.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contracts.map((c) => (
                <div
                  key={c.id}
                  className="p-5 rounded-2xl border border-[#E2D9C8] bg-[#FAF7F2] flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="font-mono-tech text-xs font-bold text-[#8B5E3C]">
                        {c.id} • {c.tier} Care Tier
                      </span>
                      <h3 className="text-base font-bold text-[#141416] mt-0.5">
                        {c.organisation}
                      </h3>
                      <p className="text-xs text-[#5E574E]">{c.facilityLocation}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                      {c.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-3 border-t border-[#E2D9C8] text-xs">
                    <div className="sm:col-span-2">
                      <span className="text-[#8A8075] block">Installations Covered</span>
                      <strong className="text-[#141416]">{c.installationsCovered}</strong>
                    </div>
                    <div>
                      <span className="text-[#8A8075] block">Schedule &amp; SLA</span>
                      <strong className="text-[#141416]">
                        {c.inspectionFrequency} ({c.responseSlaHours}hr)
                      </strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: JOINERY SPEC CATALOGUE */}
        {activeTab === 'catalogue' && (
          <div className="bg-white rounded-2xl border border-[#E2D9C8] shadow-xs overflow-hidden">
            <div className="px-6 py-4 border-b border-[#EFE8DC]">
              <h2 className="text-base font-bold text-[#141416]">
                Architectural Joinery &amp; Shopfitting Specification Systems
              </h2>
              <p className="text-xs text-[#6E655A]">
                Standardised commercial &amp; residential specification baselines fabricated at our Lyndhurst workshop.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="bg-[#FAF7F2] border-b border-[#E2D9C8] text-[11px] font-bold uppercase text-[#6E655A]">
                    <th className="py-3 px-4">Spec Code</th>
                    <th className="py-3 px-4">Joinery System</th>
                    <th className="py-3 px-4">Division</th>
                    <th className="py-3 px-4">Substrate &amp; Finish</th>
                    <th className="py-3 px-4">Lead Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE8DC] text-sm">
                  {specs.map((p) => (
                    <tr key={p.id} className="hover:bg-[#FAF7F2]/60">
                      <td className="py-3 px-4 font-mono-tech text-xs font-bold text-[#8B5E3C]">
                        {p.modelCode}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-[#141416]">{p.name}</div>
                        <div className="text-[11px] text-[#6E655A]">{p.dimensions}</div>
                      </td>
                      <td className="py-3 px-4 text-xs font-medium text-[#3D3831]">
                        {p.division}
                      </td>
                      <td className="py-3 px-4 text-xs text-[#544E46] max-w-xs">
                        <div>{p.substrateAndFinish}</div>
                        <div className="text-[11px] text-[#8A8075] mt-0.5">
                          {p.hardwareAndLighting}
                        </div>
                      </td>
                      <td className="py-3 px-4 font-mono-tech text-xs font-semibold text-[#141416]">
                        {p.leadTime}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: COMPANY CONFIGURATION */}
        {activeTab === 'settings' && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white rounded-2xl border border-[#E2D9C8] shadow-xs p-6 sm:p-8 max-w-3xl space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE8DC] pb-4">
              <div className="flex items-center gap-3">
                <Building2 className="w-6 h-6 text-[#8B5E3C]" />
                <div>
                  <h2 className="text-base font-bold text-[#141416]">
                    Corporate Registration, Lyndhurst Depot &amp; Contact Configuration
                  </h2>
                  <p className="text-xs text-[#6E655A]">
                    Updates reflect immediately across the top announcement bar, Contact section, WhatsApp links, Footer, and official BOQ headers.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleResetSettings}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D8CEBE] hover:border-[#8B5E3C] text-xs font-bold text-[#544E46] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore Canonical Defaults</span>
              </button>
            </div>

            {configSavedToast && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  Corporate details saved and synchronized across the live Afri Fitters website.
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#3D3831] mb-1">
                  Legal Entity Name
                </label>
                <input
                  type="text"
                  value={companyConfig.legalCompanyName}
                  onChange={(e) =>
                    setCompanyConfig({ ...companyConfig, legalCompanyName: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-[#D8CEBE] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#3D3831] mb-1">
                  CIPC Registration Number
                </label>
                <input
                  type="text"
                  value={companyConfig.registrationNumber}
                  onChange={(e) =>
                    setCompanyConfig({ ...companyConfig, registrationNumber: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-[#D8CEBE] text-sm font-mono-tech"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#3D3831] mb-1">
                  SARS VAT Registration Number
                </label>
                <input
                  type="text"
                  value={companyConfig.vatNumber}
                  onChange={(e) =>
                    setCompanyConfig({ ...companyConfig, vatNumber: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-[#D8CEBE] text-sm font-mono-tech"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#3D3831] mb-1">
                  Office Landline
                </label>
                <input
                  type="text"
                  value={companyConfig.telephone}
                  onChange={(e) =>
                    setCompanyConfig({ ...companyConfig, telephone: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-[#D8CEBE] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#3D3831] mb-1">
                  Direct Mobile / Project Hotline
                </label>
                <input
                  type="text"
                  value={companyConfig.emergencyHotline}
                  onChange={(e) =>
                    setCompanyConfig({ ...companyConfig, emergencyHotline: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-[#D8CEBE] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#3D3831] mb-1">
                  WhatsApp Digits (International Format)
                </label>
                <input
                  type="text"
                  value={companyConfig.whatsappNumber}
                  onChange={(e) =>
                    setCompanyConfig({ ...companyConfig, whatsappNumber: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-[#D8CEBE] text-sm font-mono-tech"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#3D3831] mb-1">
                  Quotations &amp; Enquiries Email
                </label>
                <input
                  type="email"
                  value={companyConfig.email}
                  onChange={(e) =>
                    setCompanyConfig({
                      ...companyConfig,
                      email: e.target.value,
                      technicalEmail: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-[#D8CEBE] text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#3D3831] mb-1">
                  Workshop &amp; Head Office Physical Address
                </label>
                <input
                  type="text"
                  value={companyConfig.physicalAddress}
                  onChange={(e) =>
                    setCompanyConfig({ ...companyConfig, physicalAddress: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-[#D8CEBE] text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="px-6 py-3 bg-[#0D0D0F] hover:bg-[#C59B6D] text-[#FAF7F2] hover:text-[#0D0D0F] font-extrabold text-xs uppercase tracking-[0.14em] rounded-xl shadow-md transition-colors cursor-pointer"
            >
              Save Corporate Configuration
            </button>
          </form>
        )}
      </div>

      {isQuoteEditorOpen && (
        <QuotationEditorModal
          enquiry={quoteModalEnquiry}
          existingQuotation={editingQuotation}
          onClose={() => setIsQuoteEditorOpen(false)}
          onSaved={async () => {
            setIsQuoteEditorOpen(false);
            await loadAllData();
            setActiveTab('quotations');
          }}
        />
      )}
    </div>
  );
};
