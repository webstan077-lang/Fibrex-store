import { useState } from 'react';
import { ShieldCheck, Lock, CreditCard, CheckCircle2, AlertTriangle, ChevronRight, X } from 'lucide-react';

interface WhyChooseBannerProps {
  onOpenPolicyModal: (policyKey: 'shipping' | 'delivery' | 'return' | 'price') => void;
}

export function WhyChooseBanner({ onOpenPolicyModal }: WhyChooseBannerProps) {
  const [showSecurityWarning, setShowSecurityWarning] = useState(false);

  return (
    <section id="why-choose-firbre-section" className="max-w-7xl mx-auto px-3 sm:px-6 pt-4">
      {/* Upper Green Brand Guarantee Card */}
      <div className="w-full bg-[#0A8800] text-white rounded-t-xl sm:rounded-t-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        
        {/* Left Title */}
        <button
          id="btn-why-choose-firbre-main"
          onClick={() => onOpenPolicyModal('delivery')}
          className="flex items-center gap-2 font-bold text-sm sm:text-base hover:underline cursor-pointer group"
        >
          <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <span>Why choose Firbre X Store?</span>
          <ChevronRight className="w-4 h-4 text-white/80 group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Right 3 Core Guarantees */}
        <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm font-semibold flex-wrap">
          <button 
            id="btn-guarantee-privacy"
            onClick={() => onOpenPolicyModal('delivery')}
            className="flex items-center gap-1.5 hover:text-emerald-100 transition cursor-pointer"
          >
            <Lock className="w-4 h-4 text-emerald-200" />
            <span>Secure Privacy</span>
          </button>

          <span className="w-1 h-3 bg-white/40 rounded-full hidden sm:inline" />

          <button 
            id="btn-guarantee-payments"
            onClick={() => onOpenPolicyModal('price')}
            className="flex items-center gap-1.5 hover:text-emerald-100 transition cursor-pointer"
          >
            <CreditCard className="w-4 h-4 text-emerald-200" />
            <span>Safe Payments</span>
          </button>

          <span className="w-1 h-3 bg-white/40 rounded-full hidden sm:inline" />

          <button 
            id="btn-guarantee-delivery"
            onClick={() => onOpenPolicyModal('shipping')}
            className="flex items-center gap-1.5 hover:text-emerald-100 transition cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
            <span>Delivery Guarantee</span>
          </button>
        </div>
      </div>

      {/* Lower Security Notification Alert */}
      <div className="w-full bg-emerald-50 border-x border-b border-[#0A8800]/40 rounded-b-xl sm:rounded-b-2xl px-4 py-2 flex items-center justify-between gap-2 text-xs sm:text-sm text-[#0A8800] font-medium">
        <div className="flex items-center gap-2 overflow-hidden">
          <AlertTriangle className="w-4 h-4 text-[#0A8800] shrink-0" />
          <span className="truncate">
            <strong>Security Reminder:</strong> Please be wary of phishing links. Firbre X Store will never ask for extra delivery fees via unsolicited SMS.
          </span>
        </div>
        <button
          id="btn-open-security-reminder"
          onClick={() => setShowSecurityWarning(true)}
          className="shrink-0 font-bold underline hover:opacity-80 transition cursor-pointer text-xs ml-2"
        >
          View Notice
        </button>
      </div>

      {/* Security Advisory Modal */}
      {showSecurityWarning && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 text-neutral-900 shadow-2xl relative border border-neutral-200">
            <button
              id="btn-close-security-modal"
              onClick={() => setShowSecurityWarning(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-neutral-100 text-neutral-500 hover:text-neutral-900"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-[#0A8800] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg">Official Security Reminder</h3>
                <p className="text-xs text-neutral-500">Firbre X Consumer Protection & Trust Protocol</p>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-neutral-700 leading-relaxed border-y border-neutral-100 py-3">
              <p>
                Firbre X Store values your security and data privacy. We employ bank-grade 256-bit SSL encryption and strict PCI-DSS compliant checkout integrations.
              </p>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-amber-900 text-xs">
                <strong>Anti-Fraud Advisory:</strong> Firbre X Store will NEVER send SMS messages demanding unexpected fees for package release. Always verify orders directly in your account dashboard.
              </div>
              <ul className="list-disc pl-4 space-y-1 text-xs">
                <li>Free shipping on qualified orders shipped from Firbre X.</li>
                <li>100% refund guarantee for damaged or missing items during transit.</li>
                <li>Hassle-free 90-day returns and 30-day price match adjustments.</li>
              </ul>
            </div>

            <div className="mt-4 flex justify-end">
              <button
                id="btn-confirm-security-modal"
                onClick={() => setShowSecurityWarning(false)}
                className="px-6 py-2.5 rounded-full bg-[#0A8800] hover:bg-emerald-700 text-white font-bold text-xs transition cursor-pointer"
              >
                I Understand
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
