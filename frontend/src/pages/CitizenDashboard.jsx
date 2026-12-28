import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import ComplaintCard from '../components/ComplaintCard';
import EmptyState from '../components/EmptyState';
import { PlusIcon } from '../components/Icons';

const CitizenDashboard = () => {
  const { user } = useAuth();
  const { complaints, getDepartmentById, getCategoryById } = useData();

  const myComplaints = useMemo(
    () => complaints.filter((c) => c.citizenId === user?.id),
    [complaints, user?.id],
  );

  const totalCount = myComplaints.length;
  const pendingCount = myComplaints.filter((c) =>
    ['SUBMITTED', 'UNDER_REVIEW', 'IN_PROGRESS'].includes(c.status),
  ).length;
  const resolvedCount = myComplaints.filter((c) => c.status === 'RESOLVED').length;
  const escalatedCount = myComplaints.filter((c) => c.status === 'ESCALATED').length;

  const recentComplaints = myComplaints.slice(0, 4);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Citizen Dashboard</h1>
          <p className="page-subtitle">Signed in as {user?.name}</p>
        </div>
        <Link to="/citizen/complaints/new" className="btn btn-primary">
          <PlusIcon />
          File new complaint
        </Link>
      </div>

      <div className="stat-grid">
        <div className="stat">
          <div className="num">{totalCount}</div>
          <div className="lbl">Total filed</div>
        </div>
        <div className="stat">
          <div className="num is-warning">{pendingCount}</div>
          <div className="lbl">Pending or active</div>
        </div>
        <div className="stat">
          <div className="num is-success">{resolvedCount}</div>
          <div className="lbl">Resolved</div>
        </div>
        <div className="stat">
          <div className="num is-danger">{escalatedCount}</div>
          <div className="lbl">Escalated</div>
        </div>
      </div>

      <div className="sec-head">
        <div className="sec-head-title">
          <h2>Recent complaints</h2>
          <span className="tag">{recentComplaints.length} shown</span>
        </div>
        <Link to="/citizen/complaints" className="btn btn-ghost btn-sm">
          View all
        </Link>
      </div>

      {recentComplaints.length === 0 ? (
        <div className="panel">
          <EmptyState
            title="No complaints filed yet"
            message="Submit your first complaint to start tracking department progress."
            action={
              <Link to="/citizen/complaints/new" className="btn btn-primary btn-sm">
                File new complaint
              </Link>
            }
          />
        </div>
      ) : (
        recentComplaints.map((complaint) => (
          <ComplaintCard
            key={complaint.id}
            complaint={complaint}
            department={getDepartmentById(complaint.departmentId)}
            category={getCategoryById(complaint.categoryId)}
            to={`/citizen/complaints/${complaint.id}`}
          />
        ))
      )}
    </div>
  );
};

export default CitizenDashboard;
