import { useState } from "react";
import { addTransaction } from "../api/api";
import toast from "react-hot-toast";

export default function AddMoney() {
  const [amount, setAmount] = useState("");

  const handleAddMoney = async () => {
    if (!amount || amount <= 0) {
      toast.error("Enter a valid amount");
      return;
    }

    const transaction = {
      type: "credit",
      amount: Number(amount),
      status: "success",
      date: new Date().toISOString()
    };

    try {
      await addTransaction(transaction);
      toast.success("Money added successfully!");
      setAmount("");
    } catch (error) {
      toast.error("Failed to add money");
    }
  };

return (
  <div className="dashboard">
    <div className="card form-card">
      <h1>Add Money</h1>

      <input
        className="input-box"
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <br /><br />

      <button className="btn btn-success" onClick={handleAddMoney}>
        Add Money
      </button>
    </div>
  </div>
);

}
