"use client";
import React from "react";
import { MapPin, Mail, Instagram } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer
      id="contact"
      className="bg-gradient-to-b from-amber-50 to-white py-20"
    >
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-12 h-12 gradient-rose rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">SM</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-charcoal font-playfair">
                  STITCHED BY MUMTAJ
                </h3>
                <p className="text-sage text-sm tracking-widest">
                  COUTURE ATELIER
                </p>
              </div>
            </div>
            <p className="text-gray-600 mb-8 max-w-md leading-relaxed">
              Where timeless elegance meets modern sophistication, with
              personalized consultations at the atelier.
            </p>
            <div className="space-y-3">
              <p className="flex items-center text-charcoal">
                <MapPin className="w-5 h-5 mr-3 text-rose-gold" />
                12 Hauz Khas Village, New Delhi
              </p>
              <p className="flex items-center text-charcoal">
                <Mail className="w-5 h-5 mr-3 text-rose-gold" />
                <a
                  href="mailto:stitchedbymumtaj@gmail.com"
                  className="hover:text-rose-500 transition-colors"
                >
                  stitchedbymumtaj@gmail.com
                </a>
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-charcoal text-lg mb-6 font-playfair">
              Services
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-rose-500 transition-colors"
                >
                  Bespoke Tailoring
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-rose-500 transition-colors"
                >
                  Style Consultation
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-rose-500 transition-colors"
                >
                  Fabric Selection
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-rose-500 transition-colors"
                >
                  Alterations
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-charcoal text-lg mb-6 font-playfair">
              Connect
            </h4>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com/stitchedByMumtaj"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 gradient-rose rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 gradient-rose rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-300 pt-8 text-center">
          <p className="text-gray-500">
            &copy; 2025 Stitched by Mumtaj, crafted with passion in Delhi.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
