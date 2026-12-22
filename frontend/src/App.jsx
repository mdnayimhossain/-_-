import { useEffect, useState } from 'react';

const API_BASE = '/api';

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('smuct_user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLoginSuccess = (loggedInUser) => {
    localStorage.setItem('smuct_user', JSON.stringify(loggedInUser));
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('smuct_user');
    setUser(null);
  };

  if (!user) {
    return <AuthPage onLogin={handleLoginSuccess} />;
  }

  return <Dashboard user={user} onLogout={handleLogout} />;
}

function AuthPage({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [role, setRole] = useState('student');
  const [id, setId] = useState('');
  const [pass, setPass] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const submitLogin = async (loginId, loginPass, loginRole) => {
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: loginId, pass: loginPass, role: loginRole }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      onLogin(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (mode === 'login') {
      await submitLogin(id, pass, role);
      return;
    }

    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, id, phone, email, pass, role }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Signup failed');
      setSuccess(data.message);
      setMode('login');
      setName('');
      setPhone('');
      setEmail('');
      setPass('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="brand-header">
          <h1>SMUCT IEMS</h1>
          <p>Shanto-Mariam University of Creative Technology</p>
        </div>

        <div className="tabs">
          <button
            type="button"
            className={`tab-btn ${mode === 'login' ? 'active' : ''}`}
            onClick={() => { setMode('login'); setError(''); setSuccess(''); }}
          >
            Login
          </button>
          <button
            type="button"
            className={`tab-btn ${mode === 'signup' ? 'active' : ''}`}
            onClick={() => { setMode('signup'); setError(''); setSuccess(''); }}
          >
            Sign Up
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <>
              <div className="form-group">
                <label>Full Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="MD. Nayim Hossain" required />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="017XXXXXXXX" required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@smuct.ac.bd" required />
              </div>
            </>
          )}

          <div className="form-group">
            <label>User ID</label>
            <input value={id} onChange={(e) => setId(e.target.value)} placeholder="ST001 / TC001 / SF001" required />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="••••" required />
          </div>

          <div className="form-group">
            <label>Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="staff">Staff / Admin</option>
            </select>
          </div>

          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Login to Portal' : 'Create Account'}
          </button>
        </form>

        <div className="demo-box">
          <p>Quick Demo Login (Password: 1234)</p>
          <div className="demo-grid">
            <button type="button" className="btn btn-outline btn-sm" onClick={() => submitLogin('ST001', '1234', 'student')}>
              Student
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => submitLogin('TC001', '1234', 'teacher')}>
              Teacher
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => submitLogin('SF001', '1234', 'staff')}>
              Staff
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ user, onLogout }) {
  const [data, setData] = useState(null);
  const [tab, setTab] = useState('overview');
  const [menuOpen, setMenuOpen] = useState(false);
  const [noticeText, setNoticeText] = useState('');

  const loadDashboard = async () => {
    const res = await fetch(`${API_BASE}/dashboard/${user.role}`);
    const json = await res.json();
    setData(json);
  };

  useEffect(() => {
    loadDashboard();
  }, [user.role]);

  const publishNotice = async (e) => {
    e.preventDefault();
    if (!noticeText.trim()) return;
    await fetch(`${API_BASE}/notices`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: noticeText }),
    });
    setNoticeText('');
    loadDashboard();
  };

  const updateStudent = async (studentId, marks) => {
    const grade = marks >= 90 ? 'A+' : marks >= 80 ? 'A' : marks >= 75 ? 'B+' : 'B';
    await fetch(`${API_BASE}/students/${studentId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ marks, grade }),
    });
    loadDashboard();
  };

  const navItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'notices', label: 'Notice Board' },
    { id: 'profile', label: 'My Profile' },
  ];

  return (
    <div className="layout">
      <div className={`overlay ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)} />

      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">SMUCT IEMS</div>
        <div className="sidebar-sub">University Portal</div>

        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${tab === item.id ? 'active' : ''}`}
            onClick={() => { setTab(item.id); setMenuOpen(false); }}
          >
            {item.label}
          </button>
        ))}

        <div className="sidebar-footer">
          <button className="btn btn-danger btn-sm" style={{ width: '100%' }} onClick={onLogout}>
            Logout
          </button>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="topbar-left">
            <button className="menu-btn" onClick={() => setMenuOpen(true)} aria-label="Menu">
              ☰
            </button>
            <strong>{navItems.find((n) => n.id === tab)?.label}</strong>
          </div>
          <div className="user-pill">
            <span>{user.name}</span>
            <span className="role-badge">{user.role}</span>
          </div>
        </header>

        <main className="content">
          {!data ? (
            <div className="card">Loading dashboard...</div>
          ) : (
            <>
              {tab === 'overview' && user.role === 'student' && (
                <>
                  <div className="stats-grid">
                    <div className="card">
                      <div className="stat-label">Attendance</div>
                      <div className="stat-value">{data.attendance}</div>
                    </div>
                    <div className="card">
                      <div className="stat-label">Current CGPA</div>
                      <div className="stat-value">{data.cgpa}</div>
                    </div>
                    <div className="card">
                      <div className="stat-label">Enrolled Courses</div>
                      <div className="stat-value">{data.courses.length}</div>
                    </div>
                  </div>

                  <div className="card">
                    <h2>Course Marks</h2>
                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>Course</th>
                            <th>Marks</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {Object.entries(data.marks).map(([course, mark]) => (
                            <tr key={course}>
                              <td>{course}</td>
                              <td>{mark}</td>
                              <td>{mark >= 80 ? 'Excellent' : 'Good'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="card">
                    <h2>Routine & Exams</h2>
                    <div className="list-item"><strong>Routine:</strong> {data.routine}</div>
                    <div className="list-item"><strong>Exams:</strong> {data.exams}</div>
                  </div>
                </>
              )}

              {tab === 'overview' && user.role === 'teacher' && (
                <>
                  <div className="stats-grid">
                    <div className="card">
                      <div className="stat-label">Assigned Classes</div>
                      <div className="stat-value">{data.classes.length}</div>
                    </div>
                    <div className="card">
                      <div className="stat-label">Total Students</div>
                      <div className="stat-value">{data.students.length}</div>
                    </div>
                  </div>

                  <div className="card">
                    <h2>Student Performance</h2>
                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Attendance</th>
                            <th>Marks</th>
                            <th>Grade</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {data.students.map((st) => (
                            <tr key={st.id}>
                              <td>{st.id}</td>
                              <td>{st.name}</td>
                              <td>{st.attendance}</td>
                              <td>{st.marks}</td>
                              <td>{st.grade}</td>
                              <td>
                                <button
                                  className="btn btn-outline btn-sm"
                                  onClick={() => updateStudent(st.id, Number(st.marks) + 1)}
                                >
                                  +1 Mark
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}

              {tab === 'overview' && user.role === 'staff' && (
                <>
                  <div className="stats-grid">
                    <div className="card">
                      <div className="stat-label">Total Users</div>
                      <div className="stat-value">{data.totalUsers}</div>
                    </div>
                    <div className="card">
                      <div className="stat-label">Students</div>
                      <div className="stat-value">{data.students}</div>
                    </div>
                    <div className="card">
                      <div className="stat-label">Teachers</div>
                      <div className="stat-value">{data.teachers}</div>
                    </div>
                    <div className="card">
                      <div className="stat-label">Staff</div>
                      <div className="stat-value">{data.staff}</div>
                    </div>
                  </div>

                  <div className="card">
                    <h2>Recent Activities</h2>
                    {data.recentActivities.map((act, i) => (
                      <div className="list-item" key={i}>{act}</div>
                    ))}
                  </div>
                </>
              )}

              {tab === 'notices' && (
                <div className="card">
                  <h2>University Notice Board</h2>
                  {(user.role === 'teacher' || user.role === 'staff') && (
                    <form className="notice-form" onSubmit={publishNotice}>
                      <input
                        value={noticeText}
                        onChange={(e) => setNoticeText(e.target.value)}
                        placeholder="Write a new notice..."
                      />
                      <button className="btn btn-primary" style={{ width: 'auto' }} type="submit">
                        Publish
                      </button>
                    </form>
                  )}
                  {data.notices.map((n, i) => (
                    <div className="list-item" key={i}>{n}</div>
                  ))}
                </div>
              )}

              {tab === 'profile' && (
                <div className="card">
                  <h2>User Profile</h2>
                  <div className="list-item"><strong>Name:</strong> {user.name}</div>
                  <div className="list-item"><strong>ID:</strong> {user.id}</div>
                  <div className="list-item"><strong>Role:</strong> {user.role}</div>
                  <div className="list-item"><strong>Email:</strong> {user.email}</div>
                  <div className="list-item"><strong>Phone:</strong> {user.phone}</div>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
