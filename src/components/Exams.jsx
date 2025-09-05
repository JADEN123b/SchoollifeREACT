import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  FiCalendar, 
  FiClock, 
  FiBookOpen, 
  FiUsers, 
  FiPlus, 
  FiFilter, 
  FiSearch,
  FiEdit2,
  FiTrash2,
  FiDownload,
  FiPrinter,
  FiChevronDown,
  FiChevronUp,
  FiCheckCircle,
  FiXCircle,
  FiClock as FiClockIcon,
  FiBarChart2
} from 'react-icons/fi';

const Exams = () => {
  const { darkMode } = useTheme();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [showAddExamModal, setShowAddExamModal] = useState(false);
  const [showResultsModal, setShowResultsModal] = useState(false);
  const [selectedExam, setSelectedExam] = useState(null);

  // Sample data - replace with actual data from your API
  const examData = {
    upcoming: [
      {
        id: 1,
        title: 'Midterm Examinations',
        subject: 'Mathematics',
        class: 'Grade 10A',
        date: '2023-10-15',
        startTime: '09:00',
        endTime: '11:00',
        duration: '2 hours',
        totalMarks: 100,
        status: 'scheduled',
        room: 'Room 101',
        supervisor: 'John Smith'
      },
      {
        id: 2,
        title: 'Science Practical',
        subject: 'Physics',
        class: 'Grade 11B',
        date: '2023-10-18',
        startTime: '10:30',
        endTime: '12:30',
        duration: '2 hours',
        totalMarks: 50,
        status: 'scheduled',
        room: 'Science Lab 2',
        supervisor: 'Sarah Johnson'
      },
      {
        id: 3,
        title: 'English Literature',
        subject: 'English',
        class: 'Grade 9C',
        date: '2023-10-20',
        startTime: '13:00',
        endTime: '15:00',
        duration: '2 hours',
        totalMarks: 80,
        status: 'scheduled',
        room: 'Room 205',
        supervisor: 'Michael Brown'
      }
    ],
    completed: [
      {
        id: 4,
        title: 'First Term Exams',
        subject: 'Chemistry',
        class: 'Grade 12A',
        date: '2023-09-20',
        startTime: '09:00',
        endTime: '12:00',
        duration: '3 hours',
        totalMarks: 100,
        status: 'graded',
        averageScore: 78.5,
        highestScore: 98,
        lowestScore: 45,
        studentsTaken: 45,
        passed: 42
      },
      {
        id: 5,
        title: 'Mathematics Quiz',
        subject: 'Mathematics',
        class: 'Grade 10B',
        date: '2023-09-15',
        startTime: '11:00',
        endTime: '12:00',
        duration: '1 hour',
        totalMarks: 50,
        status: 'graded',
        averageScore: 65.2,
        highestScore: 50,
        lowestScore: 25,
        studentsTaken: 38,
        passed: 32
      }
    ]
  };

  const renderStatusBadge = (status) => {
    switch (status) {
      case 'scheduled':
        return (
          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            Scheduled
          </span>
        );
      case 'in-progress':
        return (
          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
            In Progress
          </span>
        );
      case 'graded':
        return (
          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
            Graded
          </span>
        );
      default:
        return (
          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200">
            {status}
          </span>
        );
    }
  };

  const renderExamCard = (exam) => {
    return (
      <div key={exam.id} className={`p-4 rounded-lg border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} shadow-sm hover:shadow-md transition-shadow`}>
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-medium">{exam.title}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{exam.subject} • {exam.class}</p>
          </div>
          <div className="flex space-x-2">
            <button 
              className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
              onClick={() => {
                setSelectedExam(exam);
                setShowAddExamModal(true);
              }}
            >
              <FiEdit2 size={16} />
            </button>
            <button className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400">
              <FiTrash2 size={16} />
            </button>
          </div>
        </div>
        
        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center">
            <FiCalendar className="mr-2 text-gray-500 dark:text-gray-400" />
            <span>{new Date(exam.date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center">
            <FiClock className="mr-2 text-gray-500 dark:text-gray-400" />
            <span>{exam.startTime} - {exam.endTime} ({exam.duration})</span>
          </div>
          <div className="flex items-center">
            <FiBookOpen className="mr-2 text-gray-500 dark:text-gray-400" />
            <span>Max Marks: {exam.totalMarks}</span>
          </div>
          <div className="flex items-center">
            <FiUsers className="mr-2 text-gray-500 dark:text-gray-400" />
            <span>{exam.room}</span>
          </div>
        </div>
        
        <div className="mt-4 flex justify-between items-center">
          {renderStatusBadge(exam.status)}
          <div className="flex space-x-2">
            {exam.status === 'graded' && (
              <button 
                onClick={() => {
                  setSelectedExam(exam);
                  setShowResultsModal(true);
                }}
                className="text-sm px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-md hover:bg-blue-100 dark:hover:bg-blue-800/50 flex items-center"
              >
                <FiBarChart2 className="mr-1" /> View Results
              </button>
            )}
            <button className="text-sm px-3 py-1 bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-600 flex items-center">
              <FiDownload className="mr-1" /> Download
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderResultsModal = () => {
    if (!selectedExam) return null;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className={`w-full max-w-4xl rounded-lg shadow-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} p-6`}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">Exam Results: {selectedExam.title}</h3>
            <button 
              onClick={() => setShowResultsModal(false)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <FiXCircle size={24} />
            </button>
          </div>
          
          <div className="mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/30">
                <p className="text-sm text-blue-700 dark:text-blue-300">Average Score</p>
                <p className="text-2xl font-bold">{selectedExam.averageScore}%</p>
              </div>
              <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/30">
                <p className="text-sm text-green-700 dark:text-green-300">Highest Score</p>
                <p className="text-2xl font-bold">{selectedExam.highestScore}/{selectedExam.totalMarks}</p>
              </div>
              <div className="p-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/30">
                <p className="text-sm text-yellow-700 dark:text-yellow-300">Pass Rate</p>
                <p className="text-2xl font-bold">
                  {Math.round((selectedExam.passed / selectedExam.studentsTaken) * 100)}%
                </p>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Student</th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Score</th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Grade</th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className={`divide-y divide-gray-200 dark:divide-gray-700 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                  {[...Array(5)].map((_, i) => (
                    <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-6 py-4 whitespace-nowrap text-sm">Student {i + 1}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {Math.floor(Math.random() * selectedExam.totalMarks)}/{selectedExam.totalMarks}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {['A', 'B', 'C', 'D', 'F'][Math.floor(Math.random() * 5)]}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {Math.random() > 0.3 ? (
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                            Passed
                          </span>
                        ) : (
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                            Failed
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 mt-6">
            <button 
              onClick={() => setShowResultsModal(false)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Close
            </button>
            <button className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <FiDownload className="inline mr-1" /> Export Results
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderAddExamModal = () => {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className={`w-full max-w-2xl rounded-lg shadow-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} p-6`}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">
              {selectedExam ? 'Edit Exam' : 'Schedule New Exam'}
            </h3>
            <button 
              onClick={() => {
                setShowAddExamModal(false);
                setSelectedExam(null);
              }}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <FiXCircle size={24} />
            </button>
          </div>
          
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Exam Title</label>
                <input 
                  type="text" 
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  defaultValue={selectedExam?.title || ''}
                  placeholder="e.g., Midterm Examinations"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Subject</label>
                <select className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600">
                  <option>Select Subject</option>
                  <option>Mathematics</option>
                  <option>Science</option>
                  <option>English</option>
                  <option>History</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Class</label>
                <select className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600">
                  <option>Select Class</option>
                  <option>Grade 9A</option>
                  <option>Grade 9B</option>
                  <option>Grade 10A</option>
                  <option>Grade 10B</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Date</label>
                <input 
                  type="date" 
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  defaultValue={selectedExam?.date || ''}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Start Time</label>
                <input 
                  type="time" 
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  defaultValue={selectedExam?.startTime || ''}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Duration</label>
                <select className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600">
                  <option>30 minutes</option>
                  <option>1 hour</option>
                  <option>1.5 hours</option>
                  <option>2 hours</option>
                  <option>2.5 hours</option>
                  <option>3 hours</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Total Marks</label>
                <input 
                  type="number" 
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  defaultValue={selectedExam?.totalMarks || 100}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Room</label>
                <input 
                  type="text" 
                  className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  defaultValue={selectedExam?.room || ''}
                  placeholder="e.g., Room 101"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Instructions</label>
              <textarea 
                rows="3" 
                className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                placeholder="Any special instructions for the exam..."
              ></textarea>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4">
              <button 
                type="button"
                onClick={() => {
                  setShowAddExamModal(false);
                  setSelectedExam(null);
                }}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button 
                type="button"
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                {selectedExam ? 'Update Exam' : 'Schedule Exam'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="container mx-auto p-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Examinations</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Manage and schedule all examinations
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <button 
              onClick={() => setShowAddExamModal(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <FiPlus className="mr-2" /> Schedule New Exam
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'upcoming'
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-500'
              }`}
            >
              Upcoming Exams
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'completed'
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-500'
              }`}
            >
              Completed Exams
            </button>
          </nav>
        </div>

        {/* Search and Filter */}
        <div className={`mb-6 p-4 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0 md:space-x-4">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className={`block w-full pl-10 pr-3 py-2 border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'} rounded-md leading-5 placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
                placeholder="Search exams..."
              />
            </div>
            <div className="flex space-x-3">
              <div className="relative">
                <select className={`appearance-none pl-3 pr-8 py-2 border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-700'} rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}>
                  <option>All Subjects</option>
                  <option>Mathematics</option>
                  <option>Science</option>
                  <option>English</option>
                  <option>History</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  <FiChevronDown className="h-4 w-4 text-gray-400" />
                </div>
              </div>
              <div className="relative">
                <select className={`appearance-none pl-3 pr-8 py-2 border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-700'} rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}>
                  <option>All Classes</option>
                  <option>Grade 9A</option>
                  <option>Grade 9B</option>
                  <option>Grade 10A</option>
                  <option>Grade 10B</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  <FiChevronDown className="h-4 w-4 text-gray-400" />
                </div>
              </div>
              <button className="inline-flex items-center px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                <FiFilter className="mr-1" /> Filter
              </button>
            </div>
          </div>
        </div>

        {/* Exam Cards */}
        <div className="grid grid-cols-1 gap-6">
          {examData[activeTab]?.length > 0 ? (
            examData[activeTab].map(exam => renderExamCard(exam))
          ) : (
            <div className={`text-center py-12 px-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow`}>
              <FiBookOpen className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No {activeTab} exams</h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {activeTab === 'upcoming' 
                  ? 'Schedule a new exam to get started.' 
                  : 'No completed exams found.'}
              </p>
              {activeTab === 'upcoming' && (
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setShowAddExamModal(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <FiPlus className="-ml-1 mr-2 h-5 w-5" />
                    New Exam
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showAddExamModal && renderAddExamModal()}
      {showResultsModal && renderResultsModal()}
    </div>
  );
};

export default Exams;
