import type { Transaction } from "../types/transaction";

export const transactionsData: Transaction[] = [
  {
    id: 1,
    typeOfOperation: "income",
    totalSum: 85000,
    category: 1,
    date: "2026-12-24",
    description: "Зарплата",
  },
  {
    id: 2,
    typeOfOperation: "expense",
    totalSum: 4500,
    category: 2,
    date: "2026-12-24",
    description: "Покупка продуктов",
  },
  {
    id: 3,
    typeOfOperation: "expense",
    totalSum: 1200,
    category: 3,
    date: "2026-12-23",
    description: "Такси",
  },
  {
    id: 4,
    typeOfOperation: "expense",
    totalSum: 3500,
    category: 4,
    date: "2026-12-22",
    description: "Покупка одежды",
  },
  {
    id: 5,
    typeOfOperation: "income",
    totalSum: 15000,
    category: 5,
    date: "2026-12-21",
    description: "Фриланс",
  },
  {
    id: 6,
    typeOfOperation: "expense",
    totalSum: 2500,
    category: 6,
    date: "2026-12-20",
    description: "Ресторан",
  },
];
