import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiChevronDown } from "react-icons/fi";

const dropdownVariants = {
  hidden: { opacity: 0, y: -10, pointerEvents: "none" },
  visible: { opacity: 1, y: 0, pointerEvents: "auto", transition: { duration: 0.3 } },
};

export default function Navbar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const closeMenus = () => {
      setServicesOpen(false);
      setResourcesOpen(false);
      setMobileMenuOpen(false);
    };
    window.addEventListener("click", closeMenus);
    return () => window.removeEventListener("click", closeMenus);
  }, []);

  const stopPropagation = (e) => e.stopPropagation();

  const textColorClass = scrolled ? "text-gray-800" : "text-white";
  const hoverColorClass = scrolled ? "hover:text-blue-600" : "hover:text-gray-300";

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center pt-4 px-6">
        <Link
          to="/"
          className={`text-3xl md:text-4xl font-bold transition-colors duration-300 ${textColorClass}`}
        >
          RupsTech
          </Link>

        
        {/* Desktop Menu */}
        <ul className={`hidden md:flex space-x-8 font-medium text-lg ${textColorClass} transition-colors duration-300`}>
          <li>
            <Link to="/" className={`${hoverColorClass} transition duration-300`}>
              Home
            </Link>
          </li>

          <li>
            <Link to="/" className={`${hoverColorClass} transition duration-300`}>
              Our Products
            </Link>
          </li>

          {/* Services Dropdown */}
          <li
            className="relative"
            onClick={(e) => {
              e.stopPropagation();
              setServicesOpen(!servicesOpen);
              setResourcesOpen(false);
            }}
          >
            <button className={`flex items-center ${hoverColorClass} transition duration-300 focus:outline-none cursor-pointer`}>
              Our Services <FiChevronDown className="ml-1" />
            </button>
            <AnimatePresence>
              {servicesOpen && (
                <motion.ul
                  onClick={stopPropagation}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={dropdownVariants}
                  className="absolute top-full left-0 bg-white shadow-lg py-3 w-72 rounded-lg mt-2 text-gray-800"
                >
                  {[
                    { to: "/services/digital-transformation", label: "Digital Transformation Consulting" },
                    { to: "/services/custom-software", label: "Custom Software Development" },
                    { to: "/services/erp-crm", label: "ERP & CRM Implementation" },
                    { to: "/services/cloud-devops", label: "Cloud & DevOps Solutions" },
                    { to: "/services/mobile-apps", label: "Mobile Application Development" },
                    { to: "/services/data-ai", label: "Data Analytics & AI Solutions" },
                  ].map(({ to, label }) => (
                    <li key={label} className="px-4 py-2 hover:bg-gray-100 transition cursor-pointer">
                      <Link to={to}>{label}</Link>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </li>                                                                                                                                                            

          <li>
            <Link to="/" className={`${hoverColorClass} transition duration-300`}>
              New Gen Services
            </Link>
          </li>

          <li>
            <Link to="/" className={`${hoverColorClass} transition duration-300`}>
              Industries We Serve
            </Link>
          </li>

          {/* Resources Dropdown */}
          <li
            className="relative"
            onClick={(e) => {
              e.stopPropagation();
              setResourcesOpen(!resourcesOpen);
              setServicesOpen(false);
            }}
          >
            <button className={`flex items-center ${hoverColorClass} transition duration-300 focus:outline-none cursor-pointer`}>
              Resources <FiChevronDown className="ml-1" />
            </button>
            <AnimatePresence>
              {resourcesOpen && (
                <motion.ul
                  onClick={stopPropagation}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={dropdownVariants}
                  className="absolute top-full left-0 bg-white shadow-lg py-3 w-56 rounded-lg mt-2 text-gray-800"
                >
                  <li className="px-4 py-2 hover:bg-gray-100 transition cursor-pointer">
                    <Link to="/resources/case-studies">Case Studies</Link>
                  </li>
                  <li className="px-4 py-2 hover:bg-gray-100 transition cursor-pointer">
                    <Link to="/resources/blog-updates">Blog Updates</Link>
                  </li>
                </motion.ul>
              )}
            </AnimatePresence>
          </li>

          <li>
            <Link to="/contact" className={`${hoverColorClass} transition duration-300`}>
              Contact Us
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setMobileMenuOpen(!mobileMenuOpen);
            setServicesOpen(false);
            setResourcesOpen(false);
          }}
          className={`md:hidden text-3xl focus:outline-none transition-colors duration-300 ${textColorClass}`}
        >
          {mobileMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
      

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white shadow-md"
            onClick={(e) => e.stopPropagation()}
          >
            <ul className="flex flex-col px-6 py-4 space-y-4 text-gray-800 font-medium">
              <li>
                <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                  Home
                </Link>
              </li>
              {/* Add more mobile menu items here if needed */}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
