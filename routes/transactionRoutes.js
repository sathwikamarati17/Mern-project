const express = require("express");
const router = express.Router();
const Transaction = require("../models/Transaction");

router.post("/add", async (req, res) => {

try {

const transaction = new Transaction(req.body);
await transaction.save();

res.json(transaction);

} catch (error) {
res.status(500).json(error);
}

});

router.get("/", async (req, res) => {

try {

const transactions = await Transaction.find();
res.json(transactions);

} catch (error) {
res.status(500).json(error);
}

});

module.exports = router;