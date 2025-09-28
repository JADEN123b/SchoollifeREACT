import React, { useState } from 'react';

const Grades = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Dummy data
  const studentsGrades = [
    { id: 1, student: 'John Doe', assignment: 'Math Homework', submitted: '2023-05-15', grade: 'A' },
    { id: 2, student: 'Jane Smith', assignment: 'Science Project', submitted: '2023-05-14', grade: 'B+' },
    { id: 3, student: 'Michael Johnson', assignment: 'History Essay', submitted: '2023-05-16', grade: 'A-' },
    { id: 4, student: 'Emily Davis', assignment: 'English Literature', submitted: '2023-05-13', grade: 'B' },
    { id: 5, student: 'Robert Wilson', assignment: 'Physics Lab', submitted: '2023-05-17', grade: 'A+' },
  ];

  const filteredGrades = studentsGrades.filter(grade => 
    grade.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
    grade.assignment.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getGradeColor = (grade) => {
    if (grade.includes('A')) return 'bg-blue-600';
    if (grade.includes('B')) return 'bg-green-600';
    if (grade.includes('C')) return 'bg-yellow-600';
    if (grade.includes('D')) return 'bg-orange-600';
    return 'bg-red-600';
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Gradebook</h1>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search students or assignments..."
            className="block w-full pl-10 pr-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      
      <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <thead>
              <tr className="text-left text-gray-300 text-sm">
                <th className="pb-4 font-medium">Student</th>
                <th className="pb-4 font-medium">Assignment</th>
                <th className="pb-4 font-medium">Submitted</th>
                <th className="pb-4 text-right font-medium">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {filteredGrades.map((item) => (
                <tr key={item.id} className="hover:bg-gray-700/50 transition-colors">
                  <td className="py-4">
                    <div className="font-medium text-white">{item.student}</div>
                    <div className="text-sm text-gray-400">ID: {item.id}</div>
                  </td>
                  <td className="py-4">
                    <div className="text-white">{item.assignment}</div>
                    <div className="text-sm text-gray-400">Due: {item.submitted}</div>
                  </td>
                  <td className="py-4 text-gray-300">{item.submitted}</td>
                  <td className="py-4 text-right">
                    <span className={`inline-flex items-center justify-center w-12 px-3 py-1 rounded-full text-sm font-semibold text-white ${getGradeColor(item.grade)}`}>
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
  );
};

export default Grades;