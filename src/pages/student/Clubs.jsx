import React, { useState, useMemo } from 'react';
import { FiSearch, FiUser, FiCode, FiBookOpen, FiFilm, FiGlobe, FiSmile, FiAward, FiPlusCircle } from 'react-icons/fi';

// --- Sample Data ---
const loggedInUser = {
  id: 'user123',
  name: 'Jane Doe',
};

const clubCategories = ['Academic', 'Sports', 'Arts', 'Technology', 'Community'];

const clubsData = [
  // My Created Clubs (if any - for this example, none are "created" by loggedInUser directly)
  // We'll simulate 'My Clubs' and 'All Clubs' more directly for this layout.

  // My Clubs (user is a member of)
  {
    id: 'club1',
    name: 'Robotics Innovators',
    description: 'Learn to build and program robots.',
    category: 'Technology',
    icon: <FiCode className="text-blue-600" size={24} />,
    isMember: true,
    isCreator: false, // User is a member, not creator
    dashboardLink: '#', // Placeholder for dashboard link
    image: null, // No image for "My Clubs" small card
  },
  {
    id: 'club2',
    name: 'English Reading Circle',
    description: 'Discuss classic and contemporary literature.',
    category: 'Academic',
    icon: <FiBookOpen className="text-blue-600" size={24} />,
    isMember: true,
    isCreator: false,
    dashboardLink: '#',
    image: null,
  },
  {
    id: 'club3',
    name: 'Filmmaking Collective',
    description: 'Create short films and explore cinematography.',
    category: 'Arts',
    icon: <FiFilm className="text-blue-600" size={24} />,
    isMember: false, // This one is not joined yet, to show "Join"
    isCreator: false,
    image: null,
  },

  // Featured Clubs
  {
    id: 'club4',
    name: 'Global Ambassadors',
    description: 'Promoting cultural exchange and global awareness.',
    category: 'Community',
    image: 'https://images.unsplash.com/photo-1543269825-7833a693c162?auto=format&fit=crop&q=80&w=1780', // Group image
    isMember: false,
    isCreator: false,
    isFeatured: true,
  },
  {
    id: 'club5',
    name: 'Creative Writers Guild',
    description: 'Hone your writing skills and share your stories.',
    category: 'Arts',
    image: 'https://images.unsplash.com/photo-1517457210988-7501b12330a6?auto=format&fit=crop&q=80&w=1780', // Person writing
    isMember: false,
    isCreator: false,
    isFeatured: true,
  },

  // All Available Clubs
  {
    id: 'club6',
    name: 'Debate Society',
    description: 'Improve public speaking and critical thinking.',
    category: 'Academic',
    icon: <FiAward className="text-blue-600" size={24} />,
    isMember: false,
    isCreator: false,
  },
  {
    id: 'club7',
    name: 'Chess Masters',
    description: 'Challenge your mind with strategic games.',
    category: 'Sports',
    icon: '♟', // Custom icon
    isMember: false,
    isCreator: false,
  },
  {
    id: 'club8',
    name: 'Photography Enthusiasts',
    description: 'Capture moments and learn camera techniques.',
    category: 'Arts',
    icon: <FiFilm className="text-blue-600" size={24} />, // Reusing FiFilm as a camera icon for simplicity
    isMember: false,
    isCreator: false,
  },
  {
    id: 'club9',
    name: 'Coding Ninjas',
    description: 'Dive into programming and app development.',
    category: 'Technology',
    icon: <FiCode className="text-blue-600" size={24} />,
    isMember: false,
    isCreator: false,
  },
  {
    id: 'club10',
    name: 'Eco Warriors',
    description: 'Work towards a greener campus and community.',
    category: 'Community',
    icon: <FiGlobe className="text-blue-600" size={24} />,
    isMember: false,
    isCreator: false,
  },
  {
    id: 'club11',
    name: 'Soccer Fanatics',
    description: 'Join friendly matches and improve your skills.',
    category: 'Sports',
    icon: <FiSmile className="text-blue-600" size={24} />, // Placeholder for soccer ball
    isMember: false,
    isCreator: false,
  },
];

// --- Club Card Components ---

const MyClubCard = ({ club }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex items-center justify-between transition-all duration-200 hover:shadow-md">
    <div className="flex items-center">
      <div className="flex-shrink-0 w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mr-3 text-2xl">
        {club.icon || <FiUser className="text-blue-600" />} {/* Default icon if none provided */}
      </div>
      <div>
        <h3 className="text-base font-semibold text-gray-900">{club.name}</h3>
        <p className="text-xs text-gray-500">{club.description.substring(0, 25)}...</p> {/* Truncate description */}
      </div>
    </div>
    {club.isMember ? (
      <button className="px-3 py-1.5 bg-blue-500 text-white rounded-lg text-xs font-medium hover:bg-blue-600 transition-colors">
        View Dashboard
      </button>
    ) : (
      <button className="px-3 py-1.5 bg-blue-500 text-white rounded-lg text-xs font-medium hover:bg-blue-600 transition-colors">
        Join
      </button>
    )}
  </div>
);

const FeaturedClubCard = ({ club }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full transition-all duration-200 hover:shadow-lg">
    <img src={club.image} alt={club.name} className="w-full h-32 object-cover" />
    <div className="p-4 flex-grow flex flex-col justify-between">
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-1">{club.name}</h3>
        <p className="text-sm text-gray-600">{club.description.substring(0, 50)}...</p>
      </div>
      <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
        Join Club
      </button>
    </div>
  </div>
);

const AllClubGridCard = ({ club }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col items-center text-center transition-all duration-200 hover:shadow-md">
    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-3 text-3xl">
      {club.icon || <FiUser className="text-blue-600" />}
    </div>
    <h3 className="text-base font-semibold text-gray-900 mb-1">{club.name}</h3>
    <p className="text-xs text-gray-500 mb-3">{club.description.substring(0, 20)}...</p>
    <button className="px-3 py-1.5 bg-blue-500 text-white rounded-lg text-xs font-medium hover:bg-blue-600 transition-colors">
      Join Club
    </button>
  </div>
);

// --- Main Clubs Component ---

export default function Clubs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All'); // For category filtering

  const filteredClubs = useMemo(() => {
    return clubsData.filter(club => {
      const matchesSearch = club.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            club.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || club.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const myClubs = useMemo(() => filteredClubs.filter(club => club.isMember), [filteredClubs]);
  const featuredClubs = useMemo(() => filteredClubs.filter(club => club.isFeatured), [filteredClubs]);
  const allOtherClubs = useMemo(() => filteredClubs.filter(club => !club.isMember && !club.isFeatured), [filteredClubs]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      <div className="max-w-9xl mx-auto">
        {/* Header & Search */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Our Clubs</h1>
          <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 shadow-md flex items-center">
            <FiPlusCircle className="mr-2" /> Request to Create Club
          </button>
        </div>

        <div className="mb-6 bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center">
          <FiSearch className="ml-2 mr-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search clubs..."
            className="flex-1 py-2 border-0 bg-transparent focus:ring-0 text-gray-800 placeholder-gray-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 mb-10">
          {clubCategories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeCategory === category
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* My Clubs Section */}
        {myClubs.length > 0 && (
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">My Clubs</h2>
            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {myClubs.map(club => (
                <MyClubCard key={club.id} club={club} />
              ))}
            </div>
          </div>
        )}

        {/* Featured Clubs Section */}
        {featuredClubs.length > 0 && (
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Featured Clubs</h2>
            <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
              {featuredClubs.map(club => (
                <FeaturedClubCard key={club.id} club={club} />
              ))}
            </div>
          </div>
        )}

        {/* All Available Clubs Section */}
        <h2 className="text-2xl font-bold text-gray-900 mb-4">All Available Clubs</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {allOtherClubs.length > 0 ? (
            allOtherClubs.map(club => (
              <AllClubGridCard key={club.id} club={club} />
            ))
          ) : (
            <div className="col-span-full text-center py-10 bg-white rounded-2xl shadow-sm border border-gray-100">
              <p className="text-gray-500">No new clubs found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}