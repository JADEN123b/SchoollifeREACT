import React, { useState } from "react";

export default function Clubs() {
  const [clubRequests, setClubRequests] = useState([
    { name: "Science Club", requestedBy: "Awa T.", status: "Pending" },
    { name: "Drama Club", requestedBy: "Ben O.", status: "Approved" },
  ]);

  return (
    <div className="bg-white rounded-xl shadow p-6 mb-8">
      <h2 className="text-lg font-semibold mb-4">Student Clubs</h2>
      <table className="min-w-full text-sm">
        <thead>
          <tr>
            <th className="py-2 px-4 text-left text-gray-600">Club Name</th>
            <th className="py-2 px-4 text-left text-gray-600">Requested By</th>
            <th className="py-2 px-4 text-left text-gray-600">Status</th>
            <th className="py-2 px-4"></th>
          </tr>
        </thead>
        <tbody>
          {clubRequests.map((club, idx) => (
            <tr key={idx} className="hover:bg-blue-50">
              <td className="py-2 px-4">{club.name}</td>
              <td className="py-2 px-4">{club.requestedBy}</td>
              <td className="py-2 px-4">{club.status}</td>
              <td className="py-2 px-4">
                {club.status === "Pending" && (
                  <button className="bg-blue-600 text-white px-3 py-1 rounded text-xs">
                   ✅Approve
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Add club creation/request form here if needed */}
    </div>
  );
}
