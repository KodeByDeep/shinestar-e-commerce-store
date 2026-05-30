"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "swiper/css/navigation";
import ProductCard from "@/components/ProductCard";
import FadeIn from "@/components/animations/FadeIn";
import StaggerChildren, { StaggerItem } from "@/components/animations/StaggerChildren";
import CountUp from "@/components/animations/CountUp";
import type { IProduct } from "@/types";

interface Props {
  newArrivals: IProduct[];
  bestSellers: IProduct[];
  jewelleryCount: number;
  hairCount: number;
  clothingCount: number;
  totalProducts: number;
}

export default function HomeClient({
  newArrivals, bestSellers, jewelleryCount, hairCount, clothingCount, totalProducts,
}: Props) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left - rect.width / 2) / 20);
    mouseY.set((e.clientY - rect.top - rect.height / 2) / 20);
  };

  return (
    <div className="overflow-hidden">
      {/* JSON-LD for SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Store", name: "ShineStar",
        description: "Beautiful jewellery, hair accessories and clothing",
        url: "https://shinestar.com", priceRange: "£12 - £180",
      }) }} />

      {/* ═══════ HERO SECTION WITH 3D PARALLAX ═══════ */}
      <section ref={heroRef} onMouseMove={handleMouseMove}
        className="relative min-h-[100svh] flex items-center overflow-hidden">
        {/* Full-screen background image with overlay */}
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=1920&h=1080&fit=crop&q=90"
            alt="Luxury jewellery background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/40 md:from-black/80 md:via-black/50 md:to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
        </div>
        
        {/* Floating 3D orbs */}
        <motion.div animate={{ y: [0, -30, 0], rotateZ: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] right-[15%] w-72 h-72 rounded-full bg-gradient-to-br from-pink-500/20 to-purple-600/20 blur-3xl" />
        <motion.div animate={{ y: [0, 20, 0], rotateZ: [0, -3, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[20%] left-[10%] w-96 h-96 rounded-full bg-gradient-to-tr from-amber-500/15 to-rose-500/15 blur-3xl" />

        {/* Geometric decorations */}
        <motion.div style={{ x: springX, y: springY }}
          className="absolute inset-0 pointer-events-none">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute top-[15%] left-[60%] w-[500px] h-[500px] border border-white/[0.04] rounded-full" />
          <motion.div animate={{ rotate: -360 }} transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] border border-white/[0.04] rounded-full" />
        </motion.div>

        {/* Sparkle particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div key={i}
            animate={{ y: [0, -10, 0], opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{ top: `${10 + Math.random() * 80}%`, left: `${Math.random() * 100}%` }} />
        ))}

        {/* Hero content */}
        <motion.div style={{ y: heroY, opacity: heroOpacity }}
          className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center pt-20 pb-24 lg:pt-0 lg:pb-0">
          {/* Left: Text */}
          <div className="z-10">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-white/[0.08] backdrop-blur-md rounded-full border border-white/[0.12] mb-5 sm:mb-6">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-[10px] sm:text-xs text-white/80 font-medium tracking-wide">New Collection 2025 — Just Dropped</span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.9] mb-5 sm:mb-6 tracking-tight">
              Shine
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-400 bg-clip-text text-transparent"> Brighter</span>
                <motion.span animate={{ scaleX: [0, 1] }} transition={{ delay: 1.2, duration: 0.8 }}
                  className="absolute -bottom-1 sm:-bottom-2 left-0 w-full h-0.5 sm:h-1 bg-gradient-to-r from-amber-300 to-yellow-400 origin-left rounded-full" />
              </span>
              <br />
              <span className="text-white/90">Every Day</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
              className="text-base sm:text-lg md:text-xl text-white/60 max-w-lg mb-6 sm:mb-8 leading-relaxed font-light">
              Curated jewellery, hair accessories & clothing that make you feel extraordinary. 
              Discover pieces that tell your story.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}
              className="flex flex-wrap gap-3 sm:gap-4">
              <Link href="/products"
                className="group relative px-6 py-3 sm:px-8 sm:py-4 bg-white text-gray-900 font-bold rounded-full overflow-hidden shadow-2xl shadow-white/10 flex items-center gap-2 sm:gap-3 hover:shadow-white/20 transition-shadow duration-500 text-sm sm:text-base">
                <span className="absolute inset-0 bg-gradient-to-r from-amber-100 to-pink-100 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative">Shop Collection</span>
                <motion.span animate={{ x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
                  className="relative text-lg">→</motion.span>
              </Link>
              <Link href="/products?sort=popular"
                className="px-6 py-3 sm:px-8 sm:py-4 border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 hover:border-white/40 transition-all duration-500 backdrop-blur-sm text-sm sm:text-base">
                Sale ✦ Up to 50% Off
              </Link>
            </motion.div>

            {/* Trust badges */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
              className="flex flex-wrap items-center gap-4 sm:gap-6 mt-8 sm:mt-10 text-white/40 text-[10px] sm:text-xs">
              <span className="flex items-center gap-1.5"><span className="text-emerald-400">✓</span> Free UK Delivery</span>
              <span className="flex items-center gap-1.5"><span className="text-emerald-400">✓</span> 30-Day Returns</span>
              <span className="flex items-center gap-1.5"><span className="text-emerald-400">✓</span> Secure Checkout</span>
            </motion.div>
          </div>

          {/* Right: Large product showcase */}
          <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 1.2 }}
            className="relative hidden lg:flex items-center justify-center h-full">
            {/* Main large image */}
            <motion.div style={{ x: springX, y: springY }}
              animate={{ y: [0, -12, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-[380px] h-[480px] rounded-3xl overflow-hidden shadow-2xl shadow-black/50 border-2 border-white/10">
              <img src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=650&fit=crop&q=85"
                alt="Gold necklace collection" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white/70 text-xs uppercase tracking-widest mb-1">Featured</p>
                <p className="text-white text-xl font-bold">Pearl Collection</p>
                <p className="text-amber-300 text-sm font-semibold mt-1">From £24.99</p>
              </div>
            </motion.div>

            {/* Overlapping secondary image */}
            <motion.div
              animate={{ y: [0, 10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -bottom-4 -left-8 w-[200px] h-[260px] rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border-2 border-white/10">
              <img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=300&h=400&fit=crop&q=85"
                alt="Elegant earrings" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <span className="absolute bottom-3 left-3 text-white text-sm font-semibold">Earrings</span>
            </motion.div>

            {/* Overlapping third image */}
            <motion.div
              animate={{ y: [0, -8, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -top-4 -right-4 w-[180px] h-[220px] rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border-2 border-white/10">
              <img src="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=300&h=380&fit=crop&q=85"
                alt="Bracelets" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <span className="absolute bottom-3 left-3 text-white text-sm font-semibold">Bracelets</span>
            </motion.div>

            {/* Floating badge */}
            <motion.div animate={{ y: [0, -8, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-[35%] -left-16 bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">★</span>
                </div>
                <div>
                  <p className="text-white text-sm font-bold">4.8/5 Rating</p>
                  <p className="text-white/50 text-[10px]">10,000+ Reviews</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-white/30 text-[10px] uppercase tracking-widest">Scroll</span>
          <div className="w-5 h-8 border border-white/20 rounded-full flex justify-center pt-1.5">
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ═══════ SCROLLING MARQUEE ═══════ */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 py-3 sm:py-4 overflow-hidden border-y border-white/5">
        <motion.div animate={{ x: [0, -1200] }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex gap-8 sm:gap-12 whitespace-nowrap">
          {[...Array(3)].map((_, i) => (
            <span key={i} className="flex gap-8 sm:gap-12 text-xs sm:text-sm text-white/60 font-medium">
              <span className="flex items-center gap-2">✦ 10,000+ Happy Customers</span>
              <span className="flex items-center gap-2">✦ New Arrivals Weekly</span>
              <span className="flex items-center gap-2">✦ Free Delivery Over £75</span>
              <span className="flex items-center gap-2">✦ 30-Day Returns</span>
              <span className="flex items-center gap-2">✦ Secure Payment</span>
              <span className="flex items-center gap-2">✦ Authenticity Guaranteed</span>
              <span className="flex items-center gap-2">✦ Eco-Friendly Packaging</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* ═══════ STATS BAR ═══════ */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
          {[
            { value: 10000, suffix: "+", label: "Happy Customers", icon: "👥" },
            { value: totalProducts, suffix: " Items", label: "In Collection", icon: "✨" },
            { value: 4, suffix: ".8 ★", label: "Average Rating", icon: "⭐" },
            { value: 30, suffix: "-Day", label: "Free Returns", icon: "↩️" },
          ].map((stat) => (
            <FadeIn key={stat.label}>
              <div className="group hover:scale-105 transition-transform duration-300">
                <span className="text-2xl sm:text-3xl block mb-2 sm:mb-3">{stat.icon}</span>
                <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-xs sm:text-sm text-gray-500 mt-1 sm:mt-2 font-medium">{stat.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ═══════ FEATURED COLLECTION CAROUSEL ═══════ */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="text-center mb-10 sm:mb-14">
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-brand mb-2 sm:mb-3">Featured</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">Curated For You</h2>
              <p className="text-gray-500 mt-2 sm:mt-3 max-w-md mx-auto text-base sm:text-lg">Handpicked pieces that define elegance</p>
            </div>
          </FadeIn>

          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation
            className="featured-swiper pb-12"
          >
            {[
              { img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=750&fit=crop&q=80", title: "Pearl Elegance", subtitle: "Timeless necklaces", price: "From £24.99" },
              { img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=750&fit=crop&q=80", title: "Golden Hour", subtitle: "Statement earrings", price: "From £18.99" },
              { img: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&h=750&fit=crop&q=80", title: "Silk & Satin", subtitle: "Hair accessories", price: "From £12.99" },
              { img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=750&fit=crop&q=80", title: "Effortless Style", subtitle: "Dresses & more", price: "From £34.99" },
              { img: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&h=750&fit=crop&q=80", title: "Crystal Clear", subtitle: "Bracelets & bangles", price: "From £15.99" },
            ].map((item, i) => (
              <SwiperSlide key={i}>
                <Link href="/products" className="group block relative rounded-3xl overflow-hidden aspect-[3/4] shadow-lg">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-white/70 text-sm mb-1">{item.subtitle}</p>
                    <h3 className="text-white text-2xl font-bold mb-2">{item.title}</h3>
                    <p className="text-amber-300 font-semibold">{item.price}</p>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* ═══════ SHOP BY CATEGORY - 3D CARDS ═══════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <FadeIn>
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-brand mb-2 sm:mb-3">Explore</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">Shop by Category</h2>
            <p className="text-gray-500 mt-2 sm:mt-3 max-w-md mx-auto text-base sm:text-lg">Discover our carefully curated collections</p>
          </div>
        </FadeIn>

        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-8" staggerDelay={0.2}>
          {[
            { name: "Jewellery", count: jewelleryCount, img: "https://images.unsplash.com/photo-1515562141589-67f0d569b6f5?w=500&h=600&fit=crop&q=80", desc: "Necklaces, earrings, bracelets & anklets", gradient: "from-amber-500 to-orange-600" },
            { name: "Hair Accessories", count: hairCount, img: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=500&h=600&fit=crop&q=80", desc: "Clips, bands, scrunchies & bows", gradient: "from-pink-500 to-rose-600" },
            { name: "Clothing", count: clothingCount, img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&h=600&fit=crop&q=80", desc: "Dresses, blazers, blouses & more", gradient: "from-violet-500 to-purple-600" },
          ].map((cat) => (
            <StaggerItem key={cat.name}>
              <Link href={`/products?category=${encodeURIComponent(cat.name)}`}
                className="group block relative rounded-3xl overflow-hidden aspect-[3/4] shadow-xl hover:shadow-2xl transition-shadow duration-500">
                <img src={cat.img} alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className={`absolute inset-0 bg-gradient-to-t ${cat.gradient} opacity-40 group-hover:opacity-50 transition-opacity duration-500`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white/80 text-xs font-medium mb-3">
                    {cat.count} items
                  </span>
                  <h3 className="text-white text-2xl font-bold mb-2">{cat.name}</h3>
                  <p className="text-white/70 text-sm mb-4">{cat.desc}</p>
                  <span className="inline-flex items-center gap-2 text-white font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                    Shop Now <span className="text-lg">→</span>
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </section>

      {/* ═══════ BEST SELLERS ═══════ */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
              <div>
                <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-brand mb-2 sm:mb-3">Trending</p>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">Best Sellers</h2>
                <p className="text-gray-500 mt-1 sm:mt-2 text-base sm:text-lg">Our most loved pieces this month</p>
              </div>
              <Link href="/products?sort=popular" className="hidden md:flex items-center gap-2 text-sm text-brand font-semibold hover:gap-3 transition-all px-5 py-2.5 border border-brand/20 rounded-full hover:bg-brand/5">
                View All <span>→</span>
              </Link>
            </div>
          </FadeIn>
          <StaggerChildren className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6" staggerDelay={0.12}>
            {bestSellers.map((product) => (
              <StaggerItem key={product._id}><ProductCard product={product} /></StaggerItem>
            ))}
          </StaggerChildren>
          <div className="text-center mt-10 md:hidden">
            <Link href="/products?sort=popular" className="inline-flex items-center gap-2 text-sm text-brand font-semibold px-6 py-3 border border-brand/20 rounded-full">View All →</Link>
          </div>
        </div>
      </section>

      {/* ═══════ PARALLAX BANNER ═══════ */}
      <section className="relative h-[40vh] sm:h-[50vh] md:h-[60vh] overflow-hidden">
        <motion.div style={{ scale: heroScale }}
          className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=1600&h=900&fit=crop&q=80"
            alt="Luxury jewellery" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50" />
        </motion.div>
        <div className="relative h-full flex items-center justify-center text-center px-4 sm:px-6">
          <FadeIn>
            <div>
              <p className="text-amber-300 text-xs sm:text-sm font-bold uppercase tracking-[0.3em] mb-3 sm:mb-4">Limited Edition</p>
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 sm:mb-6">Summer Collection</h2>
              <p className="text-white/70 text-base sm:text-lg mb-6 sm:mb-8 max-w-lg mx-auto">Exclusive pieces designed for the season. Available while stocks last.</p>
              <Link href="/products" className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-white text-gray-900 font-bold rounded-full hover:scale-105 transition-transform duration-300 shadow-2xl text-sm sm:text-base">
                Explore Now <span>→</span>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════ GALLERY / LOOKBOOK MASONRY ═══════ */}
      <section className="py-14 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="text-center mb-10 sm:mb-14">
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-brand mb-2 sm:mb-3">Inspiration</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">Style Gallery</h2>
              <p className="text-gray-500 mt-2 sm:mt-3 text-base sm:text-lg">Get inspired by our latest looks</p>
            </div>
          </FadeIn>
          <StaggerChildren className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[150px] sm:auto-rows-[200px] md:auto-rows-[250px]" staggerDelay={0.08}>
            {[
              { img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=700&fit=crop&q=80", span: "row-span-2", label: "Necklaces" },
              { img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop&q=80", span: "", label: "Earrings" },
              { img: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=400&h=400&fit=crop&q=80", span: "", label: "Hair Clips" },
              { img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&h=700&fit=crop&q=80", span: "row-span-2", label: "Dresses" },
              { img: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=400&h=400&fit=crop&q=80", span: "", label: "Bracelets" },
              { img: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=400&h=400&fit=crop&q=80", span: "", label: "Accessories" },
            ].map((item, i) => (
              <StaggerItem key={i} className={item.span}>
                <div className="relative rounded-2xl overflow-hidden group cursor-pointer h-full shadow-md hover:shadow-xl transition-shadow duration-500">
                  <img src={item.img} alt={item.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="px-5 py-2.5 bg-white/95 backdrop-blur-sm rounded-full text-sm font-semibold text-gray-900 shadow-lg">
                      Shop {item.label}
                    </span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* ═══════ BRAND STORY ═══════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-16 items-center">
          <FadeIn direction="left">
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600&h=800&fit=crop&q=80"
                  alt="ShineStar craftsmanship" className="w-full h-full object-cover" />
              </div>
              {/* Floating card */}
              <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ delay: 0.4 }}
                className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xl">✓</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Ethically Sourced</p>
                    <p className="text-xs text-gray-500">100% certified materials</p>
                  </div>
                </div>
              </motion.div>
              {/* Second floating card */}
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: 0.6 }}
                className="absolute -top-4 -left-4 bg-white rounded-xl shadow-xl p-4 border border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🇬🇧</span>
                  <span className="text-xs font-bold text-gray-700">UK Based Brand</span>
                </div>
              </motion.div>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.2}>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand mb-4">Our Story</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
              Crafted with Love,<br />
              <span className="bg-gradient-to-r from-brand to-pink-500 bg-clip-text text-transparent">Worn with Confidence</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-5 text-lg">
              ShineStar was born from a simple belief: every woman deserves to feel beautiful without breaking the bank. We curate the finest jewellery, hair accessories, and clothing — each piece selected for its quality, style, and ability to make you shine.
            </p>
            <p className="text-gray-600 leading-relaxed mb-10 text-lg">
              From delicate pearl necklaces to statement hair clips, from tailored blazers to flowing dresses — we bring you pieces that transition effortlessly from day to night.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-10">
              {[
                { value: "100%", label: "Authentic" },
                { value: "UK", label: "Based Brand" },
                { value: "Eco", label: "Packaging" },
              ].map((item) => (
                <div key={item.label} className="text-center p-4 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-100">
                  <p className="text-2xl font-bold bg-gradient-to-r from-brand to-pink-500 bg-clip-text text-transparent">{item.value}</p>
                  <p className="text-xs text-gray-500 font-medium mt-1">{item.label}</p>
                </div>
              ))}
            </div>
            <Link href="/products" className="inline-flex items-center gap-3 px-8 py-4 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 hover:scale-105 transition-all duration-300 shadow-xl">
              Explore Collection <span className="text-lg">→</span>
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ═══════ NEW ARRIVALS ═══════ */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
              <div>
                <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-brand mb-2 sm:mb-3">Just In</p>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">New Arrivals</h2>
                <p className="text-gray-500 mt-1 sm:mt-2 text-base sm:text-lg">Fresh drops you will love</p>
              </div>
              <Link href="/products?sort=newest" className="hidden md:flex items-center gap-2 text-sm text-brand font-semibold hover:gap-3 transition-all px-5 py-2.5 border border-brand/20 rounded-full hover:bg-brand/5">
                View All <span>→</span>
              </Link>
            </div>
          </FadeIn>
          <StaggerChildren className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6" staggerDelay={0.12}>
            {newArrivals.map((product) => (
              <StaggerItem key={product._id}><ProductCard product={product} /></StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* ═══════ WHY SHINESTAR - SERVICES ═══════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <FadeIn>
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-brand mb-2 sm:mb-3">Why Us</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">The ShineStar Promise</h2>
            <p className="text-gray-500 mt-2 sm:mt-3 max-w-lg mx-auto text-base sm:text-lg">We go above and beyond to make your experience exceptional</p>
          </div>
        </FadeIn>
        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6" staggerDelay={0.1}>
          {[
            { icon: "🚚", title: "Free Delivery", desc: "On all orders over £75. Standard 3-5 days, Express next day available.", gradient: "from-emerald-50 to-green-50", border: "border-emerald-100" },
            { icon: "↩️", title: "30-Day Returns", desc: "Changed your mind? Return any unworn item within 30 days, no questions asked.", gradient: "from-sky-50 to-blue-50", border: "border-sky-100" },
            { icon: "🔒", title: "Secure Checkout", desc: "256-bit SSL encryption. Visa, Mastercard, PayPal, Apple Pay & Google Pay.", gradient: "from-violet-50 to-purple-50", border: "border-violet-100" },
            { icon: "💎", title: "Quality Guaranteed", desc: "All jewellery hallmarked & certified. Premium materials, lasting beauty.", gradient: "from-amber-50 to-orange-50", border: "border-amber-100" },
          ].map((s) => (
            <StaggerItem key={s.title}>
              <div className={`p-8 rounded-3xl bg-gradient-to-br ${s.gradient} border ${s.border} hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 h-full group`}>
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-2xl mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  {s.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-3">{s.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </section>

      {/* ═══════ TESTIMONIALS CAROUSEL ═══════ */}
      <section className="relative bg-gradient-to-br from-[#0a0015] via-[#1a0525] to-[#2d0a3e] py-24 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 border border-white/[0.03] rounded-full" />
          <div className="absolute bottom-10 right-10 w-96 h-96 border border-white/[0.03] rounded-full" />
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/[0.02] rounded-full" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4">
          <FadeIn>
            <div className="text-center mb-14">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-300 mb-3">Reviews</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white">Loved by Thousands</h2>
              <p className="text-white/50 mt-3 text-lg">Real reviews from real customers</p>
            </div>
          </FadeIn>

          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="testimonials-swiper pb-12"
          >
            {[
              { name: "Sophie M.", location: "London", text: "The pearl necklace is absolutely stunning. Quality is incredible for the price — looks like it cost 3x more. My new everyday piece!", rating: 5, product: "Pearl Layered Necklace" },
              { name: "Emma R.", location: "Manchester", text: "Obsessed with the silk scrunchies! So gentle on my hair and the colours are gorgeous. Already ordered my second set.", rating: 5, product: "Silk Scrunchie Bundle" },
              { name: "Priya K.", location: "Birmingham", text: "The floral wrap dress fits like a dream. Got so many compliments at a wedding. The fabric quality is amazing.", rating: 5, product: "Floral Wrap Dress" },
              { name: "Jessica L.", location: "Edinburgh", text: "Best online jewellery store I have found. Fast delivery, beautiful packaging, and the pieces are even more gorgeous in person.", rating: 5, product: "Crystal Drop Earrings" },
              { name: "Amara T.", location: "Bristol", text: "The hair clips are so elegant and hold perfectly all day. I get compliments every time I wear them. Will definitely order more!", rating: 5, product: "Gold Leaf Hair Clip" },
            ].map((r, i) => (
              <SwiperSlide key={i}>
                <div className="bg-white/[0.06] backdrop-blur-sm rounded-3xl p-8 hover:bg-white/[0.1] transition-all duration-300 border border-white/[0.08] h-full">
                  <div className="flex gap-1 mb-4">
                    {[...Array(r.rating)].map((_, j) => <span key={j} className="text-amber-400 text-base">★</span>)}
                  </div>
                  <p className="text-white/80 text-sm leading-relaxed mb-6">&ldquo;{r.text}&rdquo;</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white text-sm font-semibold">{r.name}</p>
                      <p className="text-white/40 text-xs">{r.location}</p>
                    </div>
                    <span className="text-[10px] text-white/40 bg-white/[0.08] px-3 py-1.5 rounded-full">{r.product}</span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <FadeIn delay={0.3}>
            <div className="text-center mt-8">
              <p className="text-white/40 text-sm">Rated <span className="text-white font-bold">4.8/5</span> from over 10,000 reviews</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════ INSTAGRAM / SOCIAL PROOF ═══════ */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="text-center mb-8 sm:mb-12">
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-brand mb-2 sm:mb-3">@shinestar</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">Follow Our Journey</h2>
              <p className="text-gray-500 mt-2 sm:mt-3 text-base sm:text-lg">Tag us in your ShineStar moments</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2 sm:gap-3">
            {[
              "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=300&h=300&fit=crop&q=80",
              "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=300&h=300&fit=crop&q=80",
              "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=300&h=300&fit=crop&q=80",
              "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=300&h=300&fit=crop&q=80",
              "https://images.unsplash.com/photo-1515562141589-67f0d569b6f5?w=300&h=300&fit=crop&q=80",
              "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=300&h=300&fit=crop&q=80",
            ].map((img, i) => (
              <motion.div key={i} whileHover={{ scale: 1.05, y: -5 }}
                className="aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-300">
                <img src={img} alt="ShineStar on Instagram" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ NEWSLETTER ═══════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 pb-16 sm:pb-24">
        <FadeIn>
          <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl sm:rounded-[2rem] p-8 sm:p-12 md:p-20 text-center overflow-hidden shadow-2xl">
            {/* Background decorations */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-white/[0.03] rounded-full" />
            </div>

            <div className="relative">
              <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                className="w-16 h-16 bg-gradient-to-br from-brand to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-brand/30">
                <span className="text-white text-2xl">✉</span>
              </motion.div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get 10% Off Your First Order</h2>
              <p className="text-white/50 mb-10 max-w-md mx-auto text-lg">
                Join 10,000+ subscribers for exclusive offers, new arrivals, and style inspiration.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                <input type="email" placeholder="your@email.com"
                  className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand backdrop-blur-sm" />
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-brand to-pink-500 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-brand/30 transition-shadow">
                  Subscribe ✦
                </motion.button>
              </div>
              <p className="text-xs text-white/30 mt-6">No spam ever. Use code <span className="font-bold text-amber-300">SHINE10</span> at checkout.</p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ═══════ TRUST FOOTER BAR ═══════ */}
      <section className="border-t border-gray-100 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8">
          {[
            { icon: "🚚", title: "Free Delivery", desc: "Orders over £75" },
            { icon: "↩️", title: "Easy Returns", desc: "30-day policy" },
            { icon: "🔒", title: "Secure Payment", desc: "SSL encrypted" },
            { icon: "💬", title: "24/7 Support", desc: "Always here to help" },
          ].map((b) => (
            <div key={b.title} className="flex items-center gap-4">
              <span className="text-2xl">{b.icon}</span>
              <div>
                <p className="text-sm font-bold text-gray-900">{b.title}</p>
                <p className="text-xs text-gray-500">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
