import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  FiPlus, 
  FiEdit2, 
  FiTrash2, 
  FiSearch, 
  FiFilter,
  FiChevronLeft,
  FiChevronRight
} from 'react-icons/fi';

const Classes = () => {
  const { darkMode } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const classesPerPage = 8;

  // Sample data - replace with actual data from your API
  const classesData = [
    { id: 1, name: 'Mathematics 101', code: 'MATH101', teacher: 'John Smith', students: 25, schedule: 'Mon, Wed, Fri 9:00 AM' },
    { id: 2, name: 'English Literature', code: 'ENG201', teacher: 'Sarah Johnson', students: 20, schedule: 'Tue, Thu 11:00 AM' },
    { id: 3, name: 'Computer Science', code: 'CS301', teacher: 'Michael Brown', students: 30, schedule: 'Mon, Wed 2:00 PM' },
    { id: 4, name: 'Physics', code: 'PHY101', teacher: 'Emily Davis', students: 22, schedule: 'Tue, Thu, Fri 10:00 AM' },
    { id: 5, name: 'Chemistry', code: 'CHEM201', teacher: 'Robert Wilson', students: 18, schedule: 'Mon, Wed, Fri 1:00 PM' },
    { id: 6, name: 'Biology', code: 'BIO101', teacher: 'Jennifer Lee', students: 24, schedule: 'Tue, Thu 2:00 PM' },
    { id: 7, name: 'History', code: 'HIST202', teacher: 'David Clark', students: 19, schedule: 'Mon, Wed, Fri 11:00 AM' },
    { id: 8, name: 'Art', code: 'ART101', teacher: 'Lisa Anderson', students: 15, schedule: 'Thu 3:00 PM' },
  ];

  // Filter classes based on search term
  const filteredClasses = classesData.filter(
    cls => 
      cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cls.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cls.teacher.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get current classes
  const indexOfLastClass = currentPage * classesPerPage;
  const indexOfFirstClass = indexOfLastClass - classesPerPage;
  const currentClasses = filteredClasses.slice(indexOfFirstClass, indexOfLastClass);
  const totalPages = Math.ceil(filteredClasses.length / classesPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Handle class deletion
  const handleDelete = (id) => {
    // Add delete functionality here
    console.log(`Delete class with ID: ${id}`);
  };

  return (
    <div className={`min-h-screen w-full ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'}`}>
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-1">Classes</h1>
            <p className="text-base text-gray-500 dark:text-gray-400">
              Manage all classes and their details
            </p>
          </div>
          <button 
            className="mt-4 md:mt-0 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center text-base font-medium transition-colors"
            onClick={() => console.log('Add new class')}
          >
            <FiPlus className="mr-2 text-lg" />
            Add New Class
          </button>
        </div>

        {/* Search and Filter */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1 max-w-2xl">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-gray-400 text-lg" />
              </div>
              <input
                type="text"
                placeholder="Search classes by name, code, or teacher..."
                className={`w-full pl-10 pr-4 py-2.5 text-base border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                  darkMode ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button 
              className="px-5 py-2.5 border rounded-lg flex items-center justify-center text-base font-medium transition-colors hover:bg-gray-50 dark:hover:bg-gray-800 dark:border-gray-700"
              onClick={() => console.log('Open filters')}
            >
              <FiFilter className="mr-2 text-lg" />
              Filter
            </button>
          </div>

          {/* Classes Table */}
          <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className={`${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <tr>
                    <th scope="col" className="px-6 py-3.5 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Class Name
                    </th>
                    <th scope="col" className="px-6 py-3.5 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Code
                    </th>
                    <th scope="col" className="px-6 py-3.5 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Teacher
                    </th>
                    <th scope="col" className="px-6 py-3.5 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Students
                    </th>
                    <th scope="col" className="px-6 py-3.5 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Schedule
                    </th>
                    <th scope="col" className="px-6 py-3.5 text-right text-sm font-semibold text-gray-700 dark:text-gray-300">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
              </thead>
              <tbody className={`divide-y divide-gray-200 dark:divide-gray-700 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
                {currentClasses.length > 0 ? (
                  currentClasses.map((cls) => (
                    <tr key={cls.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{cls.name}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-500 dark:text-gray-400">{cls.code}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900 dark:text-gray-100">{cls.teacher}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                          cls.students > 25 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                            : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                        }`}>
                          {cls.students} Students
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-500 dark:text-gray-400">{cls.schedule}</div>
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-medium">
                        <button 
                          className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 mr-4"
                          onClick={() => console.log('Edit', cls.id)}
                          aria-label={`Edit ${cls.name}`}
                        >
                          <FiEdit2 className="inline-block w-5 h-5" />
                        </button>
                        <button 
                          className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                          onClick={() => handleDelete(cls.id)}
                          aria-label={`Delete ${cls.name}`}
                        >
                          <FiTrash2 className="inline-block w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-6 py-8 text-center">
                      <div className="text-gray-500 dark:text-gray-400">No classes found</div>
                    </td>
                  </tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                      Students
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                      Schedule
                    </th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className={`divide-y divide-gray-200 dark:divide-gray-700 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
                  {currentClasses.length > 0 ? (
                    currentClasses.map((cls) => (
                      <tr key={cls.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium">{cls.name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500 dark:text-gray-400">{cls.code}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">{cls.teacher}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm">{cls.students}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500 dark:text-gray-400">{cls.schedule}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 mr-4">
                            <FiEdit2 className="inline-block" />
                          </button>
                          <button 
                            className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                            onClick={() => handleDelete(cls.id)}
                          >
                            <FiTrash2 className="inline-block" />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="px-6 py-4 text-center text-sm text-gray-500">
                        No classes found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {filteredClasses.length > classesPerPage && (
              <div className={`flex items-center justify-between px-4 py-3 ${darkMode ? 'bg-gray-800' : 'bg-white'} border-t border-gray-200 dark:border-gray-700`}>
                <div className="flex-1 flex justify-between sm:hidden">
                  <button
                    onClick={() => currentPage > 1 && paginate(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-white text-gray-700'} ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}`}
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => currentPage < totalPages && paginate(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-white text-gray-700'} ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}`}
                  >
                    Next
                  </button>
                </div>
                <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                  <div>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-700'}`}>
                      Showing <span className="font-medium">{indexOfFirstClass + 1}</span> to{' '}
                      <span className="font-medium">
                        {Math.min(indexOfLastClass, filteredClasses.length)}
                      </span>{' '}
                      of <span className="font-medium">{filteredClasses.length}</span> results
                    </p>
                  </div>
                  <div>
                    <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                      <button
                        onClick={() => paginate(1)}
                        disabled={currentPage === 1}
                        className={`relative inline-flex items-center px-2 py-2 rounded-l-md border ${darkMode ? 'bg-gray-800 border-gray-700 text-gray-300' : 'bg-white border-gray-300 text-gray-500'} ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}`}
                      >
                        <span className="sr-only">First</span>
                        <FiChevronLeft className="h-5 w-5" />
                      </button>
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        let pageNum;
                        if (totalPages <= 5) {
                          pageNum = i + 1;
                        } else if (currentPage <= 3) {
                          pageNum = i + 1;
                        } else if (currentPage >= totalPages - 2) {
                          pageNum = totalPages - 4 + i;
                        } else {
                          pageNum = currentPage - 2 + i;
                        }
                        
                        return (
                          <button
                            key={pageNum}
                            onClick={() => paginate(pageNum)}
                            className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${currentPage === pageNum 
                              ? 'z-10 bg-blue-50 border-blue-500 text-blue-600 dark:bg-blue-900 dark:border-blue-700 dark:text-blue-300' 
                              : `${darkMode ? 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'}`}`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                      <button
                        onClick={() => paginate(totalPages)}
                        disabled={currentPage === totalPages}
                        className={`relative inline-flex items-center px-2 py-2 rounded-r-md border ${darkMode ? 'bg-gray-800 border-gray-700 text-gray-300' : 'bg-white border-gray-300 text-gray-500'} ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}`}
                      >
                        <span className="sr-only">Last</span>
                        <FiChevronRight className="h-5 w-5" />
                      </button>
                    </nav>
                  </div>
                </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Classes;
