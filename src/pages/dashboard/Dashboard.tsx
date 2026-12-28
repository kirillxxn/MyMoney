import styles from "./Dashboard.module.css";
import { MoneyInfo } from "../../components/moneyinfo/MoneyInfo";
import { LastTransactions } from "../../components/lasttransactions/lastTransactions";
import type { DashboardProps } from "../../types/dashboardProps";
export const Dashboard = ({ transactions }: DashboardProps) => {
  return (
    <>
      <article className={styles["article"]}>
        <MoneyInfo transactions={transactions} />
        <LastTransactions transactions={transactions} />
      </article>
    </>
  );
};
