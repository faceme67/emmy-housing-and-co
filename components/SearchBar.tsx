
import React, { useState, useEffect, useCallback } from 'react';
import { Filters } from '../types';
import { LocationIcon } from './icons/LocationIcon';

interface SearchBarProps {
  onSearch: (filters: Filters) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [status, setStatus] = useState<Filters['status']>('All');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('All');
  const [saveMessage, setSaveMessage] = useState('');
  const [hasSaved, setHasSaved] = useState(false);

  const checkSavedSearch = useCallback(() => {
    setHasSaved(!!localStorage.getItem('savedSearchFilters'));
  }, []);

  const loadSavedSearch = useCallback(() => {
    const savedFiltersRaw = localStorage.getItem('savedSearchFilters');
    if (savedFiltersRaw) {
        try {
            const savedFilters: Filters = JSON.parse(savedFiltersRaw);
            setStatus(savedFilters.status);
            setLocation(savedFilters.location);
            setPropertyType(savedFilters.propertyType);
            onSearch(savedFilters);
            checkSavedSearch();
        } catch (error) {
            console.error("Failed to parse saved search filters:", error);
            localStorage.removeItem('savedSearchFilters');
            checkSavedSearch();
        }
    }
  }, [onSearch, checkSavedSearch]);
  
  useEffect(() => {
    loadSavedSearch();
  }, [loadSavedSearch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ status, location, propertyType });
  };

  const handleSaveSearch = () => {
    const filtersToSave: Filters = { status, location, propertyType };
    localStorage.setItem('savedSearchFilters', JSON.stringify(filtersToSave));
    setSaveMessage('Search criteria saved!');
    checkSavedSearch();
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleClearSearch = () => {
    localStorage.removeItem('savedSearchFilters');
    setSaveMessage('Saved search cleared.');
    checkSavedSearch();
    // Reset form and trigger a search for all properties
    setStatus('All');
    setLocation('');
    setPropertyType('All');
    onSearch({ status: 'All', location: '', propertyType: 'All' });
    setTimeout(() => setSaveMessage(''), 3000);
  };


  return (
    <div className="bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-2xl">
      <div className="flex justify-center mb-4">
        <div className="bg-gray-200 rounded-full p-1 flex space-x-1">
          <button
            onClick={() => setStatus('All')}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-colors ${status === 'All' ? 'bg-primary text-white shadow' : 'text-gray-600 hover:bg-gray-300'}`}
          >
            All
          </button>
          <button
            onClick={() => setStatus('For Sale')}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-colors ${status === 'For Sale' ? 'bg-primary text-white shadow' : 'text-gray-600 hover:bg-gray-300'}`}
          >
            For Sale
          </button>
          <button
            onClick={() => setStatus('For Rent')}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-colors ${status === 'For Rent' ? 'bg-primary text-white shadow' : 'text-gray-600 hover:bg-gray-300'}`}
          >
            For Rent
          </button>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 items-center">
        <div className="relative md:col-span-2 lg:col-span-2">
            <label htmlFor="location" className="sr-only">Location</label>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <LocationIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
                type="text"
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter city or state (e.g., Lekki, Lagos)"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
            />
        </div>
        <div>
            <label htmlFor="propertyType" className="sr-only">Property Type</label>
            <select
                id="propertyType"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary appearance-none bg-white"
            >
                <option value="All">All Types</option>
                <option>Duplex</option>
                <option>Bungalow</option>
                <option>Apartment</option>
                <option>Mansion</option>
                <option>Terrace</option>
            </select>
        </div>
        <button type="submit" className="w-full lg:col-span-1 bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300 flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
            Search
        </button>
      </form>
      <div className="mt-4 flex flex-wrap justify-between items-center text-sm gap-2">
        <div className="flex items-center gap-4">
            <button
                onClick={handleSaveSearch}
                className="flex items-center gap-1.5 text-gray-600 hover:text-primary font-medium transition-colors"
                aria-label="Save this search"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
                Save this search
            </button>
            {hasSaved && (
                <button
                    onClick={handleClearSearch}
                    className="flex items-center gap-1.5 text-red-500 hover:text-red-700 font-medium transition-colors"
                    aria-label="Clear saved search"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Clear saved search
                </button>
            )}
        </div>
        {saveMessage && (
            <p className="text-green-600 transition-opacity duration-300 font-medium" role="status">
                {saveMessage}
            </p>
        )}
      </div>
    </div>
  );
};
