import type { AddTransactionsModalProps } from "../../../types/addTransactionsModalProps";
import styles from "./AddTransactionsModal.module.css";
import { CircleX, CornerLeftUp, CornerRightDown } from "lucide-react";
export const AddTransactionsModal = ({
  onClose,
}: AddTransactionsModalProps) => {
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
          <div className={styles["modal__typeOperation-container"]}>
            <button
              aria-label="Кнопка добавления дохода"
              className={styles["typeOperation__container-button"]}
              type="button"
            >
              <CornerLeftUp color="var(--color-income)" />
              Доход
            </button>
            <button
              aria-label="Кнопка добавления расхода"
              className={styles["typeOperation__container-button"]}
              type="button"
            >
              <CornerRightDown color="var(--color-expense)" />
              Расход
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
