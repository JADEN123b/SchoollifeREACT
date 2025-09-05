import React from 'react';
import { FiMail, FiPhone, FiBook, FiAward, FiUser } from 'react-icons/fi';



const Teachers = () => {
  // Sample teachers data - replace with actual data from your backend
  const teachers = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      subject: 'Mathematics',
      email: 's.johnson@school.edu',
      phone: '+1 (555) 123-4567',
      bio: 'PhD in Mathematics with 10+ years of teaching experience. Specializes in Algebra and Calculus.',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      education: 'PhD in Mathematics, Stanford University',
      achievements: ['Teacher of the Year 2022', 'Published 15+ research papers'],
      officeHours: 'Mon, Wed, Fri: 2:00 PM - 4:00 PM',
    },
    {
      id: 2,
      name: 'Prof. Michael Chen',
      subject: 'Computer Science',
      email: 'm.chen@school.edu',
      phone: '+1 (555) 987-6543',
      bio: 'Former software engineer turned educator. Passionate about teaching programming and algorithms.',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      education: 'MSc in Computer Science, MIT',
      achievements: ['Google Developer Expert', 'Open Source Contributor'],
      officeHours: 'Tue, Thu: 1:00 PM - 3:00 PM',
    },
    {
      id: 3,
      name: 'Dr. Emily Wilson',
      subject: 'Physics',
      email: 'e.wilson@school.edu',
      phone: '+1 (555) 456-7890',
      bio: 'Theoretical physicist with a passion for making physics accessible to all students.',
      avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
      education: 'PhD in Physics, Caltech',
      achievements: ['Nobel Prize in Physics 2020', 'Author of 3 textbooks'],
      officeHours: 'Mon, Wed: 10:00 AM - 12:00 PM',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Faculty Directory</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teachers.map((teacher) => (
            <div key={teacher.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 h-2"></div>
              <div className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <img 
                    src={teacher.avatar} 
                    alt={teacher.name} 
                    className="w-16 h-16 rounded-full border-4 border-white shadow-md"
                  />
                  <div>
                    <h2 className="text-xl font-semibold text-gray-800">{teacher.name}</h2>
                    <p className="text-blue-600 font-medium">{teacher.subject}</p>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">{teacher.bio}</p>
                
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center">
                    <FiMail className="mr-2 text-blue-500" />
                    <a href={`mailto:${teacher.email}`} className="hover:text-blue-600 hover:underline">
                      {teacher.email}
                    </a>
                  </div>
                  <div className="flex items-center">
                    <FiPhone className="mr-2 text-blue-500" />
                    <span>{teacher.phone}</span>
                  </div>
                  <div className="flex items-start">
                    <FiBook className="mr-2 mt-0.5 text-blue-500 flex-shrink-0" />
                    <span>{teacher.education}</span>
                  </div>
                  <div className="flex items-start">
                    <FiAward className="mr-2 mt-0.5 text-blue-500 flex-shrink-0" />
                    <div>
                      {teacher.achievements.map((achievement, idx) => (
                        <p key={idx} className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                          {achievement}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2 mt-3 border-t border-gray-100">
                    <p className="font-medium text-gray-700">Office Hours:</p>
                    <p className="text-blue-600">{teacher.officeHours}</p>
                  </div>
                </div>
                
                <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center">
                  <FiUser className="mr-2" />
                  View Full Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Teachers;
