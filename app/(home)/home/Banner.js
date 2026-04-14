"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Banner() {
  const images = [
    "/image/banner-1.jpg",
    "/image/banner-2.jpg",
    "/image/banner-3.jpg",
    "/image/banner-4.jpg",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">

      {/* Background Slider */}
      <div className="absolute inset-0">
        {images.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === current ? "opacity-100 z-10" : "opacity-0"
            }`}
          >
            <Image
              src={img}
              alt="banner"
              fill
              priority={index === 0}
              className={`object-cover transition-transform duration-3000s ${
                index === current ? "scale-110 brightness-50" : "scale-100 brightness-40"
              }`}
            />
          </div>
        ))}
      </div>

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-black/90 via-black/70 to-black/90"></div>

      {/* Glow Effect (premium touch) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.15),transparent_60%)]"></div>

      {/* Content */}
      <div className="relative z-20 text-center max-w-4xl px-6 text-white">

        {/* Tagline */}
        <p className="uppercase tracking-[0.35em] text-xs md:text-sm text-green-400 mb-5">
          Ayurvedic • Natural • Science Backed
        </p>

        {/* Heading */}
        <h1 className="font-heading text-4xl md:text-6xl font-semibold leading-tight">
          Heal Naturally,
          <span className="block text-green-400 mt-3">
            Live Powerfully
          </span>
        </h1>

        {/* Description */}
        <p className="mt-6 text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
          Premium Ayurvedic formulations designed to restore balance,
          support weight loss, and elevate your lifestyle naturally.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex justify-center gap-5 flex-wrap">

          <Link
            href="#products"
            className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-green-500/30 hover:scale-105 transition duration-300"
          >
            Explore Products
          </Link>

          <Link
            href="/contact"
            className="border border-white/20 backdrop-blur-md px-8 py-3 rounded-full font-medium hover:bg-white hover:text-black transition duration-300"
          >
            Get Consultation
          </Link>

        </div>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-8 z-20 flex gap-3">
        {images.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === current
                ? "bg-green-400 w-8"
                : "bg-white/30 w-2"
            }`}
          ></div>
        ))}
      </div>

    </section>
  );
}