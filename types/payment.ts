export type PaymentStatus =
  | 'IDLE'
  | 'PROCESSING'
  | 'SUCCESS'
  | 'FAILED'
  | 'TIMEOUT';

export type CardType =
  | 'visa'
  | 'mastercard'
  | 'amex'
  | 'unknown';

export interface PaymentPayload {
  transactionId: string;
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  amount: number;
  currency: 'INR' | 'USD';
}

export interface Transaction {
  transactionId: string;
  amount: number;
  currency: 'INR' | 'USD';
  status: PaymentStatus;
  timestamp: string;
  attempts: number;
  failureReason?: string;
}

export interface PaymentResponse {
  status: 'success' | 'failed';
  reason?: string;
}