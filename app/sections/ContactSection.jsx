"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("request failed");
      toast.success("Bericht succesvol verzonden!");
      setForm({ name: "", email: "", message: "" });
    } catch {
      toast.error("Er ging iets mis. Probeer opnieuw.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="w-full bg-[#0f0f0f] text-white px-4 py-4 sm:px-6"
    >
      <Toaster position="top-center" />

      {/* 🔳 Background image */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0" />

      {/* 🔲 Overlay */}
      {/* <div className="absolute inset-0 bg-black/60 dark:bg-black/70 z-10" /> */}

      {/* ✨ Content */}
      <motion.div
        className="relative z-20 max-w-3xl mx-auto text-yellow-100"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-white border-b pb-2 border-yellow-400 dark:border-yellow-500">
          Contact
        </h2>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto space-y-4 text-white"
        >
          <input
            type="text"
            placeholder="Naam"
            className="w-full px-4 py-2 rounded bg-[#1a1a1a]/80 border border-yellow-400 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            value={form.name}
            required
            autoComplete="name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="E-mail"
            className="w-full px-4 py-2 rounded bg-[#1a1a1a]/80 border border-yellow-400 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            value={form.email}
            required
            autoComplete="email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <textarea
            placeholder="Bericht"
            className="w-full px-4 py-2 rounded bg-[#1a1a1a]/80 border border-yellow-400 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            rows={5}
            value={form.message}
            required
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={sending}
              className="w-full sm:w-auto bg-yellow-400 text-black px-8 py-3 rounded font-semibold hover:bg-yellow-300 active:scale-95 disabled:opacity-60 transition"
            >
              {sending ? "Versturen..." : "Verstuur"}
            </button>
          </div>
        </form>

        {/* Contact Info */}
        <div className="text-center mt-8 text-yellow-100 text-sm space-y-1">
          <hr className="my-6 border-yellow-600 opacity-40" />

          <p
            onClick={() => {
              navigator.clipboard?.writeText("Hazeldonk 6297, 4836LG Breda");
              toast.success("Adres gekopieerd!");
            }}
            className="text-center font-bold cursor-pointer hover:text-yellow-300 transition"
          >
            📍 Hazeldonk 6297, 4836LG Breda (klik om te kopiëren)
          </p>
          <p>
            <strong>Openingstijden:</strong> Ma – Zo: 10:00 – 18:00
          </p>
          <p className="mt-6 text-center text-sm text-white">
            <a href="tel:+31642478920" className="block py-2">
              +31 6 42478920
            </a>
            <a href="tel:+31684430030" className="block py-2">
              +31 6 84430030
            </a>
            <a href="tel:+31645060805" className="block py-2">
              +31 6 45060805
            </a>
          </p>
          <p className="mt-6 text-center text-sm text-white">
            📧 Email ons via{" "}
            <a
              href="mailto:info@albazarauto.nl"
              className="text-yellow-400 underline"
            >
              info@albazarauto.nl
            </a>
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center flex-wrap gap-1 mt-8 text-yellow-100 text-2xl [&>a]:p-2.5 [&>a]:transition [&>a:hover]:scale-110 [&>a:active]:scale-90">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/icons/facebook-svgrepo-com.svg"
              alt="Facebook"
              className="w-8 h-8"
            />
          </a>
          <a
            href="https://www.instagram.com/albazar_auto_service?igsh=MTY5NzdoaWNtczNpbw%3D%3D&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/icons/icons8-instagram.svg"
              alt="Instagram"
              className="w-8 h-8"
            />
          </a>
          <a
            href="https://www.tiktok.com/@albazar.auto?_t=ZN-8vq4wGs2InW&_r=1"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/icons/tiktok-1.svg" alt="TikTok" className="w-8 h-8" />
          </a>
          <a
            href="https://wa.me/31642478920"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/icons/whatsapp-social-media-svgrepo-com.svg"
              alt="WhatsApp"
              className="w-8 h-8"
            />
          </a>
          <a
            href="https://wa.me/31684430030"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/icons/whatsapp-social-media-svgrepo-com.svg"
              alt="WhatsApp"
              className="w-8 h-8"
            />
          </a>
          <a
            href="https://wa.me/31645060805"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/icons/whatsapp-social-media-svgrepo-com.svg"
              alt="WhatsApp"
              className="w-8 h-8"
            />
          </a>
          <a
            href="https://maps.app.goo.gl/3aPCaqepcUzYzvnC9"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/icons/maps.svg" alt="Locatie" className="w-8 h-8" />
          </a>
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 text-sm text-neutral-400">
          © {new Date().getFullYear()} Albazar Autoservice · Website door{" "}
          <a
            href="https://alhafid.de/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white"
          >
            alhafid.de
          </a>
        </footer>
      </motion.div>
    </section>
  );
}
