import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(value: number, currency = 'RM') {
  return `${currency}${Number.isInteger(value) ? value : value.toFixed(2)}`;
}
