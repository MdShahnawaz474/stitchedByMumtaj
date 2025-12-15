import { ArrowRight, Menu } from 'lucide-react';
import React, { useEffect, useState } from 'react'

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    
      useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
      }, []);
  return (
    <header
          className={`fixed top-0 w-full z-50 transition-all duration-500 ${
            isScrolled
              ? "glass-morphism bg-white/50 shadow-2xl border-b border-rose-500/20"
              : "bg-transparent"
          }`}
        >
          <nav className="max-w-7xl mx-auto flex justify-between items-center px-8 py-2">
            <div className="flex items-center space-x-4">
              <div>
                <h1 className="text-2xl font-bold text-charcoal tracking-tight font-playfair">
                  STITCHED BY MUMTAJ
                </h1>
                {/* <p className="text-xs text-sage font-medium tracking-widest">COUTURE ATELIER</p> */}
              </div>
            </div>

            <ul className="hidden lg:flex space-x-12">
              <li>
                <a
                  href="#collection"
                  className="text-charcoal hover:text-rose-gold font-medium transition-colors duration-300 relative group"
                >
                  Collection
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
              <li>
                <a
                  href="#craftsmanship"
                  className="text-charcoal hover:text-rose-gold font-medium transition-colors duration-300 relative group"
                >
                  Craftsmanship
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
              <li>
                <a
                  href="#story"
                  className="text-charcoal hover:text-rose-gold font-medium transition-colors duration-300 relative group"
                >
                  Our Story
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-charcoal hover:text-rose-gold font-medium transition-colors duration-300 relative group"
                >
                  Atelier
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            </ul>

            <button className="btn-primary hidden md:inline-flex">
              Book Consultation
              <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button className="lg:hidden text-gray-600">
              <Menu size={24} />
            </button>
          </nav>
        </header>
  )
}

export default Navbar