
import React, { useState } from 'react';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Buy', href: '#/buy' },
    { name: 'Rent', href: '#/rent' },
    { name: 'Sell', href: '#/sell' },
    { name: 'About Us', href: '#/about' },
    { name: 'Contact', href: '#/contact' },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="#/" className="text-2xl font-bold text-primary">
              Emmy Housing & Co
            </a>
          </div>

          <nav className="hidden md:flex md:space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-medium text-gray-600 hover:text-primary transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>
          
          <div className="hidden md:flex items-center space-x-4">
            <a href="#/login" className="font-medium text-gray-600 hover:text-primary transition-colors duration-200">
              Log In
            </a>
            <a
              href="#/signup"
              className="px-4 py-2 bg-primary text-white rounded-md font-semibold shadow-md hover:bg-blue-700 transition-all duration-200"
            >
              Sign Up
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-primary hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-white hover:bg-primary transition-colors duration-200">{link.name}</a>
            ))}
          </div>
          <div className="pt-4 pb-3 border-t border-gray-200">
            <div className="px-5 flex flex-col space-y-3">
              <a href="#/login" onClick={() => setIsMenuOpen(false)} className="font-medium text-gray-600 hover:text-primary">Log In</a>
              <a href="#/signup" onClick={() => setIsMenuOpen(false)} className="w-full text-center px-4 py-2 bg-primary text-white rounded-md font-semibold shadow-md hover:bg-blue-700">Sign Up</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
