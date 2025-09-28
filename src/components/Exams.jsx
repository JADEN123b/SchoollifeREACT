import React, { useState } from 'react';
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
          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-900 text-blue-100">
            Scheduled
          </span>
        );
      case 'in-progress':
        return (
          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-900 text-yellow-100">
            In Progress
          </span>
        );
      case 'graded':
        return (
          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-900 text-green-100">
            Graded
          </span>
        );
      default:
        return (
          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-700 text-gray-300">
            {status}
          </span>
        );
    }
  };

  const renderExamCard = (exam) => {
    return (
      <div key={exam.id} className="p-4 rounded-lg border border-gray-700 bg-gray-800 shadow-sm hover:shadow-lg transition-shadow">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-medium text-white">{exam.title}</h3>
            <p className="text-sm text-gray-400">{exam.subject} • {exam.class}</p>
          </div>
          <div className="flex space-x-2">
            <button 
              className="p-1.5 rounded-full hover:bg-gray-700 text-gray-400 hover:text-blue-400 transition-colors"
              onClick={() => {
                setSelectedExam(exam);
                setShowAddExamModal(true);
              }}
            >
              <FiEdit2 size={16} />
            </button>
            <button className="p-1.5 rounded-full hover:bg-gray-700 text-gray-400 hover:text-red-400 transition-colors">
              <FiTrash2 size={16} />
            </button>
          </div>
        </div>
        
        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center text-gray-300">
            <FiCalendar className="mr-2 text-gray-400" />
            <span>{new Date(exam.date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center text-gray-300">
            <FiClock className="mr-2 text-gray-400" />
            <span>{exam.startTime} - {exam.endTime} ({exam.duration})</span>
          </div>
          <div className="flex items-center text-gray-300">
            <FiBookOpen className="mr-2 text-gray-400" />
            <span>Max Marks: {exam.totalMarks}</span>
          </div>
          <div className="flex items-center text-gray-300">
            <FiUsers className="mr-2 text-gray-400" />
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
                className="text-sm px-3 py-1 bg-blue-900 text-blue-200 rounded-md hover:bg-blue-800 flex items-center transition-colors"
              >
                <FiBarChart2 className="mr-1" /> View Results
              </button>
            )}
            <button className="text-sm px-3 py-1 bg-gray-700 text-gray-300 rounded-md hover:bg-gray-600 flex items-center transition-colors">
              <FiDownload className="mr-1" /> Download
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 bg-gray-900 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h1 className="text-2xl font-bold text-white mb-4 md:mb-0">Examinations</h1>
        <div className="flex space-x-4">
          <button 
            onClick={() => setShowAddExamModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center transition-colors"
          >
            <FiPlus className="mr-2" />
            Schedule Exam
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-700 mb-6">
        <nav className="-mb-px flex space-x-8">
          {['upcoming', 'completed'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === tab 
                ? 'border-blue-500 text-blue-400' 
                : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-400'}`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
              <span className="ml-2 bg-gray-700 rounded-full px-2.5 py-0.5 text-xs font-medium">
                {examData[tab].length}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Search and Filter */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search exams..."
              className="block w-full pl-10 pr-3 py-2 border border-gray-600 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <select
              className="w-full p-2 border border-gray-600 rounded-md bg-gray-700 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option>All Subjects</option>
              <option>Mathematics</option>
              <option>Science</option>
              <option>English</option>
              <option>History</option>
            </select>
          </div>
          <div>
            <select
              className="w-full p-2 border border-gray-600 rounded-md bg-gray-700 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option>All Classes</option>
              <option>Grade 9</option>
              <option>Grade 10</option>
              <option>Grade 11</option>
              <option>Grade 12</option>
            </select>
          </div>
        </div>
      </div>

      {/* Exams Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {examData[activeTab].map((exam) => renderExamCard(exam))}
      </div>

      {/* No Exams Message */}
      {examData[activeTab].length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <FiCalendar size={48} className="mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-300">No {activeTab} exams</h3>
          <p className="mt-1 text-sm text-gray-500">
            {activeTab === 'upcoming' 
              ? 'There are no upcoming exams scheduled.' 
              : 'No completed exams found.'}
          </p>
        </div>
      )}

      {/* Add/Edit Exam Modal */}
      {showAddExamModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl">
            <div className="px-6 py-4 border-b border-gray-700">
              <h2 className="text-xl font-semibold text-white">
                {selectedExam ? 'Edit Exam' : 'Schedule New Exam'}
              </h2>
            </div>
            <div className="p-6">
              {/* Form fields would go here */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Exam Title</label>
                  <input 
                    type="text" 
                    className="w-full p-2 border border-gray-600 rounded-md bg-gray-700 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    defaultValue={selectedExam?.title || ''}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Subject</label>
                  <select className="w-full p-2 border border-gray-600 rounded-md bg-gray-700 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Select Subject</option>
                    <option>Mathematics</option>
                    <option>Science</option>
                    <option>English</option>
                  </select>
                </div>
                {/* More form fields... */}
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-700 flex justify-end space-x-3">
              <button 
                onClick={() => {
                  setShowAddExamModal(false);
                  setSelectedExam(null);
                }}
                className="px-4 py-2 border border-gray-600 rounded-md text-gray-300 hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                {selectedExam ? 'Update Exam' : 'Schedule Exam'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results Modal */}
      {showResultsModal && selectedExam && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-4xl">
            <div className="px-6 py-4 border-b border-gray-700 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-white">
                Exam Results: {selectedExam.title}
              </h2>
              <button 
                onClick={() => setShowResultsModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <FiXCircle size={24} />
              </button>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-gray-700 p-4 rounded-lg">
                  <h3 className="text-sm font-medium text-gray-400">Average Score</h3>
                  <p className="text-2xl font-bold text-white">{selectedExam.averageScore}%</p>
                </div>
                <div className="bg-gray-700 p-4 rounded-lg">
                  <h3 className="text-sm font-medium text-gray-400">Highest Score</h3>
                  <p className="text-2xl font-bold text-green-400">{selectedExam.highestScore}%</p>
                </div>
                <div className="bg-gray-700 p-4 rounded-lg">
                  <h3 className="text-sm font-medium text-gray-400">Pass Rate</h3>
                  <p className="text-2xl font-bold text-blue-400">
                    {Math.round((selectedExam.passed / selectedExam.studentsTaken) * 100)}%
                  </p>
                </div>
              </div>
              
              <div className="mt-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-medium text-white">Performance Overview</h3>
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 text-sm bg-gray-700 text-gray-300 rounded-md hover:bg-gray-600 transition-colors">
                      <FiDownload className="inline mr-1" /> Export
                    </button>
                    <button className="px-3 py-1 text-sm bg-gray-700 text-gray-300 rounded-md hover:bg-gray-600 transition-colors">
                      <FiPrinter className="inline mr-1" /> Print
                    </button>
                  </div>
                </div>
                
                {/* Placeholder for chart */}
                <div className="bg-gray-700 rounded-lg p-6 h-64 flex items-center justify-center">
                  <p className="text-gray-400">Performance chart would be displayed here</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Exams;
