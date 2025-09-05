import React from 'react';
import '../assets/Styles/Students.css';

const TestStyles = () => {
  return (
    <div className="students-container">
      <h1 className="text-3xl font-bold text-blue-500">Test Styles</h1>
      <div className="students-header">
        <h1>Test Header</h1>
      </div>
      <div className="p-4 bg-blue-100 text-blue-800 rounded">
        This is a test component to check if styles are being applied.
      </div>
    </div>
  );
};

export default TestStyles;
