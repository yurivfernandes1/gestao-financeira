import React from 'react';
import './Table.css';

const Table = ({ columns, data, editable = false, onEdit, onSave, onCancel, editingId }) => {
  if (!data || data.length === 0) {
    return <div className="table-empty">Nenhum dado para exibir</div>;
  }

  return (
    <div className="table-container">
      <table className="custom-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>{column.label}</th>
            ))}
            {editable && <th>Ações</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column.key}>
                  {column.render
                    ? column.render(row, editingId === row.id)
                    : row[column.key]}
                </td>
              ))}
              {editable && (
                <td>
                  <div className="action-buttons">
                    {editingId === row.id ? (
                      <>
                        <button
                          className="btn-sm btn-save"
                          onClick={() => onSave(row.id)}
                        >
                          Salvar
                        </button>
                        <button
                          className="btn-sm btn-cancel"
                          onClick={() => onCancel()}
                        >
                          Cancelar
                        </button>
                      </>
                    ) : (
                      <button
                        className="btn-sm btn-edit"
                        onClick={() => onEdit(row.id)}
                      >
                        Editar
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
