'use client';

import { useMemo, useState } from 'react';
import { detectCardType, formatCardNumber } from '@/utils/card';
import {
  validateAmount,
  validateCardholder,
  validateCardNumber,
  validateCVV,
  validateExpiry,
} from '@/utils/validation';

type PaymentFormField =
  | 'cardholderName'
  | 'cardNumber'
  | 'expiry'
  | 'cvv'
  | 'amount'
  | 'currency';

interface PaymentFormValues {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  amount: string;
  currency: 'INR' | 'USD';
}

interface PaymentFormErrors {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  amount: string;
}

const initialValues: PaymentFormValues = {
  cardholderName: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
  amount: '',
  currency: 'INR',
};

const formatExpiryInput = (value: string) => {
  const digits = value.replace(/\D/g, '').slice(0, 4);

  if (digits.length <= 2) {
    return digits;
  }

  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
};

const formatAmountInput = (value: string) => {
  const cleaned = value.replace(/[^\d.]/g, '');
  const parts = cleaned.split('.');

  if (parts.length === 1) {
    return parts[0];
  }

  return `${parts[0]}.${parts[1].slice(0, 2)}`;
};

export const usePaymentForm = () => {
  const [values, setValues] = useState<PaymentFormValues>(
    initialValues
  );
  const [touched, setTouched] = useState<
    Partial<Record<PaymentFormField, boolean>>
  >({});

  const cardType = useMemo(
    () => detectCardType(values.cardNumber),
    [values.cardNumber]
  );

  const errors: PaymentFormErrors = useMemo(
    () => ({
      cardholderName: validateCardholder(
        values.cardholderName
      ),
      cardNumber: validateCardNumber(
        values.cardNumber,
        cardType
      ),
      expiry: validateExpiry(values.expiry),
      cvv: validateCVV(values.cvv, cardType),
      amount: validateAmount(Number(values.amount)),
    }),
    [values, cardType]
  );

  const isValid = useMemo(() => {
    return Object.values(errors).every(
      (error) => error === ''
    );
  }, [errors]);

  const handleChange = (
    field: PaymentFormField,
    value: string
  ) => {
    let nextValue = value;

    if (field === 'cardNumber') {
      const cleaned = value.replace(/\D/g, '');
      const detected = detectCardType(cleaned);
      nextValue = formatCardNumber(cleaned, detected);
    }

    if (field === 'expiry') {
      nextValue = formatExpiryInput(value);
    }

    if (field === 'cvv') {
      const maxLength =
        cardType === 'amex' ? 4 : 3;
      nextValue = value
        .replace(/\D/g, '')
        .slice(0, maxLength);
    }

    if (field === 'amount') {
      nextValue = formatAmountInput(value);
    }

    setValues((prev) => ({
      ...prev,
      [field]: nextValue,
    } as PaymentFormValues));
  };

  const handleBlur = (field: PaymentFormField) => {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }));
  };

  const shouldShowError = (field: PaymentFormField) => {
    return (
      touched[field] ||
      values[field].toString().trim() !== ''
    );
  };

  return {
    values,
    errors,
    isValid,
    cardType,
    handleChange,
    handleBlur,
    shouldShowError,
  };
};