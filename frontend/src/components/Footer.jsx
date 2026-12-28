import { useState } from 'react';
import { CloseIcon } from './Icons';

const INFO_CONTENT = {
  About: 'Smart Grievance Redressal lets citizens report civic issues, automatically routes each submission to the responsible department, and keeps every status update visible on a shared timeline.',
  Contact: 'Municipal Grievance Cell, Gunupur, Odisha. Office hours: Monday to Saturday, 10:00 AM to 5:00 PM. Support email: grievance.help@example.local.',
  Help: 'Citizens can file complaints with a category, description, location, and supporting PDF/JPG/PNG file (up to 5 MB). Officers review only complaints assigned to their department.',
  Terms: 'Please submit accurate details and genuine supporting documents. Abusive or duplicate filings may be rejected with an officer remark.',
  Privacy: 'Submitted contact details and attachments are intended strictly for complaint verification and redressal by authorized staff.',
};

const Footer = () => {
  const [activeTopic, setActiveTopic] = useState(null);

  return (
    <>
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-top">
            <div className="footer-brand">
              <span className="dot dot-primary" aria-hidden="true" />
              Smart Grievance Redressal
            </div>
            <div className="footer-links">
              {Object.keys(INFO_CONTENT).map((topic) => (
                <button
                  key={topic}
                  type="button"
                  className="footer-link"
                  onClick={() => setActiveTopic(topic)}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
          <div className="footer-bottom">
            Smart Grievance Redressal &amp; Complaint Management System &bull; GIET University, Gunupur &bull; B.Tech 8th Semester Project
          </div>
        </div>
      </footer>

      {activeTopic && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-modal-title"
          onClick={() => setActiveTopic(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3 id="footer-modal-title">{activeTopic}</h3>
              <button
                type="button"
                className="mobile-nav-close-btn"
                aria-label="Close dialog"
                onClick={() => setActiveTopic(null)}
              >
                <CloseIcon />
              </button>
            </div>
            <p className="detail-description">{INFO_CONTENT[activeTopic]}</p>
            <div className="action-row">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setActiveTopic(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
