import "./App.css";
import "../styles/variable.css";
import { Sidebar } from "../components/sidebar/Sidebar";
import { Header } from "..//components/header/Header";
import { Dashboard } from "..//pages/dashboard/Dashboard";
import { useState } from "react";
import type { Transaction } from "../types/transaction";
import { transactionsData } from "../store/transactionsData";
import { Routes, Route } from "react-router";
import { Operations } from "../pages/operations/Operations";

function App() {
  const [transactions, setTransactions] =
    useState<Transaction[]>(transactionsData);
  const handleAddTransactions = (newTransaction: Transaction) => {
    setTransactions((prev) => [newTransaction, ...prev]);
  };
  return (
    <>
      <main className="main">
        <Sidebar onAddTransaction={handleAddTransactions} />
        <section className="section">
          <Header />
          <Routes>
            <Route
              path="/"
              element={<Dashboard transactions={transactions} />}
            />
            <Route path="/operations" element={<Operations />} />
          </Routes>
        </section>
      </main>
    </>
  );
}

export default App;
