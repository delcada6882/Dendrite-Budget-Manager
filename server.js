// server.js
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import {
  Configuration,
  CountryCode,
  PlaidApi,
  PlaidEnvironments,
  Products,
} from "plaid";

const app = express();
app.use(cors());
app.use(bodyParser.json());

const configuration = new Configuration({
  basePath: PlaidEnvironments.sandbox, // later: switch to development/production
  baseOptions: {
    headers: {
      "PLAID-CLIENT-ID": "689f41dd52b104001f5d7a53",
      "PLAID-SECRET": "76ac91cfd271c1b9f39e3109fc4afb",
    },
  },
});

const client = new PlaidApi(configuration);

// 1. Create link token
app.post("/api/create_link_token", async (req, res) => {
  try {
    const response = await client.linkTokenCreate({
      user: { client_user_id: "user-id-123" }, // unique per user
      client_name: "My Budget App",
      products: [Products.Transactions],
      language: "en",
      country_codes: [CountryCode.Us],
    });
    res.json({ link_token: response.data.link_token });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error creating link token");
  }
});

// 2. Exchange public token
app.post("/api/exchange_public_token", async (req, res) => {
  const { public_token } = req.body;
  try {
    const response = await client.itemPublicTokenExchange({ public_token });
    const access_token = response.data.access_token;
    // For now: just return it — later store in DB
    res.json({ access_token });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error exchanging public token");
  }
});

app.post("/api/transactions", async (req, res) => {
  const { access_token } = req.body;

  // get transactions from the last 30 days
  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - 1);
  const endDate = new Date();

  try {
    const response = await client.transactionsGet({
      access_token,
      start_date: startDate.toISOString().split("T")[0],
      end_date: endDate.toISOString().split("T")[0],
      options: {
        count: 10, // how many transactions to return
        offset: 0,
      },
    });

    res.json({ transactions: response.data.transactions });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching transactions");
  }
});

app.post("/api/balance", async (req, res) => {
  const { access_token } = req.body;

  try {
    const response = await client.accountsBalanceGet({
      access_token,
    });

    // Returns balances for all linked accounts
    res.json({ accounts: response.data.accounts });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching balance");
  }
});

app.listen(8000, () => {
  console.log("Server running at http://localhost:8000");
});
