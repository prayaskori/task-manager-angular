import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import Logo from './Logo';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Toolkit', hasDropdown: true },
    { name: 'Plans', hasDropdown: false },
    { name: 'News', hasDropdown: false },
  ];

  return (
    <nav className="animate-fade-down relative z-20 flex items-center justify-between px-5 sm:px-8 lg:px-10 py-4 sm:py-5">
      {/* Logo (left) */}
      <a href="#" className="flex items-center gap-2.5 group">
        <Logo className="text-gray-900 w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:scale-105" />
        <span className="font-semibold text-gray-900 text-[17px] sm:text-[19px] tracking-tight">
          Questly
        </span>
      </a>

      {/* Desktop Nav Links (center) */}
      <div className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <a
            key={item.name}
            href="#"
            className="flex items-center gap-1 text-[13px] font-medium text-gray-700 hover:text-gray-900 transition-colors"
          >
            {item.name}
            {item.hasDropdown && (
              <ChevronDown className="w-3.5 h-3.5 text-gray-500 hover:text-gray-900" />
            )}
          </a>
        ))}
      </div>

      {/* CTA + Hamburger (right) */}
      <div className="flex items-center gap-3">
        <a
          href="#"
          className="bg-gray-900 text-white text-[13px] font-medium px-4 sm:px-5 py-2 rounded-full hover:bg-gray-800 transition-all hover:shadow-sm"
        >
          Get Started
        </a>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex items-center justify-center w-9 h-9 rounded-full text-gray-900 hover:bg-gray-900/10 transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown (when open) */}
      {isOpen && (
        <div className="absolute left-4 right-4 top-full mt-2 rounded-2xl bg-white/85 backdrop-blur-xl ring-1 ring-gray-200/80 px-5 py-3 shadow-lg animate-fade-up z-50">
          <div className="flex flex-col">
            {navItems.map((item) => (
              <a
                key={item.name}
                href="#"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between py-3 text-[15px] font-medium text-gray-700 hover:text-gray-900 border-b border-gray-100 last:border-b-0 transition-colors"
              >
                {item.name}
                {item.hasDropdown && <ChevronDown className="w-4 h-4 text-gray-400" />}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
