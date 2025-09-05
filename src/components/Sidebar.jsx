import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaBook,
  FaCalendarAlt,
  FaCog,
  FaChartBar,
  FaSignOutAlt,
  FaChevronDown,
  FaChevronRight,
  FaUserTie,
  FaEnvelope,
  FaFileAlt,
  FaDollarSign,
  FaLayerGroup,
} from "react-icons/fa";
import "../assets/Styles/Sidebar.css";

const menuItems = [
  {
    title: "Dashboard",
    path: "/admin",
    icon: <FaHome className="icon" />,
    exact: true,
  },
  {
    title: "Students",
    path: "/admin/students",
    icon: <FaUsers className="icon" />,
  },
  {
    title: "Teachers",
    path: "/admin/teachers",
    icon: <FaUserTie className="icon" />,
  },
  {
    title: "Classes",
    path: "/admin/classes",
    icon: <FaLayerGroup className="icon" />,
  },
  {
    title: "Attendance",
    path: "/admin/attendance",
    icon: <FaCalendarAlt className="icon" />,
  },
  {
    title: "Messages",
    path: "/admin/messages",
    icon: <FaEnvelope className="icon" />,
    badge: "3",
  },
  {
    title: "Reports",
    path: "/admin/reports",
    icon: <FaChartBar className="icon" />,
  },
  {
    title: "Finance",
    path: "/admin/finance",
    icon: <FaDollarSign className="icon" />,
  },
  {
    title: "Exams",
    path: "/admin/exams",
    icon: <FaFileAlt className="icon" />,
  },
  {
    title: "Settings",
    path: "/admin/settings",
    icon: <FaCog className="icon" />,
  },
];

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [expandedItems, setExpandedItems] = useState({});

  const toggleSubmenu = (title) => {
    setExpandedItems((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  const isActive = (path, exact = false) => {
    return exact
      ? location.pathname === path
      : location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    // Handle logout logic here
    navigate("/login");
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>SchoolLife</h2>
      </div>

      <nav className="sidebar-nav">
        <ul>
          {menuItems.map((item) => (
            <li
              key={item.title}
              className={`nav-item ${
                isActive(item.path, item.exact) ? "active" : ""
              }`}
            >
              <Link
                to={item.path}
                className="nav-link"
                onClick={() => item.submenu && toggleSubmenu(item.title)}
              >
                {item.icon}
                <span>{item.title}</span>
                {item.badge && <span className="badge">{item.badge}</span>}
                {item.submenu && (
                  <span className="dropdown-icon">
                    {expandedItems[item.title] ? (
                      <FaChevronDown />
                    ) : (
                      <FaChevronRight />
                    )}
                  </span>
                )}
              </Link>
              {item.submenu && expandedItems[item.title] && (
                <ul className="submenu">
                  {item.submenu.map((subItem) => (
                    <li key={subItem.title}>
                      <Link
                        to={subItem.path}
                        className={`submenu-link ${
                          isActive(subItem.path) ? "active" : ""
                        }`}
                      >
                        {subItem.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt className="icon" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
