import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  FiDollarSign, 
  FiTrendingUp, 
  FiTrendingDown, 
  FiCreditCard, 
  FiDownload, 
  FiFilter, 
  FiSearch, 
  FiPlus,
  FiChevronDown,
  FiChevronUp,
  FiCalendar,
  FiRefreshCw,
  FiPrinter
} from 'react-icons/fi';

const Finance = () => {
  const { darkMode } = useTheme();
  const [activeTab, setActiveTab] = useState('overview');
  const [dateRange, setDateRange] = useState({
    start: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  });

  // Sample data - replace with actual data from your API
  const financialData = {
    overview: {
      balance: 45280.50,
      income: 12500.75,
      expenses: 7960.25,
      outstanding: 3250.00,
      transactions: [
        { id: 1, date: '2023-09-01', description: 'Monthly Tuition', amount: 12500.75, type: 'income', category: 'Tuition' },
        { id: 2, date: '2023-09-03', description: 'Teacher Salaries', amount: -8500.00, type: 'expense', category: 'Salaries' },
        { id: 3, date: '2023-09-05', description: 'School Supplies', amount: -1200.50, type: 'expense', category: 'Supplies' },
        { id: 4, date: '2023-09-10', description: 'Facility Maintenance', amount: -2340.25, type: 'expense', category: 'Maintenance' },
        { id: 5, date: '2023-09-15', description: 'Donation', amount: 5000.00, type: 'income', category: 'Donations' },
      ]
    },
    transactions: {
      columns: ['Date', 'Description', 'Category', 'Amount', 'Status'],
      rows: [
        { id: 1, date: '2023-09-01', description: 'Monthly Tuition', category: 'Tuition', amount: 12500.75, status: 'completed' },
        { id: 2, date: '2023-09-03', description: 'Teacher Salaries', category: 'Salaries', amount: -8500.00, status: 'completed' },
        { id: 3, date: '2023-09-05', description: 'School Supplies', category: 'Supplies', amount: -1200.50, status: 'completed' },
        { id: 4, date: '2023-09-10', description: 'Facility Maintenance', category: 'Maintenance', amount: -2340.25, status: 'pending' },
        { id: 5, date: '2023-09-15', description: 'Donation', category: 'Donations', amount: 5000.00, status: 'completed' },
      ]
    },
    invoices: {
      columns: ['Invoice #', 'Student', 'Issue Date', 'Due Date', 'Amount', 'Status'],
      rows: [
        { id: 'INV-2023-1001', student: 'John Doe', issueDate: '2023-09-01', dueDate: '2023-09-15', amount: 1250.00, status: 'paid' },
        { id: 'INV-2023-1002', student: 'Jane Smith', issueDate: '2023-09-01', dueDate: '2023-09-15', amount: 1250.00, status: 'overdue' },
        { id: 'INV-2023-1003', student: 'Michael Johnson', issueDate: '2023-09-01', dueDate: '2023-09-15', amount: 1250.00, status: 'pending' },
      ]
    },
    expenses: {
      columns: ['Date', 'Description', 'Category', 'Amount', 'Receipt'],
      rows: [
        { id: 1, date: '2023-09-03', description: 'Teacher Salaries', category: 'Salaries', amount: 8500.00, receipt: 'view' },
        { id: 2, date: '2023-09-05', description: 'School Supplies', category: 'Supplies', amount: 1200.50, receipt: 'view' },
        { id: 3, date: '2023-09-10', description: 'Facility Maintenance', category: 'Maintenance', amount: 2340.25, receipt: 'view' },
      ]
    },
    reports: {
      columns: ['Report', 'Date Range', 'Generated On', 'Actions'],
      rows: [
        { id: 1, name: 'Monthly Financial Statement', dateRange: 'Sep 1 - Sep 30, 2023', generatedOn: 'Oct 1, 2023', actions: ['download', 'print'] },
        { id: 2, name: 'Expense Report', dateRange: 'Aug 1 - Aug 31, 2023', generatedOn: 'Sep 1, 2023', actions: ['download', 'print'] },
        { id: 3, name: 'Revenue Analysis', dateRange: 'Jul 1 - Sep 30, 2023', generatedOn: 'Oct 1, 2023', actions: ['download', 'print'] },
      ]
    }
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    setDateRange(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Financial Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Balance</p>
                    <p className="text-2xl font-bold">{formatCurrency(financialData.overview.balance)}</p>
                  </div>
                  <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
                    <FiDollarSign size={24} />
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    <span className="text-green-500 dark:text-green-400">+12.5%</span> from last month
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Income</p>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {formatCurrency(financialData.overview.income)}
                    </p>
                  </div>
                  <div className="p-3 rounded-full bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300">
                    <FiTrendingUp size={24} />
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    <span className="text-green-500 dark:text-green-400">+5.2%</span> from last month
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Expenses</p>
                    <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                      {formatCurrency(Math.abs(financialData.overview.expenses))}
                    </p>
                  </div>
                  <div className="p-3 rounded-full bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300">
                    <FiTrendingDown size={24} />
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    <span className="text-red-500 dark:text-red-400">+3.1%</span> from last month
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Outstanding</p>
                    <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                      {formatCurrency(financialData.overview.outstanding)}
                    </p>
                  </div>
                  <div className="p-3 rounded-full bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-300">
                    <FiCreditCard size={24} />
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    <span className="text-yellow-500 dark:text-yellow-400">2</span> pending payments
                  </p>
                </div>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-medium">Recent Transactions</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {financialData.overview.transactions.map((transaction) => (
                      <tr key={transaction.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800 dark:text-gray-200">
                          {new Date(transaction.date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                          {transaction.description}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                            {transaction.category}
                          </span>
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm text-right font-medium ${
                          transaction.amount >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                        }`}>
                          {transaction.amount >= 0 ? '+' : ''}{formatCurrency(transaction.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 text-right">
                <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                  View All Transactions
                </button>
              </div>
            </div>
          </div>
        );
      
      case 'transactions':
      case 'invoices':
      case 'expenses':
      case 'reports':
        const currentData = financialData[activeTab];
        return (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
              <h3 className="text-lg font-medium">
                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
              </h3>
              <div className="flex space-x-2">
                <div className="relative">
                  <button className="flex items-center px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                    <FiFilter className="mr-2" />
                    Filter
                    <FiChevronDown className="ml-2" />
                  </button>
                </div>
                <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                  <FiPlus className="mr-2" />
                  Add {activeTab === 'invoices' ? 'Invoice' : activeTab === 'expenses' ? 'Expense' : 'Transaction'}
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    {currentData.columns.map((column, index) => (
                      <th key={index} className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {currentData.rows.map((row, rowIndex) => (
                    <tr key={row.id || rowIndex} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      {Object.values(row).map((value, colIndex) => {
                        // Skip the 'id' field in the display
                        if (Object.keys(row)[colIndex] === 'id') return null;
                        
                        // Format amount with currency symbol
                        if (typeof value === 'number' && (value < 0 || value > 1000)) {
                          value = formatCurrency(value);
                        }
                        
                        // Add status badge styling
                        if (Object.keys(row)[colIndex] === 'status') {
                          let statusClass = '';
                          if (value === 'completed' || value === 'paid') {
                            statusClass = 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
                          } else if (value === 'pending') {
                            statusClass = 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
                          } else if (value === 'overdue') {
                            statusClass = 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
                          }
                          
                          return (
                            <td key={colIndex} className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusClass}`}>
                                {value}
                              </span>
                            </td>
                          );
                        }
                        
                        // Format date
                        if (typeof value === 'string' && value.match(/\d{4}-\d{2}-\d{2}/)) {
                          value = new Date(value).toLocaleDateString();
                        }
                        
                        // Add view button for receipts
                        if (value === 'view') {
                          return (
                            <td key={colIndex} className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">
                                View Receipt
                              </button>
                            </td>
                          );
                        }
                        
                        // Add action buttons
                        if (Array.isArray(value)) {
                          return (
                            <td key={colIndex} className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <div className="flex justify-end space-x-2">
                                {value.map((action, i) => (
                                  <button 
                                    key={i}
                                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                                    title={action.charAt(0).toUpperCase() + action.slice(1)}
                                  >
                                    {action === 'download' ? (
                                      <FiDownload size={18} />
                                    ) : action === 'print' ? (
                                      <FiPrinter size={18} />
                                    ) : null}
                                  </button>
                                ))}
                              </div>
                            </td>
                          );
                        }
                        
                        return (
                          <td key={colIndex} className="px-6 py-4 whitespace-nowrap text-sm text-gray-800 dark:text-gray-200">
                            {value}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Showing <span className="font-medium">1</span> to <span className="font-medium">5</span> of <span className="font-medium">24</span> results
              </div>
              <div className="flex space-x-2">
                <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50" disabled>
                  Previous
                </button>
                <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                  Next
                </button>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="container mx-auto p-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Finance Dashboard</h1>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <button className="flex items-center px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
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
            <button className="flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <FiRefreshCw className="mr-2" />
              Refresh
            </button>
            <button className="flex items-center px-3 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
              <FiDownload className="mr-2" />
              Export
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
          <nav className="-mb-px flex space-x-8">
            {['overview', 'transactions', 'invoices', 'expenses', 'reports'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-500'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {renderTabContent()}
      </div>
    </div>
  );
};

export default Finance;
