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
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#2B2F33' }}>
          Roads & Infrastructure
        </h3>
        <span style={{
          fontSize: 10, padding: '2px 8px', borderRadius: 10, background: '#E3E9F0', color: '#1B4D89', fontWeight: 700,
        }}>
          Officer queue
        </span>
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
                <span style={{ fontSize: 11, color: '#6B7280' }}>{c.department}</span>
              </td>
              <td>{c.citizen}</td>
              <td>
                <span style={{
                  background: '#E7F0EF',
                  color: '#156A62',
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  padding: '2px 9px',
                  borderRadius: 10,
                }}>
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

      <div style={{ marginTop: 8, fontSize: 11, color: '#6B7280' }}>
        You can only see complaints assigned to <b>Roads & Infrastructure</b>.
      </div>
    </div>
  );
};

export default OfficerQueue;
