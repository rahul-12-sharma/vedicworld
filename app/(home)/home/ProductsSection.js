import Link from "next/link";
import Image from "next/image";

const products = [
  {
    name: "Slim Nidhi Tablets",
    slug: "slim-nidhi-tablets",
    image: "/product/tablets.png",
    desc: "Boost metabolism & burn fat naturally",
  },
  {
    name: "Slim Nidhi Powder",
    slug: "slim-nidhi-powder",
    image: "/product/powder.png",
    desc: "Detox & reduce belly fat effectively",
  },
  {
    name: "Slim Nidhi Oil",
    slug: "slim-nidhi-oil",
    image: "/product/oil.png",
    desc: "Cleanse body & support weight loss",
  },
];

export default function ProductsSection() {
  return (
    <section id="products" className="py-24 bg-linear-to-b from-white to-green-50">

      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto px-6">

        <h2 className="font-heading text-3xl md:text-5xl font-semibold text-gray-900 leading-tight">
          Premium Ayurvedic
          <span className="block text-green-700 mt-2">
            Weight Loss Solutions
          </span>
        </h2>

        <p className="mt-5 text-lg text-gray-600 leading-relaxed">
          Scientifically formulated herbal solutions designed to support natural fat loss,
          boost metabolism, and improve overall wellness.
        </p>

      </div>

      {/* Cards */}
      <div className="mt-16 grid md:grid-cols-3 gap-10 px-6 max-w-7xl mx-auto">

        {products.map((product, index) => (
          <Link
            key={index}
            href={`/product/${product.slug}`}
            className="group relative bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl border border-green-100 transition duration-500"
          >

            {/* Image */}
            <div className="relative overflow-hidden">

              <Image
                src={product.image}
                alt={product.name}
                width={500}
                height={400}
                className="w-full h-80 object-cover group-hover:scale-110 transition duration-700"
              />

              {/* Soft gradient instead of dark overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent"></div>

              {/* Badge */}
              <div className="absolute top-4 left-4 bg-green-600 text-white text-xs px-3 py-1 rounded-full shadow">
                Ayurvedic
              </div>

            </div>

            {/* Content */}
            <div className="p-6">

              <h3 className="text-xl font-semibold text-gray-900 group-hover:text-green-700 transition">
                {product.name}
              </h3>

              <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                {product.desc}
              </p>

              {/* CTA */}
              <div className="mt-5 flex items-center text-green-700 font-medium text-sm group-hover:gap-3 transition-all">
                View Details
                <span className="ml-2 group-hover:ml-3 transition-all">→</span>
              </div>

            </div>

          </Link>
        ))}

      </div>
    </section>
  );
}