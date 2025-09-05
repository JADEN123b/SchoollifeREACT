import React, { useState, useEffect } from 'react';
import { FiSearch, FiFilter, FiPlus, FiDownload, FiEdit2, FiTrash2, FiEye } from 'react-icons/fi';
import '../../assets/Styles/Students.css';

const StudentsList = () => {
  // Add dark mode class to the root element
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('dark');
    html.style.backgroundColor = 'var(--bg-dark)';
    html.style.color = 'var(--text-light)';
    
    return () => {
      html.classList.remove('dark');
      html.style.backgroundColor = '';
      html.style.color = '';
    };
  }, []);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Sample student data - replace with your actual data
  const students = [
    { 
      id: 1, 
      name: 'John Doe', 
      email: 'john.doe@example.com',
      grade: '12',
      status: 'active',
      attendance: '95%',
      courses: ['Math', 'Physics', 'Chemistry']
    },
    { 
      id: 2, 
      name: 'Jane Smith', 
      email: 'jane.smith@example.com',
      grade: '11',
      status: 'active',
      attendance: '98%',
      courses: ['Biology', 'Chemistry', 'English']
    },
    // Add more students as needed
  ];

  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="students-container" style={{
      '--bg-color': 'var(--bg-dark)',
      '--text-color': 'var(--text-light)',
      '--bg-secondary': 'var(--bg-dark-700)',
      '--border-color': 'var(--border-dark)'
    }}>
      <div className="students-header">
        <h1>Students Directory</h1>
        <div className="header-actions">
          <button className="export-btn">
            <FiDownload size={16} />
            <span>Export</span>
          </button>
          <button className="add-btn">
            <FiPlus size={16} />
            <span>Add Student</span>
          </button>
        </div>
      </div>

      <div className="students-table-container">
        <div className="students-search-container">
          <div className="search-input">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input-field"
            />
          </div>
          <button className="filter-btn">
            <FiFilter size={16} />
            <span>Filter</span>
          </button>
        </div>

        {filteredStudents.length > 0 ? (
          <div className="students-table-wrapper">
            <table className="students-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Grade</th>
                  <th>Courses</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="student-item">
                    <td>
                      <div className="student-info">
                        <div className="avatar">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="student-name">{student.name}</div>
                          <div className="student-email">{student.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{student.grade}</td>
                    <td>
                      <div className="courses-list">
                        {student.courses.slice(0, 2).map((course, idx) => (
                          <span key={idx} className="course-tag">{course}</span>
                        ))}
                        {student.courses.length > 2 && (
                          <span className="more-courses">+{student.courses.length - 2} more</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge status-${student.status}`}>
                        {student.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="action-btn view" title="View">
                          <FiEye size={16} />
                        </button>
                        <button className="action-btn edit" title="Edit">
                          <FiEdit2 size={16} />
                        </button>
                        <button className="action-btn delete" title="Delete">
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <FiSearch size={48} />
            </div>
            <h3>No students found</h3>
            <p>We couldn't find any students matching your search. Try adjusting your search or filter criteria.</p>
            <button className="btn" onClick={() => setSearchTerm('')}>
              Clear search
            </button>
          </div>
        )}
      </div>
      
      {/* Pagination */}
      <div className="pagination">
        <div className="pagination-info">
          Showing <span>1</span> to <span>10</span> of <span>24</span> results
        </div>
        <div className="pagination-buttons">
          <button className="pagination-btn" disabled>
            Previous
          </button>
          <button className="pagination-btn active">1</button>
          <button className="pagination-btn">2</button>
          <button className="pagination-btn">3</button>
          <button className="pagination-btn">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentsList;
