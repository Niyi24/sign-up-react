import { useState } from 'react';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', email: '' });
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    // Check uniqueness
    const nameExists = students.some((s, i) => s.name === form.name && i !== editIndex);
    const emailExists = students.some((s, i) => s.email === form.email && i !== editIndex);
    if (nameExists || emailExists) {
      setError(
        nameExists && emailExists
          ? 'Name and Email must be unique.'
          : nameExists
          ? 'Name must be unique.'
          : 'Email must be unique.'
      );
      return;
    }
    setError('');
    if (editIndex !== null) {
      // Edit student
      const updated = students.map((s, i) =>
        i === editIndex ? { ...form } : s
      );
      setStudents(updated);
      setEditIndex(null);
    } else {
      // Add new student
      setStudents([...students, { ...form }]);
    }
    setForm({ name: '', email: '' });
  };

  const handleEdit = (idx) => {
    setForm(students[idx]);
    setEditIndex(idx);
  };

  const handleDelete = (idx) => {
    setStudents(students.filter((_, i) => i !== idx));
    if (editIndex === idx) {
      setForm({ name: '', email: '' });
      setEditIndex(null);
    }
  };

  return (
    <div className="container">
      <h1>School Portal</h1>
      <form onSubmit={handleSubmit} className="student-form">
        {error && <div style={{ color: 'red', marginBottom: 8 }}>{error}</div>}
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Student Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <button type="submit">{editIndex !== null ? 'Update' : 'Add'} Student</button>
        {editIndex !== null && (
          <button type="button" onClick={() => { setForm({ name: '', email: '' }); setEditIndex(null); }}>
            Cancel
          </button>
        )}
      </form>
      <h2>Student List</h2>
      {students.length === 0 ? (
        <p>No students yet.</p>
      ) : (
        <table className="student-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, idx) => (
              <tr key={idx}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>
                  <button onClick={() => handleEdit(idx)}>Edit</button>
                  <button onClick={() => handleDelete(idx)} style={{ marginLeft: 8 }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
