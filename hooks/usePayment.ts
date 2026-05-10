import { processPayment } from '@/utils/payment';
import { usePaymentStore } from '@/store/payment-store';
import { PaymentPayload } from '@/types/payment';

export const usePayment = () => {
  const {
    setStatus,
    addOrUpdateTransaction,
    selectTransaction,
  } = usePaymentStore();

  const submitPayment = async (
    payload: PaymentPayload,
    attempts: number
  ) => {
    try {
      setStatus('PROCESSING');

      const response = await processPayment(payload);

      if (response.status === 'success') {
        setStatus('SUCCESS');

        addOrUpdateTransaction({
          transactionId: payload.transactionId,
          amount: payload.amount,
          currency: payload.currency,
          status: 'SUCCESS',
          timestamp: new Date().toISOString(),
          attempts,
        });

        selectTransaction(payload.transactionId);

        return;
      }

      const failureReason =
        response.reason ||
        'Payment failed. Please try again.';

      setStatus('FAILED');

      addOrUpdateTransaction({
        transactionId: payload.transactionId,
        amount: payload.amount,
        currency: payload.currency,
        status: 'FAILED',
        timestamp: new Date().toISOString(),
        attempts,
        failureReason,
      });

      selectTransaction(payload.transactionId);
    } catch (error) {
      const isTimeout =
        error instanceof Error &&
        error.message === 'TIMEOUT';

      const paymentStatus =
        isTimeout ? 'TIMEOUT' : 'FAILED';

      const failureReason = isTimeout
        ? 'Payment request timed out'
        : 'Unable to reach the payment gateway. Please check your network.';

      setStatus(paymentStatus);

      addOrUpdateTransaction({
        transactionId: payload.transactionId,
        amount: payload.amount,
        currency: payload.currency,
        status: paymentStatus,
        timestamp: new Date().toISOString(),
        attempts,
        failureReason,
      });

      selectTransaction(payload.transactionId);
    }
  };

  return {
    submitPayment,
  };
};