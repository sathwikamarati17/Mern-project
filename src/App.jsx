import React, { useEffect, useState } from "react";
import axios from "axios";
import UploadFile from "./components/UploadFile";
import TransactionTable from "./components/TransactionTable";
import Summary from "./components/Summary";

function App() {

const [transactions, setTransactions] = useState([]);

const fetchTransactions = async () => {

const res = await axios.get("http://localhost:5000/api/transactions");
setTransactions(res.data);

};

useEffect(() => {
fetchTransactions();
}, []);

return (

<div>

<h1>Bank Statement Analyzer</h1>

<UploadFile refresh={fetchTransactions} />

<Summary transactions={transactions} />

<TransactionTable transactions={transactions} />

</div>

);

}

export default App;