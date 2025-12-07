import React, { useState } from 'react';

const AdminTables = () => {
  const [tables, setTables] = useState([
    { id: 1, number: 'Table 1', capacity: 2, status: 'available', location: 'Main Hall' },
    { id: 2, number: 'Table 2', capacity: 4, status: 'occupied', location: 'Main Hall' },
    { id: 3, number: 'Table 3', capacity: 4, status: 'reserved', location: 'Main Hall' },
    { id: 4, number: 'Table 4', capacity: 6, status: 'available', location: 'Window Side' },
    { id: 5, number: 'Table 5', capacity: 2, status: 'occupied', location: 'Window Side' },
    { id: 6, number: 'Table 6', capacity: 8, status: 'available', location: 'Private Room' }
  ]);

  const updateTableStatus = (tableId, newStatus) => {
    setTables(tables.map(table => 
      table.id === tableId ? { ...table, status: newStatus } : table
    ));
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'available': return '#4caf50';
      case 'occupied': return '#f44336';
      case 'reserved': return '#ff9800';
      default: return '#999';
    }
  };

  return (
    <div className="admin-tables">
      <div className="admin-header">
        <h1>Table Management</h1>
        <p>Manage restaurant tables and seating</p>
      </div>

      <div className="tables-stats">
        <div className="stat-box available">
          <h3>{tables.filter(t => t.status === 'available').length}</h3>
          <p>Available</p>
        </div>
        <div className="stat-box occupied">
          <h3>{tables.filter(t => t.status === 'occupied').length}</h3>
          <p>Occupied</p>
        </div>
        <div className="stat-box reserved">
          <h3>{tables.filter(t => t.status === 'reserved').length}</h3>
          <p>Reserved</p>
        </div>
      </div>

      <div className="tables-grid">
        {tables.map(table => (
          <div key={table.id} className="table-card">
            <div className="table-visual" style={{ borderColor: getStatusColor(table.status) }}>
              <h3>{table.number}</h3>
              <p>👥 {table.capacity} seats</p>
            </div>
            <div className="table-info">
              <p><strong>Location:</strong> {table.location}</p>
              <span className={`status-badge ${table.status}`}>
                {table.status}
              </span>
            </div>
            <div className="table-actions">
              <select 
                value={table.status}
                onChange={(e) => updateTableStatus(table.id, e.target.value)}
                className="status-select"
              >
                <option value="available">Available</option>
                <option value="occupied">Occupied</option>
                <option value="reserved">Reserved</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminTables;
