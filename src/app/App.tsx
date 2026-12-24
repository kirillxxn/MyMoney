import "./App.css";
import "../styles/variable.css";
import { Sidebar } from "../components/sidebar/Sidebar";
import { Header } from "..//components/header/Header";
import { Dashboard } from "..//pages/dashboard/Dashboard";
function App() {
  return (
    <>
      <main className="main">
        <Sidebar />
        <section className="section">
          <Header />
          <Dashboard />
        </section>
      </main>
    </>
  );
}

export default App;
