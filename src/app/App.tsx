import "./App.css";
import "../styles/variable.css";
import { Sidebar } from "../components/sidebar/Sidebar";
import { Header } from "..//components/header/Header";
import { Dashboard } from "..//pages/dashboard/Dashboard";
import { useState } from "react";
import type { Transaction } from "../types/transaction";
import { transactionTest } from "../store/transactionsTest";

function App() {
  const [transactions, setTransactions] =
    useState<Transaction[]>(transactionTest);
  const handleAddTransactions = (newTransaction: Transaction) => {
    setTransactions((prev) => [newTransaction, ...prev]);
  };
  return (
    <>
      <main className="main">
        <Sidebar onAddTransaction={handleAddTransactions} />
        <section className="section">
          <Header />
          <Dashboard transactions={transactions} />
        </section>
      </main>
    </>
  );
}

export default App;
