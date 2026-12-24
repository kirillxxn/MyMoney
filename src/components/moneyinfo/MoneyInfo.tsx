import styles from "./MoneyInfo.module.css";
import { moneyInfo } from "../../store/moneyInfo";
import type { MoneyInfoConfig } from "../../types/moneyInfoConfig";
import incomeIcon from "../../assets/income-card.svg";
import expenseIcon from "../../assets/expense-card.svg";
import balanceIcon from "../../assets/balance-card.svg";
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

export const MoneyInfo = () => {
  return (
    <>
      <section className={styles["section"]}>
        <ul className={styles["section__cards"]}>
          {moneyInfo.map((item) => {
            const config = moneyInfoConfig[item.operationType];
            return (
              <li className={styles["section__cards-item"]} key={item.id}>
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
                    }).format(item.quantity)}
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
