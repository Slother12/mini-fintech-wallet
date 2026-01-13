import { useState } from "react";
import { addTransaction } from "../api/api";
import toast from "react-hot-toast";

const FEE_PERCENT = 2;
const LIMIT = 10000;

export default function TransferMoney() {
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");

  const handleTransfer = async () => {
    if (!to || !amount || amount <= 0) {
      toast.error("Enter valid details");
      return;
    }

    if (amount > LIMIT) {
      toast.error("Transfer limit is ₹10,000");
      return;
    }

    const fee = (amount * FEE_PERCENT) / 100;
    const totalDebit = Number(amount) + fee;

    const confirm = window.confirm(
      `Send ₹${amount} to ${to}?\nFee: ₹${fee}\nTotal: ₹${totalDebit}`
    );

    if (!confirm) return;

    try {
      // Debit transaction
      await addTransaction({
        type: "debit",
        amount: Number(amount),
        status: "success",
        to,
        date: new Date().toISOString()
      });

      // Fee transaction
      await addTransaction({
        type: "fee",
        amount: fee,
        status: "success",
        date: new Date().toISOString()
      });

      toast.success("Transfer successful!");
      setTo("");
      setAmount("");
    } catch (error) {
      toast.error("Transfer failed");
    }
  };

  return (
  <div className="dashboard">
    <div className="card form-card">
      <h1>Transfer Money</h1>

      <input
        className="input-box"
        placeholder="Recipient name"
        value={to}
        onChange={(e) => setTo(e.target.value)}
      />

      <br /><br />

      <input
        className="input-box"
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <br /><br />

      <button className="btn btn-primary" onClick={handleTransfer}>
        Send Money
      </button>
    </div>
  </div>
);
}
