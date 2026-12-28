import { useState } from 'react';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { CloseIcon, PlusIcon } from '../components/Icons';

const AdminDepartments = () => {
  const { departments, categories, getDepartmentById, saveDepartment, saveCategory } = useData();
  const { showToast } = useToast();

  const [deptModal, setDeptModal] = useState(null);
  const [deptForm, setDeptForm] = useState({ name: '', slaDays: '7' });
  const [deptError, setDeptError] = useState(null);

  const [catModal, setCatModal] = useState(null);
  const [catForm, setCatForm] = useState({ name: '', departmentId: '' });
  const [catError, setCatError] = useState(null);

  const openDeptModal = (dept = null) => {
    setDeptModal(dept || { id: null });
    setDeptForm({
      name: dept?.name || '',
      slaDays: String(dept?.slaDays ?? 7),
    });
    setDeptError(null);
  };

  const openCatModal = (cat = null) => {
    setCatModal(cat || { id: null });
    setCatForm({
      name: cat?.name || '',
      departmentId: String(cat?.departmentId ?? departments[0]?.id ?? ''),
    });
    setCatError(null);
  };

  const handleDeptSubmit = (e) => {
    e.preventDefault();
    if (!deptForm.name.trim()) {
      setDeptError('Department name is required.');
      return;
    }
    const sla = Number(deptForm.slaDays);
    if (!Number.isFinite(sla) || sla < 1) {
      setDeptError('SLA days must be at least 1.');
      return;
    }
    const res = saveDepartment({ id: deptModal.id, name: deptForm.name, slaDays: sla });
    if (res.error) {
      setDeptError(res.error);
      return;
    }
    showToast(deptModal.id ? 'Department updated.' : 'Department added.', 'success');
    setDeptModal(null);
  };

  const handleCatSubmit = (e) => {
    e.preventDefault();
    if (!catForm.name.trim()) {
      setCatError('Category name is required.');
      return;
    }
    if (!catForm.departmentId) {
      setCatError('Choose a department.');
      return;
    }
    const res = saveCategory({
      id: catModal.id,
      name: catForm.name,
      departmentId: catForm.departmentId,
    });
    if (res.error) {
      setCatError(res.error);
      return;
    }
    showToast(catModal.id ? 'Category updated.' : 'Category added.', 'success');
    setCatModal(null);
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Departments and Categories</h1>
          <p className="page-subtitle">Category-to-department mapping powers automatic complaint routing</p>
        </div>
      </div>

      <div className="admin-cols">
        <section>
          <div className="sec-head">
            <div className="sec-head-title">
              <h2>Departments</h2>
              <span className="tag">{departments.length}</span>
            </div>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => openDeptModal()}>
              <PlusIcon size={14} />
              Add department
            </button>
          </div>
          <div className="table-wrap">
            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Department</th>
                    <th>SLA</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {departments.map((dept) => (
                    <tr key={dept.id}>
                      <td><strong>{dept.name}</strong></td>
                      <td>{dept.slaDays} days</td>
                      <td>
                        <button type="button" className="link" onClick={() => openDeptModal(dept)}>
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section>
          <div className="sec-head">
            <div className="sec-head-title">
              <h2>Categories</h2>
              <span className="tag">{categories.length}</span>
            </div>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => openCatModal()}>
              <PlusIcon size={14} />
              Add category
            </button>
          </div>
          <div className="table-wrap">
            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Assigned department</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((cat) => (
                    <tr key={cat.id}>
                      <td><strong>{cat.name}</strong></td>
                      <td>{getDepartmentById(cat.departmentId)?.name || 'Unassigned'}</td>
                      <td>
                        <button type="button" className="link" onClick={() => openCatModal(cat)}>
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="table-note">
            New categories appear immediately on the citizen filing form.
          </p>
        </section>
      </div>

      {deptModal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dept-modal-title"
          onClick={() => setDeptModal(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3 id="dept-modal-title">{deptModal.id ? 'Edit department' : 'Add department'}</h3>
              <button
                type="button"
                className="mobile-nav-close-btn"
                aria-label="Close dialog"
                onClick={() => setDeptModal(null)}
              >
                <CloseIcon />
              </button>
            </div>
            <form onSubmit={handleDeptSubmit} noValidate>
              <div className="form-row">
                <label htmlFor="dept-name">Department name <span className="req">*</span></label>
                <input
                  id="dept-name"
                  type="text"
                  className="form-control"
                  placeholder="e.g. Drainage"
                  value={deptForm.name}
                  onChange={(e) => setDeptForm({ ...deptForm, name: e.target.value })}
                />
              </div>
              <div className="form-row">
                <label htmlFor="dept-sla">SLA deadline (days) <span className="req">*</span></label>
                <input
                  id="dept-sla"
                  type="number"
                  min="1"
                  className="form-control"
                  value={deptForm.slaDays}
                  onChange={(e) => setDeptForm({ ...deptForm, slaDays: e.target.value })}
                />
                {deptError && <div className="error">{deptError}</div>}
              </div>
              <div className="action-row">
                <button type="submit" className="btn btn-primary btn-sm">
                  Save
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setDeptModal(null)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {catModal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cat-modal-title"
          onClick={() => setCatModal(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3 id="cat-modal-title">{catModal.id ? 'Edit category' : 'Add category'}</h3>
              <button
                type="button"
                className="mobile-nav-close-btn"
                aria-label="Close dialog"
                onClick={() => setCatModal(null)}
              >
                <CloseIcon />
              </button>
            </div>
            <form onSubmit={handleCatSubmit} noValidate>
              <div className="form-row">
                <label htmlFor="cat-name">Category name <span className="req">*</span></label>
                <input
                  id="cat-name"
                  type="text"
                  className="form-control"
                  placeholder="e.g. Broken footpath"
                  value={catForm.name}
                  onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                />
              </div>
              <div className="form-row">
                <label htmlFor="cat-dept">Assigned department <span className="req">*</span></label>
                <div className="select-wrap">
                  <select
                    id="cat-dept"
                    className="form-control"
                    value={catForm.departmentId}
                    onChange={(e) => setCatForm({ ...catForm, departmentId: e.target.value })}
                  >
                    {departments.map((dept) => (
                      <option key={dept.id} value={String(dept.id)}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                </div>
                {catError && <div className="error">{catError}</div>}
              </div>
              <div className="action-row">
                <button type="submit" className="btn btn-primary btn-sm">
                  Save
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setCatModal(null)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDepartments;
