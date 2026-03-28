'use client';

import { useState } from 'react';
import Link from 'next/link';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <img src="/logos/IP_Logo2-large.png" alt="Ideal Painting" className="h-10 sm:h-12 w-auto" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-700 hover:text-navy transition-colors duration-200 pb-1 border-b-2 border-transparent hover:border-navy"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop Right Side */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="tel:9896575446"
                className="text-gray-700 hover:text-navy transition-colors"
              >
                (989) 657-5446
              </a>
              <Link
                href="/contact"
                className="bg-orange hover:bg-orange-dark text-white px-6 py-2 rounded-sm font-medium transition-colors duration-200"
              >
                Get In Touch
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-grey-light rounded transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              <svg
                className="w-6 h-6 text-navy"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Backdrop */}
          <button
            className="absolute inset-0 bg-black/30"
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
          />

          {/* Slide-in Menu */}
          <nav className="absolute top-16 right-0 bottom-0 w-full max-w-xs bg-white shadow-lg flex flex-col">
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-lg text-gray-700 hover:text-navy transition-colors py-2 border-l-4 border-transparent hover:border-navy pl-4"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Mobile Footer Menu */}
            <div className="border-t border-grey px-6 py-6 space-y-4">
              <a
                href="tel:9896575446"
                className="block text-navy hover:text-navy-dark transition-colors font-medium"
              >
                (989) 657-5446
              </a>
              <Link
                href="/contact"
                className="block w-full bg-orange hover:bg-orange-dark text-white px-6 py-3 rounded-sm font-medium text-center transition-colors duration-200"
                onClick={() => setIsOpen(false)}
              >
                Get In Touch
              </Link>
            </div>
          </nav>
        </div>
      )}

      {/* Spacer for fixed header */}
      <div className="h-16 sm:h-20" />
    </>
  );
}
