import React from 'react';

const MobileMenu = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="lg:hidden bg-white shadow-lg py-4 px-6 absolute top-full left-0 right-0 z-40">
      <nav className="space-y-2">
        <a
          href="index.html"
          className="block py-2 text-gray-700 hover:text-blue-600"
          onClick={onClose}
        >
          Home
        </a>
        <a
          href="interior-design.html"
          className="block py-2 text-gray-700 hover:text-blue-600"
          onClick={onClose}
        >
          Services
        </a>
        <a
          href="about-1.html"
          className="block py-2 text-gray-700 hover:text-blue-600"
          onClick={onClose}
        >
          About
        </a>
        <a 
          href="#" 
          className="block py-2 text-gray-700 hover:text-blue-600"
          onClick={onClose}
        >
          Pages
        </a>
        <a
          href="portfolio-3-columns.html"
          className="block py-2 text-gray-700 hover:text-blue-600"
          onClick={onClose}
        >
          Portfolio
        </a>
        <a
          href="blog-full-right-sidebar.html"
          className="block py-2 text-gray-700 hover:text-blue-600"
          onClick={onClose}
        >
          Blog
        </a>
      </nav>
    </div>
  );
};

export default MobileMenu;