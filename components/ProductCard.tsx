// components/ProductCard.tsx

"use client";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

interface Product {
  id: number;
  name: string;
  price: string;
  originalPrice: string;
  image: string;
  badge?: string;
}

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <motion.div className="group relative w-80 flex-shrink-0" whileHover={{ y: -8 }}>
      <div className="relative h-96 w-full overflow-hidden rounded-2xl bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-white">
            {product.badge}
          </span>
        )}
        <button className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-charcoal backdrop-blur-sm transition-all duration-300 group-hover:bg-charcoal group-hover:text-white">
          <ShoppingBag className="h-5 w-5" />
        </button>
      </div>
      <div className="mt-4 text-left">
        <h3 className="text-lg font-semibold text-charcoal">{product.name}</h3>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-bold text-amber-600">{product.price}</span>
          <span className="text-sm text-gray-500 line-through">
            {product.originalPrice}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;