"use client";
import React from "react";
import Head from "next/head";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Collection from "@/components/Collection";
import Story from "@/components/Story";
import Footer from "@/components/Footer";
import Editions from "@/components/Editions";
interface ProductCard {
  id: number;
  name: string;
  price: string;
  originalPrice: string;
  image: string;
  badge?: string;
}

const Home: React.FC = () => {
  const products: ProductCard[] = [
    {
      id: 1,
      name: "Ethereal Silk Midi",
      price: "₹2,499",
      originalPrice: "₹8,999",
      image:
        "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=400",
      badge: "BESTSELLER",
    },
    {
      id: 2,
      name: "Midnight Grace Blazer",
      price: "₹2,999",
      originalPrice: "₹12,999",
      image:
        "https://images.unsplash.com/photo-1574258483424-BCcb04b3f815?q=80&w=400",
      badge: "NEW",
    },
    {
      id: 3,
      name: "Aurora Bohemian Dress",
      price: "₹1,899",
      originalPrice: "₹7,500",
      image:
        "https://images.unsplash.com/photo-1562572159-4efc207f5aff?q=80&w=400",
    },
    {
      id: 4,
      name: "Executive Wrap Ensemble",
      price: "₹2,299",
      originalPrice: "₹9,999",
      image:
        "https://images.unsplash.com/photo-1617922001434-c7a421478701?q=80&w=400",
    },
    {
      id: 5,
      name: "Vintage Romance Gown",
      price: "₹2,799",
      originalPrice: "₹11,500",
      image:
        "https://images.unsplash.com/photo-1566479179817-582775e59cc2?q=80&w=400",
    },
    {
      id: 6,
      name: "Modern Minimalist Shift",
      price: "₹2,199",
      originalPrice: "₹8,499",
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=400",
    },
  ];

  
const editions = [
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


  return (
    <>
      <Head>
        <title>STITCHED BY MUMTAJ | Couture Fashion Redefined</title>
        <meta
          name="description"
          content="Bespoke fashion with Zara aesthetics at revolutionary prices. Custom tailoring that transforms how you dress."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
        <Navbar />
        <Hero />
        <Features />
        {/* <Collection products={products} /> */}
        <Editions editions={editions} />
        <Story />
        <Footer />
      </div>
    </>
  );
};

export default Home;
