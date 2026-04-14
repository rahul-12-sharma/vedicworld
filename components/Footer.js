import Link from "next/link";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FiPhone, FiMail } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-linear-to-r from-green-600 to-teal-500 text-white pt-16 pb-8">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* Logo + About */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-300">Vedic World</h2>

          <p className="mt-4 text-sm leading-relaxed text-white/90">
            Vedic World is a trusted Ayurvedic brand delivering natural,
            chemical-free products designed to improve your health and lifestyle.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            <div className="bg-blue-500 p-2 rounded-full cursor-pointer hover:scale-110 transition">
              <FaFacebookF />
            </div>
            <div className="bg-pink-500 p-2 rounded-full cursor-pointer hover:scale-110 transition">
              <FaInstagram />
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold border-b border-white/30 pb-2">
            Quick Links
          </h3>

          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-yellow-300 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-yellow-300 transition">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-yellow-300 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Product Categories */}
        <div>
          <h3 className="text-lg font-semibold border-b border-white/30 pb-2">
            Product Categories
          </h3>

          <ul className="mt-4 space-y-2 text-sm">
            <li className="hover:text-yellow-300 transition cursor-pointer">
              Slim Nidhi Tablets 
            </li>
            <li className="hover:text-yellow-300 transition cursor-pointer">
              Slim Nidhi Powder
            </li>
            <li className="hover:text-yellow-300 transition cursor-pointer">
              Slim Nidhi Oil
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold border-b border-white/30 pb-2">
            Contact Info
          </h3>

          <ul className="mt-4 space-y-4 text-sm">

            <li className="flex items-center gap-2">
              <FiPhone /> +91 70827-63928
            </li>

            <li className="flex items-center gap-2">
              <FiMail /> vedicworld0@gmail.com
            </li>

          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-white/30 mt-10 pt-6 text-center text-sm text-white/80">
        © {new Date().getFullYear()} Vedic World. All Rights Reserved.
      </div>

    </footer>
  );
}
