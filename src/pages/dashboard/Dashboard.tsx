import styles from "./Dashboard.module.css";
import { MoneyInfo } from "../../components/moneyinfo/MoneyInfo";

export const Dashboard = () => {
  return (
    <>
      <article className={styles["article"]}>
        <MoneyInfo />
      </article>
    </>
  );
};
