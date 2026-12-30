import { Cinzel, Cormorant_Garamond, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Navbar } from "../components/general/NavBar";
import { Footer } from "../components/general/Footer";
import { JsonLd } from "../components/general/JsonLd";
import { globalMetadata, siteJsonLd } from "../data/metaData";
import { AuthProvider } from "../context/AuthContext";

const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  preload: false,
});
const jakarta = Plus_Jakarta_Sans({ variable: "--font-sans", subsets: ["latin"], preload: false });

export const metadata = globalMetadata;
export const viewport = { themeColor: "#1c0406" };

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <AuthProvider>
        <html
          lang="en-IN"
          className={`${cinzel.variable} ${cormorant.variable} ${playfair.variable} ${jakarta.variable}`}
        >
          <body className="antialiased">
            <JsonLd data={siteJsonLd} />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded"
            >
              Skip to content
            </a>
            <Navbar />
            <main id="main-content" tabIndex={-1} className="pt-[68px]">
              {children}
            </main>
            <Footer />
          </body>
        </html>
      </AuthProvider>
    </ClerkProvider>
  );
}
