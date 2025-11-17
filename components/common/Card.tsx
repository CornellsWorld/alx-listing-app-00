import React from 'react';
import { CardProps } from '../../interfaces';
import Button from './Button';

const Card: React.FC<CardProps> = ({ title, image, price, location }) => {
  return (
    <div
      className="
        w-full max-w-sm 
        bg-white 
        rounded-xl 
        shadow-md 
        hover:shadow-xl 
        transition-all duration-300 
        cursor-pointer 
        border border-gray-100
      "
    >
      <div className="overflow-hidden rounded-t-xl">
        <img
          src={image}
          alt={title}
          className="
            w-full h-56 object-cover 
            hover:scale-105 
            transition-transform duration-300
          "
        />
      </div>

      <div className="p-4 space-y-2">
        <h2 className="text-xl font-semibold text-gray-800">{title}</h2>

        {location && (
          <p className="text-sm text-gray-500">{location}</p>
        )}

        {price && (
          <p className="text-lg font-bold text-gray-900">
            ${price}
            <span className="text-sm text-gray-500"> / night</span>
          </p>
        )}

        <Button label="Book Now" />
      </div>
    </div>
  );
};

export default Card;
