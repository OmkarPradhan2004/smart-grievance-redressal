import { Link } from 'react-router-dom';

const Landing = () => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '320px',
    }}
  >
    <div style={{ maxWidth: '520px', textAlign: 'center' }}>
      <div
        style={{
          fontSize: '20px',
          fontWeight: 800,
          color: '#1B4D89',
          marginBottom: '6px',
        }}
      >
        Smart Grievance Redressal
      </div>
      <div
        style={{
          fontSize: '13px',
          color: '#6B7280',
          marginBottom: '18px',
        }}
      >
        File a complaint against a government department and track its status.
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
        <Link to="/login" className="btn btn-primary">
          Sign In
        </Link>
        <Link to="/register" className="btn btn-outline">
          Register
        </Link>
      </div>
    </div>
  </div>
);

export default Landing;
