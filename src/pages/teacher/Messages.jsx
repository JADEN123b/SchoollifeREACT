import React, { useState } from 'react';
import { FiSearch, FiMail, FiSend, FiUser, FiClock } from 'react-icons/fi';

const Messages = () => {
  const [activeTab, setActiveTab] = useState('inbox');
  const [selectedMessage, setSelectedMessage] = useState(null);

  // Sample messages data
  const messages = [
    { 
      id: 1, 
      sender: 'John Doe', 
      subject: 'Regarding the upcoming project', 
      preview: 'Hi there, I wanted to discuss the project we...', 
      time: '10:30 AM', 
      read: false 
    },
    { 
      id: 2, 
      sender: 'School Admin', 
      subject: 'Important Announcement', 
      preview: 'Dear teachers, please be informed that...', 
      time: 'Yesterday', 
      read: true 
    },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Messages</h2>
        <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <FiSend className="mr-2" />
          New Message
        </button>
      </div>

      <div className="flex flex-col md:flex-row flex-1 bg-white rounded-lg shadow overflow-hidden">
        {/* Sidebar */}
        <div className="w-full md:w-1/3 border-r border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Search messages..."
              />
            </div>
          </div>

          <div className="flex border-b border-gray-200">
            <button 
              className={`flex-1 py-3 text-sm font-medium ${activeTab === 'inbox' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
              onClick={() => setActiveTab('inbox')}
            >
              Inbox
            </button>
            <button 
              className={`flex-1 py-3 text-sm font-medium ${activeTab === 'sent' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
              onClick={() => setActiveTab('sent')}
            >
              Sent
            </button>
            <button 
              className={`flex-1 py-3 text-sm font-medium ${activeTab === 'drafts' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
              onClick={() => setActiveTab('drafts')}
            >
              Drafts
            </button>
          </div>

          <div className="overflow-y-auto" style={{ maxHeight: 'calc(100vh - 250px)' }}>
            {messages.map((message) => (
              <div 
                key={message.id}
                className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${!message.read ? 'bg-blue-50' : ''}`}
                onClick={() => setSelectedMessage(message)}
              >
                <div className="flex justify-between items-start">
                  <span className={`font-medium ${!message.read ? 'text-gray-900' : 'text-gray-600'}`}>
                    {message.sender}
                  </span>
                  <span className="text-xs text-gray-400">{message.time}</span>
                </div>
                <p className="text-sm font-medium text-gray-900 truncate">{message.subject}</p>
                <p className="text-sm text-gray-500 truncate">{message.preview}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Message View */}
        <div className="flex-1 flex flex-col">
          {selectedMessage ? (
            <>
              <div className="p-4 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium text-gray-900">{selectedMessage.subject}</h3>
                  <div className="flex space-x-2">
                    <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full">
                      <FiUser className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full">
                      <FiClock className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="mt-2 flex items-center text-sm text-gray-500">
                  <span>From: {selectedMessage.sender}</span>
                  <span className="mx-2">•</span>
                  <span>{selectedMessage.time}</span>
                </div>
              </div>
              <div className="flex-1 p-6 overflow-y-auto">
                <p className="text-gray-800">
                  This is the message content. It would contain the full text of the selected message.
                  The user can read the complete message here and take actions like reply, forward, or delete.
                </p>
              </div>
              <div className="p-4 border-t border-gray-200 bg-gray-50">
                <div className="flex space-x-2">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Reply
                  </button>
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                    Forward
                  </button>
                  <button className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg ml-auto">
                    Delete
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <FiMail className="mx-auto h-12 w-12 text-gray-300" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No message selected</h3>
                <p className="mt-1 text-sm text-gray-500">Select a message to read</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;