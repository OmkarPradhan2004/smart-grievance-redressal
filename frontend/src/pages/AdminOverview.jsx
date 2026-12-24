const AdminOverview = () => {
  const stats1 = [
    { num: 128, label: 'Total complaints' },
    { num: 34, label: 'Pending', color: '#D98E04' },
    { num: 22, label: 'Under review', color: '#D98E04' },
    { num: 56, label: 'Resolved', color: '#2E8B57' },
  ];

  const stats2 = [
    { num: 8, label: 'Rejected', color: '#C0392B' },
    { num: 6, label: 'Escalated', color: '#C0392B' },
    { num: 14, label: 'Past SLA', color: '#D98E04' },
    { num: 5, label: 'Departments' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#2B2F33' }}>System overview</h3>
        <span style={{
          fontSize: 10, padding: '2px 8px', borderRadius: 10, background: '#D7DEE6', color: '#6B7280',
        }}>
          Analytics
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 12,
          marginBottom: 18,
        }}
      >
        {stats1.map((stat, i) => (
          <div
            key={i}
            style={{
              background: '#fff',
              border: '1px solid #D7DEE6',
              borderRadius: 7,
              padding: 14,
            }}
          >
            <div
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: stat.color || '#1B4D89',
                lineHeight: 1.1,
              }}
            >
              {stat.num}
            </div>
            <div style={{ fontSize: 12, color: '#6B7280', marginTop: 3 }}>
              <b>{stat.label}</b>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 12,
          marginBottom: 24,
        }}
      >
        {stats2.map((stat, i) => (
          <div
            key={i}
            style={{
              background: '#fff',
              border: '1px solid #D7DEE6',
              borderRadius: 7,
              padding: 14,
            }}
          >
            <div
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: stat.color || '#1B4D89',
                lineHeight: 1.1,
              }}
            >
              {stat.num}
            </div>
            <div style={{ fontSize: 12, color: '#6B7280', marginTop: 3 }}>
              <b>{stat.label}</b>
            </div>
          </div>
        ))}
      </div>

      <div>
        <div style={{ fontSize: 11, color: '#6B7280', marginBottom: 6 }}>
          Complaints by department (placeholder)
        </div>
        <div
          style={{
            border: '1px dashed #D7DEE6',
            borderRadius: 7,
            height: 160,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#6B7280',
            background: '#FAFBFC',
          }}
        >
          Bar chart: Water Supply, Roads, Electricity, Sanitation, Street Lighting
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
