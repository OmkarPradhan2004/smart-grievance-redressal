import { Link } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';

const mockComplaints = [
  {
    id: 201,
    title: 'Pothole on Main Road near bus stop, Sector 4',
    citizen: 'Ramesh Kumar',
    department: 'Roads',
    category: 'Roads',
    status: 'UNDER_REVIEW',
    filed: '12 Dec',
  },
  {
    id: 202,
    title: 'Water leakage near Municipal Office',
    citizen: 'Suresh Mehta',
    department: 'Water',
    category: 'Water',
    status: 'RESOLVED',
    filed: '10 Dec',
  },
  {
    id: 203,
    title: 'Power outage in Ward 3',
    citizen: 'Kiran Das',
    department: 'Electricity',
    category: 'Electricity',
    status: 'ESCALATED',
    filed: '08 Dec',
  },
  {
    id: 204,
    title: 'Garbage not collected on Park Avenue',
    citizen: 'Lata Nair',
    department: 'Sanitation',
    category: 'Sanitation',
    status: 'SUBMITTED',
    filed: '07 Dec',
  },
];

const AdminAllComplaints = () => {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#2B2F33' }}>Every complaint</h3>
        <span style={{
          fontSize: 10, padding: '2px 8px', borderRadius: 10, background: '#D7DEE6', color: '#6B7280',
        }}>
          All departments
        </span>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        <input
          type="text"
          className="form-control"
          placeholder="Search…"
          style={{ width: 240 }}
        />
        <Link to="#" className="btn btn-outline btn-sm">
          Filter by status
        </Link>
        <Link to="#" className="btn btn-outline btn-sm">
          Filter by department
        </Link>
      </div>

      <table>
        <thead>
          <tr>
            <th>Complaint</th>
            <th>Citizen</th>
            <th style={{ width: '14%' }}>Department</th>
            <th style={{ width: '14%' }}>Category</th>
            <th style={{ width: '14%' }}>Status</th>
            <th style={{ width: '14%' }}>Filed</th>
            <th style={{ width: '11%' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {mockComplaints.map((c) => (
            <tr key={c.id}>
              <td><b>{c.title}</b></td>
              <td>{c.citizen}</td>
              <td>
                <span style={{
                  background: '#E3E9F0',
                  color: '#3B5066',
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  padding: '2px 9px',
                  borderRadius: 10,
                }}>
                  {c.department}
                </span>
              </td>
              <td>
                <span style={{
                  background: '#E3E9F0',
                  color: '#3B5066',
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  padding: '2px 9px',
                  borderRadius: 10,
                }}>
                  {c.category}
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

      <div style={{ marginTop: 10, fontSize: 11, color: '#6B7280' }}>
        Administrators can see complaints across all departments.
      </div>
    </div>
  );
};

export default AdminAllComplaints;
