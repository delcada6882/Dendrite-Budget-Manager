import type { Transaction, AccountAccess } from "plaid";
import { useState, useEffect } from "react";
import { usePlaidLink } from "react-plaid-link";
import HomePage from "./pages/HomePage";

function App() {
  const [linkToken, setLinkToken] = useState(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [accounts, setAccounts] = useState<AccountAccess[]>([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/create_link_token", { method: "POST" })
      .then((res) => res.json())
      .then((data) => setLinkToken(data.link_token));
  }, []);

  const onSuccess = async (public_token: string) => {
    // 1. Exchange public token for access token
    const res = await fetch("http://localhost:8000/api/exchange_public_token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ public_token }),
    });
    const data = await res.json();
    const access_token = data.access_token;

    // 2. Fetch transactions
    const txRes = await fetch("http://localhost:8000/api/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ access_token }),
    });
    const txData = await txRes.json();
    setTransactions(txData.transactions);
  };

  const { open, ready } = usePlaidLink({
    token: linkToken,
    onSuccess,
  });

  useEffect(() => {
    // Log transactions whenever they change
    console.log("Transactions updated:", transactions);
  }, [transactions]);

  return (
    // <div className="p-4">
    //   <h1 className="text-xl mb-4">My Budget</h1>
    //   <button
    //     onClick={() => open()}
    //     disabled={!ready}
    //     className="px-4 py-2 bg-blue-600 text-white rounded"
    //   >
    //     Connect Bank
    //   </button>

    //   <h2 className="text-lg mt-6">Recent Purchases</h2>
    //   <ul className="mt-2 space-y-2">
    //     {transactions.map((tx) => (
    //       <li
    //         key={tx.transaction_id}
    //         className="p-2 border rounded"
    //         style={{ display: "flex", gap: "10px" }}
    //       >
    //         <strong>{tx.name}</strong>
    //         <span className="ml-2 text-gray-600">${tx.amount.toFixed(2)}</span>
    //         <span className="ml-2 text-sm text-gray-500">{tx.date}</span>
    //       </li>
    //     ))}
    //   </ul>
    // </div>
    <HomePage />
  );
}

export default App;
