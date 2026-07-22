"use client"
import React, { useState, useEffect } from 'react';
import { Coffee, Menu, X } from 'lucide-react';
import Link from 'next/link';

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor the scroll position to change the background style dynamically
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className="sticky top-0 border-b border-[#4b3426] z-50 transition-all duration-300 backdrop-blur-md"
      style={{ 
        // Solid brown at the top to prevent graying out; transparent brown on scroll
        backgroundColor: isScrolled ? 'rgba(18, 13, 9, 0.75)' : '#120d09' 
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-2 text-white group">
          <div className="w-10 h-10 rounded-full bg-[#2b1b14] border border-[#8a6245] flex items-center justify-center text-[#c68b59] group-hover:bg-[#c68b59] group-hover:text-white transition duration-300">
            <Coffee size={20} />
          </div>
          <span className="text-2xl font-serif tracking-wide font-semibold text-white">
            Bean<span className="text-[#c68b59]">Craft</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-10">
          <Link href="/" className="text-[#f5ebd9] hover:text-[#c68b59] text-sm font-medium transition opacity-80 hover:opacity-100">
            Home
          </Link>
          <Link href="/menu" className="text-[#f5ebd9] hover:text-[#c68b59] text-sm font-medium transition opacity-80 hover:opacity-100">
            Our Menu
          </Link>
          <Link href="/aboutus" className="text-[#f5ebd9] hover:text-[#c68b59] text-sm font-medium transition opacity-80 hover:opacity-100">
            About Us
          </Link>
          <Link href="/#contact" className="text-[#f5ebd9] hover:text-[#c68b59] text-sm font-medium transition opacity-80 hover:opacity-100">
            Contact
          </Link>
        </div>

        {/* Desktop Action Button */}
        <div className="hidden md:block">
          <Link 
            href="/menu" 
            className="px-6 py-2.5 rounded-full border border-[#8a6245] text-sm font-medium text-[#d5a679] hover:bg-[#c68b59] hover:text-white transition duration-300"
          >
            Order Now
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden p-2 text-[#d5a679] hover:text-white focus:outline-none"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div 
          className="absolute top-20 left-0 w-full border-b border-[#4b3426] shadow-xl md:hidden z-40 backdrop-blur-lg"
          style={{ backgroundColor: 'rgba(18, 13, 9, 0.95)' }}
        >
          <div className="flex flex-col p-6 space-y-4">
            <Link 
              href="/" 
              onClick={() => setIsOpen(false)}
              className="text-[#f5ebd9] hover:text-[#c68b59] text-lg font-medium transition"
            >
              Home
            </Link>
            <Link 
              href="/#menu" 
              onClick={() => setIsOpen(false)}
              className="text-[#f5ebd9] hover:text-[#c68b59] text-lg font-medium transition"
            >
              Our Menu
            </Link>
            <Link 
              href="/#about" 
              onClick={() => setIsOpen(false)}
              className="text-[#f5ebd9] hover:text-[#c68b59] text-lg font-medium transition"
            >
              About Us
            </Link>
            <Link 
              href="/#contact" 
              onClick={() => setIsOpen(false)}
              className="text-[#f5ebd9] hover:text-[#c68b59] text-lg font-medium transition"
            >
              Contact
            </Link>
            
            <div className="pt-4 border-t border-[#2b1b14]">
              <Link 
                href="/menu"
                onClick={() => setIsOpen(false)}
                className="block text-center w-full px-6 py-3 rounded-full bg-[#c68b59] text-white font-medium hover:bg-[#b87b49] transition"
              >
                Order Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;