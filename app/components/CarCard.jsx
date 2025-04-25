import { FaWhatsapp } from "react-icons/fa";

export default function CarCard({ car, onClick }) {
  const whatsappNumber = "+31 6 42478920";
  const message = `Hallo, ik ben geïnteresseerd in deze auto: ${car.title}`;

  const whatsappLink = `https://wa.me/${whatsappNumber.replace(
    /[^0-9]/g,
    ""
  )}?text=${encodeURIComponent(message)}`;

  return (
    <div className="rounded overflow-hidden shadow-md bg-[#1a1a1a] text-white hover:shadow-lg transition">
      <img
        src={car.images?.[0] || "/placeholder.jpg"}
        alt={car.title}
        className="w-full h-48 object-cover"
      />

      <div onClick={onClick} className="p-3 cursor-pointer">
        <h3 className="text-lg font-bold">{car.title}</h3>
        <p className="text-sm text-green-400 font-semibold">€{car.price}</p>
        <p className="text-xs text-gray-400">
          {car.brand} • {car.year} • {car.kilometer} km
        </p>
      </div>

      <div className="px-3 pb-3">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition"
        >
          <FaWhatsapp className="text-lg" />
          Neem contact op
        </a>
      </div>
    </div>
  );
}
