import React from 'react';

const InventoryStats = ({ items }) => {
  const totalItems = items.length;
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalValue = items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
  const lowStockItems = items.filter(item => item.quantity > 0 && item.quantity <= item.minStock).length;
  const outOfStockItems = items.filter(item => item.quantity === 0).length;
  const categories = [...new Set(items.map(item => item.category))].length;

  return (
    <div className="stats">
      <div className="stat-card">
        <div className="stat-number">{totalItems}</div>
        <div className="stat-label">Total Items</div>
      </div>
      
      <div className="stat-card">
        <div className="stat-number">{totalQuantity}</div>
        <div className="stat-label">Total Quantity</div>
      </div>
      
      <div className="stat-card">
        <div className="stat-number">${totalValue.toFixed(2)}</div>
        <div className="stat-label">Total Value</div>
      </div>
      
      <div className="stat-card">
        <div className="stat-number">{categories}</div>
        <div className="stat-label">Categories</div>
      </div>
      
      <div className="stat-card" style={{ backgroundColor: lowStockItems > 0 ? '#fff5f5' : 'white' }}>
        <div className="stat-number" style={{ color: lowStockItems > 0 ? '#f39c12' : '#667eea' }}>
          {lowStockItems}
        </div>
        <div className="stat-label">Low Stock Items</div>
      </div>
      
      <div className="stat-card" style={{ backgroundColor: outOfStockItems > 0 ? '#fff0f0' : 'white' }}>
        <div className="stat-number" style={{ color: outOfStockItems > 0 ? '#e74c3c' : '#667eea' }}>
          {outOfStockItems}
        </div>
        <div className="stat-label">Out of Stock</div>
      </div>
    </div>
  );
};

export default InventoryStats;