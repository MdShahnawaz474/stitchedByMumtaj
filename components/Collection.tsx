// components/Collection.tsx

"use client";
import React, { useState, useRef, useEffect } from "react";
import ProductCard from "./ProductCard";
import { motion, useAnimation } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface Product {
  id: number;
  name: string;
  price: string;
  originalPrice: string;
  image: string;
  badge?: string;
}

interface CollectionProps {
  products: Product[];
}

// Animation variants for staggering
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Collection: React.FC<CollectionProps> = ({ products }) => {
  const [width, setWidth] = useState(0);
  const carousel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // This calculates the total scrollable width
    if (carousel.current) {
      setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
    }
  }, [products]); // Recalculate if products change

  return (
    <section id="collection" className="overflow-hidden bg-gradient-to-b from-white to-amber-50/50 py-32">
      <div className="mx-auto max-w-7xl px-8">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-sage">
              Signature Collection
            </p>
            <h2 className="font-playfair text-5xl font-bold text-charcoal">
              Curated Elegance
            </h2>
          </div>
          {/* Note: Buttons are for aesthetic in a drag-first design but can be wired up
              to control the carousel programmatically if needed. */}
          <div className="flex flex-shrink-0 gap-4">
            <button
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-gray-300 transition-colors hover:bg-charcoal"
            >
              <ArrowLeft className="h-5 w-5 text-gray-500 transition-colors group-hover:text-white" />
            </button>
            <button
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-gray-300 transition-colors hover:bg-charcoal"
            >
              <ArrowRight className="h-5 w-5 text-gray-500 transition-colors group-hover:text-white" />
            </button>
          </div>
        </div>

        {/* The Motion Carousel */}
        <motion.div
          ref={carousel}
          className="cursor-grab overflow-hidden"
          whileTap={{ cursor: "grabbing" }}
        >
          <motion.div
            drag="x"
            dragConstraints={{ right: 0, left: -width }}
            className="flex gap-10"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {products.map((product) => (
              <motion.div key={product.id} variants={itemVariants}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Collection;