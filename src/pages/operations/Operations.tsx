import React, { useState } from "react";
import styles from "./Operations.module.css";
import { transactionsData } from "../../store/transactionsData";
import { categoriesList } from "../../store/categories";
import { DatePicker } from "../../components/datepicker/datePicker";
import { ArrowRight, ArrowLeft } from "lucide-react";
export const Operations = () => {
  const [date, setDate] = useState<string | null>("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const selectedDate = transactionsData.filter((item) => {
    return item.date === date;
  });

  const viewOperationQuantity = 6;
  const totalPages = Math.ceil(selectedDate.length / viewOperationQuantity);
  const lastIndex = currentPage * viewOperationQuantity;
  const firstIndex = lastIndex - viewOperationQuantity;
  const currentItems = selectedDate.slice(firstIndex, lastIndex);
  const handleClickButton = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!date) {
      return;
    }
    setCurrentPage(1);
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
              <DatePicker date={date} setDate={setDate} />
            </label>
            <button type="submit" className={styles["article__form-button"]}>
              <span className={styles["form__button-text"]}>Найти</span>
            </button>
          </form>
        </>
      ) : selectedDate.length === 0 ? (
        <>
          <span className={styles["article__noOperation-span"]}>
            В данном периоде времени нет операций
          </span>
        </>
      ) : (
        <>
          <ul className={styles["article__item-list"]}>
            {currentItems.map((item) => {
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
          <div className={styles["list__buttonPage-container"]}>
            <button
              className={styles["buttonPage__container-btn"]}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              disabled={currentPage === 1}
            >
              {<ArrowLeft className={styles["container__btn-arrow"]} />}
            </button>
            <span className={styles["buttonPage__container-currentPage"]}>
              {currentPage}
            </span>
            <button
              className={styles["buttonPage__container-btn"]}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              disabled={currentPage === totalPages}
            >
              <ArrowRight className={styles["container__btn-arrow"]} />
            </button>
          </div>
        </>
      )}
    </article>
  );
};
