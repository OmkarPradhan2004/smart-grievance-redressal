const AdminOverview = () => {
  const stats1 = [
    { num: 128, label: 'Total complaints', color: 'var(--primary)' },
    { num: 34, label: 'Pending', color: 'var(--warning)' },
    { num: 22, label: 'Under review', color: 'var(--warning)' },
    { num: 56, label: 'Resolved', color: 'var(--success)' },
  ];

  const stats2 = [
    { num: 8, label: 'Rejected', color: 'var(--danger)' },
    { num: 6, label: 'Escalated', color: 'var(--danger)' },
    { num: 14, label: 'Past SLA', color: 'var(--warning)' },
    { num: 5, label: 'Departments', color: 'var(--primary)' },
  ];

  return (
    <div className="page">
      <div className="sec-head">
        <h3>System overview</h3>
        <span className="tag">Analytics</span>
      </div>

      <div className="stat-grid">
        {stats1.map((stat, i) => (
          <div key={i} className="stat">
            <div className="num" style={{ color: stat.color }}>{stat.num}</div>
            <div className="lbl"><b>{stat.label}</b></div>
          </div>
        ))}
      </div>

      <div className="stat-grid" style={{ marginTop: 18 }}>
        {stats2.map((stat, i) => (
          <div key={i} className="stat">
            <div className="num" style={{ color: stat.color }}>{stat.num}</div>
            <div className="lbl"><b>{stat.label}</b></div>
          </div>
        ))}
      </div>

      <div>
        <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 6 }}>
          Complaints by department (placeholder)
        </div>
        <div style={{
          border: '1px dashed var(--border)',
          borderRadius: 7,
          height: 160,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--muted)',
          background: '#FAFBFC',
        }}>
          Bar chart: Water Supply, Roads, Electricity, Sanitation, Street Lighting
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
