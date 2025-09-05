import React, { useState } from 'react';
import { FiSearch, FiFilter, FiPlus, FiDownload, FiEdit2, FiTrash2, FiEye } from 'react-icons/fi';
import '../../assets/Styles/Students.css';

const AdminStudents = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Sample student data - replace with actual data from your API
  const students = [
    { 
      id: 1, 
      name: 'John Doe', 
      email: 'john.doe@example.com',
      grade: '12',
      status: 'active',
      class: 'Science A',
      parent: 'Jane Doe',
      contact: '+1234567890'
    },
    { 
      id: 2, 
      name: 'Jane Smith', 
      email: 'jane.smith@example.com',
      grade: '11',
      status: 'active',
      class: 'Arts B',
      parent: 'John Smith',
      contact: '+1987654321'
    },
    // Add more students as needed
  ];

  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.grade.includes(searchTerm) ||
    student.class.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="students-container admin-students">
      <div className="students-header">
        <h1>Manage Students</h1>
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
              placeholder="Search students..."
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
                  <th>Class</th>
                  <th>Parent</th>
                  <th>Contact</th>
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
                    <td>Grade {student.grade}</td>
                    <td>{student.class}</td>
                    <td>{student.parent}</td>
                    <td>{student.contact}</td>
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

export default AdminStudents;
