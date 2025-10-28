"use client";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-blue-800 text-white py-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4">
        <Link href="/" className="text-2xl font-bold">
          Learn<span className="text-blue-300">Made</span>
        </Link>
        <div className="flex gap-4">
          <Link href="/" className="hover:text-blue-300">Home</Link>
          <Link href="https://learn-made.in" className="hover:text-blue-300">Main Site</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
