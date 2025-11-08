import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const navLinks = [
  { to: '/', text: 'Home' },
  { to: '/about', text: 'About' },
  { to: '/events', text: 'Events' },
  { to: '/sermons', text: 'Sermons' },
  { to: '/departments', text: 'Departments' },
  { to: '/appointment', text: 'Appointment' },
  { to: '/blog', text: 'Blog' },
  { to: '/giving', text: 'Giving' },
  { to: '/contact', text: 'Contact' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { session, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    setIsOpen(false);
    navigate('/');
  };

  const linkClasses = "block lg:inline-block px-4 py-2 text-lg hover:text-zion-gold transition-colors duration-300";
  const activeLinkClasses = "text-zion-gold";

  return (
    <header className="bg-zion-maroon text-zion-off-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-2 flex justify-between items-center">
        <NavLink to="/" className="flex items-center">
          <img src="https://res.cloudinary.com/drwlwrkbd/image/upload/v1762180838/Zion_logo_xwifuo.jpg" alt="Zion Trybe Logo" className="h-14 rounded-xl" />
        </NavLink>
        <nav className="hidden lg:flex items-center space-x-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : ''}`}
            >
              {link.text}
            </NavLink>
          ))}
          {session ? (
            <button onClick={handleLogout} className={`${linkClasses} bg-zion-gold text-zion-dark rounded-md ml-4`}>
              Logout
            </button>
          ) : (
            <NavLink to="/login" className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : ''}`}>
              Login
            </NavLink>
          )}
        </nav>
        <div className="lg:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-zion-off-white focus:outline-none">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="lg:hidden bg-zion-maroon">
          <nav className="flex flex-col items-center py-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => `${linkClasses} w-full text-center ${isActive ? activeLinkClasses : ''}`}
              >
                {link.text}
              </NavLink>
            ))}
            {session ? (
              <button onClick={handleLogout} className={`${linkClasses} w-full text-center`}>
                Logout
              </button>
            ) : (
              <NavLink to="/login" onClick={() => setIsOpen(false)} className={({ isActive }) => `${linkClasses} w-full text-center ${isActive ? activeLinkClasses : ''}`}>
                Login
              </NavLink>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;