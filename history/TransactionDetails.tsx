'use client';

import { usePaymentStore } from '@/store/payment-store';
import { formatCurrency } from '@/utils/currency';
import { formatDate } from '@/utils/date';

export const TransactionDetails = () => {
  const { selectedTransaction } =
    usePaymentStore();

  if (!selectedTransaction) {
    return null;
  }

  return (
    <div className='rounded-xl border p-4'>
      <h2 className='mb-4 text-xl font-bold'>
        Transaction Details
      </h2>

      <div className='space-y-2'>
        <p>
          <strong>ID:</strong>{' '}
          {selectedTransaction.transactionId}
        </p>

        <p>
          <strong>Status:</strong>{' '}
          {selectedTransaction.status}
        </p>

        <p>
          <strong>Amount:</strong>{' '}
          {formatCurrency(
            selectedTransaction.amount,
            selectedTransaction.currency
          )}
        </p>

        <p>
          <strong>Attempts:</strong>{' '}
          {selectedTransaction.attempts}
        </p>

        <p>
          <strong>Date:</strong>{' '}
          {formatDate(
            selectedTransaction.timestamp
          )}
        </p>
      </div>
    </div>
  );
};