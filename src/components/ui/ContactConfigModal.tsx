import React, { useState } from 'react';
import { X, Save, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { CompanyConfig } from '../../types';

interface ContactConfigModalProps {
  isOpen: boolean;
  config: CompanyConfig;
  onClose: () => void;
  onSave: (updates: Partial<CompanyConfig>) => void;
  onReset: () => void;
}

export const ContactConfigModal: React.FC<ContactConfigModalProps> = ({
  isOpen,
  config,
  onClose,
  onSave,
  onReset,
}) => {
  const [whatsappNumber, setWhatsappNumber] = useState(config.whatsappNumber);
  const [phoneDisplay, setPhoneDisplay] = useState(
    config.phoneDisplay.startsWith('[') ? '' : config.phoneDisplay
  );
  const [emailDisplay, setEmailDisplay] = useState(
    config.emailDisplay.startsWith('[') ? '' : config.emailDisplay
  );
  const [workshopLocation, setWorkshopLocation] = useState(
    config.workshopLocation.startsWith('[') ? '' : config.workshopLocation
  );

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      whatsappNumber: whatsappNumber.replace(/[^\d]/g, ''),
      phoneDisplay: phoneDisplay.trim() || '[Configure Official Telephone Number]',
      emailDisplay: emailDisplay.trim() || '[Configure Official Enquiries Email]',
      workshopLocation: workshopLocation.trim() || '[Configure Workshop & Showroom Address]',
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="config-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#151619] border border-[#C59B6D]/40 p-6 sm:p-8 text-[#FAF7F2] shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="w-5 h-5 text-[#C59B6D]" />
            <div>
              <h3 id="config-modal-title" className="font-display text-2xl font-semibold">
                Configure Official Contact Details
              </h3>
              <p className="text-xs text-[#FAF7F2]/60">
                No contact details are invented by default. Set confirmed company channels here or via <code className="text-[#C59B6D]">.env</code>.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center text-[#FAF7F2]/75 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#C59B6D] mb-1.5">
              WhatsApp Number (International Digits Only)
            </label>
            <input
              type="text"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="e.g. 27821234567"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0D0F] border border-white/15 text-sm text-[#FAF7F2] focus:outline-none focus:border-[#C59B6D]"
            />
          </div>

          <div>
            <label className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#FAF7F2]/75 mb-1.5">
              Public Telephone Display
            </label>
            <input
              type="text"
              value={phoneDisplay}
              onChange={(e) => setPhoneDisplay(e.target.value)}
              placeholder="e.g. +27 (0) 11 000 0000"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0D0F] border border-white/15 text-sm text-[#FAF7F2] focus:outline-none focus:border-[#C59B6D]"
            />
          </div>

          <div>
            <label className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#FAF7F2]/75 mb-1.5">
              Official Enquiries Email
            </label>
            <input
              type="email"
              value={emailDisplay}
              onChange={(e) => setEmailDisplay(e.target.value)}
              placeholder="e.g. enquiries@afrifitters.co.za"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0D0F] border border-white/15 text-sm text-[#FAF7F2] focus:outline-none focus:border-[#C59B6D]"
            />
          </div>

          <div>
            <label className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#FAF7F2]/75 mb-1.5">
              Workshop / Studio Location
            </label>
            <input
              type="text"
              value={workshopLocation}
              onChange={(e) => setWorkshopLocation(e.target.value)}
              placeholder="e.g. Johannesburg, Gauteng, South Africa"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0D0F] border border-white/15 text-sm text-[#FAF7F2] focus:outline-none focus:border-[#C59B6D]"
            />
          </div>

          <div className="pt-3 flex items-center justify-between gap-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-[#FAF7F2]/75 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Placeholders</span>
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#C59B6D] hover:bg-[#D5B084] text-[#0D0D0F] text-xs font-bold uppercase tracking-[0.14em] cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Configuration</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
