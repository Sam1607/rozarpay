'use client';

import { useState } from 'react';
import { usePaymentForm } from '@/hooks/usePaymentForm';
import { usePayment } from '@/hooks/usePayment';
import { usePaymentStore } from '@/store/payment-store';
import { MAX_RETRY_ATTEMPTS } from '@/constants/payment';
import { CardPreview } from './CardPreview';
import { RetryBanner } from './RetryBanner';
import { StatusScreen } from './StatusScreen';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';

export const PaymentForm = () => {
  const {
    values,
    errors,
    isValid,
    cardType,
    handleChange,
    handleBlur,
    shouldShowError,
  } = usePaymentForm();

  const { submitPayment } = usePayment();
  const { status, transactions } = usePaymentStore();

  const [attempts, setAttempts] = useState(1);
  const [transactionId] = useState(
    () => crypto.randomUUID()
  );

  const currentTransaction = transactions.find(
    (transaction) =>
      transaction.transactionId ===
      transactionId
  );

  const failureMessage =
    status === 'FAILED'
      ? currentTransaction?.failureReason
      : undefined;

  const canRetry =
    (status === 'FAILED' ||
      status === 'TIMEOUT') &&
    attempts < MAX_RETRY_ATTEMPTS;

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!isValid || status === 'PROCESSING') {
      return;
    }

    await submitPayment(
      {
        transactionId,
        cardholderName:
          values.cardholderName,
        cardNumber: values.cardNumber,
        expiry: values.expiry,
        cvv: values.cvv,
        amount: Number(values.amount),
        currency: values.currency,
      },
      attempts
    );
  };

  const handleRetry = async () => {
    if (!canRetry) {
      return;
    }

    const nextAttempt = attempts + 1;
    setAttempts(nextAttempt);

    await submitPayment(
      {
        transactionId,
        cardholderName:
          values.cardholderName,
        cardNumber: values.cardNumber,
        expiry: values.expiry,
        cvv: values.cvv,
        amount: Number(values.amount),
        currency: values.currency,
      },
      nextAttempt
    );
  };

  return (
    <div className='space-y-6'>
      <CardPreview
        number={values.cardNumber}
        name={values.cardholderName}
        expiry={values.expiry}
        cardType={cardType}
      />

      <form
        onSubmit={handleSubmit}
        className='space-y-6 rounded-3xl border p-6'
      >
        <div className='grid gap-4 sm:grid-cols-2'>
          <label className='space-y-2'>
            <span className='block text-sm font-medium'>
              Cardholder Name
            </span>
            <Input
              id='cardholderName'
              name='cardholderName'
              type='text'
              value={values.cardholderName}
              onChange={(event) =>
                handleChange(
                  'cardholderName',
                  event.target.value
                )
              }
              onBlur={() =>
                handleBlur('cardholderName')
              }
              error={
                shouldShowError('cardholderName')
                  ? errors.cardholderName
                  : undefined
              }
              aria-describedby='cardholderNameError'
            />
            {shouldShowError('cardholderName') && (
              <p
                id='cardholderNameError'
                className='text-sm text-red-600'
              >
                {errors.cardholderName}
              </p>
            )}
          </label>

          <label className='space-y-2'>
            <span className='block text-sm font-medium'>
              Card Number
            </span>
            <Input
              id='cardNumber'
              name='cardNumber'
              type='text'
              inputMode='numeric'
              value={values.cardNumber}
              onChange={(event) =>
                handleChange('cardNumber', event.target.value)
              }
              onBlur={() => handleBlur('cardNumber')}
              error={
                shouldShowError('cardNumber')
                  ? errors.cardNumber
                  : undefined
              }
              aria-describedby='cardNumberError'
              placeholder='4242 4242 4242 4242'
            />
            {shouldShowError('cardNumber') && (
              <p
                id='cardNumberError'
                className='text-sm text-red-600'
              >
                {errors.cardNumber}
              </p>
            )}
          </label>
        </div>

        <div className='grid gap-4 sm:grid-cols-3'>
          <label className='space-y-2'>
            <span className='block text-sm font-medium'>
              Expiry
            </span>
            <Input
              id='expiry'
              name='expiry'
              type='text'
              inputMode='numeric'
              value={values.expiry}
              onChange={(event) =>
                handleChange('expiry', event.target.value)
              }
              onBlur={() => handleBlur('expiry')}
              error={
                shouldShowError('expiry')
                  ? errors.expiry
                  : undefined
              }
              aria-describedby='expiryError'
              placeholder='MM/YY'
            />
            {shouldShowError('expiry') && (
              <p
                id='expiryError'
                className='text-sm text-red-600'
              >
                {errors.expiry}
              </p>
            )}
          </label>

          <label className='space-y-2'>
            <span className='block text-sm font-medium'>
              CVV
            </span>
            <Input
              id='cvv'
              name='cvv'
              type='text'
              inputMode='numeric'
              value={values.cvv}
              onChange={(event) =>
                handleChange('cvv', event.target.value)
              }
              onBlur={() => handleBlur('cvv')}
              error={
                shouldShowError('cvv')
                  ? errors.cvv
                  : undefined
              }
              aria-describedby='cvvError'
              placeholder={
                cardType === 'amex'
                  ? '4 digits'
                  : '3 digits'
              }
            />
            {shouldShowError('cvv') && (
              <p
                id='cvvError'
                className='text-sm text-red-600'
              >
                {errors.cvv}
              </p>
            )}
          </label>

          <label className='space-y-2'>
            <span className='block text-sm font-medium'>
              Currency
            </span>
            <select
              id='currency'
              name='currency'
              value={values.currency}
              onChange={(event) =>
                handleChange(
                  'currency',
                  event.target.value
                )
              }
              className='w-full rounded-lg border border-gray-300 bg-white p-3 outline-none'
            >
              <option value='INR'>INR</option>
              <option value='USD'>USD</option>
            </select>
          </label>
        </div>

        <label className='space-y-2'>
          <span className='block text-sm font-medium'>
            Amount
          </span>
          <Input
            id='amount'
            name='amount'
            type='text'
            inputMode='decimal'
            value={values.amount}
            onChange={(event) =>
              handleChange('amount', event.target.value)
            }
            onBlur={() => handleBlur('amount')}
            error={
              shouldShowError('amount')
                ? errors.amount
                : undefined
            }
            aria-describedby='amountError'
            placeholder='0.00'
          />
          {shouldShowError('amount') && (
            <p
              id='amountError'
              className='text-sm text-red-600'
            >
              {errors.amount}
            </p>
          )}
        </label>

        <div className='space-y-4'>
          <Button
            type='submit'
            disabled={!isValid || status === 'PROCESSING'}
          >
            {status === 'PROCESSING'
              ? 'Processing payment...'
              : `Pay ${values.currency} ${
                  values.amount || '0.00'
                }`}
          </Button>

          {(status === 'FAILED' ||
            status === 'TIMEOUT') && (
            <div className='space-y-3'>
              <StatusScreen
                status={status}
                message={failureMessage}
              />

              <RetryBanner attempts={attempts} />

              <Button
                type='button'
                onClick={handleRetry}
                disabled={!canRetry}
              >
                Retry payment
              </Button>
            </div>
          )}

          {status === 'SUCCESS' && (
            <StatusScreen status='SUCCESS' />
          )}
        </div>
      </form>
    </div>
  );
};