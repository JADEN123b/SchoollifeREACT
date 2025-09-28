import React, { useState } from 'react';
import '../assets/Styles/Teachers.css';
import { FaSearch, FaPlus, FaEllipsisV, FaEnvelope, FaPhone, FaUser } from 'react-icons/fa';
import emptyFrameImage from "../assets/Frame 30112@2x.png";


const AddTeacherForm = ({ onAdd, onCancel }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    subject: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTeacher = {
      id: Date.now(),
      name: formData.fullName,
      subject: formData.subject,
      class: 'N/A',
      email: formData.email,
      gender: 'N/A',
      avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
      about: 'Newly added teacher. Profile information can be updated.',
      phone: formData.phone
    };
    onAdd(newTeacher);
  };

  return (
    <div className="add-teacher-containerbg-black bg-gray-800 p-6 rounded-lg shadow-md flex-center border border-gray-700 max-w-3xl mx-auto max-h-3xl ">
      <div className="add-teacher-header bg-gray-900 p-4 rounded-t-lg mb-4 flex items-center">
        <button className="back-button" onClick={onCancel}>&larr; Teachers</button>
        <h2>Add Teachers</h2>
      </div>
      <div className="add-teacher-form-card">
        <div className="form-tabs">
       <button className="tab-button active">Manually</button>
         <button className="tab-button">Import CSV</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
       <div className="form-group">
       <label>Full Name</label>
         <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required />
        </div>
        <div className="form-group">
        <label>Email address</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
          </div>
          <div className="form-row">
        <div className="form-group">
         <label>Password</label>
         <input type="password" name="password" value={formData.password} onChange={handleChange} required />
            </div>
            <div className="form-group">
          <label>Phone number</label>
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
         </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Subject</label>
              <input type="text" name="subject" value={formData.subject} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="add-another-btn"><FaPlus /> Add another</button>
            <button type="submit" className="submit-btn">Add Teacher</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const TeacherProfile = ({ teacher, onBack }) => {
  return (
    <div className="teacher-profile-container bg-black text-purple-500">
      <div className="profile-header">
        <button className="back-button text-purple-500" onClick={onBack}>&larr; {teacher.name}</button>
      </div>
      <div className="profile-card border-blue-500">
        <img src={teacher.avatar} alt={teacher.name} className="profile-avatar" />
        <h2>{teacher.name}</h2>
        <p>{teacher.subject} Teacher</p>
        <div className="profile-actions blue-500">
          <button className><FaEnvelope /></button>
          <button><FaPhone /></button>
          <button><FaUser /></button>
        </div>
      </div>
      <div className="profile-details">
        <h3>About</h3>
        <p>{teacher.about}</p>
        <div className="info-grid">
          <div className="info-item">
            <strong>Age</strong>
            <span>28</span>
          </div>
          <div className="info-item">
            <strong>Gender</strong>
            <span>{teacher.gender}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Teachers = () => {
  const [view, setView] = useState('list'); // 'list', 'add', 'profile'
  const [teachers, setTeachers] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddTeacher = (newTeacher) => {
    setTeachers(prev => [...prev, newTeacher]);
    setView('list');
  };

  const handleSelectTeacher = (teacher) => {
    setSelectedTeacher(teacher);
    setView('profile');
  }

  const filteredTeachers = teachers.filter(teacher =>
    teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (view === 'add') {
    return <AddTeacherForm onAdd={handleAddTeacher} onCancel={() => setView('list')} />;
  }

  if (view === 'profile' && selectedTeacher) {
    return <TeacherProfile teacher={selectedTeacher} onBack={() => setView('list')} />
  }

  return (
    <div className="teachers-page">
      <div className="page-header">
        <h1>Teachers</h1>
        <div className="header-actions">
          <button className="import-btn">Import CSV </button>
          <button className="add-btn" onClick={() => setView('add')}>
            <FaPlus /> Add Teachers
          </button>
        </div>
      </div>

      {teachers.length === 0 ? (
        <div className="empty-state">
          <img src={emptyFrameImage} alt="No teachers" />
          <h3>No teachers at this time</h3>
          <p>Teachers will appear here after they are added to your school.</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Subject</th>
                <th>Class</th>
                <th>Email address</th>
                <th>Gender</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredTeachers.map(teacher => (
                <tr key={teacher.id}>
                  <td>
                    <div className="teacher-info" onClick={() => handleSelectTeacher(teacher)}>
                      <img src={teacher.avatar} alt={teacher.name} className="avatar" />
                      <span>{teacher.name}</span>
                    </div>
                  </td>
                  <td>{teacher.subject}</td>
                  <td>{teacher.class}</td>
                  <td>{teacher.email}</td>
                  <td>{teacher.gender}</td>
                  <td><button className="more-btn"><FaEllipsisV /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Teachers;
