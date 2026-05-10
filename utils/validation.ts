import { CardType } from '@/types/payment';
import { isValidLuhn } from './card';

export const validateCardholder = (
  value: string
) => {
  if (!value.trim()) {
    return 'Cardholder name is required';
  }

  return '';
};

export const validateCardNumber = (
  value: string,
  cardType: CardType
) => {
  const cleaned = value.replace(/\s/g, '');

  if (cardType === 'amex') {
    if (cleaned.length !== 15) {
      return 'Amex must be 15 digits';
    }
  } else {
    if (cleaned.length !== 16) {
      return 'Card number must be 16 digits';
    }
  }

  if (!isValidLuhn(cleaned)) {
    return 'Invalid card number';
  }

  return '';
};

export const validateExpiry = (
  value: string
) => {
  if (!/^\d{2}\/\d{2}$/.test(value)) {
    return 'Invalid expiry';
  }

  const [month, year] = value.split('/').map(Number);

  if (month < 1 || month > 12) {
    return 'Invalid month';
  }

  const now = new Date();
  const currentYear = now.getFullYear() % 100;
  const currentMonth = now.getMonth() + 1;

  if (
    year < currentYear ||
    (year === currentYear && month < currentMonth)
  ) {
    return 'Card expired';
  }

  return '';
};

export const validateCVV = (
  value: string,
  cardType: CardType
) => {
  const expected = cardType === 'amex' ? 4 : 3;

  if (value.length !== expected) {
    return `CVV must be ${expected} digits`;
  }

  return '';
};

export const validateAmount = (
  value: number
) => {
  if (Number.isNaN(value) || value <= 0) {
    return 'Amount must be greater than 0';
  }

  return '';
};