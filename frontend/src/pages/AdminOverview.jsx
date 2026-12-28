import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { isComplaintOverdue } from '../utils/formatters';

const AdminOverview = () => {
  const { complaints, departments, getDepartmentById } = useData();

  const metrics = useMemo(() => {
    const total = complaints.length;
    const submitted = complaints.filter((c) => c.status === 'SUBMITTED').length;
    const inReview = complaints.filter((c) =>
      c.status === 'UNDER_REVIEW' || c.status === 'IN_PROGRESS',
    ).length;
    const resolved = complaints.filter((c) => c.status === 'RESOLVED').length;
    const rejected = complaints.filter((c) => c.status === 'REJECTED').length;
    const escalated = complaints.filter((c) => c.status === 'ESCALATED').length;
    const pastSla = complaints.filter((c) =>
      isComplaintOverdue(c, getDepartmentById(c.departmentId)),
    ).length;

    return {
      total,
      submitted,
      inReview,
      resolved,
      rejected,
      escalated,
      pastSla,
    };
  }, [complaints, getDepartmentById]);

  const deptBreakdown = useMemo(() => {
    return departments.map((dept) => {
      const items = complaints.filter((c) => c.departmentId === dept.id);
      const resolved = items.filter((c) => c.status === 'RESOLVED').length;
      const active = items.length - resolved;
      return {
        id: dept.id,
        name: dept.name,
        total: items.length,
        active,
        resolved,
      };
    });
  }, [complaints, departments]);

  const maxDeptTotal = Math.max(1, ...deptBreakdown.map((d) => d.total));

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Admin Analytics</h1>
          <p className="page-subtitle">System-wide complaint volume and SLA status</p>
        </div>
        <div className="action-row">
          <Link to="/admin/escalations" className="btn btn-outline btn-sm">
            Review escalations ({metrics.pastSla})
          </Link>
          <Link to="/admin/complaints" className="btn btn-primary btn-sm">
            View all complaints
          </Link>
        </div>
      </div>

      <div className="stat-grid">
        <div className="stat">
          <div className="num">{metrics.total}</div>
          <div className="lbl">Total complaints</div>
        </div>
        <div className="stat">
          <div className="num is-secondary">{metrics.submitted}</div>
          <div className="lbl">Newly submitted</div>
        </div>
        <div className="stat">
          <div className="num is-warning">{metrics.inReview}</div>
          <div className="lbl">Under review / active</div>
        </div>
        <div className="stat">
          <div className="num is-success">{metrics.resolved}</div>
          <div className="lbl">Resolved</div>
        </div>
      </div>

      <div className="stat-grid">
        <div className="stat">
          <div className="num is-danger">{metrics.rejected}</div>
          <div className="lbl">Rejected</div>
        </div>
        <div className="stat">
          <div className="num is-danger">{metrics.escalated}</div>
          <div className="lbl">Escalated</div>
        </div>
        <div className="stat">
          <div className="num is-warning">{metrics.pastSla}</div>
          <div className="lbl">Past SLA</div>
        </div>
        <div className="stat">
          <div className="num">{departments.length}</div>
          <div className="lbl">Departments</div>
        </div>
      </div>

      <div className="chart-card">
        <div className="sec-head">
          <div className="sec-head-title">
            <h2>Complaints by department</h2>
            <span className="tag">Live totals</span>
          </div>
        </div>

        <div className="chart-list">
          {deptBreakdown.map((item) => {
            const activePct = (item.active / maxDeptTotal) * 100;
            const resolvedPct = (item.resolved / maxDeptTotal) * 100;
            return (
              <div key={item.id} className="chart-row">
                <span className="chart-label">{item.name}</span>
                <div
                  className="chart-track"
                  role="img"
                  aria-label={`${item.name}: ${item.active} active, ${item.resolved} resolved`}
                >
                  <div className="chart-bar" style={{ width: `${activePct}%` }} />
                  <div className="chart-bar-resolved" style={{ width: `${resolvedPct}%` }} />
                </div>
                <span className="chart-value">{item.total} total</span>
              </div>
            );
          })}
        </div>

        <div className="chart-legend">
          <span className="legend-item">
            <span className="legend-swatch active" aria-hidden="true" />
            Active / pending / escalated
          </span>
          <span className="legend-item">
            <span className="legend-swatch resolved" aria-hidden="true" />
            Resolved
          </span>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
