"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import CollectionNavbar from "@/components/collection/CollectionNavbar";
import { motion } from "framer-motion"; // Import motion

type Edition = {
  slug: string;
  title: string;
  subtitle:string;
  image: string;
  badge?: string;
};

const editions: Edition[] = [
  {
    slug: "wedding",
    title: "The Wedding Edition",
    subtitle: "Regal couture, heirloom details, bespoke silhouettes.",
    image: "https://images.unsplash.com/photo-1597861512228-568333b000a6?q=80&w=1800&auto=format&fit=crop",
    badge: "Bestseller",
  },
  {
    slug: "summer",
    title: "The Summer Edition",
    subtitle: "Breezy linens, pastel palettes, effortless drapes.",
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "western",
    title: "The Western Edition",
    subtitle: "Tailored blazers, power dresses, modern minimalism.",
    image: "https://images.unsplash.com/photo-1542131596-dea5384842c6?q=80&w=1200&auto=format&fit=crop",
  },
  {
    slug: "festive",
    title: "The Festive Edition",
    subtitle: "Jewel tones, handwork accents, statement textures.",
    image: "https://images.unsplash.com/photo-1570409627249-9a74b51b3b86?q=80&w=1200&auto=format&fit=crop",
  },
];

// Animation variants for Framer Motion
const gridContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // Stagger animation of children
    },
  },
};

const gridItemVariants = {
  hidden: { y: 30, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};


export default function CollectionHub() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <CollectionNavbar />

      {/* Enhanced Hero Section (Split Layout) */}
      <section className="bg-amber-50/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-12 px-8 py-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="text-center lg:text-left"
          >
            <h1 className="text-5xl lg:text-6xl font-playfair font-extrabold tracking-tight">
              A Curated Collection
            </h1>
            <p className="mt-6 text-lg text-slate-600 leading-8">
              Discover our signature editions, each a distinct universe of style. Meticulously crafted for every season, sentiment, and statement.
            </p>
            <div className="mt-10 flex justify-center lg:justify-start gap-4">
               <Link href="/#contact" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-800">
                Book a Consultation
              </Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut", delay: 0.2 }}
            className="relative h-80 lg:h-96 rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image
              src="https://plus.unsplash.com/premium_photo-1664202526559-e21e9c0fb46a?q=80&w=1200&auto=format&fit=crop"
              alt="Abstract textile background"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </div>
      </section>

      {/* Enhanced "Supergrid" with Animations */}
      <section className="py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-16 text-center max-w-2xl mx-auto">
             <p className="font-semibold tracking-wide text-sm uppercase text-amber-600">
              Four Seasons of Style
            </p>
            <h2 className="mt-2 text-4xl sm:text-5xl font-playfair font-bold tracking-tight">
              Explore The Editions
            </h2>
          </div>

          <motion.div
            variants={gridContainerVariants}
            initial="hidden"
            whileInView="show" // Animate when the grid comes into view
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 auto-rows-[28rem]"
          >
            {editions.map((ed, index) => {
              // Conditional classes for the dynamic "Supergrid" layout
              const gridClasses = [
                "lg:col-span-2", // Wedding (item 0)
                "lg:row-span-2", // Summer (item 1)
                "",               // Western (item 2)
                "",               // Festive (item 3)
              ][index];

              return (
                <motion.div key={ed.slug} variants={gridItemVariants} className={`group relative rounded-3xl overflow-hidden shadow-xl ${gridClasses}`}>
                  <Link href={`/collections/${ed.slug}`} className="absolute inset-0">
                    <Image
                      src={ed.image}
                      alt={ed.title}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                     {ed.badge && (
                       <span className="absolute top-5 left-5 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold tracking-wide">
                         {ed.badge}
                       </span>
                     )}
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform transition-transform duration-500 ease-in-out">
                      <h3 className="text-2xl font-playfair font-semibold">
                        {ed.title}
                      </h3>
                      <p className="mt-1 max-w-xs text-sm text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 h-0 group-hover:h-auto">
                        {ed.subtitle}
                      </p>
                    </div>
                     <div className="absolute top-5 right-5 p-2 bg-white/20 rounded-full backdrop-blur-sm scale-0 group-hover:scale-100 transition-transform duration-300 ease-in-out">
                       <ArrowUpRight className="h-5 w-5 text-white" />
                     </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </main>
  );
}