export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-linear-to-b from-white to-green-50">

      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto px-6">

        <h2 className="font-heading text-3xl md:text-5xl font-semibold text-gray-900 leading-tight">
          Why Choose
          <span className="block text-green-700 mt-2">
            Vedic World?
          </span>
        </h2>

        <p className="mt-5 text-lg text-gray-600 leading-relaxed">
          Trusted by growing wellness brands for delivering high-quality Ayurvedic
          products with authenticity, safety, and innovation.
        </p>

      </div>

      {/* Cards */}
      <div className="mt-16 grid md:grid-cols-3 gap-10 px-6 max-w-7xl mx-auto">

        {[
          {
            title: "End-to-End Support",
            desc: "From product idea to final packaging, we handle formulation, manufacturing, and branding support.",
            img: "/image/end-support.png",
          },
          {
            title: "Certified Quality Products",
            desc: "High-quality production using natural ingredients with strict quality checks and certifications.",
            img: "/image/quality-products.png",
          },
          {
            title: "Transparency & Trust",
            desc: "Clear communication, honest processes, and long-term partnerships with clients.",
            img: "/image/trust.png",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="group bg-white rounded-3xl overflow-hidden border border-green-100 shadow-sm hover:shadow-2xl transition duration-500"
          >

            {/* Image */}
            <div className="relative overflow-hidden">

              <img
                src={item.img}
                alt={item.title}
                className="w-full h-56 object-cover group-hover:scale-110 transition duration-700"
              />

              {/* Soft overlay (premium feel) */}
              <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent"></div>

            </div>

            {/* Content */}
            <div className="p-6 text-center">

              <h3 className="text-xl font-semibold text-gray-900 group-hover:text-green-700 transition">
                {item.title}
              </h3>

              <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>

              {/* Accent line */}
              <div className="mt-5 mx-auto w-10 h-0.5 bg-green-600 rounded-full opacity-60 group-hover:w-16 transition-all duration-300"></div>

            </div>

          </div>
        ))}

      </div>
    </section>
  );
}