"use client";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import servicesData from "../constants/servicesData";
import { CheckCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ServicesSection() {
  const { language } = useLanguage();
  const services = servicesData[language];
  const [selectedService, setSelectedService] = useState(null);

  const sectionTitle = {
    en: "Our Services",
    nl: "Onze Diensten",
    ar: "خدماتنا",
  };

  return (
    <section
      id="services"
      className={`relative bg-[#0f0f0f] text-white px-4 py-12 sm:px-6 ${
        language === "ar" ? "text-right" : "text-left"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-3xl font-bold mb-4 text-center">
          {sectionTitle[language]}
        </h2>
        <div className="w-40 h-1 bg-yellow-400 mx-auto mb-10" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-zinc-900 p-6 rounded-lg shadow-md hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2 flex items-center justify-between">
                <span className={`${language === "ar" ? "ml-2" : "mr-2"}`}>
                  {service.title}
                </span>
                <CheckCircle className="text-yellow-400 w-5 h-5" />
              </h3>
              <p className="text-sm text-gray-300">
                {service.description}
                {service.fullDescription && (
                  <button
                    onClick={() => setSelectedService(service)}
                    className="ml-2 text-yellow-400 underline cursor-pointer"
                  >
                    {service.readMoreText}
                  </button>
                )}
              </p>

              {service.details && (
                <ul className="mt-3 text-sm text-gray-300 list-disc list-inside space-y-1">
                  {service.details.map((detail, detailIdx) => (
                    <li key={detailIdx}>{detail}</li>
                  ))}
                </ul>
              )}

              {service.additionalInfo && (
                <p className="mt-2 text-sm font-medium text-gray-200">
                  {service.additionalInfo}
                </p>
              )}

              {service.contactInfo && (
                <p className="mt-2 text-sm text-yellow-400">
                  {service.contactInfo}
                </p>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center px-4 py-10"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="bg-zinc-800 rounded-lg shadow-xl max-w-xl w-full p-6 relative"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-3 right-3 text-gray-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
              <h3 className="text-2xl font-bold mb-4 text-yellow-400">
                {selectedService.title}
              </h3>
              <p className="text-gray-200 whitespace-pre-line">
                {selectedService.fullDescription}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
