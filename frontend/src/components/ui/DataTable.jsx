import React from 'react';
import { Table } from 'react-bootstrap';

export const DataTable = ({
  columns,
  data,
  keyField = 'id',
  className = '',
  striped = true,
  bordered = false,
  hover = true,
  responsive = true,
  size,
  emptyMessage = 'Нет данных',
  onRowClick,
  rowClassName,
}) => {
  const renderCell = (item, column, index) => {
    if (column.render) {
      return column.render(item[column.key], item, index);
    }
    return item[column.key] || '-';
  };

  const TableComponent = (
    <Table
      striped={striped}
      bordered={bordered}
      hover={hover}
      size={size}
      className={className}
    >
      <thead>
        <tr>
          {columns.map((column) => (
            <th
              key={column.key}
              style={{
                width: column.width,
                textAlign: column.align,
              }}
            >
              {column.title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.length > 0 ? (
          data.map((item, rowIndex) => (
            <tr
              key={item[keyField] || rowIndex}
              onClick={() => onRowClick?.(item)}
              className={`
                ${onRowClick ? 'cursor-pointer' : ''}
                ${rowClassName ? rowClassName(item) : ''}
              `}
              style={{ cursor: onRowClick ? 'pointer' : 'default' }}
            >
              {columns.map((column) => (
                <td
                  key={`${column.key}-${rowIndex}`}
                  style={{ textAlign: column.align }}
                >
                  {renderCell(item, column, rowIndex)}
                </td>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={columns.length} className="text-center py-5">
              {emptyMessage}
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );

  if (responsive) {
    return <div className="table-responsive">{TableComponent}</div>;
  }

  return TableComponent;
};