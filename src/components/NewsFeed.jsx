import React, { useState } from "react";

export default function NewsFeed() {
  const [news, setNews] = useState([
    {
      title: "School Reopens September 10th",
      date: "2025-08-25",
      content: "All students are expected to resume for the new academic year on September 10th.",
    },
    {
      title: "Science Fair Announced",
      date: "2025-08-20",
      content: "The annual Science Fair will take place on October 15th. Register your projects now!",
    },
  ]);
  return (
    <div className="bg-white rounded-xl shadow p-6 mb-8">
      <h2 className="text-lg font-semibold mb-4">School News & Events</h2>
      <ul>
        {news.map((item, idx) => (
          <li key={idx} className="mb-4 pb-4 border-b last:border-b-0">
            <div className="flex justify-between items-center">
              <span className="font-medium">{item.title}</span>
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-xs">{item.date}</span>
            </div>
            <p className="text-gray-600 mt-2">{item.content}</p>
          </li>
        ))}
      </ul>
      {/* Add a form for posting news/events here if needed */} 
    </div>
  );
} 