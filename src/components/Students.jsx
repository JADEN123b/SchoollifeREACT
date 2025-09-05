import React, { useState } from "react";
import "../assets/Styles/Students.css";
import {
  FaSearch,
  FaPlus,
  FaUser,
  FaFileCsv,
  FaChevronDown,
} from "react-icons/fa";
import emptyFrameImage from "../assets/Frame 30112@2x.png";

const initialStudents = [
  {
    id: 1,
    name: "Cody Fisher",
    studentId: "#1234",
    email: "cody.fisher@example.com",
    class: "JSS 2",
    gender: "Female",
    age: 15,
    avatar: "https://i.imgur.com/Qdcl8p1.jpg",
  },
];

const AddStudentForm = ({ onAdd, onCancel }) => {
  const [activeTab, setActiveTab] = useState("manually");
  const [formData, setFormData] = useState({
    name: "",
    class: "",
    gender: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ ...formData, id: Date.now(), studentId: `#${Date.now().toString().slice(-4)}` });
    setFormData({ name: "", class: "", gender: "", email: "", phone: "", password: "" });
  };

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg w-full max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-white">Add New Student</h2>
        <button 
          onClick={onCancel}
          className="text-gray-400 hover:text-white"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <div className="flex border-b border-gray-700 mb-6">
        <button 
          className={`px-4 py-2 font-medium text-sm ${activeTab === "manually" 
            ? 'text-blue-400 border-b-2 border-blue-500' 
            : 'text-gray-400 hover:text-white'}`}
          onClick={() => setActiveTab("manually")}
        >
          Add Manually
        </button>
        <button 
          className={`px-4 py-2 font-medium text-sm ${activeTab === "import" 
            ? 'text-blue-400 border-b-2 border-blue-500' 
            : 'text-gray-400 hover:text-white'}`}
          onClick={() => setActiveTab("import")}
        >
          Import CSV
        </button>
      </div>
      
      {activeTab === "manually" ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Full Name</label>
              <input 
                name="name" 
                placeholder="John Doe" 
                value={formData.name} 
                onChange={handleChange} 
                required
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Class</label>
              <input 
                name="class" 
                placeholder="JSS 2A" 
                value={formData.class} 
                onChange={handleChange} 
                required
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Gender</label>
              <select 
                name="gender" 
                value={formData.gender} 
                onChange={handleChange} 
                required
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Email Address</label>
              <input 
                name="email" 
                type="email" 
                placeholder="john@example.com" 
                value={formData.email} 
                onChange={handleChange} 
                required
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Phone Number</label>
              <input 
                name="phone" 
                type="tel" 
                placeholder="+1 (555) 000-0000" 
                value={formData.phone} 
                onChange={handleChange} 
                required
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-300">Password</label>
            <input 
              name="password" 
              type="password" 
              placeholder="••••••••" 
              value={formData.password} 
              onChange={handleChange} 
              required
              className="w-full max-w-md px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="mt-1 text-xs text-gray-400">Minimum 8 characters with at least one number and one letter</p>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-4 mt-8">
            <button 
              type="button" 
              onClick={onCancel}
              className="px-6 py-2 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-6 py-2 bg-blue-600 rounded-lg text-white hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
            >
              <FaPlus />
              <span>Add Student</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="border-2 border-dashed border-gray-600 rounded-xl p-8 text-center">
          <div className="flex justify-center mb-4">
            <FaFileCsv size={48} className="text-blue-400" />
          </div>
          <p className="text-gray-300 mb-6">
            Drag and drop your CSV file here or <span className="text-blue-400 cursor-pointer hover:underline">browse</span> to upload
          </p>
          <p className="text-sm text-gray-400 mb-6">
            CSV files should include columns for: Name, Class, Gender, Email, and Phone
          </p>
          <button 
            type="button"
            className="px-6 py-2 bg-blue-600 rounded-lg text-white hover:bg-blue-700 transition-colors"
          >
            Upload CSV File
          </button>
        </div>
      )}
    </div>
  );
};

const Students = () => {
  const [students, setStudents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const handleAddStudent = (student) => {
    setStudents((prev) => [...prev, student]);
    setShowForm(false);
  };

  return (
    <div className="bg-gray-900 min-h-screen p-6 text-gray-100">
      <div className="max-w-9xl mx-auto">
      {!showForm && (
        <div className="flex justify-between items-center mb-8 p-6 bg-gray-800 rounded-xl shadow">
          <h1 className="text-2xl font-bold">Students</h1>
          <div className="flex space-x-4">
            <button 
              className="px-4 py-2 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-700 hover:border-gray-500 transition-colors"
              onClick={() => {}}
            >
              Export CSV
            </button>
            <button 
              className="px-4 py-2 bg-blue-600 rounded-lg text-white hover:bg-blue-700 transition-colors flex items-center space-x-2"
              onClick={() => setShowForm(true)}
            >
              <FaPlus /> <span>Add Student</span>
            </button>
          </div>
        </div>
      )}

      <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
        {students.length === 0 || showForm ? (
            showForm ? (
                <AddStudentForm onAdd={handleAddStudent} onCancel={() => setShowForm(false)} />
            ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                    <img src={emptyFrameImage} alt="No students" className="w-48 h-48 mb-6 opacity-80" />
                    <h3 className="text-xl font-semibold text-white mb-2">No students at this time</h3>
                    <p className="text-gray-400 max-w-md">Students will appear here after they are added to your school.</p>
                    <button 
                      onClick={() => setShowForm(true)}
                      className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                    >
                      <FaPlus /> <span>Add Student</span>
                    </button>
                </div>
            )
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <div className="grid grid-cols-12 gap-4 px-4 py-3 bg-gray-700 rounded-t-lg text-gray-300 text-sm font-medium">
                    <span className="col-span-4">Name</span>
                    <span className="col-span-2">Student ID</span>
                    <span className="col-span-3">Email</span>
                    <span className="col-span-2">Class</span>
                    <span className="col-span-1">Gender</span>
                </div>
                <div className="divide-y divide-gray-700">
                {students.map((student) => (
                    <div 
                      key={student.id} 
                      className={`grid grid-cols-12 gap-4 px-4 py-3 items-center hover:bg-gray-700/50 cursor-pointer transition-colors ${
                        selectedStudent?.id === student.id ? 'bg-gray-700' : ''
                      }`} 
                      onClick={() => setSelectedStudent(student)}
                    >
                        <div className="col-span-4 flex items-center space-x-3">
                            <img 
                              src={student.avatar} 
                              alt={student.name} 
                              className="w-8 h-8 rounded-full object-cover" 
                            />
                            <span className="font-medium text-white">{student.name}</span>
                        </div>
                        <span className="col-span-2 text-gray-300">{student.studentId}</span>
                        <span className="col-span-3 text-gray-300 truncate">{student.email}</span>
                        <span className="col-span-2">
                          <span className="px-2 py-1 bg-gray-700 text-gray-200 text-xs rounded-full">
                            {student.class}
                          </span>
                        </span>
                        <span className="col-span-1 text-gray-400">{student.gender}</span>
                    </div>
                ))}
                </div>
            </div>
            {selectedStudent && (
              <div className="bg-gray-800 rounded-xl p-6 shadow-lg h-fit sticky top-6">
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="relative mb-4">
                    <img 
                      src={selectedStudent.avatar} 
                      alt={selectedStudent.name} 
                      className="w-24 h-24 rounded-full object-cover border-4 border-blue-500/30"
                    />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-gray-800"></div>
                  </div>
                  <h3 className="text-xl font-semibold text-white">{selectedStudent.name}</h3>
                  <p className="text-gray-400 text-sm">{selectedStudent.email}</p>
                  <span className="mt-2 px-3 py-1 bg-blue-500/10 text-blue-400 text-xs rounded-full">
                    {selectedStudent.class}
                  </span>
                </div>
                
                <div className="border-t border-gray-700 pt-4">
                  <h4 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-4">Student Details</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Student ID</span>
                      <span className="text-white font-medium">{selectedStudent.studentId}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Age</span>
                      <span className="text-white font-medium">{selectedStudent.age} years</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Gender</span>
                      <span className="text-white font-medium">{selectedStudent.gender}</span>
                    </div>
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-gray-700">
                    <h4 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-4">Contact</h4>
                    <div className="space-y-3">
                      <div className="flex items-start">
                        <div className="bg-gray-700 p-2 rounded-lg mr-3">
                          <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm text-gray-400">Email</p>
                          <p className="text-white text-sm">{selectedStudent.email}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <button className="mt-6 w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span>Send Message</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      </div>
    </div>
  );
};

export default Students;