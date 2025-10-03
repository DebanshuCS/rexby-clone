import { FaInstagram, FaTiktok, FaGlobe } from "react-icons/fa";

export default function ProfileCard({ profile }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center">
      <img
        src={profile.image}
        alt={profile.name}
        className="w-28 h-28 rounded-full mb-4 border-4 border-gray-200 object-cover"
      />
      <h2 className="text-xl font-bold">{profile.name}</h2>
      <p className="text-gray-500">{profile.role}</p>

      {/* Socials */}
      <div className="flex gap-4 mt-3 text-xl text-gray-600">
        <FaInstagram />
        <FaTiktok />
        <FaGlobe />
      </div>

      {/* Storefront Button */}
      <button className="mt-5 px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700">
        Storefront
      </button>
    </div>
  );
}
