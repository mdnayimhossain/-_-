const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const DB_PATH = path.join(__dirname, 'db.json');

app.use(cors());
app.use(express.json());

const FRONTEND_DIST = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(FRONTEND_DIST)) {
  app.use(express.static(FRONTEND_DIST));
}

const defaultDb = {
  users: [
    { id: 'ST001', name: 'MD. Nayim Hossain', phone: '01700000001', email: 'nayim@smuct.ac.bd', pass: '1234', role: 'student' },
    { id: 'TC001', name: 'Prof. Rahman', phone: '01700000002', email: 'rahman@smuct.ac.bd', pass: '1234', role: 'teacher' },
    { id: 'SF001', name: 'Admin Staff', phone: '01700000003', email: 'admin@smuct.ac.bd', pass: '1234', role: 'staff' }
  ],
  notices: [
    'Class starts at 9:00 AM sharp',
    'Assignment submission deadline: January 25, 2026',
    'Exam schedule has been published',
    'Library will remain closed on Friday'
  ],
  students: [
    { id: 'ST001', name: 'MD. Nayim Hossain', attendance: '95%', marks: 85, grade: 'A' },
    { id: 'ST002', name: 'Jane Smith', attendance: '90%', marks: 78, grade: 'B+' },
    { id: 'ST003', name: 'Mike Johnson', attendance: '88%', marks: 92, grade: 'A+' },
    { id: 'ST004', name: 'Sarah Williams', attendance: '92%', marks: 80, grade: 'A-' }
  ],
  studentProfile: {
    attendance: '90%',
    cgpa: '3.75',
    courses: ['Web Development', 'Database Management', 'Software Engineering'],
    routine: 'Sunday to Thursday: 9:00 AM - 5:00 PM',
    exams: 'Midterm: October 15, 2026 | Final: December 20, 2026',
    marks: {
      'Web Development': 85,
      'Database Management': 78,
      'Software Engineering': 92
    }
  },
  teacherClasses: ['Web Development - Section A', 'Database Management - Section B'],
  recentActivities: [
    '5 new students registered today',
    'Teacher attendance: 38/40 present',
    '3 notices published this week'
  ]
};

function readDb() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(defaultDb, null, 2));
    return defaultDb;
  }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}

function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'SMUCT IEMS Backend' });
});

app.post('/api/auth/login', (req, res) => {
  const { id, pass, role } = req.body;
  const db = readDb();
  const user = db.users.find((u) => u.id === id && u.pass === pass && u.role === role);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials or role' });
  }
  const { pass: _, ...safeUser } = user;
  res.json({ user: safeUser });
});

app.post('/api/auth/signup', (req, res) => {
  const { name, id, phone, email, pass, role } = req.body;
  if (!name || !id || !phone || !email || !pass || !role) {
    return res.status(400).json({ error: 'Please fill in all fields' });
  }
  const db = readDb();
  if (db.users.some((u) => u.id === id)) {
    return res.status(409).json({ error: 'User with this ID already exists' });
  }
  const newUser = { name, id, phone, email, pass, role };
  db.users.push(newUser);
  db.recentActivities.unshift(`New ${role} registered: ${name} (${id})`);
  writeDb(db);
  res.status(201).json({ message: 'Signup successful! Please login.' });
});

app.get('/api/dashboard/:role', (req, res) => {
  const { role } = req.params;
  const db = readDb();

  if (role === 'student') {
    return res.json({
      ...db.studentProfile,
      notices: db.notices
    });
  }
  if (role === 'teacher') {
    return res.json({
      classes: db.teacherClasses,
      students: db.students,
      notices: db.notices
    });
  }
  if (role === 'staff') {
    const studentsCount = db.users.filter((u) => u.role === 'student').length + 99;
    const teachersCount = db.users.filter((u) => u.role === 'teacher').length + 39;
    const staffCount = db.users.filter((u) => u.role === 'staff').length + 9;
    return res.json({
      totalUsers: studentsCount + teachersCount + staffCount,
      students: studentsCount,
      teachers: teachersCount,
      staff: staffCount,
      recentActivities: db.recentActivities,
      notices: db.notices
    });
  }
  res.status(400).json({ error: 'Invalid role' });
});

app.post('/api/notices', (req, res) => {
  const { text } = req.body;
  if (!text || !text.trim()) {
    return res.status(400).json({ error: 'Notice text is required' });
  }
  const db = readDb();
  db.notices.unshift(text.trim());
  db.recentActivities.unshift(`New notice published: "${text.trim()}"`);
  writeDb(db);
  res.status(201).json({ notices: db.notices });
});

app.put('/api/students/:id', (req, res) => {
  const { id } = req.params;
  const { attendance, marks, grade } = req.body;
  const db = readDb();
  const student = db.students.find((s) => s.id === id);
  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }
  if (attendance !== undefined) student.attendance = attendance;
  if (marks !== undefined) student.marks = Number(marks);
  if (grade !== undefined) student.grade = grade;
  writeDb(db);
  res.json({ student });
});

app.listen(PORT, () => {
  console.log(`SMUCT IEMS Full-Stack App running on http://localhost:${PORT}`);
});
