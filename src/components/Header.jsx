import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "../assets/logo1.png";
import { navigationItems } from "../data/navigationData";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="absolute top-0 left-0 w-full flex items-center justify-between px-4 md:px-8 py-6 z-50 bg-transparent">
        {/* Logo */}
        <div className="flex items-center">
          <img src={logo} alt="logo" className="h-8 md:h-10" />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-green-900 uppercase tracking-wider">
          {navigationItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className="hover:text-green-600 transition-colors flex items-center gap-1"
            >
              {item}
              {item !== "Home" && <span className="text-[10px]">▼</span>}
            </a>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <button className="hidden md:flex items-center gap-2 bg-[#83CD20] hover:bg-[#65a30d] text-white px-7.5 py-3.75 rounded-full font-bold text-xs uppercase tracking-wide transition-all shadow-lg hover:shadow-xl">
          Get An Appointment of Our Hero
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-gray-800 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={closeMenu}
        />
      )}

      {/* Mobile Menu */}
      <div className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 md:hidden ${
        isMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <img src={logo} alt="logo" className="h-8" />
            <button 
              onClick={closeMenu}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Close menu"
            >
              <X size={24} className="text-gray-600" />
            </button>
          </div>

          {/* Mobile Navigation */}
          <nav className="flex-1 px-6 py-8">
            <ul className="space-y-6">
              {navigationItems.map((item, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="flex items-center justify-between text-lg font-semibold text-gray-800 hover:text-green-600 transition-colors py-2"
                    onClick={closeMenu}
                  >
                    <span>{item}</span>
                    {item !== "Home" && (
                      <span className="text-gray-400">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                          <path d="M4 3l4 3-4 3V3z" />
                        </svg>
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile CTA Button */}
          <div className="p-6 border-t border-gray-200">
            <button 
              className="w-full flex items-center justify-center gap-2 bg-[#83CD20] hover:bg-[#65a30d] text-white px-6 py-4 rounded-full font-bold text-sm uppercase tracking-wide transition-all shadow-lg"
              onClick={closeMenu}
            >
              Get An Appointment
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
