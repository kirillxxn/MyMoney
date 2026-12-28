import styles from "./MoneyInfo.module.css";
import type { MoneyInfoConfig } from "../../types/moneyInfoConfig";
import incomeIcon from "../../assets/income-card.svg";
import expenseIcon from "../../assets/expense-card.svg";
import balanceIcon from "../../assets/balance-card.svg";
import type { LastOperationsProps } from "../../types/lastOperationsProps";
const moneyInfoConfig: MoneyInfoConfig = {
  income: {
    title: "Доходы ( месяц )",
    color: "var(--color-income)",
    icon: incomeIcon,
    alt: "Иконка доходов",
    backgroundColor: "var(--color-income-bg)",
  },
  expense: {
    title: "Расходы ( месяц )",
    color: "var(--color-expense)",
    icon: expenseIcon,
    alt: "Иконка расходов",
    backgroundColor: "var(--color-expense-bg)",
  },
  balance: {
    title: "Общий баланс",
    color: "var(--color-text)",
    icon: balanceIcon,
    alt: "Иконка баланса",
    backgroundColor: "var(--color-balance-bg)",
  },
};

export const MoneyInfo = ({ transactions }: LastOperationsProps) => {
  const incomeBalance = transactions.filter((item) => {
    return item.typeOfOperation === "income";
  });
  const expenseBalance = transactions.filter((item) => {
    return item.typeOfOperation === "expense";
  });
  let totalIncome = 0;
  let totalExpense = 0;

  for (const item of incomeBalance) {
    totalIncome += item.totalSum;
  }
  for (const item of expenseBalance) {
    totalExpense += item.totalSum;
  }

  const totalBalance = totalIncome - totalExpense;
  const totals = {
    income: totalIncome,
    expense: totalExpense,
    balance: totalBalance,
  };
  type TotalKey = keyof typeof totals;
  return (
    <>
      <section className={styles["section"]}>
        <ul className={styles["section__cards"]}>
          {Object.entries(moneyInfoConfig).map(([key, config]) => {
            return (
              <li className={styles["section__cards-item"]} key={key}>
                <div
                  style={{ backgroundColor: config.backgroundColor }}
                  className={styles["card__item-icon-container"]}
                >
                  <img
                    className={styles["cards__item-icon"]}
                    src={config.icon}
                    alt={config.alt}
                  />
                </div>

                <div className={styles["card__item-info"]}>
                  <h3 className={styles["card__item-title"]}>{config.title}</h3>
                  <span
                    className={styles["cards__item-quantity"]}
                    style={{ color: config.color }}
                  >
                    {new Intl.NumberFormat("ru-RU", {
                      style: "currency",
                      currency: "RUB",
                    }).format(totals[key as TotalKey])}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
};
