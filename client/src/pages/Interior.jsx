import React, { useState } from 'react';
import SideHeader from '../components/sideHead';
import MobileMenu from '../components/MobileMenu';

const ArkiMinimal = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sideMenuOpen, setSideMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white shadow-md fixed w-full z-50">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="logo">
            <a href="index.html">
              <img src="/upload/logo.png" alt="Arki Logo" className="h-6" />
            </a>
          </div>
          <div className="mobile-menu">
            <button 
              className="text-gray-700 focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        <MobileMenu 
          isOpen={mobileMenuOpen} 
          onClose={() => setMobileMenuOpen(false)} 
        />
      </div>

      {/* Desktop Header */}
      <header className="hidden lg:block bg-white shadow-sm fixed w-full z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="logo">
            <a href="index.html">
              <img src="/upload/logo.png" alt="Arki Logo" className="h-6" />
            </a>
          </div>
          
          <nav className="hidden lg:flex space-x-8">
            <a href="index.html" className="text-gray-700 hover:text-blue-600">Home</a>
            <a href="interior-design.html" className="text-blue-600 font-medium">Services</a>
            <a href="about-1.html" className="text-gray-700 hover:text-blue-600">About</a>
            <a href="#" className="text-gray-700 hover:text-blue-600">Pages</a>
            <a href="portfolio-3-columns.html" className="text-gray-700 hover:text-blue-600">Portfolio</a>
            <a href="blog-full-right-sidebar.html" className="text-gray-700 hover:text-blue-600">Blog</a>
          </nav>
          
          <button 
            className="text-gray-700 focus:outline-none"
            onClick={() => setSideMenuOpen(true)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Page Title */}
      <div className="pt-20 lg:pt-32 pb-16 bg-gray-100 text-center">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl lg:text-5xl font-light text-gray-800 mb-4">Interior Design</h1>
          <p className="text-lg text-gray-600">We're an architecture firm helping growing organizations.</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        {/* ... rest of the main content ... */}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        {/* ... footer content ... */}
      </footer>

      {/* Side Header */}
      <SideHeader 
        isOpen={sideMenuOpen} 
        onClose={() => setSideMenuOpen(false)} 
      />
    </div>
  );
};

export default ArkiMinimal;