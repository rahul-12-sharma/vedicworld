export default function WeightLossSection() {
  return (
    <section className="py-24 bg-linear-to-b from-white to-green-50">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div>

          {/* Tagline */}
          <p className="uppercase tracking-[0.25em] text-sm text-green-700 font-medium mb-4">
            Ayurvedic Weight Loss
          </p>

          {/* Heading */}
          <h2 className="font-heading text-3xl md:text-5xl font-semibold leading-tight text-gray-900">
            Transform Your Body with
            <span className="block text-green-700 mt-2">
              Natural Ayurvedic Care
            </span>
          </h2>

          {/* Description */}
          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            Discover powerful herbal solutions designed to support natural fat loss,
            boost metabolism, and improve overall wellness safely.
          </p>

          <p className="mt-4 text-gray-600 text-lg leading-relaxed">
            Our Ayurvedic formulations are crafted with authentic ingredients to help
            you achieve long-term, sustainable results.
          </p>

          {/* Bullet Points */}
          <ul className="mt-8 space-y-4 text-gray-700">

            {[
              "100% Natural & Chemical-Free",
              "Boosts Metabolism & Fat Burning",
              "Supports Digestion & Detox",
              "Safe for Daily Use",
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-green-600 rounded-full shadow-sm"></span>
                {item}
              </li>
            ))}

          </ul>

          {/* CTA */}
          <div className="mt-10">
            <a
              href="#products"
              className="inline-block bg-green-700 hover:bg-green-800 text-white px-8 py-3 rounded-full font-medium shadow-md hover:shadow-lg hover:scale-105 transition"
            >
              Explore Products
            </a>
          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="relative">

          {/* Soft Glow Background */}
          <div className="absolute -inset-3 bg-green-100 rounded-3xl blur-xl"></div>

          {/* Image Card */}
          <div className="relative rounded-3xl overflow-hidden shadow-xl border border-green-100">

            <img
              src="/product/product.png"
              alt="Weight Loss Products"
              className="w-full h-105 object-cover hover:scale-105 transition duration-500"
            />

            {/* Bottom Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/60 to-transparent p-5 text-white">

              <p className="text-xs tracking-widest text-green-200 uppercase">
                Vedic World
              </p>

              <h3 className="text-lg font-semibold">
                Natural Weight Loss Solutions
              </h3>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}