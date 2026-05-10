import { Transaction } from '@/types/payment';
import { formatCurrency } from '@/utils/currency';

interface Props {
  transaction: Transaction;
  onClick: () => void;
}

export const TransactionItem = ({
  transaction,
  onClick,
}: Props) => {
  return (
    <button
      onClick={onClick}
      className='flex w-full justify-between rounded-lg border p-4 text-left'
    >
      <div>
        <p className='font-medium'>
          {transaction.transactionId}
        </p>

        <p className='text-sm text-gray-500'>
          {transaction.status}
        </p>
      </div>

      <p>
        {formatCurrency(
          transaction.amount,
          transaction.currency
        )}
      </p>
    </button>
  );
};