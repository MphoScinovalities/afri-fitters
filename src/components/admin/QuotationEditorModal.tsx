import React, { useState } from 'react';
import { X, Plus, Trash2, Printer, CheckCircle2, FileText } from 'lucide-react';
import { Quotation, QuotationEnquiry, QuotationItem } from '../../types';
import { saveQuotation, updateEnquiryStatus } from '../../lib/erpStore';
import { getCompanyConfig } from '../../data/companyConfig';

interface QuotationEditorModalProps {
  enquiry?: QuotationEnquiry | null;
  existingQuotation?: Quotation | null;
  onClose: () => void;
  onSaved: () => void;
}

const ITEM_CATEGORIES: QuotationItem['category'][] = [
  'Custom Cabinetry & Joinery',
  'Stone, Glass & Countertops',
  'LED Lighting & Hardware',
  'On-Site Fitting Labour',
  'Transport & Site Delivery',
];

export const QuotationEditorModal: React.FC<QuotationEditorModalProps> = ({
  enquiry,
  existingQuotation,
  onClose,
  onSaved,
}) => {
  const company = getCompanyConfig();

  const defaultItems: QuotationItem[] = existingQuotation
    ? existingQuotation.items
    : [
        {
          id: `item-${Date.now()}-1`,
          category: 'Custom Cabinetry & Joinery',
          description: `Custom Fabrication: ${
            enquiry?.selectedCategories.join(', ') || 'Architectural Reception & Joinery Package'
          } (${enquiry?.preferredFinish || 'Natural Oak Veneer & Commercial Melamine Carcass'})`,
          quantity: enquiry?.estimatedUnits || 1,
          unitPriceZar: 48500,
          totalPriceZar: (enquiry?.estimatedUnits || 1) * 48500,
        },
        {
          id: `item-${Date.now()}-2`,
          category: 'Stone, Glass & Countertops',
          description:
            'Engineered Quartz / Solid-Surface Worktops, Mitred Waterfall Aprons & Toughened Glass Shelving',
          quantity: 1,
          unitPriceZar: 28000,
          totalPriceZar: 28000,
        },
        {
          id: `item-${Date.now()}-3`,
          category: 'LED Lighting & Hardware',
          description:
            'Recessed Aluminium Warm-LED Channels, 24V Commercial Drivers, Blum Soft-Close Hinges & Drawer Runners',
          quantity: 1,
          unitPriceZar: 14500,
          totalPriceZar: 14500,
        },
        {
          id: `item-${Date.now()}-4`,
          category: 'On-Site Fitting Labour',
          description:
            'On-Site Laser Levelling, Scribing, Mechanical Fixing, Electrical Cutouts & Snag-Free Handover',
          quantity: 1,
          unitPriceZar: 19500,
          totalPriceZar: 19500,
        },
        {
          id: `item-${Date.now()}-5`,
          category: 'Transport & Site Delivery',
          description: `Blanket-Wrapped Joinery Transport from Lyndhurst Workshop to ${
            enquiry?.city || 'Gauteng Project Site'
          }`,
          quantity: 1,
          unitPriceZar: 3800,
          totalPriceZar: 3800,
        },
      ];

  const [quoteId] = useState(
    existingQuotation?.id || `QUO-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 899)}`
  );
  const [customerName, setCustomerName] = useState(
    existingQuotation?.customerName || enquiry?.name || ''
  );
  const [organisation, setOrganisation] = useState(
    existingQuotation?.organisation || enquiry?.organisation || ''
  );
  const [contactEmail, setContactEmail] = useState(
    existingQuotation?.contactEmail || enquiry?.email || ''
  );
  const [contactPhone, setContactPhone] = useState(
    existingQuotation?.contactPhone || enquiry?.telephone || ''
  );
  const [projectLocation, setProjectLocation] = useState(
    existingQuotation?.projectLocation ||
      (enquiry ? `${enquiry.city}, ${enquiry.province}` : 'Johannesburg, Gauteng')
  );
  const [status, setStatus] = useState<Quotation['status']>(
    existingQuotation?.status || 'ISSUED'
  );
  const [items, setItems] = useState<QuotationItem[]>(defaultItems);
  const [saving, setSaving] = useState(false);

  const subtotalZar = items.reduce((sum, item) => sum + item.quantity * item.unitPriceZar, 0);
  const vatRate = 0.15; // 15% South African VAT
  const vatAmountZar = Math.round(subtotalZar * vatRate);
  const totalZar = subtotalZar + vatAmountZar;

  const milestones = [
    {
      milestone: '50% Material & Workshop Fabrication Deposit',
      percentage: 50,
      amountZar: Math.round(totalZar * 0.5),
    },
    {
      milestone: '30% Workshop Completion & Site Delivery',
      percentage: 30,
      amountZar: Math.round(totalZar * 0.3),
    },
    {
      milestone: '20% Final On-Site Fitting & Handover Sign-Off',
      percentage: 20,
      amountZar: totalZar - Math.round(totalZar * 0.5) - Math.round(totalZar * 0.3),
    },
  ];

  const addLineItem = () => {
    setItems([
      ...items,
      {
        id: `item-${Date.now()}`,
        category: 'Custom Cabinetry & Joinery',
        description: 'Additional Custom Joinery / Architectural Woodwork Component',
        quantity: 1,
        unitPriceZar: 8500,
        totalPriceZar: 8500,
      },
    ]);
  };

  const updateItem = (id: string, field: keyof QuotationItem, value: string | number) => {
    setItems(
      items.map((item) => {
        if (item.id !== id) return item;
        const updated = { ...item, [field]: value };
        updated.totalPriceZar = Number(updated.quantity) * Number(updated.unitPriceZar);
        return updated;
      })
    );
  };

  const removeItem = (id: string) => {
    if (items.length <= 1) return;
    setItems(items.filter((i) => i.id !== id));
  };

  const handleSaveQuote = async () => {
    setSaving(true);
    const today = new Date();
    const validUntil = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

    const quotationObj: Quotation = {
      id: quoteId,
      enquiryId: existingQuotation?.enquiryId || enquiry?.id || 'DIRECT',
      enquiryRef: existingQuotation?.enquiryRef || enquiry?.id || 'DIRECT-BOQ',
      customerName,
      organisation,
      contactEmail,
      contactPhone,
      projectLocation,
      issueDate: existingQuotation?.issueDate || today.toISOString().split('T')[0],
      validUntilDate: existingQuotation?.validUntilDate || validUntil.toISOString().split('T')[0],
      status,
      items,
      subtotalZar,
      vatRate,
      vatAmountZar,
      totalZar,
      terms: [
        'Quotation valid for 30 calendar days from issue date.',
        'All custom joinery is pre-assembled and quality-checked at our Lyndhurst, Johannesburg workshop prior to dispatch.',
        'Concealed hinges & soft-close runners carry manufacturer warranty; workmanship warranted for 24 months.',
        'Payment schedule: 50% deposit upon order confirmation, 30% prior to dispatch, 20% upon snag-free handover.',
      ],
      paymentMilestones: milestones,
    };

    await saveQuotation(quotationObj);
    if (enquiry?.id) {
      await updateEnquiryStatus(
        enquiry.id,
        'QUOTATION_ISSUED',
        `Quotation ${quoteId} issued for R${totalZar.toLocaleString('en-ZA')} (incl. 15% VAT)`
      );
    }
    setSaving(false);
    onSaved();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-5xl bg-[#FAF7F2] text-[#141416] rounded-3xl shadow-2xl border border-[#C59B6D]/45 overflow-hidden my-auto max-h-[94vh] flex flex-col">
        {/* Top Bar */}
        <div className="bg-[#0D0D0F] text-[#FAF7F2] px-6 py-4 flex items-center justify-between shrink-0 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#C59B6D]/20 border border-[#C59B6D]/40 flex items-center justify-center">
              <FileText className="w-5 h-5 text-[#D8B48A]" />
            </div>
            <div>
              <div className="text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#D8B48A]">
                Commercial Joinery BOQ &amp; Costing Engine
              </div>
              <h3 className="text-lg font-bold">
                Quotation Reference: {quoteId}{' '}
                {enquiry ? `(Enquiry ${enquiry.id})` : ''}
              </h3>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Official BOQ</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quotation editor"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
          {/* Header Letterhead */}
          <div className="flex flex-col sm:flex-row justify-between gap-4 pb-6 border-b border-[#DDD2C0]">
            <div>
              <div className="font-display text-2xl font-bold text-[#141416] tracking-tight">
                {company.legalCompanyName}
              </div>
              <div className="text-xs text-[#5E574E] mt-1 space-y-0.5">
                <div>{company.physicalAddress}</div>
                <div>
                  Reg: {company.registrationNumber} | SARS VAT: {company.vatNumber}
                </div>
                <div>
                  Tel: {company.telephone} | Hotline / WhatsApp: {company.emergencyHotline} |{' '}
                  {company.email}
                </div>
              </div>
            </div>
            <div className="sm:text-right space-y-1.5">
              <span className="inline-block px-3 py-1 rounded-full bg-[#141416] text-[#D8B48A] text-xs font-mono-tech font-bold">
                {quoteId}
              </span>
              <div className="text-xs text-[#5E574E]">Currency: South African Rand (ZAR)</div>
              <div>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as Quotation['status'])}
                  className="text-xs font-bold px-2.5 py-1.5 rounded-lg border border-[#D4C8B4] bg-white text-[#141416]"
                >
                  <option value="DRAFT">STATUS: DRAFT</option>
                  <option value="ISSUED">STATUS: ISSUED TO CLIENT</option>
                  <option value="APPROVED">STATUS: CLIENT APPROVED</option>
                  <option value="INVOICED">STATUS: INVOICED</option>
                  <option value="DECLINED">STATUS: DECLINED</option>
                </select>
              </div>
            </div>
          </div>

          {/* Client Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-white p-4 rounded-2xl border border-[#E2D9C8]">
            <div>
              <label className="block text-[11px] font-bold uppercase text-[#6E655A] mb-1">
                Client Contact
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#D8CEBE] text-sm font-semibold text-[#141416]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-[#6E655A] mb-1">
                Organisation / Property
              </label>
              <input
                type="text"
                value={organisation}
                onChange={(e) => setOrganisation(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#D8CEBE] text-sm font-semibold text-[#141416]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-[#6E655A] mb-1">
                Client Email &amp; Phone
              </label>
              <div className="flex gap-1.5">
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="Email"
                  className="w-1/2 px-2.5 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#D8CEBE] text-xs font-medium text-[#141416]"
                />
                <input
                  type="text"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="Phone"
                  className="w-1/2 px-2.5 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#D8CEBE] text-xs font-medium text-[#141416]"
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-[#6E655A] mb-1">
                Site Location
              </label>
              <input
                type="text"
                value={projectLocation}
                onChange={(e) => setProjectLocation(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#D8CEBE] text-sm font-semibold text-[#141416]"
              />
            </div>
          </div>

          {/* Line Items Table */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#3D3831]">
                Bill of Quantities — Joinery, Materials, Hardware &amp; Site Fitting
              </h4>
              <button
                type="button"
                onClick={addLineItem}
                className="px-3 py-1.5 rounded-lg bg-[#141416] hover:bg-[#8B5E3C] text-[#FAF7F2] text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add BOQ Line Item</span>
              </button>
            </div>

            <div className="border border-[#DDD2C0] rounded-2xl overflow-x-auto bg-white">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-[#EFE8DC] border-b border-[#DDD2C0] text-[11px] font-bold uppercase text-[#5E574E]">
                    <th className="py-2.5 px-3 w-48">Cost Category</th>
                    <th className="py-2.5 px-3">Specification &amp; Scope Description</th>
                    <th className="py-2.5 px-3 w-20 text-center">Qty</th>
                    <th className="py-2.5 px-3 w-32 text-right">Unit Price (R)</th>
                    <th className="py-2.5 px-3 w-32 text-right">Line Total (R)</th>
                    <th className="py-2.5 px-2 w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE8DC] text-sm">
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td className="p-2.5">
                        <select
                          value={item.category}
                          onChange={(e) =>
                            updateItem(
                              item.id,
                              'category',
                              e.target.value as QuotationItem['category']
                            )
                          }
                          className="w-full text-xs font-semibold px-2 py-1.5 rounded border border-[#D8CEBE] bg-[#FAF7F2]"
                        >
                          {ITEM_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="p-2.5">
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                          className="w-full text-xs px-2.5 py-1.5 rounded border border-[#D8CEBE]"
                        />
                      </td>
                      <td className="p-2.5">
                        <input
                          type="number"
                          min={1}
                          value={item.quantity}
                          onChange={(e) =>
                            updateItem(item.id, 'quantity', Number(e.target.value) || 1)
                          }
                          className="w-full text-xs text-center font-mono-tech px-2 py-1.5 rounded border border-[#D8CEBE]"
                        />
                      </td>
                      <td className="p-2.5">
                        <input
                          type="number"
                          min={0}
                          step={250}
                          value={item.unitPriceZar}
                          onChange={(e) =>
                            updateItem(item.id, 'unitPriceZar', Number(e.target.value) || 0)
                          }
                          className="w-full text-xs text-right font-mono-tech px-2 py-1.5 rounded border border-[#D8CEBE]"
                        />
                      </td>
                      <td className="p-2.5 text-right font-mono-tech font-bold text-[#141416] text-xs">
                        R {(item.quantity * item.unitPriceZar).toLocaleString('en-ZA')}
                      </td>
                      <td className="p-2 text-center">
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label="Remove line item"
                          className="text-[#8A8075] hover:text-red-600 p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Totals & Payment Milestones */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-white border border-[#E2D9C8] rounded-2xl p-4 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#3D3831]">
                Standard Joinery Fabrication &amp; Fit-Out Payment Schedule
              </div>
              <div className="space-y-2">
                {milestones.map((m, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-xs bg-[#FAF7F2] px-3 py-2 rounded-lg border border-[#E2D9C8]"
                  >
                    <span className="font-medium text-[#3D3831]">{m.milestone}</span>
                    <span className="font-mono-tech font-bold text-[#141416]">
                      R {m.amountZar.toLocaleString('en-ZA')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#0D0D0F] text-[#FAF7F2] rounded-2xl p-5 space-y-2.5 border border-[#C59B6D]/35">
              <div className="flex justify-between text-xs text-[#FAF7F2]/70">
                <span>Subtotal (Excl. VAT)</span>
                <span className="font-mono-tech">R {subtotalZar.toLocaleString('en-ZA')}.00</span>
              </div>
              <div className="flex justify-between text-xs text-[#FAF7F2]/70">
                <span>South African VAT (15%)</span>
                <span className="font-mono-tech">R {vatAmountZar.toLocaleString('en-ZA')}.00</span>
              </div>
              <div className="border-t border-white/15 pt-2.5 flex justify-between items-baseline">
                <span className="text-sm font-bold text-[#D8B48A]">Total ZAR (Incl. VAT)</span>
                <span className="text-xl font-extrabold font-mono-tech text-[#FAF7F2]">
                  R {totalZar.toLocaleString('en-ZA')}.00
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-white border-t border-[#E2D9C8] flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-bold text-[#5E574E] hover:text-[#141416] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSaveQuote}
            disabled={saving}
            className="px-6 py-2.5 bg-[#C59B6D] hover:bg-[#D8B48A] text-[#0D0D0F] font-extrabold text-xs uppercase tracking-[0.14em] rounded-xl shadow-md flex items-center gap-2 transition-colors cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{saving ? 'Saving BOQ...' : 'Save & Issue Official Quotation'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
