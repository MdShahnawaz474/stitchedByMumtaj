"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import heroImg from "@/public/images/hero.png"
// Animation variants for the text container to stagger its children
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Time delay between each child animating in
    },
  },
};

// Animation variants for each individual text item
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Hero: React.FC = () => {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-cream/30 pt-20">
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-cream to-transparent"></div>
      
      <div className="relative z-20 mx-auto grid max-w-7xl items-center gap-16 px-8 lg:grid-cols-2">
        
        {/* Left Column: Text Content with Staggered Animations */}
        <motion.div
          className="space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <div className="space-y-6">
            <motion.p variants={itemVariants} className="text-sm font-medium uppercase tracking-widest text-sage">
              Introducing Revolutionary Fashion
            </motion.p>
            <motion.h1 variants={itemVariants} className="font-playfair text-6xl font-bold leading-none text-charcoal lg:text-8xl">
              Fashion
              <span className="block shimmer-text">Reimagined</span>
            </motion.h1>
            <motion.p variants={itemVariants} className="max-w-lg font-light text-xl leading-relaxed text-gray-600">
              Where Parisian couture meets accessible luxury, with
              uncompromising quality at revolutionary prices.
            </motion.p>
          </div>

          <motion.div variants={itemVariants} className="flex flex-col gap-6 sm:flex-row">
            <button className="btn-primary group">
              Explore Collection
              <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
            </button>
            <button className="btn-outline">Virtual Fitting</button>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-center space-x-8 pt-8">
            <div className="text-center">
              <p className="font-playfair text-3xl font-bold text-charcoal">500+</p>
              <p className="text-sm text-sage">Happy Clients</p>
            </div>
            <div className="text-center">
              <p className="font-playfair text-3xl font-bold text-charcoal">90%</p>
              <p className="text-sm text-sage">Cost Savings</p>
            </div>
            <div className="text-center">
              <p className="font-playfair text-3xl font-bold text-charcoal">100%</p>
              <p className="text-sm text-sage">Custom Fit</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Image with Floating and Hover Animations */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        >
          <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-gradient-to-br from-rose-300/30 to-amber-200/30 blur-3xl"></div>
          
          <motion.div
            className="relative"
            animate={{ y: ["-10px", "10px"] }} // Floating effect
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          >
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.5, ease: "easeOut" }}>
              <Image
                src={heroImg}
                alt="Elegant fashion model in couture dress"
                width={600}
                height={800}
                priority
                className="rounded-3xl object-cover object-top shadow-2xl"
              />
            </motion.div>
            
            <motion.div
              className="price-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1, ease: "easeOut" }}
            >
              <p className="mb-1 text-sm text-sage">Starting from</p>
              <p className="font-playfair text-2xl font-bold text-charcoal">₹1,899</p>
              <p className="text-xs text-sage line-through">₹7,500</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;