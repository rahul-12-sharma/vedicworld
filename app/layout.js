import { Poppins, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnnouncementBar from "./(home)/home/AnnouncementBar";

// Heading font
const headingFont = Poppins({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "600", "700"],
});

// Body font
const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata = {
  title: "Vedic World | Ayurvedic Products & Manufacturing",
  description:
    "Vedic World offers premium Ayurvedic weight loss products, herbal solutions, and third-party manufacturing services.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-white text-gray-900 font-body">

        <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm">
          <AnnouncementBar />
          <Navbar />
        </header>

        <main className="grow pt-18">
          {children}
        </main>

        <Footer />

      </body>
    </html>
  );
}