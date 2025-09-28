import React, { useState } from 'react';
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

  const renderStatusBadge = (status) => {
    const baseClasses = 'px-2 py-1 rounded-full text-xs font-medium';
    
    switch (status) {
      case 'completed':
      case 'paid':
        return <span className={`${baseClasses} bg-green-900 text-green-200`}>Paid</span>;
      case 'pending':
        return <span className={`${baseClasses} bg-yellow-900 text-yellow-200`}>Pending</span>;
      case 'overdue':
        return <span className={`${baseClasses} bg-red-900 text-red-200`}>Overdue</span>;
      default:
        return <span className={`${baseClasses} bg-gray-700 text-gray-300`}>{status}</span>;
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Financial Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-400">Total Balance</p>
                    <p className="text-2xl font-bold text-white">{formatCurrency(financialData.overview.balance)}</p>
                  </div>
                  <div className="p-3 rounded-full bg-blue-900/50 text-blue-400">
                    <FiDollarSign size={24} />
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <p className="text-sm text-gray-400">
                    <span className="text-green-400">+12.5%</span> from last month
                  </p>
                </div>
              </div>

              <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-400">Total Income</p>
                    <p className="text-2xl font-bold text-green-400">
                      {formatCurrency(financialData.overview.income)}
                    </p>
                  </div>
                  <div className="p-3 rounded-full bg-green-900/50 text-green-400">
                    <FiTrendingUp size={24} />
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <p className="text-sm text-gray-400">
                    <span className="text-green-400">+5.2%</span> from last month
                  </p>
                </div>
              </div>

              <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-400">Total Expenses</p>
                    <p className="text-2xl font-bold text-red-400">
                      {formatCurrency(Math.abs(financialData.overview.expenses))}
                    </p>
                  </div>
                  <div className="p-3 rounded-full bg-red-900/50 text-red-400">
                    <FiTrendingDown size={24} />
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <p className="text-sm text-gray-400">
                    <span className="text-red-400">+3.1%</span> from last month
                  </p>
                </div>
              </div>

              <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-400">Outstanding</p>
                    <p className="text-2xl font-bold text-yellow-400">
                      {formatCurrency(financialData.overview.outstanding)}
                    </p>
                  </div>
                  <div className="p-3 rounded-full bg-yellow-900/50 text-yellow-400">
                    <FiCreditCard size={24} />
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <p className="text-sm text-gray-400">
                    <span className="text-yellow-400">2</span> pending payments
                  </p>
                </div>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-gray-800 rounded-lg shadow-lg border border-gray-700 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-700">
                <h3 className="text-lg font-medium text-white">Recent Transactions</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-700">
                  <thead className="bg-gray-750">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-gray-800 divide-y divide-gray-700">
                    {financialData.overview.transactions.map((transaction) => (
                      <tr key={transaction.id} className="hover:bg-gray-750/50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                          {new Date(transaction.date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                          {transaction.description}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                          {transaction.category}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium text-right ${
                          transaction.type === 'income' ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {transaction.type === 'income' ? '+' : '-'}
                          {formatCurrency(Math.abs(transaction.amount))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-6 py-3 border-t border-gray-700 text-right">
                <button className="text-sm text-blue-400 hover:text-blue-300">
                  View All Transactions
                </button>
              </div>
            </div>
          </div>
        );
      case 'transactions':
        return (
          <div className="bg-gray-800 rounded-lg shadow-lg border border-gray-700 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-700 flex justify-between items-center">
              <h3 className="text-lg font-medium text-white">Transaction History</h3>
              <div className="flex space-x-2">
                <button className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm flex items-center">
                  <FiPlus className="mr-1" /> New Transaction
                </button>
              </div>
            </div>
            <div className="p-4 bg-gray-750 border-b border-gray-700">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                <div className="relative flex-1 max-w-md">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiSearch className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-2 border border-gray-600 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Search transactions..."
                  />
                </div>
                <div className="flex space-x-2">
                  <select className="bg-gray-700 border border-gray-600 text-white text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 p-2">
                    <option>All Categories</option>
                    <option>Tuition</option>
                    <option>Salaries</option>
                    <option>Supplies</option>
                    <option>Maintenance</option>
                    <option>Donations</option>
                  </select>
                  <button className="bg-gray-700 hover:bg-gray-600 text-gray-300 p-2 rounded-md border border-gray-600">
                    <FiFilter className="h-4 w-4" />
                  </button>
                  <button className="bg-gray-700 hover:bg-gray-600 text-gray-300 p-2 rounded-md border border-gray-600">
                    <FiDownload className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-700">
                <thead className="bg-gray-750">
                  <tr>
                    {financialData.transactions.columns.map((column, index) => (
                      <th 
                        key={index}
                        className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-gray-800 divide-y divide-gray-700">
                  {financialData.transactions.rows.map((row) => (
                    <tr key={row.id} className="hover:bg-gray-750/50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {new Date(row.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-300">
                        {row.description}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                        {row.category}
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium text-right ${
                        row.amount >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {row.amount >= 0 ? '+' : ''}
                        {formatCurrency(row.amount)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                        {renderStatusBadge(row.status)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 border-t border-gray-700 flex items-center justify-between">
              <div className="text-sm text-gray-400">
                Showing <span className="font-medium">1</span> to <span className="font-medium">5</span> of <span className="font-medium">24</span> results
              </div>
              <div className="flex space-x-2">
                <button className="px-3 py-1 border border-gray-600 rounded-md text-sm font-medium text-gray-300 bg-gray-700 hover:bg-gray-600">
                  Previous
                </button>
                <button className="px-3 py-1 border border-blue-600 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
                  1
                </button>
                <button className="px-3 py-1 border border-gray-600 rounded-md text-sm font-medium text-gray-300 bg-gray-700 hover:bg-gray-600">
                  2
                </button>
                <button className="px-3 py-1 border border-gray-600 rounded-md text-sm font-medium text-gray-300 bg-gray-700 hover:bg-gray-600">
                  3
                </button>
                <button className="px-3 py-1 border border-gray-600 rounded-md text-sm font-medium text-gray-300 bg-gray-700 hover:bg-gray-600">
                  Next
                </button>
              </div>
            </div>
          </div>
        );
      // Other cases (invoices, expenses, reports) would follow the same pattern
      default:
        return (
          <div className="bg-gray-800 rounded-lg shadow-lg border border-gray-700 p-6">
            <h3 className="text-lg font-medium text-white mb-4">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Management
            </h3>
            <p className="text-gray-400">
              {activeTab} content will be displayed here. This is a placeholder for the {activeTab} section.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-6">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">Financial Dashboard</h1>
            <p className="text-gray-400">Manage your school's finances in one place</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-2">
            <div className="relative">
              <button className="bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg flex items-center text-gray-300 hover:bg-gray-700 transition-colors">
                <FiCalendar className="mr-2" />
                {new Date(dateRange.start).toLocaleDateString()} - {new Date(dateRange.end).toLocaleDateString()}
                <FiChevronDown className="ml-2" />
              </button>
              {/* Date picker dropdown would go here */}
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center transition-colors">
              <FiDownload className="mr-2" />
              Export
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-700 mb-6">
          <nav className="-mb-px flex space-x-8">
            {['overview', 'transactions', 'invoices', 'expenses', 'reports'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-400'
                    : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-400'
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
