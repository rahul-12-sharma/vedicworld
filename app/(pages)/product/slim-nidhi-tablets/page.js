"use client";

import Image from "next/image";

export default function TabletPage() {
  return (
    <section className="bg-linear-to-b from-white to-green-50 pt-24 pb-20">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">

        {/* IMAGE */}
        <div className="relative">

          {/* Glow */}
          <div className="absolute -inset-4 bg-green-100 blur-2xl rounded-3xl"></div>

          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-green-100">

            <Image
              src="/product/tab.png"
              alt="Slim Nidhi Tablets"
              width={600}
              height={600}
              className="w-full h-112.5 object-cover hover:scale-105 transition duration-700"
            />

            {/* Badge */}
            <div className="absolute top-4 left-4 bg-green-600 text-white text-xs px-3 py-1 rounded-full shadow">
              Herbal Weight Support
            </div>

          </div>
        </div>

        {/* CONTENT */}
        <div>

          {/* Tag */}
          <p className="uppercase tracking-[0.25em] text-sm text-green-700 font-medium">
            Slim Nidhi Collection
          </p>

          {/* Title */}
          <h1 className="font-heading text-3xl md:text-5xl font-semibold text-gray-900 leading-tight mt-3">
            Slim Nidhi Tablets
          </h1>

          {/* Description */}
          <p className="mt-5 text-lg text-gray-600 leading-relaxed">
            Herbal tablets designed to support healthy weight loss, control appetite,
            and naturally boost metabolism.
          </p>

          {/* Features */}
          <ul className="mt-8 space-y-4 text-gray-700">

            {[
              "Boosts metabolism naturally",
              "Helps control appetite",
              "Supports fat burning process",
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-green-600 rounded-full"></span>
                {item}
              </li>
            ))}

          </ul>

          {/* CTA */}
          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="/contact"
              className="bg-green-700 hover:bg-green-800 text-white px-8 py-3 rounded-full font-medium shadow-md hover:shadow-lg hover:scale-105 transition"
            >
              Get Quote
            </a>

            <a
              href="https://wa.me/917082763928?text=Hi%20I%20am%20interested%20in%20Slim%20Nidhi%20Tablets"
              target="_blank"
              className="border border-green-700 text-green-700 px-8 py-3 rounded-full font-medium hover:bg-green-700 hover:text-white transition"
            >
              WhatsApp Now
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}