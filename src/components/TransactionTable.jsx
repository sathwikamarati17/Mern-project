import React from "react";

function TransactionTable({ transactions }) {

return (

<table border="1">

<thead>

<tr>
<th>Date</th>
<th>Description</th>
<th>Debit</th>
<th>Credit</th>
<th>Balance</th>
</tr>

</thead>

<tbody>

{transactions.map((t,i)=>(
<tr key={i}>

<td>{t.date}</td>
<td>{t.description}</td>
<td>{t.debit}</td>
<td>{t.credit}</td>
<td>{t.balance}</td>

</tr>
))}

</tbody>

</table>

);

}

export default TransactionTable;