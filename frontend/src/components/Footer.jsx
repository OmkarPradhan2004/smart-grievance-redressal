import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      <div className="footer-top">
        <div className="footer-brand">
          <div style={{
            width: 7, height: 7, borderRadius: '50%', background: '#fff',
            boxShadow: '0 0 0 3px rgba(255,255,255,0.35)',
          }}></div>
          Smart Grievance Redressal
        </div>
        <div className="footer-links">
          <Link to="#" className="footer-link">About</Link>
          <Link to="#" className="footer-link">Contact</Link>
          <Link to="#" className="footer-link">Help</Link>
          <Link to="#" className="footer-link">Terms</Link>
          <Link to="#" className="footer-link">Privacy</Link>
        </div>
      </div>
      <div className="footer-bottom">
        Smart Grievance Redressal &amp; Complaint Management System &bull; GIET University, Gunupur &bull; B.Tech 8th Semester Project
      </div>
    </div>
  </footer>
);

export default Footer;
