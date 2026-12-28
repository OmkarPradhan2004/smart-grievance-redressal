import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { ActivityIcon, AlertIcon, FileIcon, RouteIcon } from '../components/Icons';

const FEATURES = [
  {
    title: 'File a complaint',
    body: 'Describe the issue, enter the location, attach a supporting file, and submit online.',
    icon: <FileIcon size={20} />,
  },
  {
    title: 'Routed automatically',
    body: 'Each submission goes directly to the department assigned to that category.',
    icon: <RouteIcon size={20} />,
  },
  {
    title: 'Status timeline',
    body: 'See every status change and officer remark from submission through resolution.',
    icon: <ActivityIcon size={20} />,
  },
  {
    title: 'SLA escalations',
    body: 'Overdue complaints past the department deadline are flagged for administrator review.',
    icon: <AlertIcon size={20} />,
  },
];

const STEPS = [
  {
    title: 'Create a citizen account',
    body: 'Register using your name and email address. Officer and administrator accounts are issued separately.',
  },
  {
    title: 'Submit your complaint',
    body: 'Select the category, explain the problem, add the location, and attach a photo or PDF.',
  },
  {
    title: 'Review department updates',
    body: 'Open any filed complaint to inspect remarks and follow progress until closure.',
  },
];

const Landing = () => (
  <div className="landing">
    <nav className="navbar" aria-label="Public navigation">
      <Link to="/" className="brand">
        <span className="dot" aria-hidden="true" />
        Smart Grievance Redressal
      </Link>
      <div className="nav-right">
        <Link to="/login" className="nav-item">
          Sign in
        </Link>
        <Link to="/register" className="nav-item nav-item-emphasis">
          Create account
        </Link>
      </div>
    </nav>

    <header className="hero">
      <div className="hero-inner">
        <h1>Public Grievance Portal</h1>
        <p>
          Submit civic complaints, get them routed to the concerned municipal department, and check status updates in one place.
        </p>
        <div className="hero-actions">
          <Link to="/login" className="btn btn-primary btn-lg">
            Sign in
          </Link>
          <Link to="/register" className="btn btn-outline btn-lg">
            Create account
          </Link>
        </div>
        <div className="hero-note">
          Officer and administrator accounts are created by the administrator.
        </div>
      </div>
    </header>

    <section className="landing-section">
      <div className="landing-inner">
        <h2>Core functions</h2>
        <p className="section-sub">How complaints move through the portal.</p>
        <div className="feature-grid">
          {FEATURES.map((item) => (
            <div key={item.title} className="feature">
              <div className="feature-ico">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="landing-section alt">
      <div className="landing-inner">
        <h2>Filing process</h2>
        <p className="section-sub">Three steps from submission to closure.</p>
        <div className="step-grid">
          {STEPS.map((step, index) => (
            <div key={step.title} className="step">
              <div className="step-num">{index + 1}</div>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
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
