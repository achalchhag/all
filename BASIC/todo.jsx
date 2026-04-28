import { useState, useEffect } from "react";
import "./index.css";
import "./App.css"

function App() {
  const [transactions, setTransactions] = useState([]);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  // useEffect for logging side effects
  useEffect(() => {
    console.log("Transactions Updated:", transactions);
  }, [transactions]);

  const addTransaction = () => {
    if (text.trim() === "" || amount === "") return;

    const newTransaction = {
      id: Date.now(),
      text: text,
      amount: parseFloat(amount),
    };

    setTransactions([...transactions, newTransaction]);
    setText("");
    setAmount("");
    console.log("Transaction Added");
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
    console.log("Transaction Deleted");
  };

  const total = transactions.reduce((acc, item) => acc + item.amount, 0);

  return (
    <div className="container">
      <h2>Budget Tracker</h2>

      <div className="input-section">
        <input
          type="text"
          placeholder="Description"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount (+ income / - expense)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button onClick={addTransaction}>Add</button>
      </div>

      <h3>Total Balance: ₹ {total}</h3>

      <ul>
        {transactions.map((item) => (
          <li key={item.id}>
            <span>
              {item.text} : ₹ {item.amount}
            </span>
            <button onClick={() => deleteTransaction(item.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
