import type { Locale } from '@/i18n/config';

export type OrderInput = {
  name: string;
  contact: string;
  service: string;
  description: string;
  deadline: string;
  budget: string;
  ethicsConsent: boolean;
  locale: Locale;
};

export type OrderField =
  | 'name'
  | 'contact'
  | 'service'
  | 'description'
  | 'deadline'
  | 'budget'
  | 'ethics';

export type ValidationCode =
  | 'required'
  | 'nameLength'
  | 'contactInvalid'
  | 'serviceRequired'
  | 'descriptionLength'
  | 'deadlinePast'
  | 'budgetInvalid'
  | 'ethicsRequired';

export type OrderErrors = Partial<Record<OrderField, ValidationCode>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Terima email valid atau nomor WhatsApp 8–15 digit. */
export function isValidContact(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (EMAIL_PATTERN.test(trimmed)) return true;

  const digits = trimmed.replace(/[^\d]/g, '');
  if (!/^[\d\s()+.-]+$/.test(trimmed)) return false;
  return digits.length >= 8 && digits.length <= 15;
}

/** Buang titik, spasi, dan "Rp" dari input anggaran. */
export function normalizeBudget(value: string): string {
  return value.replace(/[^\d]/g, '');
}

/** Tanggal ISO (yyyy-mm-dd) tidak boleh sebelum hari ini. */
export function isPastDate(value: string): boolean {
  if (!value) return false;
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return true;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return parsed.getTime() < today.getTime();
}

export function validateOrder(
  input: OrderInput,
  requiresEthicsConsent: boolean,
): OrderErrors {
  const errors: OrderErrors = {};

  const name = input.name.trim();
  if (!name) errors.name = 'required';
  else if (name.length < 2 || name.length > 80) errors.name = 'nameLength';

  if (!input.contact.trim()) errors.contact = 'required';
  else if (!isValidContact(input.contact)) errors.contact = 'contactInvalid';

  if (!input.service.trim()) errors.service = 'serviceRequired';

  const description = input.description.trim();
  if (!description) errors.description = 'required';
  else if (description.length < 20 || description.length > 2000)
    errors.description = 'descriptionLength';

  if (isPastDate(input.deadline)) errors.deadline = 'deadlinePast';

  const budget = normalizeBudget(input.budget);
  if (input.budget.includes('-') || (budget && Number(budget) < 0))
    errors.budget = 'budgetInvalid';

  if (requiresEthicsConsent && !input.ethicsConsent)
    errors.ethics = 'ethicsRequired';

  return errors;
}

export const hasErrors = (errors: OrderErrors) => Object.keys(errors).length > 0;
