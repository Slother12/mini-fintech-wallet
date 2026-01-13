import { useEffect, useState } from "react";
import { getTransactions, deleteTransaction } from "../api/api";
import toast from "react-hot-toast";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTransactions()
      .then((res) => {
        setTransactions(res.data);
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed to load transactions");
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteTransaction(id);
      toast.success("Transaction deleted");
      setTransactions((prev) => prev.filter((t) => t.id !== id));
    } catch {
      toast.error("Delete failed");
    }
  };

  if (loading) return <p>Loading transactions...</p>;
  if (transactions.length === 0) return <p>No transactions yet.</p>;

  const filtered = statusFilter
    ? transactions.filter((t) => t.status === statusFilter)
    : transactions;

 return (
  <div className="dashboard">
    <div className="card history-card">
      <h1>Transaction History</h1>

      <select
        className="filter-select"
        onChange={(e) => setStatusFilter(e.target.value)}
      >
        <option value="">All</option>
        <option value="success">Success</option>
        <option value="failed">Failed</option>
      </select>

      <br /><br />

      <table className="fintech-table">
        <thead>
          <tr>
            <th>Type</th>
            <th>Amount</th>
            <th>Recipient</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered
            .slice(-10)
            .reverse()
            .map((tx) => (
              <tr key={tx.id} className={`${tx.type}-row`}>
                <td><b>{tx.type.toUpperCase()}</b></td>
                <td>₹{tx.amount}</td>
                <td>{tx.to ? tx.to : "-"}</td>
                <td>{tx.status}</td>
                <td>
                  <button className="btn btn-danger" onClick={() => handleDelete(tx.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  </div>
);


}

