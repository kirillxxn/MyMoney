import type { Transaction } from "../types/transaction";

export const calculateBalance = (transactions: Transaction[]): number => {
  let initialBalance = 0;
  for (const item of transactions) {
    if (item.typeOfOperation === "income") {
      initialBalance += item.totalSum;
    } else if (item.typeOfOperation === "expense") {
      initialBalance -= item.totalSum;
    }
  }
  return initialBalance;
};
