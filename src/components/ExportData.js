import React from 'react';

const ExportData = ({ items }) => {
  const exportToCSV = () => {
    const headers = ['Name', 'Category', 'Quantity', 'Price', 'Supplier', 'Min Stock', 'Date Added', 'Last Updated'];
    const csvContent = [
      headers.join(','),
      ...items.map(item => [
        `"${item.name}"`,
        `"${item.category}"`,
        item.quantity,
        item.price,
        `"${item.supplier || ''}"`,
        item.minStock,
        `"${item.dateAdded}"`,
        `"${item.lastUpdated || item.dateAdded}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `inventory_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportToJSON = () => {
    const dataStr = JSON.stringify(items, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `inventory_${new Date().toISOString().split('T')[0]}.json`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ marginBottom: '1rem' }}>
      <button 
        className="btn btn-primary" 
        onClick={exportToCSV}
        style={{ marginRight: '10px' }}
      >
        Export CSV
      </button>
      <button 
        className="btn btn-primary" 
        onClick={exportToJSON}
      >
        Export JSON
      </button>
    </div>
  );
};

export default ExportData;