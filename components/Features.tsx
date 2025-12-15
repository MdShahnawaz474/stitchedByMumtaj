"use client";
import React from "react";
import Image from "next/image";
import { Star, Zap, Gem } from "lucide-react";
import { motion } from "framer-motion";

// Data for features remains the same
const featuresList = [
  {
    icon: Star,
    title: "Precision Tailoring",
    description:
      "Each garment is crafted with millimeter precision, using bespoke patterns derived from your unique measurements for an unparalleled fit.",
  },
  {
    icon: Gem,
    title: "Luxury Materials",
    description:
      "We source our fabrics from the world's most renowned textile mills, ensuring every piece feels as exquisite as it looks.",
  },
  {
    icon: Zap,
    title: "Modern Craft",
    description:
      "Our process blends time-honored techniques with contemporary innovation, creating timeless pieces that are built to last.",
  },
];

// Animation variants remain the same
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Features: React.FC = () => {
  return (
    <section id="craftsmanship" className="relative overflow-hidden bg-cream/30 py-32">
      {/* Soft background gradient shapes for cohesion with hero */}
      <div className="absolute right-0 top-0 -translate-y-1/3 translate-x-1/4">
          <div className="h-[40rem] w-[40rem] rounded-full bg-gradient-to-tr from-rose-800/20 to-amber-300/20 blur-3xl" />
      </div>
       <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4">
          <div className="h-[30rem] w-[30rem] rounded-full bg-gradient-to-tr from-amber-300/20 to-rose-200/20 blur-3xl" />
      </div>
      
      <div className="relative z-10 mx-auto max-w-7xl px-8">
        <motion.div
          className="grid items-center gap-16 lg:grid-cols-2"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          {/* Left Column: Image */}
          <motion.div
            className="relative h-[36rem] w-full rounded-3xl"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="https://plus.unsplash.com/premium_photo-1675003663379-d8ca50fd0408?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Close-up of intricate fabric and tailoring"
              fill
              className="rounded-3xl object-cover shadow-2xl"
            />
          </motion.div>

          {/* Right Column: Text Content */}
          <div className="lg:pl-12">
            <motion.p variants={itemVariants} className="mb-4 text-sm font-medium uppercase tracking-widest text-sage">
              Craftsmanship Excellence
            </motion.p>
            <motion.h2 variants={itemVariants} className="font-playfair mb-6 text-5xl font-bold text-charcoal">
              The Art of the Perfect Fit
            </motion.h2>
            <motion.p variants={itemVariants} className="text-xl leading-relaxed text-gray-600">
              Every piece is a masterwork of precision. We combine time-honored
              techniques with contemporary innovation to create garments that are not just worn, but experienced.
            </motion.p>
            
            {/* List of Features */}
            <motion.div variants={itemVariants} className="mt-12 space-y-10">
              {featuresList.map((feature, index) => (
                <div key={index} className="flex">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                      <feature.icon className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="ml-6">
                    <h3 className="text-xl font-semibold text-charcoal">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;