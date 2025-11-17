import React from "react";
import Card from "../common/Card";

const sampleListings = [
  {
    title: "Beach House in Lagos",
    image: "/assets/house1.jpg",
    price: 120,
    location: "Lekki, Lagos",
  },
  {
    title: "Modern Apartment",
    image: "/assets/house2.jpg",
    price: 90,
    location: "Abuja, Nigeria",
  },
  {
    title: "Private Room",
    image: "/assets/house3.jpg",
    price: 45,
    location: "Ibadan, Nigeria",
  },
];

const ListingGrid = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 p-8">
      {sampleListings.map((item, idx) => (
        <Card
          key={idx}
          title={item.title}
          image={item.image}
          price={item.price}
          location={item.location}
        />
      ))}
    </div>
  );
};

export default ListingGrid;
