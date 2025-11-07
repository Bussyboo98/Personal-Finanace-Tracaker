// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App



import React, { useMemo } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Filters from './components/Filters';
import ChartComp from './components/ChartComp';
import { exportToCsv } from './utils/exportCsv';

const DEFAULT_CATEGORIES = ['Salary', 'Food', 'Transport', 'Shopping', 'Other'];

function App() {
  const [transactions, setTransactions] = useLocalStorage('pf_transactions', []);
  const [categories, setCategories] = useLocalStorage('pf_categories', DEFAULT_CATEGORIES);
  const [filters, setFilters] = useLocalStorage('pf_filters', { q: '', type: 'all', category: 'all', from: '', to: '' });

  const addTransaction = (t) => setTransactions([t, ...transactions]);
  const deleteTransaction = (id) => setTransactions(transactions.filter(t => t.id !== id));

  const filtered = useMemo(() => {
    return transactions.filter(t => {
      if (filters.type !== 'all' && t.type !== filters.type) return false;
      if (filters.category !== 'all' && t.category !== filters.category) return false;
      if (filters.q && !(`${t.note ?? ''} ${t.category}`).toLowerCase().includes(filters.q.toLowerCase())) return false;
      if (filters.from && new Date(t.date) < new Date(filters.from)) return false;
      if (filters.to && new Date(t.date) > new Date(filters.to)) return false;
      return true;
    });
  }, [transactions, filters]);

  const totals = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    return { income, expense, balance: income - expense };
  }, [transactions]);

  return (
    <div style={{ maxWidth: 900, margin: '20px auto', padding: 16 }}>
      <h1>Personal Finance Tracker</h1>

      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 300 }}>
          <TransactionForm
            categories={categories}
            onAdd={addTransaction}
            onAddCategory={(cat) => setCategories([...new Set([cat, ...categories])])}
          />
          <div style={{ marginTop: 12 }}>
            <strong>Income:</strong> ₦{totals.income.toFixed(2)} &nbsp;
            <strong>Expenses:</strong> ₦{totals.expense.toFixed(2)} &nbsp;
            <strong>Balance:</strong> ₦{totals.balance.toFixed(2)}
          </div>
          <div style={{ marginTop: 8 }}>
            <button onClick={() => exportToCsv(transactions, 'transactions.csv')}>Export CSV</button>
          </div>
        </div>

        <div style={{ flex: 1, minWidth: 300 }}>
          <ChartComp transactions={transactions} />
        </div>
      </div>

      <hr />
      <Filters filters={filters} setFilters={setFilters} categories={categories} />
      <TransactionList transactions={filtered} onDelete={deleteTransaction} />
    </div>
  );
}

export default App;
