import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';

export default function IssueManager() {
  const [issuedBooks, setIssuedBooks] = useState([]);
  const [books, setBooks] = useState([]);
  const [students, setStudents] = useState([]);
  
  const [formData, setFormData] = useState({ 
    bookid: '', 
    studentid: '',
    issue_date: new Date().toISOString().split('T')[0],
    due_date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  });
  useEffect(() => {
    setIssuedBooks(JSON.parse(localStorage.getItem('issued_books')) || []);
    setBooks(JSON.parse(localStorage.getItem('books')) || []);
    setStudents(JSON.parse(localStorage.getItem('students')) || []);
  }, []);

  const saveToLocal = (data) => {
    localStorage.setItem('issued_books', JSON.stringify(data));
    setIssuedBooks(data);
  };

  const handleIssue = () => {
    if (!formData.bookid || !formData.studentid || !formData.issue_date || !formData.due_date) {
      return alert("Please fill all fields");
    }
    
    // Check if book exists and has copies
    const book = books.find(b => b.id === formData.bookid);
    if (!book) return alert("Book not found");
    
    const currentlyIssuedCount = issuedBooks.filter(i => i.bookid === formData.bookid && i.status === 'Issued').length;
    if (currentlyIssuedCount >= parseInt(book.copies)) {
      return alert("No copies available for this book!");
    }

    const newIssue = {
      id: Date.now().toString(),
      bookid: formData.bookid,
      title: book.title,
      studentid: formData.studentid,
      studentName: students.find(s => s.id === formData.studentid)?.name || 'Unknown',
      issue_date: formData.issue_date,
      due_date: formData.due_date,
      status: 'Issued'
    };

    saveToLocal([...issuedBooks, newIssue]);
    setFormData({ 
      bookid: '', 
      studentid: '',
      issue_date: new Date().toISOString().split('T')[0],
      due_date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });
  };

  const handleReturn = (issueId) => {
    const updated = issuedBooks.map(i => {
      if (i.id === issueId) {
        return { ...i, status: 'Returned', return_date: new Date().toISOString().split('T')[0] };
      }
      return i;
    });
    saveToLocal(updated);
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Issue & Return</h1>
        <p className="page-subtitle">Process library circulations</p>
      </div>

      <div className="grid-2 mb-4">
        <div className="glass-panel p-6">
          <h3 style={{ marginBottom: '16px', fontWeight: '600' }}>Issue New Book</h3>
          <div className="grid-2">
            <div className="input-group">
              <label>Select Book</label>
              <select 
                className="input-field" 
                value={formData.bookid}
                onChange={(e) => setFormData({...formData, bookid: e.target.value})}
              >
                <option value="">-- Choose Book --</option>
                {books.map(b => (
                  <option key={b.id} value={b.id}>{b.id} - {b.title}</option>
                ))}
              </select>
            </div>
            <div className="input-group">
              <label>Select Student</label>
              <select 
                className="input-field" 
                value={formData.studentid}
                onChange={(e) => setFormData({...formData, studentid: e.target.value})}
              >
                <option value="">-- Choose Student --</option>
                {students.map(s => (
                  <option key={s.id} value={s.id}>{s.id} - {s.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid-2">
            <div className="input-group">
              <label>Issue Date</label>
              <input 
                type="date" 
                className="input-field"
                value={formData.issue_date}
                onChange={(e) => setFormData({...formData, issue_date: e.target.value})}
              />
            </div>
            <div className="input-group">
              <label>Due Date</label>
              <input 
                type="date" 
                className="input-field"
                value={formData.due_date}
                onChange={(e) => setFormData({...formData, due_date: e.target.value})}
              />
            </div>
          </div>
          <button className="btn" style={{ width: '100%', marginTop: '8px' }} onClick={handleIssue}>
            <ArrowUpRight size={18} /> Issue Book
          </button>
        </div>
      </div>

      <div className="table-container glass-panel">
        <table>
          <thead>
            <tr>
              <th>Book</th>
              <th>Student</th>
              <th>Issue Date</th>
              <th>Due Date</th>
              <th>Return Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {issuedBooks.map(item => (
              <tr key={item.id}>
                <td>{item.title} ({item.bookid})</td>
                <td>{item.studentName} ({item.studentid})</td>
                <td>{item.issue_date}</td>
                <td>{item.due_date || '-'}</td>
                <td>{item.return_date || '-'}</td>
                <td>
                  <span style={{ 
                    padding: '4px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '600',
                    background: item.status === 'Returned' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                    color: item.status === 'Returned' ? 'var(--success)' : '#f59e0b'
                  }}>
                    {item.status}
                  </span>
                </td>
                <td>
                  {item.status === 'Issued' && (
                    <button className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '0.75rem' }} onClick={() => handleReturn(item.id)}>
                      <ArrowDownLeft size={14} /> Return
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {issuedBooks.length === 0 && (
              <tr><td colSpan="6" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>No circulation records found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
