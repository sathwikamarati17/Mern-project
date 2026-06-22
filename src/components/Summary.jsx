import React from "react";

function Summary({ transactions }) {

let totalDebit = 0;
let totalCredit = 0;

transactions.forEach(t => {

totalDebit += Number(t.debit || 0);
totalCredit += Number(t.credit || 0);

});

return (

<div>

<h2>Summary</h2>

<p>Total Income: ₹ {totalCredit}</p>
<p>Total Expense: ₹ {totalDebit}</p>
<p>Balance: ₹ {totalCredit - totalDebit}</p>

</div>

);

}

export default Summary;