import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const features = [
  {
    title: 'File a complaint',
    body: 'Describe the problem, add the location and a photo, and submit it in under a minute.',
    icon: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M16 13H8" />
        <path d="M16 17H8" />
        <path d="M10 9H8" />
      </>
    ),
  },
  {
    title: 'Routed automatically',
    body: 'The complaint goes straight to the department that handles that category, no waiting.',
    icon: (
      <>
        <circle cx="6" cy="19" r="3" />
        <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
        <circle cx="18" cy="5" r="3" />
      </>
    ),
  },
  {
    title: 'Track the status',
    body: 'Follow every update on a timeline, from submitted to under review to resolved.',
    icon: (
      <>
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </>
    ),
  },
  {
    title: 'Escalations handled',
    body: 'Complaints that sit too long are escalated to the administrator for a push.',
    icon: (
      <>
        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </>
    ),
  },
];

const steps = [
  {
    title: 'Sign in as a citizen',
    body: 'Create an account with your name and email. Officer and admin accounts are made by the administrator.',
  },
  {
    title: 'Submit your complaint',
    body: 'Pick the category, write what happened and where, attach a photo if you have one.',
  },
  {
    title: 'Follow it to resolution',
    body: 'Watch the timeline as the department reviews, works on, and closes your complaint.',
  },
];

const Landing = () => (
  <div className="landing">
    <nav className="navbar">
      <div className="brand">
        <div className="dot"></div>
        Smart Grievance Redressal
      </div>
      <div className="nav-right">
        <Link to="/login" className="nav-item">
          Sign in
        </Link>
        <Link to="/register" className="nav-item" style={{ background: 'rgba(255,255,255,0.2)', fontWeight: 700 }}>
          Create account
        </Link>
      </div>
    </nav>

    <header className="hero">
      <div className="hero-inner">
        <h1>Smart Grievance Redressal</h1>
        <p>
          File a complaint against a government department and follow it until it is resolved.
        </p>
        <div className="hero-actions">
          <Link to="/login" className="btn btn-primary" style={{ padding: '11px 26px', fontSize: 14 }}>
            Sign in
          </Link>
          <Link to="/register" className="btn btn-outline" style={{ padding: '11px 26px', fontSize: 14 }}>
            Create account
          </Link>
        </div>
        <div className="hero-note">
          Officer and admin accounts are created by the administrator.
        </div>
      </div>
    </header>

    <section className="landing-section">
      <div className="landing-inner">
        <h2>What the system does</h2>
        <p className="section-sub">Four things, end to end.</p>
        <div className="feature-grid">
          {features.map((f) => (
            <div key={f.title} className="feature">
              <div className="feature-ico">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {f.icon}
                </svg>
              </div>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="landing-section alt">
      <div className="landing-inner">
        <h2>How it works</h2>
        <p className="section-sub">Three steps from complaint to closure.</p>
        <div className="step-grid">
          {steps.map((s, i) => (
            <div key={s.title} className="step">
              <div className="step-num">{i + 1}</div>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default Landing;
