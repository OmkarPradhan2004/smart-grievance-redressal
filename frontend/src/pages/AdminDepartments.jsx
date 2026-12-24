import { Link } from 'react-router-dom';

const AdminDepartments = () => {
  const departments = [
    'Water Supply',
    'Roads & Infrastructure',
    'Electricity',
    'Sanitation',
    'Street Lighting',
  ];

  const categories = [
    { category: 'Water leakage', department: 'Water Supply' },
    { category: 'No water supply', department: 'Water Supply' },
    { category: 'Pothole', department: 'Roads & Infrastructure' },
    { category: 'Road damage', department: 'Roads & Infrastructure' },
    { category: 'Power outage', department: 'Electricity' },
    { category: 'Street light not working', department: 'Street Lighting' },
    { category: 'Garbage not collected', department: 'Sanitation' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#2B2F33' }}>Manage reference data</h3>
        <span style={{
          fontSize: 10, padding: '2px 8px', borderRadius: 10, background: '#D7DEE6', color: '#6B7280',
        }}>
          Auto-assignment mapping
        </span>
      </div>

      <div style={{ display: 'flex', gap: 14 }}>
        <div style={{ flex: '0 0 480px' }}>
          <div style={{ marginBottom: 22 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: '#2B2F33' }}>Departments</h3>
              <span style={{
                fontSize: 10, padding: '2px 8px', borderRadius: 10, background: '#D7DEE6', color: '#6B7280',
              }}>
                List
              </span>
            </div>
            <table style={{ fontSize: 12 }}>
              <thead>
                <tr>
                  <th>Department</th>
                  <th style={{ width: '14%' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {departments.map((dept) => (
                  <tr key={dept}>
                    <td>{dept}</td>
                    <td>
                      <Link style={{ color: '#1B4D89', fontSize: 11, fontWeight: 600, textDecoration: 'none' }} to="#">
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ marginTop: 10 }}>
              <button className="btn btn-primary btn-sm">+ Add department</button>
            </div>
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ marginBottom: 22 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: '#2B2F33' }}>Categories</h3>
              <span style={{
                fontSize: 10, padding: '2px 8px', borderRadius: 10, background: '#D7DEE6', color: '#6B7280',
              }}>
                Each maps to a department
              </span>
            </div>
            <table style={{ fontSize: 12 }}>
              <thead>
                <tr>
                  <th style={{ width: '34%' }}>Category</th>
                  <th>Department</th>
                  <th style={{ width: '14%' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat) => (
                  <tr key={cat.category}>
                    <td>{cat.category}</td>
                    <td>{cat.department}</td>
                    <td>
                      <Link style={{ color: '#1B4D89', fontSize: 11, fontWeight: 600, textDecoration: 'none' }} to="#">
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ marginTop: 10 }}>
              <button className="btn btn-primary btn-sm">+ Add category</button>
            </div>
            <div style={{ marginTop: 8, fontSize: 11, color: '#6B7280' }}>
              Category-to-department mapping drives auto-assignment.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDepartments;
