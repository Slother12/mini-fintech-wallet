import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import AddMoney from "./components/AddMoney";
import TransferMoney from "./components/TransferMoney";
import Transactions from "./components/Transactions";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <BrowserRouter>
      <Toaster />

      {/* App Header with clickable logo */}
      <header className="app-header">
        <Link to="/" className="app-logo">
          Mini FinTech
        </Link>
      </header>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add" element={<AddMoney />} />
        <Route path="/transfer" element={<TransferMoney />} />
        <Route path="/transactions" element={<Transactions />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
