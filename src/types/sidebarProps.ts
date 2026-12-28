import type { Transaction } from "./transaction";
export type SidebarProps = {
  onAddTransaction: (transaction: Transaction) => void;
};
