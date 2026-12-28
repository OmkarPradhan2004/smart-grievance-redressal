import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { getChipClass, isComplaintOverdue, STATUS_OPTIONS } from '../utils/formatters';

const AdminAllComplaints = () => {
  const { complaints, departments, getDepartmentById, getCategoryById } = useData();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [departmentFilter, setDepartmentFilter] = useState('ALL');

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return complaints
      .filter((c) => statusFilter === 'ALL' || c.status === statusFilter)
      .filter((c) => departmentFilter === 'ALL' || String(c.departmentId) === departmentFilter)
      .filter((c) => {
        if (!query) return true;
        const dept = getDepartmentById(c.departmentId);
        const cat = getCategoryById(c.categoryId);
        return (
          c.title.toLowerCase().includes(query) ||
          c.citizenName.toLowerCase().includes(query) ||
          c.location.toLowerCase().includes(query) ||
          String(c.id).includes(query) ||
          (dept?.name || '').toLowerCase().includes(query) ||
          (cat?.name || '').toLowerCase().includes(query)
        );
      });
  }, [complaints, search, statusFilter, departmentFilter, getDepartmentById, getCategoryById]);

  const columns = [
    {
      key: 'title',
      label: 'Complaint',
      sortable: true,
      render: (row) => {
        const dept = getDepartmentById(row.departmentId);
        const overdue = isComplaintOverdue(row, dept);
        return (
          <>
            <strong>{row.title}</strong>
            <span className={`table-sub ${overdue ? 'overdue' : ''}`}>
              #{row.id} &middot; {row.location}
              {overdue ? ' (past SLA)' : ''}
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
      key: 'department',
      label: 'Department',
      sortable: true,
      sortValue: (row) => getDepartmentById(row.departmentId)?.name || '',
      render: (row) => {
        const dept = getDepartmentById(row.departmentId);
        return <span className={getChipClass(dept?.code)}>{dept?.shortName || 'General'}</span>;
      },
    },
    {
      key: 'category',
      label: 'Category',
      sortable: true,
      sortValue: (row) => getCategoryById(row.categoryId)?.name || '',
      render: (row) => getCategoryById(row.categoryId)?.name || 'Uncategorized',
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
        <Link to={`/admin/complaints/${row.id}`} className="link">
          Open
        </Link>
      ),
    },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">All Complaints</h1>
          <p className="page-subtitle">Cross-department register across the portal</p>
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
          aria-label="Search all complaints"
        />
        <div className="select-wrap">
          <select
            className="form-control filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="ALL">All statuses</option>
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div className="select-wrap">
          <select
            className="form-control filter-select"
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            aria-label="Filter by department"
          >
            <option value="ALL">All departments</option>
            {departments.map((dept) => (
              <option key={dept.id} value={String(dept.id)}>
                {dept.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        initialSort={{ key: 'filedDate', direction: 'desc' }}
        emptyTitle="No complaints found"
        emptyMessage="Adjust search or filter criteria to see more records."
      />
    </div>
  );
};

export default AdminAllComplaints;
