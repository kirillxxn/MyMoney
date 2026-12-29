import styles from "./Operations.module.css";
import { CalendarDays } from "lucide-react";
export const Operations = () => {
  return (
    <article className={styles["article"]}>
      <h3 className={styles["article__title"]}>Поиск операций по дням</h3>
      <form className={styles["article__form"]} action="">
        <label className={styles["article__form-label"]} htmlFor="">
          Выберите дату для просмотра операций за этот день
          <input className={styles["article__form-input"]} type="date" />
          <CalendarDays className={styles["form__input-calendarIcon"]} />
        </label>
        <button className={styles["article__form-button"]}>
          <span className={styles["form__button-text"]}>Найти</span>
        </button>
      </form>
    </article>
  );
};
