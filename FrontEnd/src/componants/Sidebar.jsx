import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaBriefcase,
  FaClipboardCheck,
  FaShieldAlt,
  FaCommentDots,
  FaEnvelope,
  FaTimes, // ✅ Import close icon
} from 'react-icons/fa';

const Sidebar = ({ sidebarOpen, toggleSidebar }) => {
  const navItems = [
    { label: 'Dashboard', icon: <FaTachometerAlt className="text-green-700" />, path: '/dashboard' },
    { label: 'Job Management', icon: <FaBriefcase className="text-green-700" />, path: '/job-management' },
    { label: 'Result Management', icon: <FaClipboardCheck className="text-green-700" />, path: '/result-management' },
    { label: 'Login Info', icon: <FaShieldAlt className="text-green-700" />, path: '/login-info' },
    { label: 'Feedback', icon: <FaCommentDots className="text-blue-600" />, path: '/feedback' },
    { label: 'Enquiries', icon: <FaEnvelope className="text-purple-700" />, path: '/enquiries' },
  ];

  return (
    <aside
      className={`bg-green-300 text-gray-800 w-64 p-6 flex flex-col h-screen transition-transform duration-300 
      ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:static z-40`}
    >
      {/* ✅ Show Close Button on Mobile */}
      <div className="md:hidden flex justify-end">
        <button onClick={toggleSidebar} className="text-gray-800 text-2xl mb-2">
          <FaTimes />
        </button>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-6 text-center">Jobs@Mail</h2>
        <hr className="border-gray-300 mb-4" />

        <nav className="space-y-3 mt-6">
          {navItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              onClick={toggleSidebar} // ✅ Auto-close on link click (optional)
              className="flex items-center space-x-3 p-2 rounded hover:bg-green-200 transition-colors"
            >
              {item.icon}
              <span className="text-base">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
