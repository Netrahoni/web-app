import React, { useState } from 'react';
import { BookOpen, Users, Book, ArrowLeftRight, LogOut } from 'lucide-react';
import StudentManager from './StudentManager';
import BookManager from './BookManager';
import IssueManager from './IssueManager';

export default function Dashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('students');

  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-logo">
          <BookOpen size={28} color="var(--primary)" />
          LMS Portal
        </div>
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div 
            className={`nav-item ${activeTab === 'students' ? 'active' : ''}`}
            onClick={() => setActiveTab('students')}
          >
            <Users size={20} /> Students
          </div>
          <div 
            className={`nav-item ${activeTab === 'books' ? 'active' : ''}`}
            onClick={() => setActiveTab('books')}
          >
            <Book size={20} /> Books
          </div>
          <div 
            className={`nav-item ${activeTab === 'issue' ? 'active' : ''}`}
            onClick={() => setActiveTab('issue')}
          >
            <ArrowLeftRight size={20} /> Issue / Return
          </div>
        </div>

        <div className="nav-item" style={{ marginTop: 'auto', color: 'var(--danger)' }} onClick={onLogout}>
          <LogOut size={20} /> Logout
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="animate-fade-in">
          {activeTab === 'students' && <StudentManager />}
          {activeTab === 'books' && <BookManager />}
          {activeTab === 'issue' && <IssueManager />}
        </div>
      </div>
    </div>
  );
}
