
import React from 'react';
import { SearchBar } from './SearchBar';
import { Filters } from '../types';

interface HeroProps {
    onSearch: (filters: Filters) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  return (
    <div className="relative h-[60vh] min-h-[400px] bg-cover bg-center" style={{ backgroundImage: `url(https://picsum.photos/seed/hero/1600/900)` }}>
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-down">
          Find Your Dream Home in Nigeria
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mb-8 animate-fade-in-up">
          Discover a wide range of properties for sale and rent, from luxury apartments to family homes.
        </p>
        <div className="w-full max-w-4xl">
            <SearchBar onSearch={onSearch} />
        </div>
      </div>
    </div>
  );
};
