import React, { useState, useCallback } from "react";
import { NavLink } from "react-router-dom";
import Logo from "../assets/logo-black.webp";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `text-lg font-semibold transition duration-300 ${
      isActive ? "text-primary" : "hover:text-hover"
    }`;

  const mobileNavLinkClass = ({ isActive }) =>
    `pb-2 text-lg font-bold transition duration-300 ${
      isActive ? "text-primary" : "hover:text-hover"
    }`;

  return (
    <nav 
      className="relative z-50 flex items-center justify-between px-4 py-6 mx-auto max-w-7xl"
      role="navigation"
      aria-label="Main navigation"
    >
      <NavLink 
        to="/" 
        className="transition duration-300 hover:opacity-80"
        aria-label="Rivora Home"
      >
        <img src={Logo} alt="Rivora Logo" className="w-40" />
      </NavLink>

      {/* Desktop Navigation */}
      <ul className="hidden gap-10 md:flex">
        <li>
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/rooms" className={navLinkClass}>
            Rooms
          </NavLink>
        </li>
        <li>
          <NavLink to="/reservation" className={navLinkClass}>
            Reservation
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </li>
      </ul>

      {/* Desktop Reservation Button */}
      <button 
        className="hidden px-4 py-2 font-bold text-white transition duration-300 rounded-full cursor-pointer md:block bg-primary text-md hover:bg-hover hover:scale-105"
        aria-label="Make a reservation"
      >
        Reservation
      </button>

      {/* Mobile Menu Toggle */}
      <button
        className="text-white md:hidden"
        onClick={toggleMenu}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
      >
        {isOpen ? (
          <X size={24} className="text-primary" />
        ) : (
          <Menu size={24} className="text-primary" />
        )}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <ul 
          id="mobile-menu"
          className="absolute top-0 left-0 z-50 flex flex-col w-full gap-5 px-5 py-10 mt-20 transition duration-300 ease-in-out bg-white shadow-lg md:hidden"
        >
          <li>
            <NavLink
              to="/"
              className={mobileNavLinkClass}
              onClick={closeMenu}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/rooms"
              className={mobileNavLinkClass}
              onClick={closeMenu}
            >
              Rooms
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/reservation"
              className={mobileNavLinkClass}
              onClick={closeMenu}
            >
              Reservation
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={mobileNavLinkClass}
              onClick={closeMenu}
            >
              Contact
            </NavLink>
          </li>
          <li>
            <button 
              className="px-5 py-2 font-bold text-white transition duration-300 rounded-full cursor-pointer bg-primary w-max text-md hover:bg-hover hover:scale-105"
              onClick={closeMenu}
              aria-label="Make a reservation"
            >
              Reservation
            </button>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
