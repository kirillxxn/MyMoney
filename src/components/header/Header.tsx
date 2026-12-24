import styles from "./Header.module.css";
import { Search } from "lucide-react";
import defaultAvatar from "../../assets/default-avatar.svg";
import type { SubmitEvent } from "react";

const handleSearchSubmit = (e: SubmitEvent<HTMLFormElement>) => {
  e.preventDefault();
};
export const Header = () => {
  return (
    <header className={styles["header"]}>
      <div className={styles["header__text"]}>
        <h2 className={styles["header__title"]}>Главная</h2>
        <span className={styles["header__subtitle"]}>Обзор ваших финансов</span>
      </div>
      <div className={styles["header__actions"]}>
        <form className={styles["search"]} onSubmit={handleSearchSubmit}>
          <button
            className={styles["search__button"]}
            type="submit"
            aria-label="Найти операцию"
          >
            <Search className={styles["search__icon"]} />
          </button>
          <input
            className={styles["search__input"]}
            type="search"
            placeholder="Поиск операций..."
            aria-label="Поиск операций"
          />
        </form>
        <div className={styles["profile"]}>
          <img
            className={styles["profile__avatar"]}
            src={defaultAvatar}
            alt="Аватар пользователя"
          />
          <p className={styles["profile__name"]}>Илья</p>
        </div>
      </div>
    </header>
  );
};
