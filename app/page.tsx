import { PaymentForm } from '@/components/payment/PaymentForm';
import { TransactionDetails } from '../history/TransactionDetails';
import { TransactionHistory } from '../history/TransactionHistory';

export default function HomePage() {
  return (
    <main className='mx-auto max-w-7xl p-6'>
      <div className='grid gap-8 lg:grid-cols-2'>
        <div>
          <PaymentForm />
        </div>

        <div className='space-y-6'>
          <TransactionHistory />

          <TransactionDetails />
        </div>
      </div>
    </main>
  );
}