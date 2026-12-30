import type { Transaction } from "../types/transaction";

const descriptions = [
  "Покупка продуктов",
  "Зарплата",
  "Такси",
  "Кафе",
  "Покупка одежды",
  "Фриланс",
  "Оплата интернета",
  "Ресторан",
  "Покупка техники",
  "Аванс",
  "Аптека",
  "Бензин",
  "Продажа вещей",
  "Покупка обуви",
  "Коммунальные услуги",
  "Подработка",
  "Кофейня",
  "Развлечения",
  "Подарок",
  "Возврат долга",
  "Покупка мебели",
  "Оплата подписки",
  "Продукты на неделю",
  "Разработка сайта",
  "Общественный транспорт",
  "Покупка аксессуаров",
  "Дополнительный заработок",
  "Обед",
  "Обслуживание автомобиля",
  "Перевод денег",
];

const transactions: Transaction[] = [];

let id = 1;

for (let day = 1; day <= 31; day++) {
  for (let operation = 0; operation < 30; operation++) {
    const isIncome = operation % 4 === 0;

    transactions.push({
      id: id++,
      typeOfOperation: isIncome ? "income" : "expense",
      totalSum: isIncome
        ? Math.floor(Math.random() * 50000) + 5000
        : Math.floor(Math.random() * 10000) + 100,
      category: (operation % 6) + 1,
      date: `2026-12-${String(day).padStart(2, "0")}`,
      description: descriptions[operation],
    });
  }
}

export const transactionsData = transactions;
