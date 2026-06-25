const express = require("express");
const cors = require("cors");
const { createLedger } = require("./logic/ledger");
const { createExpenseRouter } = require("./routes/expenses");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const ledger = createLedger();
app.use("/api", createExpenseRouter(ledger));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
