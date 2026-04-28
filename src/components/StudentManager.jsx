import React, { useState, useEffect } from 'react';
import { Plus, Save, Trash2, Search, RefreshCw } from 'lucide-react';

export default function StudentManager() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({ id: '', name: '', class: '', email: '', mobile: '' });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('students')) || [];
    setStudents(data);
  }, []);

  const saveToLocal = (data) => {
    localStorage.setItem('students', JSON.stringify(data));
    setStudents(data);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addStudent = () => {
    if (!formData.id || !formData.name || !formData.email) return alert("ID, Name, and Email required");
    if (students.find(s => s.id === formData.id)) return alert("ID already exists!");
    saveToLocal([...students, formData]);
    setFormData({ id: '', name: '', class: '', email: '', mobile: '' });
  };

  const updateStudent = () => {
    const index = students.findIndex(s => s.id === formData.id);
    if (index === -1) return alert("Student not found!");
    const updated = [...students];
    updated[index] = formData;
    saveToLocal(updated);
  };

  const deleteStudent = () => {
    if (!formData.id) return alert("Enter ID to delete");
    saveToLocal(students.filter(s => s.id !== formData.id));
    setFormData({ id: '', name: '', class: '', email: '', mobile: '' });
  };

  const searchStudent = () => {
    const found = students.find(s => s.id === formData.id || s.name.toLowerCase().includes(formData.name.toLowerCase()));
    if (found) {
      setFormData(found);
    } else {
      alert("Student not found");
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Student Management</h1>
        <p className="page-subtitle">Add, update, and manage student library accounts</p>
      </div>

      <div className="grid-2">
        <div className="glass-panel p-6">
          <div className="grid-2">
            <div className="input-group">
              <label>Student ID</label>
              <input type="text" name="id" value={formData.id} onChange={handleInputChange} className="input-field" placeholder="e.g. 101" />
            </div>
            <div className="input-group">
              <label>Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="input-field" placeholder="John Doe" />
            </div>
          </div>
          <div className="grid-2">
            <div className="input-group">
              <label>Class/Grade</label>
              <input type="text" name="class" value={formData.class} onChange={handleInputChange} className="input-field" placeholder="10th" />
            </div>
            <div className="input-group">
              <label>Mobile</label>
              <input type="text" name="mobile" value={formData.mobile} onChange={handleInputChange} className="input-field" placeholder="1234567890" />
            </div>
          </div>
          <div className="input-group">
            <label>Email Address</label>
            <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="input-field" placeholder="john@example.com" />
          </div>

          <div className="flex-row mt-4">
            <button className="btn" onClick={addStudent}><Plus size={16}/> Add</button>
            <button className="btn" onClick={updateStudent}><Save size={16}/> Update</button>
            <button className="btn btn-danger" onClick={deleteStudent}><Trash2 size={16}/> Delete</button>
            <button className="btn" onClick={searchStudent} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}><Search size={16}/> Search</button>
            <button className="btn" onClick={() => setFormData({ id: '', name: '', class: '', email: '', mobile: '' })} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}><RefreshCw size={16}/> Clear</button>
          </div>
        </div>

        <div className="table-container glass-panel">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Class</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {students.map(s => (
                <tr key={s.id} onClick={() => setFormData(s)}>
                  <td>{s.id}</td>
                  <td>{s.name}</td>
                  <td>{s.class}</td>
                  <td>{s.email}</td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr><td colSpan="4" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>No students found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
