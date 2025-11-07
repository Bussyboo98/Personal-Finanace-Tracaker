import React from 'react';

const TransactionList = ({ transactions, onDelete }) => {
  return (
    <div style={{ marginTop: 12 }}>
      <h3>Transactions ({transactions.length})</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Date</th><th>Type</th><th>Category</th><th>Note</th><th>Amount</th><th></th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(t => (
            <tr key={t.id}>
              <td>{new Date(t.date).toLocaleDateString()}</td>
              <td>{t.type}</td>
              <td>{t.category}</td>
              <td>{t.note}</td>
              <td>₦{t.amount.toFixed(2)}</td>
              <td><button onClick={() => onDelete(t.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionList;
