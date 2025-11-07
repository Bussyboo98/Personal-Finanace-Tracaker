import React from 'react';

const Filters = ({ filters, setFilters, categories }) => (
  <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
    <input placeholder="Search" value={filters.q} onChange={e=>setFilters({...filters, q: e.target.value})} />
    <select value={filters.type} onChange={e=>setFilters({...filters, type: e.target.value})}>
      <option value="all">All</option>
      <option value="income">Income</option>
      <option value="expense">Expense</option>
    </select>
    <select value={filters.category} onChange={e=>setFilters({...filters, category: e.target.value})}>
      <option value="all">All categories</option>
      {categories.map(c=> <option key={c} value={c}>{c}</option>)}
    </select>
    <label>From <input type="date" value={filters.from} onChange={e=>setFilters({...filters, from: e.target.value})} /></label>
    <label>To <input type="date" value={filters.to} onChange={e=>setFilters({...filters, to: e.target.value})} /></label>
    <button onClick={()=>setFilters({ q:'', type:'all', category:'all', from:'', to:'' })}>Clear</button>
  </div>
);

export default Filters;
