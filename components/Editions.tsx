"use-client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

type Edition = {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  badge?: string;
};

interface EditionsProps {
  editions: Edition[];
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// New Card component to handle its own parallax logic
const EditionCard = ({ edition, carouselRef }: { edition: Edition, carouselRef: React.RefObject<HTMLDivElement> }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Track the scroll progress of this specific card within the carousel container
  const { scrollXProgress } = useScroll({
    container: carouselRef,
    target: cardRef,
    axis: 'x',
    offset: ['start end', 'end start'] // Animate as the card moves across the viewport
  });
  
  // Transform the scroll progress (0 to 1) into an x-offset for the image (-25% to 25%)
  const imageX = useTransform(scrollXProgress, [0, 1], ['-25%', '25%']);

  return (
     <motion.div ref={cardRef} key={edition.slug} variants={itemVariants} className="shrink-0 w-[88vw] sm:w-[480px]">
      <Link href={`/collections/${edition.slug}`} className="group relative block rounded-3xl overflow-hidden shadow-xl" prefetch>
        <div className="relative h-[28rem] overflow-hidden"> {/* Added overflow-hidden here */}
          {/* This motion div will move the image */}
          <motion.div style={{ x: imageX }} className="absolute inset-0">
             <Image
              src={edition.image}
              alt={edition.title}
              fill
              sizes="(min-width: 1024px) 480px, 88vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          {edition.badge && (
            <span className="absolute top-4 left-4 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold z-10">
              {edition.badge}
            </span>
          )}
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10">
            <h3 className="text-2xl font-playfair font-semibold">{edition.title}</h3>
            <p className="mt-1 text-sm text-white/80">{edition.subtitle}</p>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}


export default function Editions({ editions }: EditionsProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  return (
    <section id="editions" className="overflow-hidden bg-gradient-to-b from-white to-amber-50/50 py-32">
      <div className="mx-auto max-w-7xl px-8">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-sage">Signature Editions</p>
            <h2 className="font-playfair text-5xl font-bold text-charcoal">Explore The Editions</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {editions.map((ed) => (
              <Link
                key={ed.slug}
                href={`/collections/${ed.slug}`}
                className="px-4 py-2 rounded-full border border-rose-500/30 text-charcoal hover:text-white hover:bg-rose-500 transition-colors"
                prefetch
              >
                {ed.title}
              </Link>
            ))}
          </div>
        </div>

        {/* The ref is now on the viewport, and passed to the cards */}
        <motion.div ref={carouselRef} className="cursor-grab overflow-x-auto scrollbar-hide" whileTap={{ cursor: "grabbing" }}>
          <motion.div
            className="flex gap-8 w-max" // Use w-max to ensure the container is wide enough
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {editions.map((ed) => (
              <EditionCard key={ed.slug} edition={ed} carouselRef={carouselRef} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}