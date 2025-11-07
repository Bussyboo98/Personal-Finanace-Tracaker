export function exportToCsv(items, filename = 'export.csv') {
  if (!items || !items.length) {
    alert('No transactions to export');
    return;
  }
  const header = ['id','type','amount','date','category','note'];
  const rows = items.map(it => header.map(h => JSON.stringify(it[h] ?? '')).join(','));
  const csv = [header.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
