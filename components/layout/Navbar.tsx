"use client"; // Wajib untuk komponen yang punya interaksi/state (seperti klik menu HP)

import { useState } from "react";
import Link from "next/link";
import profileData from "@/data/profile.json";
import Button from "@/components/ui/Button";

export default function Navbar() {
  // State untuk mengontrol apakah menu HP terbuka atau tertutup
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = profileData.navLinks;
  const logoName = profileData.personal.logoName;

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-gray-900">
              {logoName}
            </Link>
          </div>

          {/* Menu Desktop Bagian Kanan (Sembunyi di HP, Muncul di layar md ke atas) */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                href={link.path}
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}

            {/* Tombol "Contact" */}
            <Button
              isExternal={true}
              variant="outline"
              href="https://wa.me/6285748102065"
              className = "rounded-xl"
            >
              Contact Me
            </Button>
          </div>

          {/* Tombol Hamburger untuk Mobile */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  // Ikon Silang (X) jika menu terbuka
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  // Ikon Hamburger (garis tiga) jika menu tertutup
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      <hr />
      {/* Menu Dropdown untuk Mobile */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                href={link.path}
                // Tutup menu otomatis saat link diklik
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Button
              isExternal={true}
              variant="outline"
              href="https://wa.me/6285748102065"
              className = "rounded-xl"
            >
              Contact Me
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
