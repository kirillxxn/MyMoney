import styles from "./Dashboard.module.css";
import { MoneyInfo } from "../../components/moneyinfo/MoneyInfo";
import { LastTransactions } from "../../components/lasttransactions/lastTransactions";
export const Dashboard = () => {
  return (
    <>
      <article className={styles["article"]}>
        <MoneyInfo />
        <LastTransactions />
      </article>
    </>
  );
};
