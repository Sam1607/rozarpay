'use client';

import { usePaymentStore } from '@/store/payment-store';
import { TransactionItem } from './TransactionItem';

export const TransactionHistory = () => {
  const {
    transactions,
    selectTransaction,
  } = usePaymentStore();

  return (
    <div className='space-y-4'>
      <h2 className='text-2xl font-bold'>
        Transaction History
      </h2>

      {transactions.map((transaction) => (
        <TransactionItem
          key={transaction.transactionId}
          transaction={transaction}
          onClick={() =>
            selectTransaction(
              transaction.transactionId
            )
          }
        />
      ))}
    </div>
  );
};