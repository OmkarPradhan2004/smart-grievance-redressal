import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { getChipClass, isComplaintOverdue } from '../utils/formatters';

const QUEUE_FILTERS = [
  { value: 'ALL', label: 'All' },
  { value: 'SUBMITTED', label: 'New' },
  { value: 'UNDER_REVIEW', label: 'Under review' },
  { value: 'IN_PROGRESS', label: 'In progress' },
  { value: 'ESCALATED', label: 'Escalated' },
];

const OfficerQueue = () => {
  const { user } = useAuth();
  const { complaints, getDepartmentById, getCategoryById } = useData();
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  const department = getDepartmentById(user?.departmentId);

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return complaints
      .filter((c) => c.departmentId === user?.departmentId)
      .filter((c) => statusFilter === 'ALL' || c.status === statusFilter)
      .filter((c) => {
        if (!query) return true;
        return (
          c.title.toLowerCase().includes(query) ||
          c.citizenName.toLowerCase().includes(query) ||
          c.location.toLowerCase().includes(query) ||
          String(c.id).includes(query)
        );
      });
  }, [complaints, user?.departmentId, statusFilter, search]);

  const columns = [
    {
      key: 'title',
      label: 'Complaint',
      sortable: true,
      render: (row) => {
        const overdue = isComplaintOverdue(row, department);
        return (
          <>
            <strong>{row.title}</strong>
            <span className={`table-sub ${overdue ? 'overdue' : ''}`}>
              #{row.id} &middot; {row.location}
              {overdue ? ` (overdue, ${row.daysOpen} days open)` : ''}
            </span>
          </>
        );
      },
    },
    {
      key: 'citizenName',
      label: 'Citizen',
      sortable: true,
    },
    {
      key: 'category',
      label: 'Category',
      sortable: true,
      sortValue: (row) => getCategoryById(row.categoryId)?.name || '',
      render: (row) => (
        <span className={getChipClass(department?.code)}>
          {getCategoryById(row.categoryId)?.name || 'General'}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'filedDate',
      label: 'Filed',
      sortable: true,
      render: (row) => row.history?.[0]?.date || row.filedDate,
    },
    {
      key: 'action',
      label: 'Action',
      render: (row) => (
        <Link to={`/officer/complaints/${row.id}`} className="link">
          Open
        </Link>
      ),
    },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">{department?.name || 'Department Queue'}</h1>
          <p className="page-subtitle">
            Complaints assigned to your department (SLA: {department?.slaDays ?? 7} days)
          </p>
        </div>
        <span className="tag">{rows.length} shown</span>
      </div>

      <div className="filter-bar">
        <input
          type="search"
          className="form-control filter-search"
          placeholder="Search complaint, citizen, ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search department queue"
        />
        {QUEUE_FILTERS.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className={`chip-filter ${statusFilter === filter.value ? 'active' : ''}`}
            onClick={() => setStatusFilter(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        initialSort={{ key: 'filedDate', direction: 'desc' }}
        emptyTitle="No complaints in this view"
        emptyMessage="No complaints for your department match the selected filter."
      />

      <p className="table-note">
        You can only view and update complaints assigned to <strong>{department?.name || 'your department'}</strong>.
      </p>
    </div>
  );
};

export default OfficerQueue;
