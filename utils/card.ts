import { CardType } from '@/types/payment';

export const detectCardType = (
  value: string
): CardType => {
  const cleaned = value.replace(/\s/g, '');

  if (/^4/.test(cleaned)) {
    return 'visa';
  }

  if (/^(5[1-5]|2[2-7])/.test(cleaned)) {
    return 'mastercard';
  }

  if (/^(34|37)/.test(cleaned)) {
    return 'amex';
  }

  return 'unknown';
};

export const formatCardNumber = (
  value: string,
  cardType: CardType
) => {
  const cleaned = value.replace(/\D/g, '');

  if (cardType === 'amex') {
    return cleaned
      .replace(/(\d{4})(\d{6})(\d{0,5})/, '$1 $2 $3')
      .trim();
  }

  return cleaned
    .replace(/(.{4})/g, '$1 ')
    .trim();
};

export const isValidLuhn = (
  cardNumber: string
): boolean => {
  const cleaned = cardNumber.replace(/\D/g, '');

  let sum = 0;
  let shouldDouble = false;

  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i]);

    if (shouldDouble) {
      digit *= 2;

      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
};