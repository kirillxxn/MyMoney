import styles from "./lastTransactions.module.css";
import { categoriesList } from "../../store/categories";
import type { LastOperationsProps } from "../../types/lastOperationsProps";
export const LastTransactions = ({ transactions }: LastOperationsProps) => {
  const lastDateTransactions = [...transactions]
    .sort((a, b) => {
      return b.date.localeCompare(a.date);
    })
    .slice(0, 4);

  return (
    <>
      <section className={styles["section__transactions"]}>
        <h3 className={styles["section__transactions-title"]}>
          Последние транзакции
        </h3>
        <ul className={styles["transactions__item-list"]}>
          {lastDateTransactions.map((item) => {
            const category = categoriesList.find((categoryItem) => {
              return categoryItem.id === item.category;
            });
            const Icon = category?.icon;
            return (
              <li className={styles["item__list"]} key={item.id}>
                <div className={styles["item__list-cardInfo"]}>
                  <div className={styles["cardInfo__infoContainer"]}>
                    <span
                      className={`${styles["infoContainer__icon"]} ${styles[item.typeOfOperation === "income" ? "income-bg-icon" : "expense-bg-icon"]}`}
                    >
                      {Icon && <Icon />}
                    </span>
                    <span className={styles["infoContainer__description"]}>
                      {category?.title}
                    </span>
                  </div>
                  <p className={styles["item__list-date"]}>
                    {new Intl.DateTimeFormat("ru-RU", {
                      timeZone: "Europe/Moscow",
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    }).format(new Date(`${item.date}`))}
                  </p>
                </div>
                <span
                  className={`${styles["list__item-quantity"]}
                ${styles[item.typeOfOperation === "income" ? "income" : "expense"]}`}
                >
                  {new Intl.NumberFormat("ru-RU", {
                    style: "currency",
                    currency: "RUB",
                  }).format(item.totalSum)}
                </span>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
};
