import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const TransactionForm = ({ categories, onAdd, onAddCategory }) => {
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0,10));
  const [category, setCategory] = useState(categories[0] ?? 'Other');
  const [note, setNote] = useState('');
  const [newCat, setNewCat] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const a = parseFloat(amount);
    if (!a || a <= 0) return alert('Enter valid amount');
    const t = { id: uuidv4(), type, amount: a, date, category, note };
    onAdd(t);
    setAmount(''); 
    setNote('');
  };

  const addCategory = () => {
    const c = newCat.trim();
    if (!c) return;
    onAddCategory(c);
    setCategory(c);
    setNewCat('');
  };

  return (
    <form onSubmit={submit} style={{ display:'grid', gap:8 }}>
      <div>
        <label>
          <input type="radio" checked={type==='expense'} onChange={() => setType('expense')} /> Expense
        </label>
        <label style={{ marginLeft:8 }}>
          <input type="radio" checked={type==='income'} onChange={() => setType('income')} /> Income
        </label>
      </div>

      <input placeholder="Amount" value={amount} onChange={e=>setAmount(e.target.value)} />
      <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
      <select value={category} onChange={e=>setCategory(e.target.value)}>
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <input placeholder="Note (optional)" value={note} onChange={e=>setNote(e.target.value)} />

      <div style={{ display:'flex', gap:8 }}>
        <input placeholder="Add new category" value={newCat} onChange={e=>setNewCat(e.target.value)} />
        <button type="button" onClick={addCategory}>Add Category</button>
        <button type="submit">Add Transaction</button>
      </div>
    </form>
  );
};

export default TransactionForm;
