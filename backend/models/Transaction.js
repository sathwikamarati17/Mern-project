const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({

date: String,
description: String,
debit: Number,
credit: Number,
balance: Number

});

module.exports = mongoose.model("Transaction", transactionSchema);