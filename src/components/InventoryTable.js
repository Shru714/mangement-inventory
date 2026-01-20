import React, { useState } from 'react';

const InventoryTable = ({ items, onEdit, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (item.supplier && item.supplier.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const sortedItems = [...filteredItems].sort((a, b) => {
    let aValue = a[sortField];
    let bValue = b[sortField];
    
    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }
    
    if (sortDirection === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getStockStatus = (item) => {
    if (item.quantity === 0) return 'out-of-stock';
    if (item.quantity <= item.minStock) return 'low-stock';
    return '';
  };

  const getSortIcon = (field) => {
    if (sortField !== field) return '↕️';
    return sortDirection === 'asc' ? '↑' : '↓';
  };

  return (
    <div className="inventory-table">
      <div style={{ padding: '1rem' }}>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search items by name, category, or supplier..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {sortedItems.length === 0 ? (
        <div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
          {items.length === 0 ? 'No items in inventory' : 'No items match your search'}
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th onClick={() => handleSort('name')} style={{ cursor: 'pointer' }}>
                Name {getSortIcon('name')}
              </th>
              <th onClick={() => handleSort('category')} style={{ cursor: 'pointer' }}>
                Category {getSortIcon('category')}
              </th>
              <th onClick={() => handleSort('quantity')} style={{ cursor: 'pointer' }}>
                Quantity {getSortIcon('quantity')}
              </th>
              <th onClick={() => handleSort('price')} style={{ cursor: 'pointer' }}>
                Price {getSortIcon('price')}
              </th>
              <th onClick={() => handleSort('supplier')} style={{ cursor: 'pointer' }}>
                Supplier {getSortIcon('supplier')}
              </th>
              <th onClick={() => handleSort('minStock')} style={{ cursor: 'pointer' }}>
                Min Stock {getSortIcon('minStock')}
              </th>
              <th onClick={() => handleSort('dateAdded')} style={{ cursor: 'pointer' }}>
                Date Added {getSortIcon('dateAdded')}
              </th>
              <th onClick={() => handleSort('lastUpdated')} style={{ cursor: 'pointer' }}>
                Last Updated {getSortIcon('lastUpdated')}
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedItems.map(item => (
              <tr key={item.id} className={getStockStatus(item)}>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>
                  {item.quantity}
                  {item.quantity === 0 && <span style={{ color: '#e74c3c', marginLeft: '5px' }}>OUT OF STOCK</span>}
                  {item.quantity > 0 && item.quantity <= item.minStock && 
                    <span style={{ color: '#f39c12', marginLeft: '5px' }}>LOW STOCK</span>
                  }
                </td>
                <td>${item.price.toFixed(2)}</td>
                <td>{item.supplier || '-'}</td>
                <td>{item.minStock}</td>
                <td>{item.dateAdded}</td>
                <td>{item.lastUpdated || item.dateAdded}</td>
                <td>
                  <button 
                    className="btn btn-warning" 
                    onClick={() => onEdit(item)}
                    style={{ marginRight: '5px', fontSize: '0.8rem', padding: '0.3rem 0.6rem' }}
                  >
                    Edit
                  </button>
                  <button 
                    className="btn btn-danger" 
                    onClick={() => onDelete(item.id)}
                    style={{ fontSize: '0.8rem', padding: '0.3rem 0.6rem' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default InventoryTable;