"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useRef } from "react";
import CollectionNavbar from "@/components/collection/CollectionNavbar"; // Assuming you have this

// Type definition remains the same
type EditionInfo = {
  title: string;
  blurb: string;
  hero: string;
  products: { id: number; name: string; image: string; tag?: string }[];
};

// FIXED: All collections now correctly follow the EditionInfo type structure.
const EDITIONS: Record<string, EditionInfo> = {
  wedding: {
    title: "Wedding Edition",
    blurb:
      "Regal silhouettes, artisanal handwork, and couture finishing for the modern bride and entourage.",
    hero: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2070",
    products: [
      { id: 1, name: "Emerald Zari Lehenga", image: "https://images.unsplash.com/photo-1617912253419-2f2777c154e1?q=80&w=900", tag: "Bestseller"},
      { id: 2, name: "Ivory Heritage Saree", image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=900"},
      { id: 3, name: "Plum Velvet Sangeet Set", image: "https://images.unsplash.com/photo-1503342452485-86ff0a8bddd6?q=80&w=900"},
      { id: 4, name: "Rose Gold Reception Gown", image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=900", tag: "New"},
      { id: 5, name: "Classic Bridal Drape", image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=900"},
      { id: 6, name: "Mehendi Garden Sharara", image: "https://images.unsplash.com/photo-1597861512228-568333b000a6?q=80&w=900"},
    ],
  },
  summer: {
    title: "Summer Edition",
    blurb: "Airy fabrics, soft tones, and fluid drapes crafted for lightness and all-day comfort.",
    hero: "https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=2070",
    products: [
      { id: 1, name: "Pastel Co-ord Set", image: "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1400" },
      { id: 2, name: "Linen Shift Dress", image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1400" },
      { id: 3, name: "Breezy Cotton Kurta", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1400" },
      { id: 4, name: "Sunset Maxi", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1400" },
      { id: 5, name: "Pastel Saree", image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1400" },
      { id: 6, name: "Light Cape", image: "https://images.unsplash.com/photo-1520970461306-87bcb85f1cfd?q=80&w=1400" },
    ],
  },
  western: {
    title: "Western Edition",
    blurb: "Sharp tailoring, elevated basics, and precision fits with couture-grade finish.",
    hero: "https://images.unsplash.com/photo-1549294413-26f195200c16?q=80&w=2070",
    products: [
      { id: 1, name: "Midnight Power Blazer", image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=1400" },
      { id: 2, name: "Monochrome Wrap Dress", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1400" },
      { id: 3, name: "Structured Co-ord", image: "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1400" },
      { id: 4, name: "Satin Cocktail Gown", image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1400" },
      { id: 5, name: "Monochrome Suit", image: "https://images.unsplash.com/photo-1542131596-dea5384842c6?q=80&w=1400" },
      { id: 6, name: "Minimalist Set", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1400" },
    ],
  },
  festive: {
    title: "Festive Edition",
    blurb: "Jewel-tone palettes and luminous textures that celebrate craft and culture.",
    hero: "https://images.unsplash.com/photo-1562038969-85d6a1d21860?q=80&w=2070",
    products: [
      { id: 1, name: "Ruby Anarkali", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1400" },
      { id: 2, name: "Emerald Sharara", image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1400" },
      { id: 3, name: "Gold Tissue Saree", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1400" },
      { id: 4, name: "Plum Silk Kurta", image: "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?q=80&w=1400" },
      { id: 5, name: "Zardozi Detail", image: "https://images.unsplash.com/photo-1542060748-10c28b62716e?q=80&w=1400" },
      { id: 6, name: "Festive Cape", image: "https://images.unsplash.com/photo-1512207154547-88c99daedc89?q=80&w=1400" },
    ],
  },
};

const gridItemVariants = {
  hidden: { y: 30, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};


export default function EditionPage({ params }: { params: { edition: string } }) {
  const key = params.edition?.toLowerCase();
  const ed = EDITIONS[key as keyof typeof EDITIONS] || EDITIONS["wedding"]; // Fallback to wedding for demo

  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  // Parallax effect for hero image
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <>
      <CollectionNavbar />
      <main className="min-h-screen bg-white">
        {/* Immersive Hero with Parallax */}
        <section ref={targetRef} className="relative h-screen overflow-hidden">
          <motion.div style={{ y }} className="absolute inset-0 z-0">
            <Image
              src={ed.hero}
              alt={ed.title}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
          </motion.div>
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-8">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-sm tracking-[0.2em] uppercase text-white/80"
            >
              STITCHED BY MUMTAJ
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-5xl md:text-7xl font-playfair font-bold mt-2"
            >
              {ed.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-4 max-w-2xl text-lg text-white/90"
            >
              {ed.blurb}
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2, repeat: Infinity, repeatType: "reverse", repeatDelay: 2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 text-xs tracking-widest"
          >
            SCROLL
          </motion.div>
        </section>

        {/* Dynamic Masonry Grid Showcase */}
        <section className="bg-white py-24 sm:py-32">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            transition={{ staggerChildren: 0.1 }}
            className="max-w-7xl mx-auto px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {ed.products.map((p, i) => {
              // Logic for creating a varied masonry layout
              const gridClass =
                i % 6 === 0 || i % 6 === 4 ? "lg:col-span-2" : "";

              return (
                <motion.div
                  key={p.id}
                  variants={gridItemVariants}
                  className={`group relative rounded-2xl overflow-hidden shadow-lg h-96 ${gridClass}`}
                >
                  <Link href={`#`} className="absolute inset-0">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-500 opacity-0 group-hover:opacity-100" />
                    <div className="absolute bottom-0 left-0 p-6">
                      <h3 className="text-xl font-playfair font-semibold text-white transform translate-y-6 group-hover:translate-y-0 transition-all duration-500 ease-in-out opacity-0 group-hover:opacity-100">
                        {p.name}
                      </h3>
                    </div>
                    {p.tag && (
                      <span className="absolute top-4 left-4 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 opacity-100 group-hover:opacity-0">
                        {p.tag}
                      </span>
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        {/* Final CTA Section */}
        <section className="bg-slate-50 py-20 text-center">
            <div className="max-w-2xl mx-auto px-8">
                 <h2 className="text-3xl font-playfair font-bold text-slate-900">
                    Inspired by a Design?
                </h2>
                <p className="mt-4 text-slate-600">
                    Let's bring your vision to life. Book a private consultation to discuss bespoke creations and customizations.
                </p>
                <div className="mt-8 flex justify-center gap-4">
                     <Link href="/#contact" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-700 transition-colors">
                        Book a Consultation
                    </Link>
                     <Link href="/collections" className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold leading-6 text-slate-800 hover:bg-slate-200/50 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4"/> Back to All Editions
                    </Link>
                </div>
            </div>
        </section>
      </main>
    </>
  );
}