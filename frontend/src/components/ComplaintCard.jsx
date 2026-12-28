import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import { getChipClass } from '../utils/formatters';

const ComplaintCard = ({ complaint, department, category, to }) => {
  const cardContent = (
    <>
      <div className="info">
        <h4>{complaint.title}</h4>
        <p>
          <span className={getChipClass(department?.code)}>
            {department?.shortName || 'General'}
          </span>
          <span>{category?.name || 'Uncategorized'}</span>
          <span>&middot;</span>
          <span>{complaint.history?.[0]?.date || complaint.filedDate}</span>
        </p>
      </div>
      <div className="meta">
        <StatusBadge status={complaint.status} />
      </div>
    </>
  );

  if (to) {
    return (
      <Link to={to} className="card compact card-link">
        {cardContent}
      </Link>
    );
  }

  return <div className="card compact">{cardContent}</div>;
};

export default ComplaintCard;
