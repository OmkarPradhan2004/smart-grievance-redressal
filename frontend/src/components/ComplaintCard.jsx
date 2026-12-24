import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

const ComplaintCard = ({ complaint, onView }) => {
  return (
    <div className="card compact">
      <div className="info">
        <h4>{complaint.title}</h4>
        <p>
          {complaint.category} &nbsp;&middot;&nbsp; {complaint.filed}
        </p>
      </div>
      <div className="meta">
        <StatusBadge status={complaint.status} />
      </div>
    </div>
  );
};

export default ComplaintCard;
