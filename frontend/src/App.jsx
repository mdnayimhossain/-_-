import { useEffect, useState } from 'react';

const API_BASE = '/api';

const ACTION_CARDS = [
  { title: 'Check Due & Payments', desc: 'View your due, payment history and statements', btn: 'View Now →', color: '#16a34a' },
  { title: 'bKash Online Payment', desc: 'Pay securely using your bKash account', btn: 'Pay Now →', color: '#db2777', popular: true },
  { title: 'Online Registration', desc: 'Register for courses online', btn: 'Apply Online →', color: '#10b981' },
  { title: 'Admit Card', desc: 'Download your admit card for exams', btn: 'Download →', color: '#f59e0b' },
  { title: 'Semester Result', desc: 'View your semester exam results', btn: 'View Result →', color: '#8b5cf6' },
  { title: 'Registered Courses', desc: 'View your registered courses and details', btn: 'View Courses →', color: '#2563eb' },
  { title: 'Faculty Evaluation', desc: 'Click to Faculty Evaluation', btn: 'View →', color: '#0284c7' },
  { title: 'Supplementary Apply', desc: 'Apply for Supplementary examinations', btn: 'Apply →', color: '#4f46e5' },
  { title: 'Supplementary Admit Card', desc: 'Supplementary examinations admit card', btn: 'View →', color: '#3b82f6' },
  { title: 'Supplementary Result', desc: 'View Supplementary exam results', btn: 'View Result →', color: '#e11d48' },
  { title: 'Course Complete Report', desc: 'View your semester-wise course report', btn: 'View Report →', color: '#0d9488' },
];

const SAMPLE_COURSES = [
  { code: 'CSE-3101', title: 'Web (Back End) Development Project [B]', teacher: '1. MD. Nayim Hossain', routine: 'Thu 8:55 AM - 9:50 AM | 1301 High Computing Lab', color: '#2563eb', attendance: '94% (16/17 classes)', material: 'Lecture 1-8 Slides & REST API Guide.pdf', notice: 'Project defense next Thursday at 9:00 AM.' },
  { code: 'CSE-3103', title: 'Formal Languages and Compilers [B]', teacher: '1. Prof. Rahman', routine: 'Wed 11:30 AM - 12:50 PM | 3102 Classroom', color: '#db2777', attendance: '90% (18/20 classes)', material: 'CFG & NFA Notes.pdf', notice: 'Quiz 2 on Wednesday.' },
  { code: 'CSE-3104', title: 'Formal Languages and Compilers Sessional [B]', teacher: '1. Prof. Rahman', routine: 'Sun 2:30 PM - 3:50 PM | 1305 Computer Lab', color: '#f59e0b', attendance: '95% (19/20 classes)', material: 'Flex & Bison Lab Manual.pdf', notice: 'Submit Lab Report 4.' },
  { code: 'CSE-3105', title: 'Microprocessor & Assembly Language [B]', teacher: '1. Farhana Rahman', routine: 'Sun 11:30 AM - 12:50 PM | 3104 Classroom', color: '#7c3aed', attendance: '88% (15/17 classes)', material: '8086 Instruction Set.pdf', notice: 'Midterm syllabus updated.' },
  { code: 'CSE-3107', title: 'Operating Systems [B]', teacher: '1. Md. Mehedi Hasan', routine: 'Tue 10:00 AM - 11:20 AM | 3101 Classroom', color: '#0d9488', attendance: '92% (12/13 classes)', material: 'CPU Scheduling & Deadlocks.pdf', notice: 'Assignment 2 posted.' },
  { code: 'CSE-3109', title: 'Software Engineering [B]', teacher: '1. Sulaiman Mia', routine: 'Sun 8:30 AM - 9:50 AM | 3103 Classroom', color: '#ea580c', attendance: '96% (24/25 classes)', material: 'SDLC & Agile Diagrams.pdf', notice: 'SRS document due next week.' },
];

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
    return <LoginPage onLogin={handleLoginSuccess} />;
  }

  return <Dashboard user={user} onLogout={handleLogout} />;
}

function LoginPage({ onLogin }) {
  const [id, setId] = useState('ST001');
  const [pass, setPass] = useState('1234');
  const [showPass, setShowPass] = useState(false);
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submitLogin = async (loginId, loginPass, loginRole) => {
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: loginId, pass: loginPass, role: loginRole }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Invalid credentials');
      onLogin(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitLogin(id, pass, role);
  };

  return (
    <div className="iems-login-bg">
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <div className="blob blob-4" />
      <div className="blob blob-5" />
      <div className="blob blob-6" />

      <div className="iems-login-card">
        <div className="iems-logo-row">
          <div className="iems-logo-badge">SMUCT</div>
          <div className="iems-logo-text">SMUCT</div>
        </div>
        <div className="iems-login-title">Login to i-EMS</div>

        {error && <div style={{ color: '#dc2626', fontSize: '0.82rem', marginBottom: 10, textAlign: 'center' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>User ID</label>
            <input value={id} onChange={(e) => setId(e.target.value)} placeholder="242071112 / ST001" required />
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="pass-wrap">
              <input
                type={showPass ? 'text' : 'password'}
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                placeholder="••••"
                required
              />
              <button type="button" className="pass-toggle" onClick={() => setShowPass((v) => !v)} aria-label="Toggle password">
                {showPass ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="staff">Staff</option>
            </select>
          </div>

          <button className="iems-login-btn" type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="iems-forgot" onClick={() => alert('Use Demo Login below (Password: 1234)')}>Forgot Password?</div>

        <div className="demo-row">
          <button type="button" className="btn-demo" onClick={() => submitLogin('ST001', '1234', 'student')}>Student</button>
          <button type="button" className="btn-demo" onClick={() => submitLogin('TC001', '1234', 'teacher')}>Teacher</button>
          <button type="button" className="btn-demo" onClick={() => submitLogin('SF001', '1234', 'staff')}>Staff</button>
        </div>

        <div className="iems-footer">
          Developed &amp; Maintained by <strong>MD. Nayim Hossain</strong>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('Dashboard');
  const [dashData, setDashData] = useState(null);
  const [modal, setModal] = useState(null);
  const [payAmount, setPayAmount] = useState('5000');
  const [payMsg, setPayMsg] = useState('');
  const [passMsg, setPassMsg] = useState('');
  const [evalDone, setEvalDone] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/dashboard/${user.role}`)
      .then((r) => r.json())
      .then(setDashData)
      .catch(() => {});
  }, [user.role]);

  const sidebarLinks = [
    'Dashboard',
    'Profile',
    'Change Password',
    'Academic',
    'Regular Exam Result',
    'Admit Card Download',
    'Online Payment',
    'Due & Payments',
    'My Library',
  ];

  const renderSection = () => {
    if (activeNav === 'Profile') {
      return (
        <div className="panel-card">
          <h3>Student / User Profile</h3>
          <p style={{ marginTop: 8 }}><strong>Name:</strong> {user.name}</p>
          <p><strong>ID:</strong> {user.id}</p>
          <p><strong>Role:</strong> {user.role}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
        </div>
      );
    }
    if (activeNav === 'Change Password') {
      return (
        <div className="panel-card">
          <h3>Change Password</h3>
          <form onSubmit={(e) => { e.preventDefault(); setPassMsg('Password updated successfully!'); }}>
            <div className="form-group" style={{ marginTop: 10 }}>
              <label>Current Password</label>
              <input type="password" required />
            </div>
            <div className="form-group">
              <label>New Password</label>
              <input type="password" required />
            </div>
            <button className="iems-login-btn" type="submit" style={{ maxWidth: 220 }}>Update Password</button>
          </form>
          {passMsg && <p style={{ color: '#16a34a', marginTop: 10, fontWeight: 600 }}>{passMsg}</p>}
        </div>
      );
    }
    if (activeNav === 'bKash Online Payment' || activeNav === 'Online Payment' || activeNav === 'Check Due & Payments' || activeNav === 'Due & Payments') {
      return (
        <div className="panel-card">
          <h3>{activeNav}</h3>
          <p style={{ margin: '8px 0', color: '#475569' }}>Current Due: <strong>BDT 12,500</strong> | Last Paid: BDT 15,000</p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 10 }}>
            <input value={payAmount} onChange={(e) => setPayAmount(e.target.value)} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #cbd5e1' }} />
            <button className="iems-login-btn" style={{ width: 'auto', padding: '8px 18px' }} onClick={() => setPayMsg(`bKash Payment of BDT ${payAmount} successful!`)}>
              Pay with bKash
            </button>
          </div>
          {payMsg && <p style={{ color: '#db2777', marginTop: 10, fontWeight: 600 }}>{payMsg}</p>}
        </div>
      );
    }
    if (activeNav === 'Admit Card' || activeNav === 'Admit Card Download' || activeNav === 'Supplementary Admit Card') {
      return (
        <div className="panel-card">
          <h3>{activeNav}</h3>
          <p style={{ margin: '8px 0' }}>Exam: <strong>Summer 2026 Final Examination</strong> — Eligible</p>
          <button className="iems-login-btn" style={{ width: 'auto', padding: '8px 18px' }} onClick={() => window.print()}>
            Print / Download Admit Card
          </button>
        </div>
      );
    }
    if (activeNav === 'Semester Result' || activeNav === 'Regular Exam Result' || activeNav === 'Supplementary Result' || activeNav === 'Course Complete Report') {
      return (
        <div className="panel-card">
          <h3>{activeNav}</h3>
          <p style={{ margin: '8px 0' }}>CGPA: <strong>{dashData?.cgpa || '3.75'}</strong> | Attendance: <strong>{dashData?.attendance || '90%'}</strong></p>
          {SAMPLE_COURSES.slice(0, 4).map((c) => (
            <div key={c.code} style={{ padding: '8px 0', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between' }}>
              <span>{c.code} — {c.title}</span>
              <strong style={{ color: '#16a34a' }}>A (3.75)</strong>
            </div>
          ))}
        </div>
      );
    }
    if (activeNav === 'Faculty Evaluation') {
      return (
        <div className="panel-card">
          <h3>Faculty Evaluation</h3>
          <p style={{ margin: '8px 0' }}>Rate your current semester instructors:</p>
          <button className="iems-login-btn" style={{ width: 'auto', padding: '8px 18px' }} onClick={() => setEvalDone(true)}>
            {evalDone ? 'Evaluation Submitted ✓' : 'Submit All Evaluations'}
          </button>
        </div>
      );
    }
    if (activeNav !== 'Dashboard' && activeNav !== 'Registered Courses') {
      return (
        <div className="panel-card">
          <h3>{activeNav}</h3>
          <p style={{ marginTop: 8, color: '#475569' }}>All records for <strong>{activeNav}</strong> are up to date for Summer 2026.</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="dash-shell">
      <header className="dash-topbar">
        <div className="dash-brand-left">
          <div className="iems-logo-badge" style={{ width: 34, height: 34, fontSize: '0.68rem' }}>SMUCT</div>
          <strong style={{ color: '#1e3a8a', fontSize: '1.1rem' }}>SMUCT</strong>
          <button className="hamburger" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">☰</button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{user.name}</span>
          <button className="btn-demo" onClick={onLogout} title="Logout">⏻</button>
        </div>
      </header>

      <div className="dash-body">
        <div className={`overlay ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)} />

        <aside className={`dash-sidebar ${menuOpen ? 'open' : ''}`}>
          {sidebarLinks.map((label) => (
            <button
              key={label}
              className={`side-link ${activeNav === label ? 'active' : ''}`}
              onClick={() => { setActiveNav(label); setMenuOpen(false); }}
            >
              {label}
            </button>
          ))}
          <div className="side-copy">2026 © MD. Nayim Hossain</div>
        </aside>

        <main className="dash-main">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <strong style={{ fontSize: '0.95rem' }}>{activeNav}</strong>
            {activeNav !== 'Dashboard' && (
              <button className="pill-btn" onClick={() => setActiveNav('Dashboard')}>← Back to Dashboard</button>
            )}
          </div>

          <div className="welcome-banner">
            <div className="welcome-user">
              <div className="avatar-circle">{user.name?.charAt(0) || 'M'}</div>
              <div>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Good Evening,</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>{user.name}</div>
                <span className="id-pill">Student ID: {user.id}</span>
              </div>
            </div>
            {dashData?.cgpa && (
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.78rem', color: '#64748b' }}>CGPA / Attendance</div>
                <strong style={{ color: '#1d4ed8' }}>{dashData.cgpa} • {dashData.attendance}</strong>
              </div>
            )}
          </div>

          {renderSection()}

          {activeNav === 'Dashboard' && (
            <div className="actions-grid">
              {ACTION_CARDS.map((card) => (
                <div className="action-card" key={card.title} style={{ '--card-color': card.color }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h3>{card.title}</h3>
                      {card.popular && (
                        <span style={{ background: '#db2777', color: '#fff', fontSize: '0.68rem', padding: '2px 7px', borderRadius: 999 }}>
                          Popular
                        </span>
                      )}
                    </div>
                    <p>{card.desc}</p>
                  </div>
                  <button className="pill-btn" onClick={() => setActiveNav(card.title)}>{card.btn}</button>
                </div>
              ))}
            </div>
          )}

          <div className="section-header">
            <strong style={{ fontSize: '0.95rem' }}>Registered Courses of</strong>
            <select style={{ padding: '5px 10px', borderRadius: 6, border: '1px solid #cbd5e1' }}>
              <option>Summer 2026 (6M)</option>
              <option>Spring 2026 (6M)</option>
            </select>
          </div>

          <div className="courses-grid">
            {SAMPLE_COURSES.map((c) => (
              <div className="course-card" key={c.code} style={{ '--card-color': c.color }}>
                <div className="course-code">{c.code}</div>
                <div className="course-title">{c.title}</div>
                <div className="badge-row">
                  <span className="badge-green">Fresh Registration</span>
                  <span className="badge-green">Valid</span>
                </div>
                <div className="course-meta">
                  <div><strong>Teacher:</strong> {c.teacher}</div>
                  <div><strong>Routine:</strong> {c.routine}</div>
                </div>
                <div className="course-actions">
                  <button type="button" onClick={() => setModal({ title: `${c.code} Attendance`, body: c.attendance })}>Attendance</button>
                  <button type="button" onClick={() => setModal({ title: `${c.code} Materials`, body: c.material })}>Materials</button>
                  <button type="button" onClick={() => setModal({ title: `${c.code} Notices`, body: c.notice })}>Notices</button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {modal && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: 8 }}>{modal.title}</h3>
            <p style={{ color: '#475569', marginBottom: 16 }}>{modal.body}</p>
            <button className="iems-login-btn" onClick={() => setModal(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
