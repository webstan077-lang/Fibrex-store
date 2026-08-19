import { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  ShoppingCart, 
  User, 
  Headphones, 
  Globe, 
  Flame, 
  Star, 
  Sparkles, 
  ChevronDown, 
  X,
  Clock,
  Menu,
  Percent
} from 'lucide-react';
import { CurrencyCode } from '../../types';
import { CURRENCIES, CATEGORIES } from '../../data/mockData';
import { formatPrice } from '../../utils/formatters';

interface NavbarProps {
  currentCurrency: CurrencyCode;
  cartCount: number;
  cartTotal: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectCategory: (categoryId: string) => void;
  activeCategory: string;
  onOpenCart: () => void;
  onOpenAuthModal: () => void;
  onOpenSupportModal: () => void;
  onOpenCurrencyModal: () => void;
  onOpenMobileCategories: () => void;
  onOpenChannel: (channel: 'best-sellers' | 'five-star' | 'new-in' | 'clearance' | 'all') => void;
  activeChannel: string;
  user: { name: string; email: string } | null;
}

const SHADE_WORDS = [
  'redmi note 15 pro plus',
  'wireless earbuds bluetooth 5.3',
  'smart watch waterproof calling',
  'women plus size floral tunic blouse',
  'men automatic genuine leather belt',
  'portable led video conference light',
  'deep tissue massage gun percussion',
];

export function Navbar({
  currentCurrency,
  cartCount,
  cartTotal,
  searchQuery,
  onSearchChange,
  onSelectCategory,
  activeCategory,
  onOpenCart,
  onOpenAuthModal,
  onOpenSupportModal,
  onOpenCurrencyModal,
  onOpenMobileCategories,
  onOpenChannel,
  activeChannel,
  user,
}: NavbarProps) {
  const [shadeIndex, setShadeIndex] = useState(0);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const categoryDropdownRef = useRef<HTMLDivElement>(null);
  const accountDropdownRef = useRef<HTMLDivElement>(null);

  // Rotate shade words every 3.5 seconds when not typing
  useEffect(() => {
    if (searchQuery) return;
    const interval = setInterval(() => {
      setShadeIndex((prev) => (prev + 1) % SHADE_WORDS.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [searchQuery]);

  // Click outside to close dropdowns
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        categoryDropdownRef.current &&
        !categoryDropdownRef.current.contains(event.target as Node)
      ) {
        setShowCategoryDropdown(false);
      }
      if (
        accountDropdownRef.current &&
        !accountDropdownRef.current.contains(event.target as Node)
      ) {
        setShowAccountDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery && SHADE_WORDS[shadeIndex]) {
      onSearchChange(SHADE_WORDS[shadeIndex]);
    }
    setIsSearchFocused(false);
  };

  const currencyConfig = CURRENCIES[currentCurrency] || CURRENCIES.NGN;

  return (
    <header id="main-header" className="sticky top-0 z-40 bg-[#E02200] text-white shadow-md">
      {/* Primary Navigation Container */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-3 lg:gap-5">
        
        {/* Mobile Menu Icon + Brand Logo */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            id="btn-mobile-menu-toggle"
            onClick={onOpenMobileCategories}
            className="md:hidden p-1.5 rounded-lg bg-black/20 hover:bg-black/30 transition text-white"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Firbre X Store Brand Logo */}
          <button
            id="brand-logo-btn"
            onClick={() => onOpenChannel('all')}
            className="flex items-center gap-2 group text-left cursor-pointer focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-red-600 flex items-center justify-center shadow-lg border border-amber-300/40 transform group-hover:scale-105 transition-all">
              <span className="font-black text-xl text-white tracking-tighter drop-shadow">X</span>
            </div>
            <div className="flex flex-col">
              <span className="font-black text-lg sm:text-xl tracking-tight leading-none text-white flex items-center gap-1">
                FIRBRE <span className="text-amber-300 font-extrabold">X</span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-orange-200 leading-none mt-0.5">
                OFFICIAL STORE
              </span>
            </div>
          </button>
        </div>

        {/* Desktop Quick Category & Channel Links */}
        <nav className="hidden lg:flex items-center gap-1 shrink-0 text-sm font-semibold">
          <button
            id="nav-btn-best-sellers"
            onClick={() => onOpenChannel('best-sellers')}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full transition cursor-pointer ${
              activeChannel === 'best-sellers'
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-white/90 hover:bg-black/20'
            }`}
          >
            <Flame className="w-4 h-4 text-amber-300 fill-amber-300" />
            <span>Best-Sellers</span>
          </button>

          <button
            id="nav-btn-five-star"
            onClick={() => onOpenChannel('five-star')}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full transition cursor-pointer ${
              activeChannel === 'five-star'
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-white/90 hover:bg-black/20'
            }`}
          >
            <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
            <span>5-Star Rated</span>
          </button>

          <button
            id="nav-btn-new-in"
            onClick={() => onOpenChannel('new-in')}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full transition cursor-pointer ${
              activeChannel === 'new-in'
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-white/90 hover:bg-black/20'
            }`}
          >
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <span>New In</span>
          </button>

          {/* Categories Dropdown */}
          <div className="relative" ref={categoryDropdownRef}>
            <button
              id="nav-btn-categories-dropdown"
              onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full transition cursor-pointer ${
                showCategoryDropdown ? 'bg-black/30' : 'hover:bg-black/20'
              }`}
            >
              <span>Categories</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showCategoryDropdown ? 'rotate-180' : ''}`} />
            </button>

            {showCategoryDropdown && (
              <div 
                id="categories-mega-dropdown"
                className="absolute top-full left-0 mt-2 w-72 bg-white text-neutral-900 rounded-2xl shadow-2xl border border-neutral-200/80 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
              >
                <div className="px-3 py-2 border-b border-neutral-100 text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Shop By Category
                </div>
                <div className="max-h-80 overflow-y-auto py-1">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      id={`category-dropdown-item-${cat.id}`}
                      onClick={() => {
                        onSelectCategory(cat.id);
                        setShowCategoryDropdown(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition ${
                        activeCategory === cat.id
                          ? 'bg-orange-50 text-orange-600 font-bold'
                          : 'hover:bg-neutral-100 text-neutral-800'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="text-[11px] text-neutral-400">
                        {cat.subcategories.length} sub
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Global Search Bar */}
        <div className="flex-1 max-w-xl relative">
          <form onSubmit={handleSearchSubmit} className="relative">
            <div className="relative flex items-center">
              <input
                ref={searchInputRef}
                id="firbre-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                placeholder={SHADE_WORDS[shadeIndex]}
                className="w-full h-10 pl-4 pr-16 rounded-full bg-white text-neutral-900 text-xs sm:text-sm font-medium placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-300 shadow-inner"
              />

              {searchQuery && (
                <button
                  type="button"
                  id="btn-clear-search"
                  onClick={() => {
                    onSearchChange('');
                    searchInputRef.current?.focus();
                  }}
                  className="absolute right-12 text-neutral-400 hover:text-neutral-700 p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}

              <button
                type="submit"
                id="btn-submit-search"
                className="absolute right-1 w-9 h-8 rounded-full bg-[#111111] hover:bg-neutral-800 text-white flex items-center justify-center transition shadow cursor-pointer"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Autocomplete / Suggested keywords popover */}
          {isSearchFocused && (
            <div 
              id="search-autocomplete-popover"
              className="absolute top-full left-0 right-0 mt-1.5 bg-white text-neutral-900 rounded-2xl shadow-2xl border border-neutral-200 p-3 z-50 animate-in fade-in duration-100"
            >
              <div className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Clock className="w-3 h-3 text-orange-500" />
                <span>Popular Searches Right Now</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SHADE_WORDS.map((word, idx) => (
                  <button
                    key={idx}
                    id={`search-suggestion-tag-${idx}`}
                    onMouseDown={() => onSearchChange(word)}
                    className="px-2.5 py-1 rounded-full bg-neutral-100 hover:bg-orange-50 hover:text-orange-600 text-xs font-medium text-neutral-700 transition cursor-pointer"
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Tools (Account, Support, Currency, Cart) */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          
          {/* User Account Button */}
          <div className="relative" ref={accountDropdownRef}>
            <button
              id="btn-account-modal"
              onClick={() => {
                if (user) {
                  setShowAccountDropdown(!showAccountDropdown);
                } else {
                  onOpenAuthModal();
                }
              }}
              className="flex items-center gap-1.5 px-2 py-1.5 rounded-full hover:bg-black/20 transition cursor-pointer text-left"
            >
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white">
                <User className="w-4 h-4" />
              </div>
              <div className="hidden xl:flex flex-col">
                <span className="text-[11px] leading-tight text-white/80">
                  {user ? `Hello, ${user.name}` : 'Sign in / Register'}
                </span>
                <span className="text-xs font-bold leading-tight flex items-center gap-0.5">
                  Orders & Account
                  <ChevronDown className="w-3 h-3 text-white/70" />
                </span>
              </div>
            </button>

            {showAccountDropdown && user && (
              <div 
                id="user-account-dropdown"
                className="absolute top-full right-0 mt-2 w-56 bg-white text-neutral-900 rounded-2xl shadow-2xl border border-neutral-200 p-3 z-50"
              >
                <div className="border-b border-neutral-100 pb-2 mb-2">
                  <div className="font-bold text-sm text-neutral-900">{user.name}</div>
                  <div className="text-xs text-neutral-500 truncate">{user.email}</div>
                </div>
                <div className="space-y-1 text-xs font-semibold">
                  <button 
                    onClick={() => {
                      onOpenSupportModal();
                      setShowAccountDropdown(false);
                    }} 
                    className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-neutral-100"
                  >
                    Your Orders & Tracking
                  </button>
                  <button 
                    onClick={() => {
                      onOpenCart();
                      setShowAccountDropdown(false);
                    }} 
                    className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-neutral-100"
                  >
                    Saved Wishlist
                  </button>
                  <button 
                    onClick={() => {
                      onOpenAuthModal();
                      setShowAccountDropdown(false);
                    }} 
                    className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-red-50 text-red-600"
                  >
                    Switch Account / Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Support / Help */}
          <button
            id="btn-support-modal"
            onClick={onOpenSupportModal}
            className="hidden sm:flex items-center gap-1 px-2 py-1.5 rounded-full hover:bg-black/20 transition cursor-pointer text-xs font-semibold"
            title="Customer Support & FAQ"
          >
            <Headphones className="w-4 h-4 text-white" />
            <span className="hidden xl:inline">Support</span>
          </button>

          {/* Country / Currency Selector */}
          <button
            id="btn-currency-modal"
            onClick={onOpenCurrencyModal}
            className="flex items-center gap-1 px-2 py-1.5 rounded-full hover:bg-black/20 transition cursor-pointer text-xs font-semibold"
            title="Change Currency & Region"
          >
            <Globe className="w-4 h-4 text-white" />
            <span className="font-bold">{currencyConfig.symbol} {currentCurrency}</span>
          </button>

          {/* Cart Icon & Flyout */}
          <button
            id="btn-open-cart-drawer"
            onClick={onOpenCart}
            className="relative flex items-center gap-1.5 bg-black/30 hover:bg-black/40 px-3 py-1.5 rounded-full transition shadow-sm cursor-pointer ml-1"
            aria-label={`Shopping cart with ${cartCount} items`}
          >
            <div className="relative">
              <ShoppingCart className="w-5 h-5 text-white" />
              {cartCount > 0 && (
                <span 
                  id="cart-badge-count"
                  className="absolute -top-2 -right-2 w-4.5 h-4.5 rounded-full bg-amber-400 text-neutral-900 font-extrabold text-[10px] flex items-center justify-center shadow-md animate-bounce"
                >
                  {cartCount}
                </span>
              )}
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-[10px] text-orange-200 leading-none">Cart</span>
              <span className="text-xs font-bold leading-tight">
                {cartCount > 0 ? formatPrice(cartTotal, currentCurrency) : 'Cart'}
              </span>
            </div>
          </button>

        </div>
      </div>

      {/* Sub-Header Channel Bar (Mobile & Tablet) */}
      <div className="lg:hidden border-t border-red-700/50 bg-[#c91f00] px-3 py-1.5 overflow-x-auto scrollbar-none flex items-center gap-2 text-xs font-semibold whitespace-nowrap">
        <button
          onClick={() => onOpenChannel('best-sellers')}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full ${
            activeChannel === 'best-sellers' ? 'bg-white text-orange-600 font-bold' : 'text-white/90'
          }`}
        >
          <Flame className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
          Best-Sellers
        </button>
        <button
          onClick={() => onOpenChannel('five-star')}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full ${
            activeChannel === 'five-star' ? 'bg-white text-orange-600 font-bold' : 'text-white/90'
          }`}
        >
          <Star className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
          5-Star Rated
        </button>
        <button
          onClick={() => onOpenChannel('new-in')}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full ${
            activeChannel === 'new-in' ? 'bg-white text-orange-600 font-bold' : 'text-white/90'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
          New In
        </button>
        <button
          onClick={() => onOpenChannel('clearance')}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full ${
            activeChannel === 'clearance' ? 'bg-white text-orange-600 font-bold' : 'text-white/90'
          }`}
        >
          <Percent className="w-3.5 h-3.5 text-amber-300" />
          Clearance Sale
        </button>
      </div>
    </header>
  );
}
