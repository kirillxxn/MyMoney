import type { Transaction } from "./transaction";

export type AddTransactionsModalProps = {
  onClose: () => void;
  onAddTransaction: (transaction: Transaction) => void;
};
