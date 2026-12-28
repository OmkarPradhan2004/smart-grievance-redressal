import { useMemo, useState } from 'react';
import { SortIcon } from './Icons';
import EmptyState from './EmptyState';

const compareValues = (a, b, direction) => {
  const factor = direction === 'asc' ? 1 : -1;
  if (a === b) return 0;
  if (a == null) return 1;
  if (b == null) return -1;
  if (typeof a === 'number' && typeof b === 'number') {
    return (a - b) * factor;
  }
  return String(a).localeCompare(String(b)) * factor;
};

const DataTable = ({
  columns,
  rows,
  rowKey = 'id',
  initialSort = null,
  emptyTitle = 'No matching records',
  emptyMessage = 'Try adjusting your filters or search text.',
}) => {
  const [sort, setSort] = useState(initialSort);

  const sortedRows = useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.key === sort.key);
    if (!col) return rows;
    const getValue = col.sortValue || ((row) => row[col.key]);
    return [...rows].sort((a, b) => compareValues(getValue(a), getValue(b), sort.direction));
  }, [columns, rows, sort]);

  const handleSort = (key) => {
    setSort((prev) => {
      if (!prev || prev.key !== key) return { key, direction: 'asc' };
      return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
    });
  };

  return (
    <div className="table-wrap">
      {sortedRows.length === 0 ? (
        <EmptyState title={emptyTitle} message={emptyMessage} />
      ) : (
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                {columns.map((col) => {
                  const isSorted = sort?.key === col.key;
                  return (
                    <th key={col.key} style={col.width ? { width: col.width } : undefined}>
                      {col.sortable ? (
                        <button
                          type="button"
                          className="th-sort"
                          onClick={() => handleSort(col.key)}
                        >
                          {col.label}
                          <SortIcon direction={isSorted ? sort.direction : null} />
                        </button>
                      ) : (
                        col.label
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {sortedRows.map((row) => (
                <tr key={row[rowKey]}>
                  {columns.map((col) => (
                    <td key={col.key}>{col.render ? col.render(row) : row[col.key]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DataTable;
