import React, { useState, useEffect } from 'react';
import { Plus, Save, Trash2, Search, RefreshCw } from 'lucide-react';

export default function BookManager() {
  const [books, setBooks] = useState([]);
  const [formData, setFormData] = useState({ id: '', title: '', author: '', year: '', copies: '', status: 'Available' });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('books')) || [];
    setBooks(data);
  }, []);

  const saveToLocal = (data) => {
    localStorage.setItem('books', JSON.stringify(data));
    setBooks(data);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addBook = () => {
    if (!formData.id || !formData.title || !formData.author) return alert("ID, Title, and Author required");
    if (books.find(b => b.id === formData.id)) return alert("Book ID already exists!");
    saveToLocal([...books, { ...formData, status: 'Available' }]);
    setFormData({ id: '', title: '', author: '', year: '', copies: '', status: 'Available' });
  };

  const updateBook = () => {
    const index = books.findIndex(b => b.id === formData.id);
    if (index === -1) return alert("Book not found!");
    const updated = [...books];
    updated[index] = formData;
    saveToLocal(updated);
  };

  const deleteBook = () => {
    if (!formData.id) return alert("Enter ID to delete");
    saveToLocal(books.filter(b => b.id !== formData.id));
    setFormData({ id: '', title: '', author: '', year: '', copies: '', status: 'Available' });
  };

  const searchBook = () => {
    const found = books.find(b => b.id === formData.id || b.title.toLowerCase().includes(formData.title.toLowerCase()));
    if (found) {
      setFormData(found);
    } else {
      alert("Book not found");
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Library Inventory</h1>
        <p className="page-subtitle">Manage books and library collection</p>
      </div>

      <div className="grid-2">
        <div className="glass-panel p-6">
          <div className="grid-2">
            <div className="input-group">
              <label>Book ID</label>
              <input type="text" name="id" value={formData.id} onChange={handleInputChange} className="input-field" placeholder="e.g. B001" />
            </div>
            <div className="input-group">
              <label>Title</label>
              <input type="text" name="title" value={formData.title} onChange={handleInputChange} className="input-field" placeholder="The Great Gatsby" />
            </div>
          </div>
          <div className="grid-2">
            <div className="input-group">
              <label>Author</label>
              <input type="text" name="author" value={formData.author} onChange={handleInputChange} className="input-field" placeholder="F. Scott Fitzgerald" />
            </div>
            <div className="input-group">
              <label>Year</label>
              <input type="number" name="year" value={formData.year} onChange={handleInputChange} className="input-field" placeholder="1925" />
            </div>
          </div>
          <div className="input-group">
            <label>Total Copies</label>
            <input type="number" name="copies" value={formData.copies} onChange={handleInputChange} className="input-field" placeholder="5" />
          </div>

          <div className="flex-row mt-4">
            <button className="btn" onClick={addBook}><Plus size={16}/> Add</button>
            <button className="btn" onClick={updateBook}><Save size={16}/> Update</button>
            <button className="btn btn-danger" onClick={deleteBook}><Trash2 size={16}/> Delete</button>
            <button className="btn" onClick={searchBook} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}><Search size={16}/> Search</button>
            <button className="btn" onClick={() => setFormData({ id: '', title: '', author: '', year: '', copies: '', status: 'Available' })} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}><RefreshCw size={16}/> Clear</button>
          </div>
        </div>

        <div className="table-container glass-panel">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>Copies</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {books.map(b => (
                <tr key={b.id} onClick={() => setFormData(b)}>
                  <td>{b.id}</td>
                  <td>{b.title}</td>
                  <td>{b.author}</td>
                  <td>{b.copies}</td>
                  <td>
                    <span style={{ 
                      padding: '4px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '600',
                      background: b.status === 'Available' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                      color: b.status === 'Available' ? 'var(--success)' : 'var(--danger)'
                    }}>
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
              {books.length === 0 && (
                <tr><td colSpan="5" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>No books found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
