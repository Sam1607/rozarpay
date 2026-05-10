import { PaymentStatus } from '@/types/payment';
import { Spinner } from '../../ui/Spinner';

interface Props {
  status: PaymentStatus;
  message?: string;
}

export const StatusScreen = ({
  status,
  message,
}: Props) => {
  if (status === 'PROCESSING') {
    return (
      <div className='flex flex-col items-center gap-4 rounded-xl border p-6'>
        <Spinner />

        <p>Processing payment...</p>
      </div>
    );
  }

  if (status === 'SUCCESS') {
    return (
      <div className='rounded-xl border border-green-500 p-6 text-green-600'>
        Payment Successful
      </div>
    );
  }

  if (status === 'FAILED') {
    return (
      <div className='rounded-xl border border-red-500 p-6 text-red-600'>
        {message}
      </div>
    );
  }

  if (status === 'TIMEOUT') {
    return (
      <div className='rounded-xl border border-yellow-500 p-6 text-yellow-600'>
        Payment request timed out
      </div>
    );
  }

  return null;
};