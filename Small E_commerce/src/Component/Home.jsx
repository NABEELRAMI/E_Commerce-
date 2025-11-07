import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const [showProduct, setShowProduct] = useState(false);

  const handleClick = (e) => {
    e.preventDefault();
    setShowProduct(true);
  
  };

  return (
    <>
      {/* Hero Section */}
      <div className="relative w-full h-[400px] md:h-[500px]" id="home">
        <img
          src="img4.jpg"
          alt="img"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white bg-black/40 text-center px-4">
          <h1 className="text-2xl md:text-4xl font-bold mb-4">
            Premium Fashion & Electronics
          </h1>
          <p className="text-sm md:text-lg mb-4">
            Discover the latest trends and cutting-edge technology
          </p>
          <a href="#Shop_Now">
            <button className="bg-blue-500 transition duration-300 hover:bg-blue-700 text-white font-bold py-2 px-6 md:px-8 rounded-full cursor-pointer">
              Shop Now
            </button>
          </a>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center items-center gap-4 mt-10 px-4">
        <a
          href="#"
          className="transition duration-300 bg-blue-500 text-white font-bold py-2 px-4 border border-blue-500 rounded-full text-sm md:text-base"
        >
          All Products
        </a>
        <a
          onClick={handleClick}
          href="#Fashion"
          className="bg-white transition duration-300 hover:bg-blue-500 text-blue-700 hover:text-white font-bold py-2 px-4 border border-blue-500 rounded-full text-sm md:text-base"
        >
          Fashion
        </a>

        <a
          href="#"
          className="bg-white transition duration-300 hover:bg-blue-500 text-blue-700 hover:text-white font-bold py-2 px-4 border border-blue-500 rounded-full text-sm md:text-base"
        >
          Electronics
        </a>

        <a
          href="#"
          className="bg-white transition duration-300 hover:bg-blue-500 text-blue-700 hover:text-white font-bold py-2 px-4 border border-blue-500 rounded-full text-sm md:text-base"
        >
          Accessories
        </a>
      </div>

      
      {/* Featured Title */}
      <div className="flex justify-center items-center mt-12 px-4 text-center">
        <h1 className="text-black font-bold text-3xl md:text-5xl">
          Featured Products
        </h1>
      </div>
      {/* Show Fashion Product */}
      {showProduct && (
        <div className="flex flex-wrap justify-center items-center gap-4 mt-10 px-4">
          <div className='flex hover:scale-105 transition-transform duration-300'>
             <img
            src="img5.jpg" // corrected extension
            alt="Fashion"
            className='w-150 h-100'
          />
           </div>

    <div className='flex hover:scale-105 transition-transform duration-300'>
          <img 
          src="img2.jpg" 
          alt="Suite"
          className='w-150 h-100'
          />
          </div>
         
        </div>
      )}

    </>
  );
}

export default Home;
