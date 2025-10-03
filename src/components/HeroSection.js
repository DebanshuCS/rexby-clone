import { FaInstagram, FaTiktok, FaGlobe } from "react-icons/fa";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[400px] md:h-[500px] bg-gray-200 mt-[60px]">
      {/* Background image */}
      <img
        src="https://images.unsplash.com/photo-1518684079-3c830dcef090"
        alt="Norway"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>

      {/* Profile details */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
        <img
          src="logo192.png"
          alt="Profile"
          className="w-32 h-32 rounded-full border-4 border-white mb-4"
        />
        <h1 className="text-3xl font-bold">Ása Steinars</h1>
        <p className="text-lg text-gray-200">Travel Creator</p>

        {/* Social icons */}
        <div className="flex gap-4 mt-3 text-xl">
          <FaInstagram />
          <FaTiktok />
          <FaGlobe />
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-6">
          <button className="px-6 py-2 bg-indigo-600 rounded-xl hover:bg-indigo-700">
            Storefront
          </button>
          <button className="px-6 py-2 bg-white text-black rounded-xl hover:bg-gray-200">
            Message
          </button>
        </div>
      </div>
    </section>
  );
}
