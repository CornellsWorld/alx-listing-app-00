import React from "react";
import Image from "next/image";
import heroImage from "@/assets/hero-bg.jpg";
import Pill from "@/components/ui/Pill";


const HomePage: React.FC = () => {
  const filters = ["Top Villa", "Self Checkin", "Beachfront", "Pet Friendly"];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center text-center text-white">
        <Image src={heroImage} alt="Hero Background" fill className="object-cover" />
        <div className="relative z-10">
          <h1 className="text-4xl font-bold">Find your favorite place here!</h1>
          <p className="mt-4 text-lg">
            The best prices for over 2 million properties worldwide.
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="p-4 flex gap-2 flex-wrap justify-center">
        {filters.map((filter) => (
          <Pill key={filter} label={filter} />
        ))}
      </section>

      {/* Listings Section */}
      <section className="p-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
       
      </section>
    </>
  );
};

export default HomePage;
