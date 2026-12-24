import styles from "./lastTransactions.module.css";
import { transactionTest } from "../../store/transactionsTest";
const sliceLastTransaction = transactionTest.slice(0, 4);
export const LastTransactions = () => {
  return (
    <>
      <section className={styles["section__transactions"]}>
        <h3 className={styles["section__transactions-title"]}>
          Последние транзакции
        </h3>
        <ul className={styles["transactions__item-list"]}>
          {sliceLastTransaction.map((item) => {
            return (
              <li className={styles["item__list"]} key={item.id}>
                <div className={styles["item__list-cardInfo"]}>
                  <span className={styles["item__list-description"]}>
                    {item.description}
                  </span>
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
