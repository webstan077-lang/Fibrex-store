import { useState, useEffect } from 'react';
import { Truck, ShieldCheck, RotateCcw, TrendingDown, Smartphone, ChevronRight } from 'lucide-react';

interface TopTickerBarProps {
  onOpenAppModal: () => void;
  onOpenPolicyModal: (policyKey: 'shipping' | 'delivery' | 'return' | 'price') => void;
}

export function TopTickerBar({ onOpenAppModal, onOpenPolicyModal }: TopTickerBarProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  const perks = [
    {
      id: 'shipping' as const,
      icon: Truck,
      title: 'Free shipping on all orders',
      subtitle: 'Limited-time offer',
      color: '#ADFFA2',
    },
    {
      id: 'delivery' as const,
      icon: ShieldCheck,
      title: 'Delivery guarantee',
      subtitle: 'Refund for any transit issues',
      color: '#FFF7A7',
    },
    {
      id: 'return' as const,
      icon: RotateCcw,
      title: 'Return within 90 days',
      subtitle: 'From purchase date',
      color: '#FFF7A7',
    },
    {
      id: 'price' as const,
      icon: TrendingDown,
      title: 'Price adjustment guarantee',
      subtitle: 'Within 30 days of purchase',
      color: '#FFF7A7',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % perks.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [perks.length]);

  return (
    <div id="top-benefit-bar" className="w-full bg-[#111111] text-white border-b border-neutral-800 text-xs py-2 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-6">
        
        {/* Left main benefit */}
        <button
          id="btn-top-perk-shipping"
          onClick={() => onOpenPolicyModal('shipping')}
          className="flex items-center gap-2 text-left hover:opacity-90 transition group cursor-pointer"
        >
          <div className="w-7 h-7 rounded-full bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center text-[#ADFFA2] shrink-0">
            <Truck className="w-4 h-4" />
          </div>
          <div className="hidden sm:block">
            <div className="font-bold text-[#ADFFA2] flex items-center gap-1 group-hover:underline">
              Free shipping on all orders
              <ChevronRight className="w-3 h-3 text-[#ADFFA2]" />
            </div>
            <div className="text-[11px] text-emerald-300/80">Limited-time offer</div>
          </div>
          <div className="sm:hidden text-[11px] font-bold text-[#ADFFA2]">
            Free shipping
          </div>
        </button>

        {/* Center rotating perks */}
        <div className="flex-1 max-w-md hidden md:flex items-center justify-center">
          <button
            id={`btn-top-perk-${perks[activeSlide].id}`}
            onClick={() => onOpenPolicyModal(perks[activeSlide].id)}
            className="flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900/90 border border-neutral-700/60 hover:border-neutral-500 transition cursor-pointer"
          >
            {(() => {
              const Icon = perks[activeSlide].icon;
              return <Icon className="w-3.5 h-3.5" style={{ color: perks[activeSlide].color }} />;
            })()}
            <span className="font-semibold" style={{ color: perks[activeSlide].color }}>
              {perks[activeSlide].title}
            </span>
            <span className="text-neutral-400 text-[11px]">| {perks[activeSlide].subtitle}</span>
          </button>
        </div>

        {/* Right app download trigger */}
        <div className="flex items-center gap-3">
          <button
            id="btn-open-delivery-guarantee"
            onClick={() => onOpenPolicyModal('delivery')}
            className="hidden lg:flex items-center gap-1 text-[#FFF7A7] hover:underline cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Buyer Protection</span>
          </button>

          <div className="h-4 w-px bg-neutral-700 hidden lg:block" />

          <button
            id="btn-get-firbre-app"
            onClick={onOpenAppModal}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-600/20 border border-orange-500/40 text-orange-400 font-semibold hover:bg-orange-600/30 transition text-[11px] cursor-pointer"
          >
            <Smartphone className="w-3.5 h-3.5 text-orange-400" />
            <span>Get the Firbre X App</span>
          </button>
        </div>
      </div>
    </div>
  );
}
