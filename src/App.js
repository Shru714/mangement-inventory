import React, { useState, useEffect } from 'react';
import InventoryForm from './components/InventoryForm';
import InventoryTable from './components/InventoryTable';
import InventoryStats from './components/InventoryStats';

function App() {
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedItems = localStorage.getItem('inventoryItems');
    if (savedItems) {
      setItems(JSON.parse(savedItems));
    }
  }, []);

  // Save data to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem('inventoryItems', JSON.stringify(items));
  }, [items]);

  const addItem = (item) => {
    const newItem = {
      ...item,
      id: Date.now().toString(),
      dateAdded: new Date().toLocaleDateString()
    };
    setItems([...items, newItem]);
  };

  const updateItem = (updatedItem) => {
    setItems(items.map(item => 
      item.id === updatedItem.id ? updatedItem : item
    ));
    setEditingItem(null);
  };

  const deleteItem = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const editItem = (item) => {
    setEditingItem(item);
  };

  const cancelEdit = () => {
    setEditingItem(null);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Inventory Management System</h1>
        <p>Manage your inventory efficiently and effectively</p>
      </div>

      <InventoryStats items={items} />

      <InventoryForm 
        onSubmit={editingItem ? updateItem : addItem}
        editingItem={editingItem}
        onCancel={cancelEdit}
      />

      <InventoryTable 
        items={items}
        onEdit={editItem}
        onDelete={deleteItem}
      />
    </div>
  );
}

export default App;