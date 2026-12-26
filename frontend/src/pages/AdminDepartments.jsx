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
    <div className="page">
      <div className="sec-head">
        <h3>Manage reference data</h3>
        <span className="tag">Auto-assignment mapping</span>
      </div>

      <div className="admin-cols">
        <div>
          <div className="ab-section" style={{ marginBottom: 22 }}>
            <div className="sec-head">
              <h3>Departments</h3>
              <span className="tag">List</span>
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
                      <Link className="link" to="#" style={{ color: 'var(--primary)', fontSize: 11, fontWeight: 600, textDecoration: 'none' }}>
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

        <div>
          <div className="ab-section" style={{ marginBottom: 22 }}>
            <div className="sec-head">
              <h3>Categories</h3>
              <span className="tag">Each maps to a department</span>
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
                      <Link className="link" to="#" style={{ color: 'var(--primary)', fontSize: 11, fontWeight: 600, textDecoration: 'none' }}>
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
            <div style={{ marginTop: 8, fontSize: 11, color: 'var(--muted)' }}>
              Category-to-department mapping drives auto-assignment.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDepartments;
