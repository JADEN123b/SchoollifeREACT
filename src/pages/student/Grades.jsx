import React, { useState } from 'react';
import { FiAward, FiDownload, FiBarChart2 } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// --- Sample Data ---
const terms = ['Fall 2024', 'Spring 2024', 'Fall 2023'];
const gradeData = {
  'Fall 2024': [
    {
      id: 1,
      code: 'MATH-201',
      name: 'Advanced Calculus',
      letterGrade: 'A',
      currentGrade: 94.5,
      assignments: [
        { name: 'Homework 1', score: 92, weight: 10, maxScore: 100 },
        { name: 'Midterm Exam', score: 88, weight: 30, maxScore: 100 },
        { name: 'Final Project', score: 95, weight: 60, maxScore: 100 },
      ],
      chartData: [
        { name: 'A', students: 25 },
        { name: 'B', students: 15 },
        { name: 'C', students: 8 },
        { name: 'D', students: 2 },
        { name: 'F', students: 1 },
      ]
    },
    {
      id: 2,
      code: 'PHYS-101',
      name: 'Physics I',
      letterGrade: 'B+',
      currentGrade: 88.0,
      assignments: [
        { name: 'Lab Report 1', score: 98, weight: 20, maxScore: 100 },
        { name: 'Midterm', score: 85, weight: 40, maxScore: 100 },
        { name: 'Final Exam', score: 82, weight: 40, maxScore: 100 },
      ],
      chartData: [
        { name: 'A', students: 12 },
        { name: 'B', students: 20 },
        { name: 'C', students: 10 },
        { name: 'D', students: 5 },
        { name: 'F', students: 3 },
      ]
    },
    {
      id: 3,
      code: 'ENGL-302',
      name: 'Modern American Literature',
      letterGrade: 'A-',
      currentGrade: 91.0,
      assignments: [
        { name: 'Essay 1', score: 90, weight: 40, maxScore: 100 },
        { name: 'Midterm', score: 93, weight: 30, maxScore: 100 },
        { name: 'Final Essay', score: 92, weight: 30, maxScore: 100 },
      ],
      chartData: [
        { name: 'A', students: 18 },
        { name: 'B', students: 10 },
        { name: 'C', students: 5 },
        { name: 'D', students: 2 },
        { name: 'F', students: 0 },
      ]
    },
  ],
  'Spring 2024': [
    {
      id: 4,
      code: 'HIST-202',
      name: 'World History Since 1500',
      letterGrade: 'B',
      currentGrade: 84.0,
      assignments: [],
      chartData: []
    }
  ],
};

// --- Helper Functions ---
const getLetterGradeColor = (grade) => {
  if (grade >= 90) return 'text-green-600';
  if (grade >= 80) return 'text-blue-600';
  if (grade >= 70) return 'text-yellow-600';
  return 'text-red-600';
};

const getGPA = (letterGrade) => {
  const gradeMap = {
    'A': 4.0, 'A-': 3.7,
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7,
    'D+': 1.3, 'D': 1.0, 'D-': 0.7, 'F': 0.0
  };
  return gradeMap[letterGrade] || 0;
};

// --- Sub-Components ---
const CourseList = ({ courses, selectedCourse, onSelectCourse }) => (
  <div className="bg-gray-800 text-white rounded-l-2xl p-6 h-full">
    <h2 className="text-xl font-bold mb-6">Courses</h2>
    <ul className="space-y-4">
      {courses.map(course => (
        <li key={course.id} className="cursor-pointer">
          <div
            onClick={() => onSelectCourse(course)}
            className={`flex items-center justify-between p-4 rounded-xl transition-colors duration-200 ${selectedCourse && selectedCourse.id === course.id ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
          >
            <div>
              <p className="font-medium">{course.name}</p>
              <p className="text-sm text-gray-400">{course.code}</p>
            </div>
            <span className={`font-bold ${getLetterGradeColor(course.currentGrade)} text-lg`}>
              {course.letterGrade}
            </span>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

const CourseDetails = ({ course }) => {
  if (!course) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        Select a course to view details.
      </div>
    );
  }

  const gpa = getGPA(course.letterGrade);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-900">{course.name}</h2>
        <div className="text-right">
          <p className="text-sm text-gray-500">Current Grade</p>
          <span className={`text-3xl font-bold ${getLetterGradeColor(course.currentGrade)}`}>
            {course.letterGrade}
          </span>
          <p className="text-sm text-gray-500">{gpa.toFixed(2)} GPA</p>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Assignment Breakdown</h3>
        <div className="overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">Assignment</th>
                <th scope="col" className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">Score</th>
                <th scope="col" className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">Weight</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {course.assignments.map((a, index) => (
                <tr key={index}>
                  <td className="py-4 px-4 whitespace-nowrap text-sm font-medium text-gray-900">{a.name}</td>
                  <td className="py-4 px-4 whitespace-nowrap text-sm text-gray-500">{a.score}/{a.maxScore}</td>
                  <td className="py-4 px-4 whitespace-nowrap text-sm text-gray-500">{a.weight}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Class Grade Distribution</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={course.chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="students" fill="#2563EB" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

// --- Main Component ---
const Grades = () => {
  const [selectedTerm, setSelectedTerm] = useState('Fall 2024');
  const [selectedCourse, setSelectedCourse] = useState(gradeData[selectedTerm][0]);

  const handleTermChange = (e) => {
    const newTerm = e.target.value;
    setSelectedTerm(newTerm);
    setSelectedCourse(gradeData[newTerm][0]); // Auto-select the first course of the new term
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      <div className="max-w-9xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0 mb-6">
          <h1 className="text-4xl font-extrabold text-gray-900">Grades</h1>
          <div className="flex items-center space-x-4">
            <select
              className="bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={selectedTerm}
              onChange={handleTermChange}
            >
              {terms.map((term) => (
                <option key={term} value={term}>{term}</option>
              ))}
            </select>
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <FiDownload className="mr-2 h-5 w-5" />
              Export
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-3">
          <CourseList
            courses={gradeData[selectedTerm]}
            selectedCourse={selectedCourse}
            onSelectCourse={setSelectedCourse}
          />
          <div className="lg:col-span-2">
            <CourseDetails course={selectedCourse} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Grades;