import React from 'react';
import banner from '../assets/banner1.jpg';

const MidBanner = () => {
  return (
    <div className="bg-gray-100 py-16">

      <div
        className="relative max-w-7xl mx-auto h-[550px] rounded-2xl overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${banner})`, backgroundPosition:'center', backgroundAttachment: 'fixed' }}
      >
        
        <div className="absolute inset-0 bg-black/40  flex items-center justify-center">
          
          <div className="text-center text-white px-4">
            
            <h1 className=" md:text-5xl font-bold mb-4">
              Next-Gen Electronics at Your Fingertips
            </h1>

            <p className="text-lg md:text-xl mb-6">
              Discover the latest tech innovations with unbeatable prices and free shipping.
            </p>

            <button className="bg-red-500 cursor-pointer active:scale-90 hover:bg-red-600 px-6 py-3 rounded-lg font-semibold transition ease-in-out">
              Shop Now
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default MidBanner;
