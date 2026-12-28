import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { PlusIcon } from '../components/Icons';
import { getChipClass, STATUS_OPTIONS } from '../utils/formatters';

const FILTER_OPTIONS = [{ value: 'ALL', label: 'All' }, ...STATUS_OPTIONS];

const CitizenComplaints = () => {
  const { user } = useAuth();
  const { complaints, getDepartmentById, getCategoryById } = useData();
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return complaints
      .filter((c) => c.citizenId === user?.id)
      .filter((c) => statusFilter === 'ALL' || c.status === statusFilter)
      .filter((c) => {
        if (!query) return true;
        const dept = getDepartmentById(c.departmentId);
        const cat = getCategoryById(c.categoryId);
        return (
          c.title.toLowerCase().includes(query) ||
          c.location.toLowerCase().includes(query) ||
          String(c.id).includes(query) ||
          (dept?.name || '').toLowerCase().includes(query) ||
          (cat?.name || '').toLowerCase().includes(query)
        );
      });
  }, [complaints, user?.id, statusFilter, search, getDepartmentById, getCategoryById]);

  const columns = [
    {
      key: 'id',
      label: 'Complaint',
      sortable: true,
      sortValue: (row) => row.title,
      render: (row) => (
        <>
          <strong>{row.title}</strong>
          <span className="table-sub">#{row.id} &middot; {row.location}</span>
        </>
      ),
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
        <Link to={`/citizen/complaints/${row.id}`} className="link">
          Open
        </Link>
      ),
    },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Complaints</h1>
          <p className="page-subtitle">All grievances submitted from your account</p>
        </div>
        <Link to="/citizen/complaints/new" className="btn btn-primary">
          <PlusIcon />
          File new complaint
        </Link>
      </div>

      <div className="filter-bar">
        <input
          type="search"
          className="form-control filter-search"
          placeholder="Search title, ID, location"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search my complaints"
        />
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`chip-filter ${statusFilter === option.value ? 'active' : ''}`}
            onClick={() => setStatusFilter(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        initialSort={{ key: 'filedDate', direction: 'desc' }}
        emptyTitle="No matching complaints"
        emptyMessage="No complaints match the current filter."
      />
    </div>
  );
};

export default CitizenComplaints;
