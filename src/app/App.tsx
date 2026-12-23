import "./App.css";
import "../styles/variable.css";
import { Sidebar } from "../components/sidebar/Sidebar";
import { Header } from "..//components/header/Header";
function App() {
  return (
    <>
      <main className="main">
        <Sidebar />
        <Header />
      </main>
    </>
  );
}

export default App;
