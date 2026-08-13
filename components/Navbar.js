'use client';

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="px-8 py-4 bg-white shadow-md sticky top-0 z-50">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gray-800">
          Uzair<span className="text-blue-600">.dev</span>
        </Link>

        {/* Desktop links - chote screen pe hidden */}
        <ul className="hidden sm:flex gap-8 text-gray-700 font-medium">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-blue-600 transition-colors">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Hamburger button - sirf chote screen pe dikhega */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="sm:hidden text-gray-800 text-2xl"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu - sirf isOpen true hone par dikhega */}
      {isOpen && (
        <ul className="sm:hidden flex flex-col gap-4 mt-4 text-gray-700 font-medium">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block hover:text-blue-600 transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}