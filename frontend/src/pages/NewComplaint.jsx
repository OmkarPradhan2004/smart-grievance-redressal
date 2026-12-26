import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FileUpload from '../components/FileUpload';

const CATEGORIES = [
  'Water Leakage - Water Supply',
  'Pothole - Roads & Infrastructure',
  'Power Outage - Electricity',
  'Garbage Not Collected - Sanitation',
  'Street Light Not Working - Street Lighting',
];

const NewComplaint = () => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: CATEGORIES[0],
    location: '',
    file: null,
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.location) {
      alert('Please fill in all required fields.');
      return;
    }
    navigate('/citizen/dashboard');
  };

  return (
    <div className="page wide">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>Register a complaint</h3>
        <span style={{
          fontSize: 10, padding: '2px 8px', borderRadius: 10, background: 'var(--border)', color: 'var(--muted)',
        }}>
          Form
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5, color: 'var(--text)' }}>
            Title <span style={{ color: 'var(--danger)', marginLeft: 1 }}>*</span>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="e.g. pothole near bus stop"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5, color: 'var(--text)' }}>
            Description <span style={{ color: 'var(--danger)', marginLeft: 1 }}>*</span>
          </label>
          <textarea
            className="form-control"
            rows={4}
            placeholder="What happened and where?"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
          <div style={{ flex: 1 }}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5, color: 'var(--text)' }}>
                Category <span style={{ color: 'var(--danger)', marginLeft: 1 }}>*</span>
              </label>
              <div style={{ position: 'relative' }}>
                <select
                  className="form-control"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 3 }}>
                Department is assigned automatically from the category.
              </div>
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5, color: 'var(--text)' }}>
                Location <span style={{ color: 'var(--danger)', marginLeft: 1 }}>*</span>
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Sector 4, Main Road"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5, color: 'var(--text)' }}>
            Upload documents <span style={{ color: 'var(--danger)', marginLeft: 1 }}>*</span>
          </label>
          <FileUpload onFileSelect={(f) => setForm({ ...form, file: f })} />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 11 }}>
          Submit complaint
        </button>
      </form>

      <div style={{ marginTop: 12, fontSize: 11, color: 'var(--muted)' }}>
        The department is assigned automatically based on the category you select.
      </div>
    </div>
  );
};

export default NewComplaint;
