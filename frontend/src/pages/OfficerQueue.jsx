import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';

const mockComplaints = [
  {
    id: 101,
    title: 'Pothole on Main Road near bus stop, Sector 4',
    department: 'Roads & Infrastructure',
    citizen: 'Ramesh Kumar',
    status: 'UNDER_REVIEW',
    filed: '12 Dec',
  },
  {
    id: 102,
    title: 'Cracked pavement near school gate',
    department: 'Roads & Infrastructure',
    citizen: 'Suresh Mehta',
    status: 'SUBMITTED',
    filed: '11 Dec',
  },
  {
    id: 103,
    title: 'Drainage blocked on Market Road',
    department: 'Roads & Infrastructure',
    citizen: 'Kiran Das',
    status: 'IN_PROGRESS',
    filed: '10 Dec',
  },
];

const OfficerQueue = () => {
  const { user } = useAuth();

  const filters = ['All', 'New', 'Under review', 'In progress'];

  return (
    <div className="page">
      <div className="sec-head">
        <h3>Roads & Infrastructure</h3>
        <span className="tag">Officer queue</span>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        {filters.map((f) => (
          <Link
            key={f}
            to="#"
            className={`btn btn-ghost btn-sm ${f === 'All' ? 'active' : ''}`}
            style={{ textDecoration: 'none' }}
          >
            {f}
          </Link>
        ))}
      </div>

      <table>
        <thead>
          <tr>
            <th style={{ width: '28%' }}>Complaint</th>
            <th>Citizen</th>
            <th style={{ width: '15%' }}>Category</th>
            <th style={{ width: '14%' }}>Status</th>
            <th style={{ width: '16%' }}>Filed</th>
            <th style={{ width: '11%' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {mockComplaints.map((c) => (
            <tr key={c.id}>
              <td>
                <b>{c.title}</b>
                <br />
                <span className="chip-inline" style={{ background: 'var(--border)', color: '#3B5066' }}>
                  Roads
                </span>
              </td>
              <td>{c.citizen}</td>
              <td>
                <span className="chip-inline" style={{ background: '#E7F0EF', color: '#156A62' }}>
                  Roads
                </span>
              </td>
              <td>
                <StatusBadge status={c.status} />
              </td>
              <td>{c.filed}</td>
              <td>
                <Link to="#" className="link">
                  Open
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 8, fontSize: 11, color: 'var(--muted)' }}>
        You can only see complaints assigned to <b>Roads & Infrastructure</b>.
      </div>
    </div>
  );
};

export default OfficerQueue;
