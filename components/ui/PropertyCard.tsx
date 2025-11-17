import React from "react";
import { PropertyProps } from "@/interfaces";

const PropertyCard: React.FC<{ property: PropertyProps }> = ({ property }) => {
  return (
    <div className="border rounded shadow hover:shadow-lg overflow-hidden">
      <img src={property.image} alt={property.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h2 className="font-bold text-lg">{property.name}</h2>
        <p className="text-purple-600 font-semibold">${property.price}</p>
        <p className="text-sm">Rating: {property.rating}</p>
      </div>
    </div>
  );
};

export default PropertyCard;
