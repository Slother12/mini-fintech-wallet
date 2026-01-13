import { useEffect, useState } from "react";
import { getTransactions } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getTransactions().then((res) => {
      setTransactions(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Loading wallet...</p>;

  const balance = transactions.reduce((total, tx) => {
    if (tx.type === "credit") return total + tx.amount;
    if (tx.type === "debit") return total - tx.amount;
    if (tx.type === "fee") return total - tx.amount;
    return total;
  }, 0);

 return (
  <div className="dashboard">
    <div className="card">
      <h1>Hi , This is Priyansh Borkar</h1>
      <p><h2>Wallet Balance</h2></p>
      <div className="balance"><h2>₹{balance}</h2></div>
    </div>

    <div className="card">
      <button className="btn btn-success" onClick={() => navigate("/add")}>
        Add Money
      </button>
      <button className="btn btn-primary" onClick={() => navigate("/transfer")}>
        Transfer Money
      </button>
      <button className="btn btn-primary" onClick={() => navigate("/transactions")}>
        Transaction History
      </button>
    </div>

   <div className="card">
  <h3>Recent Transactions</h3>

  <table>
    <thead>
      <tr>
        <th>Type</th>
        <th>Amount</th>
        <th>Recipient</th>
        <th>Status</th>
      </tr>
    </thead>

    <tbody>
      {transactions
        .slice(-10)
        .reverse()
        .map((tx) => (
          <tr key={tx.id} className={`${tx.type}-row`}>
            <td><b>{tx.type.toUpperCase()}</b></td>
            <td>₹{tx.amount}</td>
            <td>{tx.to ? tx.to : "-"}</td>
            <td>{tx.status}</td>
          </tr>
        ))}
    </tbody>
  </table>
</div>

  </div>
);
}
