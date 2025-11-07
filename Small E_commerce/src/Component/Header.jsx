import React, { useState } from 'react';
import { CiShoppingCart } from "react-icons/ci";
import { HiMenu, HiX } from "react-icons/hi"; // أيقونات القائمة

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-blue-700 text-white px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-2xl font-bold cursor-pointer">ShopStyle</h1>

        {/* Menu Toggle (Mobile Only) */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-white focus:outline-none">
            {menuOpen ? <HiX size={30} /> : <HiMenu size={30} />}
          </button>
        </div>

        {/* Navigation (Desktop) */}
        <nav className="hidden md:flex space-x-8 text-lg">
         <a href="#home"><p className="transition duration-300 hover:text-blue-400 cursor-pointer">Home</p></a>
         <a href="#product"> <p className="transition duration-300 hover:text-blue-400 cursor-pointer">Products</p></a>
         <a href="#about"><p className="transition duration-300 hover:text-blue-400 cursor-pointer">About</p></a>
         <a href="#contact"><p className="transition duration-300 hover:text-blue-400 cursor-pointer">Contact</p></a>

        </nav>

        {/* Cart Icon (Always visible) */}
        <div className="hidden md:flex">
          <CiShoppingCart size={30} className="cursor-pointer hover:text-blue-400 transition-colors duration-300" />
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 space-y-2 text-lg">
          <p className="block hover:text-blue-400 cursor-pointer">Home</p>
          <p className="block hover:text-blue-400 cursor-pointer">Service</p>
          <p className="block hover:text-blue-400 cursor-pointer">About</p>
          <div className="pt-2">
            <CiShoppingCart size={30} className="cursor-pointer hover:text-blue-400 transition-colors duration-300" />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
