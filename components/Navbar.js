"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="w-full bg-white/80 backdrop-blur-md border-b border-gray-200 fixed top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/image/logo.png"
            alt="Vedic World Logo"
            width={42}
            height={42}
            priority
            className="transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-heading text-xl font-semibold text-gray-900 tracking-tight">
            Vedic World
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10 text-gray-700 font-medium">

          <Link href="/" className="relative group">
            <span className="group-hover:text-green-700 transition">
              Home
            </span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-green-700 transition-all group-hover:w-full"></span>
          </Link>

          {/* Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button className="flex items-center gap-1 group">
              <span className="group-hover:text-green-700 transition">
                Products
              </span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""
                  }`}
              />
            </button>

            {/* Dropdown Menu */}
            <div
              className={`absolute top-10 left-0 w-48 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden transition-all duration-300 ${
                dropdownOpen
                  ? "opacity-100 translate-y-0 visible"
                  : "opacity-0 translate-y-2 invisible"
              }`}
            >
              {[
                { name: "Slim Nidhi Tablets", link: "product/slim-nidhi-tablets" },
                { name: "Slim Nidhi Powder", link: "/product/slim-nidhi-powder" },
                { name: "Slim Nidhi Oil", link: "/product/slim-nidhi-oil" },
              ].map((item, i) => (
                <Link
                  key={i}
                  href={item.link}
                  className="block px-4 py-3 hover:bg-green-50 hover:text-green-700 transition"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <Link href="/about" className="relative group">
            <span className="group-hover:text-green-700 transition">
              About Us
            </span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-green-700 transition-all group-hover:w-full"></span>
          </Link>

          <Link href="/contact" className="relative group">
            <span className="group-hover:text-green-700 transition">
              Contact Us
            </span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-green-700 transition-all group-hover:w-full"></span>
          </Link>
        </div>

        {/* CTA Button (🔥 important upgrade) */}
        <div className="hidden md:block">
          <Link
            href="/contact"
            className="bg-green-700 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-green-800 shadow-sm hover:shadow-md transition"
          >
            Get Consultation
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-gray-800"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white border-t px-6 overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96 py-4" : "max-h-0"
        }`}
      >
        <div className="flex flex-col space-y-4 text-gray-700 font-medium">

          <Link href="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Link href="#" onClick={() => setMenuOpen(false)}>
            Products
          </Link>

          <Link href="/about" onClick={() => setMenuOpen(false)}>
            About Us
          </Link>

          <Link href="/contact" onClick={() => setMenuOpen(false)}>
            Contact Us
          </Link>

          {/* Mobile CTA */}
          <Link
            href="/contact"
            className="bg-green-700 text-white text-center py-2.5 rounded-full mt-2"
            onClick={() => setMenuOpen(false)}
          >
            Get Consultation
          </Link>
        </div>
      </div>
    </nav>
  );
}