// app/layout.js
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";

export const metadata = {
  title: "Albazar Autoservice Breda",
  description: "Auto in- en verkoop, reparaties, APK, export en meer in Breda.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f0f0f",
};

export default function RootLayout({ children }) {
  return (
    <html lang="nl">
      <body suppressHydrationWarning className="bg-[#0f0f0f] text-white antialiased">
        <LanguageProvider>
          <main>{children}</main>
        </LanguageProvider>
      </body>
    </html>
  );
}
