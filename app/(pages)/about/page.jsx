export const metadata = {
  title: "About Us | Vedic World",
  description: "Learn about Vedic World – Ayurvedic weight loss & herbal solutions brand.",
};

export default function AboutPage() {
  return (
    <section className="bg-white text-gray-900">

      {/* HERO */}
      <div className="py-30 bg-linear-to-r from-green-50 to-green-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold">
            About <span className="text-green-700">Vedic World</span>
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            We bring the power of Ayurveda to modern life with natural,
            effective, and safe weight loss solutions.
          </p>
        </div>
      </div>

      {/* STORY */}
      <div className="py-20 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <h2 className="text-3xl font-bold mb-4">
            Our <span className="text-green-700">Story</span>
          </h2>

          <p className="text-gray-600 leading-relaxed">
            Vedic World was created with a simple mission — to make authentic
            Ayurvedic solutions accessible to everyone. In today’s fast-paced
            lifestyle, weight gain, poor digestion, and low energy have become
            common problems.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            We combine ancient Ayurvedic knowledge with modern research to create
            products that help people achieve natural weight loss, better
            metabolism, and improved overall health.
          </p>
        </div>

        <div>
          <img
            src="/image/about.jpg"
            alt="About Vedic World"
            className="rounded-3xl shadow-lg w-full h-100 object-cover"
          />
        </div>

      </div>

      {/* VALUES */}
      <div className="py-20 bg-green-50">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl md:text-4xl font-bold">
            Our Core <span className="text-green-700">Values</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-12">

            <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🌿 100% Natural</h3>
              <p className="text-gray-600">
                We use only pure Ayurvedic ingredients without harmful chemicals.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">⚖️ Safe & Effective</h3>
              <p className="text-gray-600">
                Our formulations focus on long-term health and sustainable weight loss.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🔬 Quality First</h3>
              <p className="text-gray-600">
                Every product is crafted with strict quality standards and testing.
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="py-20 max-w-6xl mx-auto px-6">

        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Why Choose <span className="text-green-700">Us</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-10 mt-12">

          <ul className="space-y-4 text-gray-700">
            <li>✅ Ayurvedic weight loss expertise</li>
            <li>✅ Premium herbal ingredients</li>
            <li>✅ No side effects</li>
            <li>✅ Trusted by growing customers</li>
          </ul>

          <ul className="space-y-4 text-gray-700">
            <li>✅ Fast & reliable delivery</li>
            <li>✅ Affordable pricing</li>
            <li>✅ Customer-first approach</li>
            <li>✅ Proven results</li>
          </ul>

        </div>

      </div>

      {/* CTA */}
      <div className="py-20 bg-linear-to-r from-green-700 to-green-500 text-white text-center">

        <h2 className="text-3xl md:text-4xl font-bold">
          Start Your Weight Loss Journey Today
        </h2>

        <p className="mt-4 text-lg opacity-90">
          Discover natural Ayurvedic solutions designed for real results.
        </p>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <a
            href="/contact"
            className="bg-black text-white px-6 py-3 rounded-full font-semibold shadow hover:scale-105 transition"
          >
            Contact Us
          </a>

        </div>

      </div>

    </section>
  );
}