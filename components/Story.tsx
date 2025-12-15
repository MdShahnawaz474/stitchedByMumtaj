"use client";
import React from "react";
import Image from "next/image";

const Story: React.FC = () => {
  return (
    <section
      id="story"
      className="py-32 gradient-dark text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <p className="text-champagne font-medium tracking-widest text-sm uppercase mb-6">
              Our Heritage
            </p>
            <h2 className="text-5xl font-bold mb-8 font-playfair">
              Crafted in the Heart of{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-amber-300">
                Delhi
              </span>
            </h2>
            <p className="text-xl text-white/80 leading-relaxed mb-8">
              From an atelier in Hauz Khas Village, each piece combines
              generations of tailoring mastery with contemporary design
              philosophy for modern elegance and authenticity.
            </p>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-rose-400 rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-white mb-2">
                    Artisanal Excellence
                  </h4>
                  <p className="text-white/70">
                    Hand-finished details that elevate every garment
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-rose-400 rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-white mb-2">
                    Sustainable Practices
                  </h4>
                  <p className="text-white/70">
                    Ethical sourcing and zero-waste production methods
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-rose-400 rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-white mb-2">
                    Personal Touch
                  </h4>
                  <p className="text-white/70">
                    Direct consultation with master tailors
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <Image
              src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=600"
              alt="Master tailor at work in the atelier"
              width={600}
              height={700}
              className="rounded-3xl object-cover shadow-2xl w-full"
            />
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-rose-400/30 to-amber-300/30 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;
