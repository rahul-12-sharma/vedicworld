export const metadata = {
  title: "Contact Us | Vedic World",
  description: "Get in touch with Vedic World for Ayurvedic weight loss products and inquiries.",
};

export default function ContactPage() {
  return (
    <section className="bg-white text-gray-900">

      {/* HERO */}
      <div className="py-30 bg-linear-to-r from-green-50 to-green-100 text-center">
        <h1 className="text-4xl md:text-6xl font-bold">
          Contact <span className="text-green-700">Us</span>
        </h1>
        <p className="mt-4 text-gray-600 text-lg">
          Have questions? We’re here to help you start your Ayurvedic journey.
        </p>
      </div>

      {/* CONTACT SECTION */}
      <div className="py-20 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">

        {/* LEFT INFO */}
        <div>

          <h2 className="text-2xl font-semibold mb-6">
            Get In Touch
          </h2>

          <p className="text-gray-600 mb-6">
            Whether you want to know more about our products, pricing, or bulk orders,
            feel free to reach out to us.
          </p>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <span className="text-green-700 text-xl">📧</span>
              <p>vedicworld0@gmail.com</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-green-700 text-xl">📞</span>
              <p>+91 70827-63928</p>
            </div>

          </div>

          {/* QUICK CONTACT BUTTONS */}
          <div className="mt-8 flex gap-4 flex-wrap">

            <a
              href="mailto:vedicworld0@gmail.com"
              className="bg-green-700 text-white px-6 py-3 rounded-full shadow hover:scale-105 transition"
            >
              Email Us
            </a>

            <a
              href="https://wa.me/917082763928"
              target="_blank"
              className="bg-green-500 text-white px-6 py-3 rounded-full shadow hover:scale-105 transition"
            >
              WhatsApp
            </a>

          </div>

        </div>

        {/* RIGHT FORM */}
        <div className="bg-gray-50 p-8 rounded-2xl shadow">

          <h2 className="text-2xl font-semibold mb-6">
            Send a Message
          </h2>

          <form className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-600"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-600"
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-600"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-600"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

      {/* MAP / EXTRA TRUST */}
      <div className="pb-20 text-center">
        <p className="text-gray-500">
          We usually respond within 24 hours 🚀
        </p>
      </div>

    </section>
  );
}