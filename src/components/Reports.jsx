import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  FiSearch, 
  FiFilter, 
  FiDownload,
  FiPrinter,
  FiChevronDown,
  FiChevronUp,
  FiCalendar,
  FiUsers,
  FiBookOpen,
  FiBarChart2,
  FiPieChart
} from 'react-icons/fi';

const Reports = () => {
  const { darkMode } = useTheme();
  const [expandedReport, setExpandedReport] = useState(null);
  const [selectedReport, setSelectedReport] = useState('attendance');
  const [dateRange, setDateRange] = useState({
    start: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  });

  const reportTypes = [
    { id: 'attendance', name: 'Attendance Report', icon: <FiUsers className="mr-2" />, description: 'Detailed attendance records and statistics' },
    { id: 'academic', name: 'Academic Performance', icon: <FiBookOpen className="mr-2" />, description: 'Student grades and academic progress' },
    { id: 'financial', name: 'Financial Summary', icon: <FiBarChart2 className="mr-2" />, description: 'Revenue, expenses, and financial overview' },
    { id: 'enrollment', name: 'Enrollment Statistics', icon: <FiUsers className="mr-2" />, description: 'Student enrollment trends and demographics' },
  ];

  // Sample data - replace with actual data from your API
  const reportData = {
    attendance: {
      title: 'Attendance Report',
      description: 'Detailed attendance records and statistics',
      columns: ['Date', 'Present', 'Absent', 'Late', 'Total Students'],
      rows: [
        { date: '2023-09-01', present: 120, absent: 5, late: 8, total: 133 },
        { date: '2023-09-02', present: 118, absent: 7, late: 10, total: 135 },
        { date: '2023-09-03', present: 122, absent: 3, late: 5, total: 133 },
      ],
      summary: {
        totalPresent: 360,
        totalAbsent: 15,
        totalLate: 23,
        averageAttendance: '92.5%'
      }
    },
    academic: {
      title: 'Academic Performance',
      description: 'Student grades and academic progress',
      columns: ['Subject', 'Average Grade', 'Highest', 'Lowest', 'Pass Rate'],
      rows: [
        { subject: 'Mathematics', average: '85%', highest: '98%', lowest: '65%', passRate: '95%' },
        { subject: 'English', average: '82%', highest: '97%', lowest: '60%', passRate: '92%' },
        { subject: 'Science', average: '88%', highest: '99%', lowest: '70%', passRate: '97%' },
      ]
    },
    financial: {
      title: 'Financial Summary',
      description: 'Revenue, expenses, and financial overview',
      columns: ['Category', 'Amount', 'Budget', 'Variance'],
      rows: [
        { category: 'Tuition', amount: '$45,000', budget: '$48,000', variance: '-$3,000' },
        { category: 'Salaries', amount: '$28,000', budget: '$30,000', variance: '+$2,000' },
        { category: 'Facilities', amount: '$12,500', budget: '$12,000', variance: '-$500' },
      ],
      summary: {
        totalRevenue: '$45,000',
        totalExpenses: '$40,500',
        netIncome: '$4,500'
      }
    },
    enrollment: {
      title: 'Enrollment Statistics',
      description: 'Student enrollment trends and demographics',
      columns: ['Grade', 'Students', 'Male', 'Female', 'New Students'],
      rows: [
        { grade: 'Grade 1', students: 45, male: 22, female: 23, newStudents: 12 },
        { grade: 'Grade 2', students: 42, male: 20, female: 22, newStudents: 8 },
        { grade: 'Grade 3', students: 48, male: 24, female: 24, newStudents: 10 },
      ],
      summary: {
        totalStudents: 135,
        totalMale: 66,
        totalFemale: 69,
        totalNewStudents: 30
      }
    }
  };

  const toggleReport = (reportId) => {
    setExpandedReport(expandedReport === reportId ? null : reportId);
    setSelectedReport(reportId);
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    setDateRange(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const currentReport = reportData[selectedReport] || reportData.attendance;

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-800'}`}>
      <div className="container mx-auto p-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Reports</h1>
          <div className="flex space-x-4">
            <div className="relative">
              <button className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 px-4 py-2 rounded-lg flex items-center">
                <FiCalendar className="mr-2" />
                {new Date(dateRange.start).toLocaleDateString()} - {new Date(dateRange.end).toLocaleDateString()}
                <FiChevronDown className="ml-2" />
              </button>
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-4 z-10 hidden">
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1 dark:text-gray-300">Start Date</label>
                    <input
                      type="date"
                      name="start"
                      value={dateRange.start}
                      onChange={handleDateChange}
                      className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 dark:text-gray-300">End Date</label>
                    <input
                      type="date"
                      name="end"
                      value={dateRange.end}
                      onChange={handleDateChange}
                      className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                    />
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md">
                    Apply Date Range
                  </button>
                </div>
              </div>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center">
              <FiDownload className="mr-2" />
              Export
            </button>
            <button className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white px-4 py-2 rounded-lg flex items-center">
              <FiPrinter className="mr-2" />
              Print
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          {reportTypes.map((report) => (
            <div 
              key={report.id}
              onClick={() => toggleReport(report.id)}
              className={`p-4 rounded-lg cursor-pointer transition-all ${
                selectedReport === report.id 
                  ? 'bg-blue-100 dark:bg-blue-900 border-2 border-blue-500' 
                  : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-md'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="p-2 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
                    {report.icon}
                  </div>
                  <div className="ml-3">
                    <h3 className="font-medium">{report.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{report.description}</p>
                  </div>
                </div>
                {expandedReport === report.id ? <FiChevronUp /> : <FiChevronDown />}
              </div>
              
              {expandedReport === report.id && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md text-sm">
                    Generate Report
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold">{currentReport.title}</h2>
              <p className="text-gray-500 dark:text-gray-400">{currentReport.description}</p>
            </div>
            <div className="flex space-x-2">
              <select 
                className="border rounded-md px-3 py-2 text-sm bg-white dark:bg-gray-700 dark:border-gray-600"
                value={selectedReport}
                onChange={(e) => setSelectedReport(e.target.value)}
              >
                {reportTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  {currentReport.columns.map((column, index) => (
                    <th 
                      key={index}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {currentReport.rows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    {Object.values(row).map((value, colIndex) => (
                      <td 
                        key={colIndex} 
                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-800 dark:text-gray-200"
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {currentReport.summary && (
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-medium mb-4">Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {Object.entries(currentReport.summary).map(([key, value]) => (
                  <div 
                    key={key}
                    className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg"
                  >
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                    <div className="mt-1 text-lg font-semibold">
                      {value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex justify-between items-center">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Report generated on {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}
            </div>
            <div className="flex space-x-2">
              <button className="flex items-center text-sm text-blue-600 dark:text-blue-400 hover:underline">
                <FiDownload className="mr-1" /> Download PDF
              </button>
              <span className="text-gray-300 dark:text-gray-600">|</span>
              <button className="flex items-center text-sm text-blue-600 dark:text-blue-400 hover:underline">
                <FiPrinter className="mr-1" /> Print
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
