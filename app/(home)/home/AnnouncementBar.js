"use client";

export default function AnnouncementBar() {
  return (
    <div className="w-full bg-linear-to-r from-green-50 via-green-100 to-green-50 border-b border-green-200 overflow-hidden">

      <div className="whitespace-nowrap animate-marquee py-2 text-sm md:text-base font-medium text-green-900 tracking-wide">

        <span className="mx-8">🌿 10% OFF on Ayurvedic Weight Loss Products</span>
        <span className="mx-8">✨ 100% Natural & Chemical-Free</span>
        <span className="mx-8">💚 Trusted by 100+ Wellness Brands</span>

      </div>

    </div>
  );
}