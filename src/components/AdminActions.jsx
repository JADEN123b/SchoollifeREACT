import React, { useState } from "react";

const actions = [
  { key: "addTeacher", label: "Add Teacher" },
  { key: "createClass", label: "Create Class" },
  { key: "recordAttendance", label: "Record Attendance" },
  { key: "generateReport", label: "Generate Report" },
  { key: "approveClub", label: "Approve Club Requests" },
  { key: "postNews", label: "Post News/Event" },
];

export default function AdminActions() {
  const [activeModal, setActiveModal] = useState(null);

  // Simple forms for each action
  const modals = {
    addTeacher: (
      <Modal title="Add Teacher" onClose={() => setActiveModal(null)}>
        <form>
          <input
            className="w-full mb-3 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Full Name"
          />
          <input
            className="w-full mb-3 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Email"
            type="email"
          />
          <input
            className="w-full mb-3 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Phone"
          />
          <input
            className="w-full mb-3 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Subject"
          />
          <div className="flex gap-2 mt-4">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-md"
            >
              Save
            </button>
            <button
              type="button"
              className="bg-gray-700 hover:bg-gray-600 text-gray-200 px-4 py-2 rounded-lg font-medium transition-colors"
              onClick={() => setActiveModal(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    ),
    createClass: (
      <Modal title="Create Class" onClose={() => setActiveModal(null)}>
        <form>
          <input
            className="w-full mb-3 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Class Name"
          />
          <input
            className="w-full mb-3 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Class Level"
          />
          <input
            className="w-full mb-3 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Class Teacher"
          />
          <div className="flex gap-2 mt-4">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-md"
            >
              Create
            </button>
            <button
              type="button"
              className="bg-gray-700 hover:bg-gray-600 text-gray-200 px-4 py-2 rounded-lg font-medium transition-colors"
              onClick={() => setActiveModal(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    ),
    recordAttendance: (
      <Modal title="Record Attendance" onClose={() => setActiveModal(null)}>
        <form>
          <input
            className="w-full mb-3 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Date"
            type="date"
          />
          <input
            className="w-full mb-3 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Class"
          />
          <textarea
            className="w-full mb-3 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Attendance Notes"
          />
          <div className="flex gap-2 mt-4">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-md"
            >
              Record
            </button>
            <button
              type="button"
              className="bg-gray-700 hover:bg-gray-600 text-gray-200 px-4 py-2 rounded-lg font-medium transition-colors"
              onClick={() => setActiveModal(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    ),
    generateReport: (
      <Modal title="Generate Report" onClose={() => setActiveModal(null)}>
        <form>
          <input
            className="w-full mb-3 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Report Type"
          />
          <input
            className="w-full mb-3 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Date Range"
          />
          <div className="flex gap-2 mt-4">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-md"
            >
              Generate
            </button>
            <button
              type="button"
              className="bg-gray-700 hover:bg-gray-600 text-gray-200 px-4 py-2 rounded-lg font-medium transition-colors"
              onClick={() => setActiveModal(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    ),
    approveClub: (
      <Modal title="Approve Club Requests" onClose={() => setActiveModal(null)}>
        <div>
          <p className="mb-4 text-gray-300">
            Review and approve pending club requests.
          </p>
          {/* Replace with dynamic club requests */}
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-md">
            Approve All
          </button>
          <button
            type="button"
            className="bg-gray-700 hover:bg-gray-600 text-gray-200 px-4 py-2 rounded-lg font-medium transition-colors ml-2"
            onClick={() => setActiveModal(null)}
          >
            Close
          </button>
        </div>
      </Modal>
    ),
    postNews: (
      <Modal title="Post News/Event" onClose={() => setActiveModal(null)}>
        <form>
          <input
            className="w-full mb-3 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Title"
          />
          <input
            className="w-full mb-3 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Date"
            type="date"
          />
          <textarea
            className="w-full mb-3 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Content"
            rows="4"
          />
          <div className="flex gap-2 mt-4">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-md"
            >
              Post
            </button>
            <button
              type="button"
              className="bg-gray-700 hover:bg-gray-600 text-gray-200 px-4 py-2 rounded-lg font-medium transition-colors"
              onClick={() => setActiveModal(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    ),
  };

  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {actions.map((action) => (
          <button
            key={action.key}
            onClick={() => setActiveModal(action.key)}
            className="p-4 border border-gray-700 rounded-lg text-left hover:bg-gray-750 transition-colors bg-gray-800"
          >
            <h3 className="font-medium text-gray-200">{action.label}</h3>
            <p className="text-sm text-gray-400 mt-1">
              Click to perform this action
            </p>
          </button>
        ))}
      </div>
      {activeModal && modals[activeModal]}
    </div>
  );
}

// Modal component
function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-xl p-6 w-full max-w-md border border-gray-700 shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
