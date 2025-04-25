// app/layout.js
"use client";
import "./globals.css";
import Navbar from "./components/Navbar";
import { usePathname } from "next/navigation";
import { LanguageProvider } from "./context/LanguageContext";

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const showNavbar = !pathname.startsWith("/admin");

  return (
    <html lang="en">
      <body className="scroll-smooth bg-[#0f0f0f] text-white">
        <LanguageProvider>
          {showNavbar && <Navbar />}

          <main className={showNavbar ? "pt-16" : ""}>{children}</main>
        </LanguageProvider>
      </body>
    </html>
  );
}
