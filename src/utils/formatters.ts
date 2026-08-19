import { CurrencyCode, CurrencyConfig } from '../types';
import { CURRENCIES } from '../data/mockData';

export function formatPrice(amountInUSD: number, currencyCode: CurrencyCode = 'NGN'): string {
  const currency: CurrencyConfig = CURRENCIES[currencyCode] || CURRENCIES.NGN;
  const converted = amountInUSD * currency.rate;

  if (currencyCode === 'NGN') {
    return `${currency.symbol}${Math.round(converted).toLocaleString()}`;
  }

  return `${currency.symbol}${converted.toFixed(2)}`;
}

export function calculateDiscount(originalPrice: number, currentPrice: number): number {
  if (originalPrice <= currentPrice || originalPrice <= 0) return 0;
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}
