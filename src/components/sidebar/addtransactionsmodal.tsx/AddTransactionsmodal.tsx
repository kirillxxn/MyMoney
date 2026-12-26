import { useState } from "react";
import type { AddTransactionsModalProps } from "../../../types/addTransactionsModalProps";
import styles from "./AddTransactionsModal.module.css";
import { CircleX, CornerLeftUp, CornerRightDown } from "lucide-react";
import { categoriesList } from "../../../store/categories";
export const AddTransactionsModal = ({
  onClose,
}: AddTransactionsModalProps) => {
  const [valueSum, setValueSum] = useState("");
  const [typeOperation, setTypeOperation] = useState<
    "income" | "expense" | null
  >(null);
  const transactionFilter = categoriesList.filter((item) => {
    return item.type === typeOperation;
  });

  const handleTypeOperation = (name: "income" | "expense") => {
    setTypeOperation(name);
  };
  return (
    <>
      <div className={styles["modal__overlay"]}>
        <div className={styles["modal"]}>
          <button
            className={styles["modal__close-btn"]}
            onClick={onClose}
            aria-label="Закрыть модальное окно"
          >
            <CircleX className={styles["close__btn-icon"]} />
          </button>
          <h4 className={styles["modal__title"]}>Добавить операцию</h4>
          <div
            className={`${styles["modal__container"]} ${styles["typeOperation"]}`}
          >
            <button
              aria-label="Кнопка добавления дохода"
              className={`${styles["typeOperation__container"]}
                ${styles["btn"]} ${typeOperation === "income" ? styles["active"] : ""}`}
              type="button"
              name="income"
              onClick={() => handleTypeOperation("income")}
            >
              <CornerLeftUp color="var(--color-income)" />
              Доход
            </button>
            <button
              aria-label="Кнопка добавления расхода"
              className={`${styles["typeOperation__container"]}
                ${styles["btn"]} ${typeOperation === "expense" ? styles["active"] : ""}`}
              type="button"
              name="expense"
              onClick={() => handleTypeOperation("expense")}
            >
              <CornerRightDown color="var(--color-expense)" />
              Расход
            </button>
          </div>
          <form className={styles["modal__form"]} action="">
            <label className={styles["modal__form-sum"]} htmlFor="user-sum">
              Сумма
              <input
                id="user-sum"
                className={styles["form__sum-input"]}
                type="number"
                name="sum"
                placeholder="Введите сумму"
                onChange={(e) => setValueSum(e.target.value)}
                value={valueSum}
              />
            </label>
            <label className={styles["form__category"]} htmlFor="user-category">
              Категория
              <select
                name="category"
                className={styles["form__category-select"]}
                id="user-category"
              >
                {typeOperation === null ? (
                  <option value="">Выберите тип операции</option>
                ) : (
                  <option value="">Выберите категорию</option>
                )}

                {transactionFilter.map((item) => {
                  return (
                    <option key={item.id} value={item.id}>
                      {item.title}
                    </option>
                  );
                })}
              </select>
            </label>
            <label className={styles["form__date"]} htmlFor="user-date">
              Дата
              <input
                id="user-date"
                name="date"
                className={styles["form__date-input"]}
                type="date"
              />
            </label>
            <label
              className={styles["form__description"]}
              htmlFor="user-descriptions"
            >
              Комментарий
              <input
                id="user-descriptions"
                name="descriptions"
                className={styles["form__description-input"]}
                type="text"
              />
            </label>
            <div
              className={`${styles["modal__container"]} ${styles["action"]}`}
            >
              <button
                onClick={onClose}
                aria-label="Кнопка закрытия модального окна"
                className={`${styles["typeAction__container"]}
                ${styles["btn"]}`}
                type="button"
              >
                Отмена
              </button>
              <button
                aria-label="Кнопка добавления расхода"
                className={`${styles["typeAction__container"]} ${styles["btn"]}`}
                type="submit"
              >
                Добавить
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};
