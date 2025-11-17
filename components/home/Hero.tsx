import React from "react";

const Hero = () => {
  return (
    <section className="relative w-full h-[480px] rounded-xl overflow-hidden mt-6 mx-auto max-w-[1600px]">
      {/* Background Image */}
      <img
        src="/assets/hero-bg.jpg"
        alt="Hero Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Center Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
        <h1 className="text-4xl md:text-5xl font-bold drop-shadow-lg">
          Find your favorite place here!
        </h1>
        <p className="mt-4 text-lg md:text-xl drop-shadow-md">
          The best prices for over 2 million properties worldwide
        </p>
      </div>

      {/* Search Box */}
      <div className="
        absolute bottom-[-30px] left-1/2 -translate-x-1/2
        bg-white shadow-xl rounded-full 
        flex items-center justify-between 
        px-6 py-4 w-[90%] max-w-[900px]
      ">
        <div className="flex flex-col">
          <span className="text-xs text-gray-500">Location</span>
          <input
            type="text"
            placeholder="Search destination"
            className="outline-none text-gray-700"
          />
        </div>

        <div className="border-l h-8 mx-4"></div>

        <div className="flex flex-col">
          <span className="text-xs text-gray-500">Check in</span>
          <input
            type="date"
            className="outline-none text-gray-700"
          />
        </div>

        <div className="border-l h-8 mx-4"></div>

        <div className="flex flex-col">
          <span className="text-xs text-gray-500">Check out</span>
          <input
            type="date"
            className="outline-none text-gray-700"
          />
        </div>

        <div className="border-l h-8 mx-4"></div>

        <div className="flex flex-col">
          <span className="text-xs text-gray-500">People</span>
          <input
            type="number"
            placeholder="Add guests"
            className="outline-none text-gray-700 w-20"
          />
        </div>

        <button className="ml-4 bg-rose-600 hover:bg-rose-700 text-white p-3 rounded-full transition">
          🔍
        </button>
      </div>
    </section>
  );
};

export default Hero;
