
import React from 'react';
import { Property } from '../types';
import { BedIcon } from './icons/BedIcon';
import { BathIcon } from './icons/BathIcon';
import { AreaIcon } from './icons/AreaIcon';

interface PropertyCardProps {
  property: Property;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const formattedPrice = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
  }).format(property.price);

  return (
    <a href={`#/property/${property.id}`} className="block bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group">
      <div className="relative">
        <img 
          src={property.imageUrls[0]} 
          alt={property.title} 
          className="w-full h-48 object-cover bg-gray-200" 
          loading="lazy"
          width="600"
          height="400"
        />
        <div className={`absolute top-2 right-2 px-3 py-1 rounded-full text-xs font-semibold text-white ${property.status === 'For Sale' ? 'bg-green-600' : 'bg-blue-600'}`}>
          {property.status}
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
      </div>
      <div className="p-4">
        <p className="text-2xl font-bold text-primary mb-2">{formattedPrice}</p>
        <h3 className="text-lg font-semibold truncate text-dark" title={property.title}>{property.title}</h3>
        <p className="text-sm text-gray-500 truncate">{property.location.address}, {property.location.city}</p>
        
        <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-2">
            <BedIcon className="w-5 h-5 text-primary" />
            <span>{property.details.bedrooms} Beds</span>
          </div>
          <div className="flex items-center space-x-2">
            <BathIcon className="w-5 h-5 text-primary" />
            <span>{property.details.bathrooms} Baths</span>
          </div>
          <div className="flex items-center space-x-2">
            <AreaIcon className="w-5 h-5 text-primary" />
            <span>{property.details.area} m²</span>
          </div>
        </div>
      </div>
    </a>
  );
};