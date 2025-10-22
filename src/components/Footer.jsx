import React from "react";
import { FaLinkedin, FaXTwitter, FaYoutube } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 ">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-5 gap-10">
        {/* About Section */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">About RupsTech</h3>
          <p className="text-sm leading-relaxed">
            RupsTech is a global technology solutions company delivering
            innovation in digital transformation, software development,
            and enterprise systems for clients across multiple industries.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="/services" className="hover:text-white transition-colors">Services</a></li>
            <li><a href="/products" className="hover:text-white transition-colors">Products</a></li>
            <li><a href="/industries" className="hover:text-white transition-colors">Industries</a></li>
            <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Contact Info</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: <a href="mailto:info@rupstech.com" className="hover:text-white">info@rupstech.com</a></li>
            <li>Phone: <a href="tel:+919876543210" className="hover:text-white">+91 98765 43210</a></li>
            <li>WhatsApp: <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="hover:text-white">Chat with us</a></li>
          </ul>
        </div>

        {/* Global Offices */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Global Offices</h3>
          <ul className="space-y-2 text-sm">
            <li>India</li>
            <li>UK</li>
            <li>USA</li>
            <li>Germany</li>
            <li>Canada</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <a href="#" className="hover:text-white transition-colors"><FaLinkedin /></a>
            <a href="#" className="hover:text-white transition-colors"><FaXTwitter /></a>
            <a href="#" className="hover:text-white transition-colors"><FaYoutube /></a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        <p>© {new Date().getFullYear()} RupsTech. All rights reserved.</p>
        <div className="mt-2 space-x-4">
          <a href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="/terms" className="hover:text-white transition-colors">Terms of Use</a>
        </div>
      </div>
    </footer>
  );
}
