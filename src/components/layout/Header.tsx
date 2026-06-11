"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from 'lucide-react';
import Image from "next/image";
import arvindoLogo from "@/../public/assets/images/arvindo_logo_1.png"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // Tag <header> memberi tahu Google ini adalah kepala halaman
    <header className="fixed w-full bg-white z-50 shadow-sm">
      <nav className="container mx-auto px-2 flex justify-between items-center ">
      {/* <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"> */}

        <section className="flex items-center h-full"> {/* Wrapper untuk memastikan alignment tengah */}
          <Image 
            src={arvindoLogo} 
            alt="Arvindo"
            priority
            // Batasi tinggi logo (misal h-10 atau h-12)
            // w-auto memastikan logo tidak gepeng
            className="h-18 md:h-28 w-auto object-contain" 
          />
        </section>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex space-x-8">
          <Link href="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <Link href="/about-us" className="hover:text-blue-600 transition">
            About Us
          </Link>
          <Link href="/services" className="hover:text-blue-600 transition">
            Services
          </Link>
          <Link href="/contact-us" className="hover:text-blue-600 transition">
            Contact Us
          </Link>
        </div>

        {/* MOBILE MENU BUTTON (Hamburger) */}
        <button 
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu" // Penting untuk Accessibility/SEO
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* MOBILE MENU DROPDOWN */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-md md:hidden flex flex-col items-center py-4 space-y-4">
             <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
             <Link href="/about-us" onClick={() => setIsOpen(false)}>About Us</Link>
             <Link href="/services" onClick={() => setIsOpen(false)}>Services</Link>
             <Link href="/contact-us" onClick={() => setIsOpen(false)}>Contact Us</Link>
          </div>
        )}
      </nav>
    </header>
  );
}