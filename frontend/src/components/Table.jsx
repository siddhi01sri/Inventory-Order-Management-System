import React from 'react';
import '../styles/Table.css';

export const Table = ({ columns, data, onEdit, onDelete, loading }) => {
  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!data || data.length === 0) {
    return <div className="no-data">No data available</div>;
  }

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={row.id || index}>
              {columns.map((col) => (
                <td key={col.key}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
              <td className="actions">
                {onEdit && (
                  <button onClick={() => onEdit(row)} className="edit-btn">
                    Edit
                  </button>
                )}
                {onDelete && (
                  <button onClick={() => onDelete(row.id)} className="delete-btn">
                    Delete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
