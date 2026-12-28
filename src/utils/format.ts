import { STORE_CONFIG } from '../config/storeConfig';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat(STORE_CONFIG.locale, {
    style: 'currency',
    currency: STORE_CONFIG.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getIsoDateOffset(daysFromToday: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatTurkishDate(isoDate: string): string {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    weekday: 'long',
  }).format(date);
}

export function generateOrderCode(): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `CM-${randomPart}`;
}

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}
