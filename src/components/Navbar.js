import Logo from "./logo";

export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center p-4 bg-white shadow-md fixed top-0 left-0 z-[9999]">
      <Logo />
      <div className="flex gap-4 text-gray-600 font-medium">
        <button className="hover:text-indigo-600">Search</button>
        <button className="hover:text-indigo-600">Login</button>
      </div>
    </nav>
  );
}
