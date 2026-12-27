
import { useEffect, useMemo, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api/applications";

const STATUSES = [
  "Applied",
  "Assessment",
  "Interview",
  "Selected",
  "Rejected",
];

const JOB_TYPES = ["Internship", "Full-time", "Part-time"];

const emptyForm = {
  company: "",
  role: "",
  location: "",
  jobType: "Internship",
  applicationDate: new Date().toISOString().slice(0, 10),
  status: "Applied",
  jobLink: "",
  notes: "",
};

function formatDate(date) {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function App() {
  const [applications, setApplications] = useState([]);
  const [page, setPage] = useState("dashboard");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [detailApp, setDetailApp] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);
  const [currentUser, setCurrentUser] = useState(() => {
    return JSON.parse(localStorage.getItem("applymateUser") || "null");
  });

  const [authMode, setAuthMode] = useState("login");
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authError, setAuthError] = useState("");

  function notify(message, type = "success") {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 3000);
  }

  function handleAuthSubmit(event) {
    event.preventDefault();
    setAuthError("");

    const email = authEmail.trim().toLowerCase();
    const password = authPassword;

    if (!email || !password) {
      setAuthError("Please enter your email and password.");
      return;
    }

    const users = JSON.parse(
      localStorage.getItem("applymateUsers") || "[]"
    );

    if (authMode === "register") {
      if (!authName.trim()) {
        setAuthError("Please enter your name.");
        return;
      }

      if (password.length < 6) {
        setAuthError("Password must contain at least 6 characters.");
        return;
      }

      if (users.some(user => user.email === email)) {
        setAuthError("An account with this email already exists.");
        return;
      }

      const newUser = {
        name: authName.trim(),
        email,
        password
      };

      localStorage.setItem(
        "applymateUsers",
        JSON.stringify([...users, newUser])
      );

      const session = { name: newUser.name, email: newUser.email };
      localStorage.setItem("applymateUser", JSON.stringify(session));
      setCurrentUser(session);
    } else {
      const user = users.find(
        user => user.email === email && user.password === password
      );

      if (!user) {
        setAuthError("Invalid email or password.");
        return;
      }

      const session = { name: user.name, email: user.email };
      localStorage.setItem("applymateUser", JSON.stringify(session));
      setCurrentUser(session);
    }

    setAuthName("");
    setAuthEmail("");
    setAuthPassword("");
  }

  function handleLogout() {
    localStorage.removeItem("applymateUser");
    setCurrentUser(null);
    setPage("dashboard");
  }

  async function loadApplications() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API);
      if (!response.ok) throw new Error("Could not load applications.");

      const data = await response.json();
      setApplications(data);
    } catch (err) {
      setError(err.message || "Unable to connect to the backend.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadApplications();
  }, []);

  const stats = useMemo(() => ({
    total: applications.length,
    applied: applications.filter(a => a.status === "Applied").length,
    interviews: applications.filter(a => a.status === "Interview").length,
    selected: applications.filter(a => a.status === "Selected").length,
  }), [applications]);

  const filteredApplications = useMemo(() => {
    const result = applications.filter(app => {
      const searchText =
        `${app.company} ${app.role} ${app.location || ""}`.toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "All" || app.status === statusFilter;
      const matchesType =
        typeFilter === "All" || app.jobType === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });

    return result.sort((a, b) => {
      const dateA = Date.parse(a.applicationDate || a.createdAt || "") || 0;
      const dateB = Date.parse(b.applicationDate || b.createdAt || "") || 0;

      if (dateA === dateB) return 0;

      return sortOrder === "newest"
        ? dateB - dateA
        : dateA - dateB;
  });
  }, [applications, search, statusFilter, typeFilter, sortOrder]);

  const recentApplications = useMemo(() => {
    return [...applications]
      .sort((a, b) =>
        new Date(b.applicationDate || 0) -
        new Date(a.applicationDate || 0)
      )
      .slice(0, 5);
  }, [applications]);

  function openAddForm() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  }

  function openEditForm(app) {
    setForm({
      company: app.company || "",
      role: app.role || "",
      location: app.location || "",
      jobType: app.jobType || "Internship",
      applicationDate: app.applicationDate
        ? new Date(app.applicationDate).toISOString().slice(0, 10)
        : "",
      status: app.status || "Applied",
      jobLink: app.jobLink || "",
      notes: app.notes || "",
    });
    setEditingId(app._id);
    setDetailApp(null);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const url = editingId ? `${API}/${editingId}` : API;
      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = response.status === 204 ? null : await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "Could not save application.");
      }

      closeForm();
      await loadApplications();
      notify(editingId ? "Application updated." : "Application added.");
    } catch (err) {
      setError(err.message || "Something went wrong.");
      notify(err.message || "Could not save application.", "error");
    } finally {
      setSaving(false);
    }
  }

  async function deleteApplication(id) {
    if (!window.confirm("Are you sure you want to delete this application?")) {
      return;
    }

    try {
      const response = await fetch(`${API}/${id}`, { method: "DELETE" });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Could not delete application.");
      }

      setDetailApp(null);
      await loadApplications();
      notify("Application deleted.");
    } catch (err) {
      setError(err.message);
      notify(err.message, "error");
    }
  }

  async function updateStatus(id, status) {
    try {
      const response = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not update status.");
      }

      await loadApplications();
      notify("Status updated.");
    } catch (err) {
      setError(err.message);
      notify(err.message, "error");
    }
  }

  function resetFilters() {
    setSearch("");
    setStatusFilter("All");
    setTypeFilter("All");
    setSortOrder("newest");
  }

  function renderTable(data) {
    if (loading) {
      return <div className="empty-state">Loading applications...</div>;
    }

    if (data.length === 0) {
      return (
        <div className="empty-state">
          <div className="empty-icon">▤</div>
          <h3>{applications.length === 0
            ? "No applications yet"
            : "No matching applications"}</h3>
          <p>{applications.length === 0
            ? "Start tracking your job and internship applications."
            : "Try changing your search or filters."}</p>
          {applications.length === 0 && (
            <button className="primary-btn" onClick={openAddForm}>
              + Add your first application
            </button>
          )}
        </div>
      );
    }

    return (
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>COMPANY & ROLE</th>
              <th>JOB TYPE</th>
              <th>APPLIED ON</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {data.map(app => (
              <tr key={app._id}>
                <td>
                  <div className="company-cell">
                    <div className="company-avatar">
                      {(app.company || "?").charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <strong>{app.company}</strong>
                      <small>{app.role}</small>
                      {app.location && <small>{app.location}</small>}
                    </div>
                  </div>
                </td>
                <td>{app.jobType || "—"}</td>
                <td>{formatDate(app.applicationDate)}</td>
                <td>
                  <select
                    className={`status-select status-${(app.status || "Applied").toLowerCase()}`}
                    value={app.status || "Applied"}
                    onChange={e => updateStatus(app._id, e.target.value)}
                  >
                    {STATUSES.map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </td>
                <td>
                  <div className="actions">
                    <button className="action-btn"
                      onClick={() => setDetailApp(app)} title="View details">
                      ◉
                    </button>
                    <button className="action-btn"
                      onClick={() => openEditForm(app)} title="Edit">
                      ✎
                    </button>
                    <button className="action-btn delete-btn"
                      onClick={() => deleteApplication(app._id)} title="Delete">
                      ×
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (!currentUser) {
    return (
     <div className="auth-page">
        <div className="auth-card">
          <div className="auth-logo">A</div>

          <h1>ApplyMate</h1>
          <p className="auth-subtitle">
            Your journey, one application at a time.
          </p>

          <h2>
            {authMode === "login" ? "Welcome back!" : "Create your account"}
          </h2>

          <p className="auth-description">
            {authMode === "login"
              ? "Sign in to access your application tracker."
              : "Create an account to get started."}
          </p>

          <form onSubmit={handleAuthSubmit}>
            {authMode === "register" && (
              <label>
                Full name
                <input
                  value={authName}
                  onChange={e => setAuthName(e.target.value)}
                  placeholder="Your name"
                  required
                />
              </label>
            )}

            <label>
              Email address
              <input
                type="email"
                value={authEmail}
                onChange={e => setAuthEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                value={authPassword}
                onChange={e => setAuthPassword(e.target.value)}
                placeholder="At least 6 characters"
                required
              />
            </label>

            {authError && (
              <p className="auth-error">{authError}</p>
            )}

            <button type="submit" className="primary-btn auth-submit">
              {authMode === "login" ? "Sign in" : "Create account"}
            </button>
          </form>

          <p className="auth-switch">
            {authMode === "login"
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              type="button"
              onClick={() => {
                setAuthMode(authMode === "login" ? "register" : "login");
                setAuthError("");
              }}
            >
              {authMode === "login" ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
      <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">A</div>
          <span>ApplyMate</span>
        </div>

        <div className="side-label">WORKSPACE</div>

        <button
          className={`side-link ${page === "dashboard" ? "active" : ""}`}
          onClick={() => setPage("dashboard")}
        >
          <span>▦</span> Dashboard
        </button>

        <button
          className={`side-link ${page === "applications" ? "active" : ""}`}
          onClick={() => setPage("applications")}
        >
          <span>▤</span> Applications
          <span className="nav-count">{applications.length}</span>
        </button>

        <div className="sidebar-bottom">
          <div className="profile-avatar">
            {currentUser.name.charAt(0).toUpperCase()}
          </div>

          <div className="profile-info">
            <strong>{currentUser.name}</strong>
            <small>{currentUser.email}</small>
            <button className="logout-btn" onClick={handleLogout}>
              Log out
            </button>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <div className="breadcrumb">
              Workspace / {page === "dashboard" ? "Dashboard" : "Applications"}
            </div>
            <h1>{page === "dashboard" ? "Dashboard" : "Applications"}</h1>
            <p className="subtitle">
              {page === "dashboard"
                ? "Keep track of your career journey."
                : "Manage all your job and internship applications."}
            </p>
          </div>

          <button className="primary-btn" onClick={openAddForm}>
            + Add application
          </button>
        </header>

        {error && (
          <div className="alert error-alert">
            {error}
            <button onClick={() => setError("")}>×</button>
          </div>
        )}

        {page === "dashboard" && (
          <>
            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-heading">
                  <span>Total applications</span>
                  <span className="stat-icon purple">▤</span>
                </div>
                <strong>{stats.total}</strong>
                <small>All tracked opportunities</small>
              </div>

              <div className="stat-card">
                <div className="stat-heading">
                  <span>Applied</span>
                  <span className="stat-icon blue">↗</span>
                </div>
                <strong>{stats.applied}</strong>
                <small>Applications submitted</small>
              </div>

              <div className="stat-card">
                <div className="stat-heading">
                  <span>Interviews</span>
                  <span className="stat-icon orange">◎</span>
                </div>
                <strong>{stats.interviews}</strong>
                <small>Interview opportunities</small>
              </div>

              <div className="stat-card">
                <div className="stat-heading">
                  <span>Selected</span>
                  <span className="stat-icon green">✓</span>
                </div>
                <strong>{stats.selected}</strong>
                <small>Successful applications</small>
              </div>
            </section>

            <section className="dashboard-lower">
              <div className="panel recent-panel">
                <div className="section-heading">
                  <div>
                    <h2>Recent applications</h2>
                    <p>Your latest tracked opportunities.</p>
                  </div>
                  <button className="text-btn"
                    onClick={() => setPage("applications")}>
                    View all →
                  </button>
                </div>

                {renderTable(recentApplications)}
              </div>

              <div className="panel overview-panel">
                <h2>Application overview</h2>
                <p>Current progress across your applications.</p>
                {STATUSES.map(status => {
                  const count = applications.filter(
                    a => a.status === status
                  ).length;
                  const percentage = stats.total
                    ? (count / stats.total) * 100
                    : 0;

                  return (
                    <div className="progress-item" key={status}>
                      <div className="progress-label">
                        <span>{status}</span>
                        <strong>{count}</strong>
                      </div>
                      <div className="progress-track">
                        <div
                          className={`progress-fill progress-${status.toLowerCase()}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {page === "applications" && (
          <section className="panel applications-panel">
            <div className="section-heading">
              <div>
                <h2>All applications</h2>
                <p>Search, filter and manage your opportunities.</p>
              </div>
              <span className="count-pill">
                {filteredApplications.length} results
              </span>
            </div>

            <div className="toolbar">
              <input
                className="search-input"
                type="search"
                placeholder="Search company, role or location..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

              <select value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}>
                <option value="All">All statuses</option>
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>

              <select value={typeFilter}
                onChange={e => setTypeFilter(e.target.value)}>
                <option value="All">All job types</option>
                {JOB_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>

              <select value={sortOrder}
                onChange={e => setSortOrder(e.target.value)}>
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </select>

              <button className="secondary-btn" onClick={resetFilters}>
                Reset
              </button>
            </div>

            {renderTable(filteredApplications)}
          </section>
        )}

        <footer className="footer">
          ApplyMate <span>·</span> Your journey, one application at a time.
        </footer>
      </main>

      {toast && (
        <div className={`toast ${toast.type}`}>
          <span>{toast.type === "success" ? "✓" : "!"}</span>
          {toast.message}
        </div>
      )}

      {showForm && (
        <div className="modal-backdrop" onMouseDown={e => {
          if (e.target === e.currentTarget) closeForm();
        }}>
          <div className="modal">
            <div className="modal-heading">
              <div>
                <h2>{editingId ? "Edit application" : "Add application"}</h2>
                <p>Enter the details of your opportunity.</p>
              </div>
              <button className="close-btn" onClick={closeForm}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <label>
                  Company *
                  <input name="company" value={form.company}
                    onChange={handleChange} required placeholder="e.g. Google" />
                </label>

                <label>
                  Role *
                  <input name="role" value={form.role}
                    onChange={handleChange} required placeholder="e.g. SDE Intern" />
                </label>

                <label>
                  Location
                  <input name="location" value={form.location}
                    onChange={handleChange} placeholder="e.g. Hyderabad / Remote" />
                </label>

                <label>
                  Job type
                  <select name="jobType" value={form.jobType} onChange={handleChange}>
                    {JOB_TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </label>

                <label>
                  Application date
                  <input type="date" name="applicationDate"
                    value={form.applicationDate} onChange={handleChange} />
                </label>

                <label>
                  Status
                  <select name="status" value={form.status} onChange={handleChange}>
                    {STATUSES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </label>

                <label className="full-width">
                  Job link
                  <input type="url" name="jobLink" value={form.jobLink}
                    onChange={handleChange} placeholder="https://..." />
                </label>

                <label className="full-width">
                  Notes
                  <textarea name="notes" value={form.notes}
                    onChange={handleChange} rows="3"
                    placeholder="Add reminders or notes..." />
                </label>
              </div>

              <div className="modal-actions">
                <button type="button" className="secondary-btn" onClick={closeForm}>
                  Cancel
                </button>
                <button type="submit" className="primary-btn" disabled={saving}>
                  {saving ? "Saving..." : editingId ? "Save changes" : "Add application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {detailApp && (
        <div className="modal-backdrop" onMouseDown={e => {
          if (e.target === e.currentTarget) setDetailApp(null);
        }}>
          <div className="modal detail-modal">
            <div className="modal-heading">
              <div>
                <span className="detail-eyebrow">APPLICATION DETAILS</span>
                <h2>{detailApp.company}</h2>
                <p>{detailApp.role}</p>
              </div>
              <button className="close-btn"
                onClick={() => setDetailApp(null)}>×</button>
            </div>

            <div className="detail-grid">
              <div><small>Location</small><strong>{detailApp.location || "Not specified"}</strong></div>
              <div><small>Job type</small><strong>{detailApp.jobType || "Not specified"}</strong></div>
              <div><small>Application date</small><strong>{formatDate(detailApp.applicationDate)}</strong></div>
              <div><small>Status</small><strong>{detailApp.status}</strong></div>
            </div>

            {detailApp.jobLink && (
              <p className="detail-link">
                <a href={detailApp.jobLink} target="_blank" rel="noreferrer">
                  Open job posting ↗
                </a>
              </p>
            )}

            <div className="notes-box">
              <small>NOTES</small>
              <p>{detailApp.notes || "No notes added."}</p>
            </div>

            <div className="modal-actions">
              <button className="secondary-btn"
                onClick={() => openEditForm(detailApp)}>
                Edit application
              </button>
              <button className="primary-btn"
                onClick={() => deleteApplication(detailApp._id)}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
