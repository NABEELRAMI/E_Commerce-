import React from 'react';
import 'aos/dist/aos.css';

function Products() {
  return (
    <div
      id="product"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 p-5 place-items-center cursor-pointer"
      data-aos="fade-up"
    >
      {/* المنتج الأول */}
      <div className="hover:scale-105 transition-transform duration-300" id="Shop_Now">
        <div className="bg-white px-2 py-1 rounded shadow-lg max-w-sm">
          <img
            src="img5.jpg"
            alt="Premium Smart Watch"
            className="w-full h-64 object-cover rounded-t-lg"
          />
          <div className="px-6 py-4">
            <div className="font-bold text-xl mb-2">Premium Smart Watch</div>
            <h1 className="font-bold text-blue-700 text-3xl">$299.9</h1>
            <p className="text-gray-700 leading-relaxed font-extralight mt-5 text-base">
              Advanced fitness tracking and smart notifications
            </p>
          </div>
          <div className="flex justify-center items-center px-6 py-4 bg-blue-500 hover:bg-blue-700 text-white font-bold rounded-full">
            <button>Add to Cart</button>
          </div>
        </div>
      </div>

      {/* المنتج الثاني */}
      <div className="hover:scale-105 transition-transform duration-300" id="Shop_Now">
        <div className="bg-white px-2 py-1 rounded shadow-lg max-w-sm">
          <img
            src="img5.jpg"
            alt="Designer Fashion Suit"
            className="w-full h-64 object-cover rounded-t-lg"
          />
          <div className="px-6 py-4">
            <div className="font-bold text-xl mb-2">Designer Fashion Suit</div>
            <h1 className="font-bold text-blue-700 text-3xl">$899.99</h1>
            <p className="text-gray-700 leading-relaxed font-extralight mt-5 text-base">
              Elegant tailored suit for business and formal occasions
            </p>
          </div>
          <div className="flex justify-center items-center px-6 py-4 bg-blue-500 hover:bg-blue-700 text-white font-bold rounded-full">
            <button>Add to Cart</button>
          </div>
        </div>
      </div>

      {/* المنتج الثالث */}
      <div className="hover:scale-105 transition-transform duration-300" id="Shop_Now">
        <div className="bg-white px-2 py-1 rounded shadow-lg max-w-sm">
          <img
            src="img6.jpg"
            alt="Luxury Lipstick Collection"
            className="w-full h-64 object-cover rounded-t-lg"
          />
          <div className="px-6 py-4">
            <div className="font-bold text-xl mb-2">Luxury Lipstick Collection</div>
            <h1 className="font-bold text-blue-700 text-3xl">$49.99</h1>
            <p className="text-gray-700 leading-relaxed font-extralight mt-5 text-base">
              Premium makeup collection with vibrant colors
            </p>
          </div>
          <div className="flex justify-center items-center px-6 py-4 bg-blue-500 hover:bg-blue-700 text-white font-bold rounded-full">
            <button>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
    
  );
}

export default Products;
