import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const ChartComp = ({ transactions }) => {
  const income = transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
  const expense = transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);

  const data = {
    labels: ['Income','Expense'],
    datasets: [{ data: [income, expense], backgroundColor: ['#4caf50','#f44336'] }]
  };

  return (
    <div>
      <h3>Income vs Expense</h3>
      <Doughnut data={data} />
    </div>
  );
};

export default ChartComp;
