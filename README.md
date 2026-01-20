# Inventory Management System

A modern, responsive inventory management system built with React.js that helps you track and manage your inventory efficiently.

## Features

- **Add/Edit/Delete Items**: Complete CRUD operations for inventory items
- **Search & Filter**: Search items by name, category, or supplier
- **Sorting**: Sort by any column (name, category, quantity, price, etc.)
- **Stock Alerts**: Visual indicators for low stock and out-of-stock items
- **Statistics Dashboard**: Overview of total items, quantities, values, and stock status
- **Local Storage**: Data persists between sessions
- **Responsive Design**: Works on desktop and mobile devices

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Usage

### Adding Items
1. Fill out the form with item details (name, category, quantity, price are required)
2. Set minimum stock level for low stock alerts
3. Click "Add Item" to save

### Managing Items
- **Edit**: Click the "Edit" button next to any item to modify its details
- **Delete**: Click the "Delete" button to remove an item (with confirmation)
- **Search**: Use the search bar to find items by name, category, or supplier
- **Sort**: Click on column headers to sort the table

### Stock Management
- Items with quantity at or below minimum stock level are highlighted in yellow
- Out-of-stock items are highlighted in red
- The statistics dashboard shows counts of low stock and out-of-stock items

## Project Structure

```
src/
├── components/
│   ├── InventoryForm.js    # Form for adding/editing items
│   ├── InventoryTable.js   # Table displaying all items
│   └── InventoryStats.js   # Statistics dashboard
├── App.js                  # Main application component
├── index.js               # Application entry point
└── index.css              # Global styles
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Technologies Used

- React.js 18
- HTML5 & CSS3
- Local Storage API
- Create React App

## Future Enhancements

- Export data to CSV/Excel
- Import data from files
- Barcode scanning
- Multi-user support with authentication
- Database integration
- Advanced reporting and analytics