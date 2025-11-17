import React from "react";
import { PROPERTYLISTINGSAMPLE } from "@/constants/property-listing";
import PropertyCard from "@/components/ui/PropertyCard";

const ListingSection: React.FC = () => {
  return (
    <section className="p-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {PROPERTYLISTINGSAMPLE.map((property, index) => (
        <PropertyCard key={index} property={property} />
      ))}
    </section>
  );
};

export default ListingSection;
