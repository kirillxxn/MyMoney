export type Transaction = {
  id: number;
  typeOfOperation: "income" | "expense";
  totalSum: number;
  category: number;
  date: string;
  description?: string;
};
