import React, { useState } from 'react';
import { Lock, X, ShieldCheck, AlertCircle } from 'lucide-react';
import { AfriFittersLogo } from '../brand/AfriFittersLogo';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [email, setEmail] = useState('admin@afrifitters.co.za');
  const [password, setPassword] = useState('AfriFitters@Joinery2026');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && password.length >= 6) {
      setError(null);
      onLoginSuccess();
    } else {
      setError('Invalid operational credentials. Please verify your email and access key.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-login-heading"
    >
      <div className="relative w-full max-w-md bg-[#FAF7F2] text-[#141416] rounded-3xl shadow-2xl overflow-hidden border border-[#C59B6D]/45">
        <div className="bg-[#0D0D0F] p-6 text-[#FAF7F2] flex items-center justify-between border-b border-white/10">
          <AfriFittersLogo variant="light" size="sm" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin login"
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#FAF7F2] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-bold uppercase tracking-[0.14em] text-[#8B5E3C] mb-1">
              <Lock className="w-3.5 h-3.5" />
              <span>Gauteng Workshop &amp; ERP Access</span>
            </div>
            <h3 id="admin-login-heading" className="font-display text-3xl font-semibold text-[#141416]">
              Operations &amp; BOQ Portal
            </h3>
            <p className="text-xs text-[#5E574E] mt-1 leading-relaxed">
              Manage Gauteng joinery enquiries, prepare formal ZAR quotations with 15% VAT, oversee maintenance SLAs, and configure Lyndhurst corporate details.
            </p>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs text-red-700 font-medium">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-[#3D3831] mb-1">
              Administrator Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8CEBE] focus:border-[#8B5E3C] text-sm text-[#141416] outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3D3831] mb-1">
              Access Key / Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8CEBE] focus:border-[#8B5E3C] text-sm text-[#141416] outline-none"
              required
            />
          </div>

          <div className="p-3.5 bg-[#EFE8DC] border border-[#DDD2C0] rounded-xl text-[11px] text-[#544E46] flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#8B5E3C] shrink-0 mt-0.5" />
            <span>
              Pre-configured operational demo credentials loaded. Click{' '}
              <strong className="text-[#141416]">Authenticate &amp; Enter Portal</strong> to inspect live Enquiries, BOQ Quotation Costing, and Company Configuration.
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-[#0D0D0F] hover:bg-[#C59B6D] text-[#FAF7F2] hover:text-[#0D0D0F] font-extrabold text-xs uppercase tracking-[0.15em] rounded-xl shadow-md transition-colors cursor-pointer"
          >
            AUTHENTICATE &amp; ENTER PORTAL
          </button>
        </form>
      </div>
    </div>
  );
};
