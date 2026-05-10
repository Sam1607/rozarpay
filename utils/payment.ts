import {
  PaymentPayload,
  PaymentResponse,
} from '@/types/payment';

export const processPayment = async (
  payload: PaymentPayload
): Promise<PaymentResponse> => {
  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 6000);

  try {
    const response = await fetch('/api/pay', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error('REQUEST_FAILED');
    }

    return response.json();
  } catch (error) {
    if (
      error instanceof DOMException &&
      error.name === 'AbortError'
    ) {
      throw new Error('TIMEOUT');
    }

    throw new Error('NETWORK_ERROR');
  }
};