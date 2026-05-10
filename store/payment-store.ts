import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  PaymentStatus,
  Transaction,
} from '@/types/payment';

interface PaymentStore {
  status: PaymentStatus;
  transactions: Transaction[];
  selectedTransaction: Transaction | null;

  setStatus: (
    status: PaymentStatus
  ) => void;

  addOrUpdateTransaction: (
    transaction: Transaction
  ) => void;

  selectTransaction: (
    id: string
  ) => void;
}

export const usePaymentStore =
  create<PaymentStore>()(
    persist(
      (set, get) => ({
        status: 'IDLE',
        transactions: [],
        selectedTransaction: null,

        setStatus: (status) =>
          set({ status }),

        addOrUpdateTransaction: (
          transaction
        ) => {
          const exists = get().transactions.find(
            (t) =>
              t.transactionId ===
              transaction.transactionId
          );

          if (exists) {
            set({
              transactions:
                get().transactions.map((t) =>
                  t.transactionId ===
                  transaction.transactionId
                    ? transaction
                    : t
                ),
            });
          } else {
            set({
              transactions: [
                transaction,
                ...get().transactions,
              ],
            });
          }
        },

        selectTransaction: (id) => {
          const selected = get().transactions.find(
            (t) => t.transactionId === id
          );

          set({
            selectedTransaction:
              selected ?? null,
          });
        },
      }),
      {
        name: 'payment-storage',
        partialize: (state) => ({
          transactions: state.transactions,
          selectedTransaction:
            state.selectedTransaction,
        }),
      }
    )
  );