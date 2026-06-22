import React from "react";
import Papa from "papaparse";
import axios from "axios";

function UploadFile({ refresh }) {

const handleFileUpload = (event) => {

const file = event.target.files[0];

Papa.parse(file, {

header: true,
skipEmptyLines: true,

complete: async function(results) {

for (let row of results.data) {

await axios.post("http://localhost:5000/api/transactions/add", {

date: row.Date,
description: row.Description,
debit: row.Debit,
credit: row.Credit,
balance: row.Balance

});

}

refresh();

}

});

};

return (

<div>

<h3>Upload CSV Bank Statement</h3>

<input type="file" onChange={handleFileUpload} />

</div>

);

}

export default UploadFile;