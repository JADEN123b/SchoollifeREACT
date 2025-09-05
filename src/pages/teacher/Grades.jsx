import React, { useState } from 'react';
import { FiSearch, FiFilter, FiDownload, FiPrinter, FiUser, FiAward, FiClock } from 'react-icons/fi';

// Dummy data
const studentsGrades = [
  { id: 1, student: 'John Doe', assignment: 'Math Homework', submitted: '2023-05-15', grade: 'A' },
  { id: 2, student: 'Jane Smith', assignment: 'Science Project', submitted: '2023-05-14', grade: 'B+' },
  { id: 3, student: 'Michael Johnson', assignment: 'History Essay', submitted: '2023-05-16', grade: 'A-' },
  { id: 4, student: 'Emily Davis', assignment: 'English Literature', submitted: '2023-05-13', grade: 'B' },
  { id: 5, student: 'Robert Wilson', assignment: 'Physics Lab', submitted: '2023-05-17', grade: 'A+' },
];

const Grades = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredGrades = studentsGrades.filter(grade => 
    grade.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
    grade.assignment.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getGradeColor = (grade) => {
    if (grade.includes('A')) return 'bg-blue-500';
    if (grade.includes('B')) return 'bg-green-500';
    if (grade.includes('C')) return 'bg-yellow-500';
    if (grade.includes('D')) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className="flex-1 p-6 bg-gray-900 text-gray-100">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">Gradebook</h1>
          <p className="text-gray-400 text-sm">Manage and track student grades</p>
        </div>
        <div className="flex items-center space-x-3 mt-4 md:mt-0">
          <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
            <FiDownload className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiSearch className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search students or assignments..."
            className="block w-full pl-10 pr-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex space-x-2">
          <button className="flex items-center space-x-2 bg-gray-800 hover:bg-gray-700 text-gray-200 px-4 py-2 rounded-lg border border-gray-700">
            <FiFilter className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-gray-800 p-4 rounded-xl">
          <p className="text-sm text-gray-400">Total Students</p>
          <div className="flex items-center justify-between mt-2">
            <h3 className="text-2xl font-bold">42</h3>
            <div className="p-2 rounded-full bg-blue-500/10">
              <FiUser className="w-5 h-5 text-blue-400" />
            </div>
          </div>
        </div>
        <div className="bg-gray-800 p-4 rounded-xl">
          <p className="text-sm text-gray-400">Average Grade</p>
          <div className="flex items-center justify-between mt-2">
            <h3 className="text-2xl font-bold">B+</h3>
            <div className="p-2 rounded-full bg-green-500/10">
              <FiAward className="w-5 h-5 text-green-400" />
            </div>
          </div>
        </div>
        <div className="bg-gray-800 p-4 rounded-xl">
          <p className="text-sm text-gray-400">Assignments Graded</p>
          <div className="flex items-center justify-between mt-2">
            <h3 className="text-2xl font-bold">36/42</h3>
            <div className="p-2 rounded-full bg-yellow-500/10">
              <FiClock className="w-5 h-5 text-yellow-400" />
            </div>
          </div>
        </div>
        <div className="bg-gray-800 p-4 rounded-xl">
          <p className="text-sm text-gray-400">Class Average</p>
          <div className="flex items-center justify-between mt-2">
            <h3 className="text-2xl font-bold">87.5%</h3>
            <div className="p-2 rounded-full bg-purple-500/10">
              <FiPrinter className="w-5 h-5 text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Grades Table */}
      <div className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-200 mb-4">Student Grades</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-700">
              <thead>
                <tr className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  <th className="px-6 py-3">Student</th>
                  <th className="px-6 py-3">Assignment</th>
                  <th className="px-6 py-3">Submitted</th>
                  <th className="px-6 py-3 text-right">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {filteredGrades.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-700/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-600 flex items-center justify-center text-gray-300 font-medium">
                          {item.student.charAt(0)}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-white">{item.student}</div>
                          <div className="text-xs text-gray-400">ID: {item.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-300">{item.assignment}</div>
                      <div className="text-xs text-gray-500">Due: {item.submitted}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                      {item.submitted}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getGradeColor(item.grade)} text-white`}>
                        {item.grade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Grades;