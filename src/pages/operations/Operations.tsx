import React, { useState } from "react";
import styles from "./Operations.module.css";
import { CalendarDays } from "lucide-react";
import { transactionsData } from "../../store/transactionsData";
import { categoriesList } from "../../store/categories";

export const Operations = () => {
  const [date, setDate] = useState<string | undefined>("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const selectedDate = transactionsData.filter((item) => {
    return item.date === date;
  });
  const viewOperationQuantity = 6;
  const totalPages = Math.ceil(selectedDate.length / viewOperationQuantity);
  const handleClickButton = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!date) {
      return;
    }
    setIsSubmitted(true);
  };

  return (
    <article className={styles["article"]}>
      <h3 className={styles["article__title"]}>Поиск операций по дням</h3>
      {!isSubmitted ? (
        <>
          <form
            onSubmit={handleClickButton}
            className={styles["article__form"]}
            action=""
          >
            <label className={styles["article__form-label"]} htmlFor="">
              Выберите дату для просмотра операций за этот день
              <input
                onChange={(e) => setDate(e.target.value)}
                value={date}
                className={styles["article__form-input"]}
                type="date"
              />
              <CalendarDays className={styles["form__input-calendarIcon"]} />
            </label>
            <button type="submit" className={styles["article__form-button"]}>
              <span className={styles["form__button-text"]}>Найти</span>
            </button>
          </form>
        </>
      ) : (
        <>
          <ul className={styles["article__item-list"]}>
            {selectedDate.map((item) => {
              const category = categoriesList.find((categoryItem) => {
                return categoryItem.id === item.category;
              });
              const Icon = category?.icon;
              return (
                <li className={styles["item__list"]} key={item.id}>
                  <div className={styles["item__list-operationInfo"]}>
                    <span
                      className={`${styles["list__operationInfo-iconContainer"]} ${styles[item.typeOfOperation === "income" ? "income-bg-icon" : "expense-bg-icon"]}`}
                    >
                      {Icon && (
                        <Icon className={styles["list__operationInfo-icon"]} />
                      )}
                    </span>

                    <span className={styles["list__operationInfo-description"]}>
                      {item.description}
                    </span>
                  </div>
                  <span
                    className={`${styles["item__list-totalSum"]} ${styles[item.typeOfOperation === "income" ? "income" : "expense"]}`}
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
        </>
      )}
    </article>
  );
};
