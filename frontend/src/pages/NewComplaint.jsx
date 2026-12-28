import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import FileUpload from '../components/FileUpload';
import { ArrowLeftIcon } from '../components/Icons';

const NewComplaint = () => {
  const { user } = useAuth();
  const { categories, getDepartmentById, createComplaint } = useData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    description: '',
    categoryId: categories[0]?.id ? String(categories[0].id) : '',
    location: '',
    file: null,
  });
  const [errors, setErrors] = useState({});

  const selectedCategory = categories.find((c) => String(c.id) === String(form.categoryId));
  const assignedDepartment = selectedCategory ? getDepartmentById(selectedCategory.departmentId) : null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!form.title.trim()) nextErrors.title = 'Enter a short title for the complaint.';
    if (!form.description.trim()) nextErrors.description = 'Describe what happened.';
    if (!form.categoryId) nextErrors.categoryId = 'Select a category.';
    if (!form.location.trim()) nextErrors.location = 'Enter the location or landmark.';
    if (!form.file) nextErrors.file = 'Attach one supporting PDF, JPG, or PNG file.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const { complaint, department } = createComplaint({
      title: form.title,
      description: form.description,
      categoryId: form.categoryId,
      location: form.location,
      file: form.file,
      citizen: user,
    });

    showToast(
      `Complaint #${complaint.id} filed and routed to ${department?.name || 'the department'}.`,
      'success',
    );
    navigate(`/citizen/complaints/${complaint.id}`);
  };

  return (
    <div className="page wide">
      <div className="page-header">
        <div>
          <h1 className="page-title">New Complaint Form</h1>
          <p className="page-subtitle">Department assignment happens automatically from the selected category.</p>
        </div>
        <Link to="/citizen/dashboard" className="btn btn-ghost btn-sm">
          <ArrowLeftIcon />
          Back
        </Link>
      </div>

      <div className="panel">
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <label htmlFor="complaint-title">
              Title <span className="req">*</span>
            </label>
            <input
              id="complaint-title"
              type="text"
              className="form-control"
              placeholder="e.g. Pothole near bus stop"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            {errors.title && <div className="error">{errors.title}</div>}
          </div>

          <div className="form-row">
            <label htmlFor="complaint-description">
              Description <span className="req">*</span>
            </label>
            <textarea
              id="complaint-description"
              className="form-control"
              rows={4}
              placeholder="Describe the issue and how long it has been occurring"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            {errors.description && <div className="error">{errors.description}</div>}
          </div>

          <div className="form-grid">
            <div className="form-row">
              <label htmlFor="complaint-category">
                Category <span className="req">*</span>
              </label>
              <div className="select-wrap">
                <select
                  id="complaint-category"
                  className="form-control"
                  value={form.categoryId}
                  onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                >
                  {categories.map((cat) => {
                    const dept = getDepartmentById(cat.departmentId);
                    return (
                      <option key={cat.id} value={cat.id}>
                        {cat.name} ({dept?.shortName || 'Unassigned'})
                      </option>
                    );
                  })}
                </select>
              </div>
              {assignedDepartment && (
                <div className="hint">
                  Routes to: <strong>{assignedDepartment.name}</strong> (SLA: {assignedDepartment.slaDays} days)
                </div>
              )}
              {errors.categoryId && <div className="error">{errors.categoryId}</div>}
            </div>

            <div className="form-row">
              <label htmlFor="complaint-location">
                Location <span className="req">*</span>
              </label>
              <input
                id="complaint-location"
                type="text"
                className="form-control"
                placeholder="e.g. Sector 4, Main Road"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
              {errors.location && <div className="error">{errors.location}</div>}
            </div>
          </div>

          <div className="form-row">
            <label>
              Upload documents <span className="req">*</span>
            </label>
            <FileUpload
              file={form.file}
              error={errors.file}
              onFileSelect={(selected) => {
                setForm((prev) => ({ ...prev, file: selected }));
                if (selected) setErrors((prev) => ({ ...prev, file: null }));
              }}
            />
          </div>

          <div className="action-row">
            <button type="submit" className="btn btn-primary btn-lg">
              Submit complaint
            </button>
            <Link to="/citizen/dashboard" className="btn btn-ghost">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewComplaint;
