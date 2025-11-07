import React, { useEffect } from 'react';
import CountUp from 'react-countup';
import AOS from 'aos';
import 'aos/dist/aos.css';

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
      {/* About Section */}
      <section className="flex justify-center items-center min-h-screen bg-gray-50 px-4 py-10" id="about">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl w-full mx-auto">
          
          {/* Left: Text Content */}
          <div className="flex flex-col justify-center text-center md:text-left" data-aos="fade-right">
            <h1 className="font-bold text-4xl sm:text-5xl text-black mb-6">About ShopStyle</h1>
            <p className="text-gray-700 leading-relaxed font-extralight text-sm sm:text-base">
              Founded in 2020, ShopStyle has become a leading destination for premium fashion and cutting-edge electronics.
              <br /><br />
              Our carefully curated collection features the latest trends in fashion alongside innovative electronics that enhance your lifestyle.
              <br /><br />
              With a commitment to excellence in customer service and a passion for innovation, ShopStyle continues to redefine online shopping by combining convenience with luxury.
            </p>
          </div>

          {/* Right: Image */}
          <div className="flex justify-center items-center" data-aos="fade-left">
            <img src="img7.jpg" alt="About Us" className="w-60 h-60 sm:w-72 sm:h-72 object-cover rounded-full shadow-lg" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <div className="flex flex-col md:flex-row justify-around items-center gap-8 mt-16 px-4" data-aos="fade-up">
        {/* Stat 1 */}
                    <div className='flex items-center justify-center bg-gray-100 w-75 h-50'>

        <div className="text-center  py-6 px-10 w-full max-w-xs">
          <h1 className="text-3xl font-bold text-blue-500">
            <CountUp end={50000} duration={6.5} separator="," />
          </h1>
          <p className="text-gray-700 mt-2 font-extralight">Happy Customers</p>
        </div>
        </div>

        {/* Stat 2 */}
                            <div className='flex items-center justify-center bg-gray-100 w-75 h-50'>

        <div className="text-center  py-6 px-10 w-full max-w-xs">
          <h1 className="text-3xl font-bold text-blue-500">
            <CountUp end={1000} duration={6.5} separator="," />+
          </h1>
          <p className="text-gray-700 mt-2 font-extralight">Premium Products</p>
        </div>
        </div>

        {/* Stat 3 */}
        <div className='flex items-center justify-center bg-gray-100 w-75 h-50'>

        <div className="text-center  py-6 px-10 w-full max-w-xs">
          <h1 className="text-3xl font-bold text-blue-500">
            <CountUp end={99.9} duration={6.5} decimals={1} />%
          </h1>
          <p className="text-gray-700 mt-2 font-extralight">Customer Satisfaction</p>
        </div>
      </div>
      </div>
    </>
  );
};

export default About;
