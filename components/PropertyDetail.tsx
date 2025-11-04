
import React, { useState, useEffect, useRef } from 'react';
import { Property } from '../types';
import { BedIcon } from './icons/BedIcon';
import { BathIcon } from './icons/BathIcon';
import { AreaIcon } from './icons/AreaIcon';
import { LocationIcon } from './icons/LocationIcon';
import { AmenityIconMapper } from './icons/AmenityIconMapper';
import { ShareIcon } from './icons/ShareIcon';
import { FacebookIcon } from './icons/FacebookIcon';
import { TwitterIcon } from './icons/TwitterIcon';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { CopyIcon } from './icons/CopyIcon';

interface PropertyDetailProps {
  property: Property;
  onBack: () => void;
}

export const PropertyDetail: React.FC<PropertyDetailProps> = ({ property, onBack }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState('Copy Link');
  const shareRef = useRef<HTMLDivElement>(null);

  const formattedPrice = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
  }).format(property.price);
  
  const propertyUrl = window.location.href;
  const shareText = `Check out this property: ${property.title} in ${property.location.city}`;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (shareRef.current && !shareRef.current.contains(event.target as Node)) {
            setIsShareOpen(false);
        }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);


  const changeImage = (newIndex: number) => {
    if (newIndex === currentImageIndex || isFading) return;

    setIsFading(true);
    setTimeout(() => {
      setCurrentImageIndex(newIndex);
      setIsFading(false);
    }, 300);
  };

  const goToPrevious = () => {
    const isFirstImage = currentImageIndex === 0;
    const newIndex = isFirstImage ? property.imageUrls.length - 1 : currentImageIndex - 1;
    changeImage(newIndex);
  };

  const goToNext = () => {
    const isLastImage = currentImageIndex === property.imageUrls.length - 1;
    const newIndex = isLastImage ? 0 : currentImageIndex + 1;
    changeImage(newIndex);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(propertyUrl).then(() => {
        setCopyStatus('Link Copied!');
        setTimeout(() => setCopyStatus('Copy Link'), 2000);
    }).catch(err => {
        console.error('Failed to copy text: ', err);
        setCopyStatus('Failed to copy');
        setTimeout(() => setCopyStatus('Copy Link'), 2000);
    });
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={onBack} 
        className="mb-8 inline-flex items-center gap-2 text-primary font-semibold hover:underline"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        Back to Listings
      </button>

      <div className="bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="relative">
              <img 
                src={property.imageUrls[currentImageIndex]}
                alt={`${property.title} - view ${currentImageIndex + 1}`}
                className={`w-full h-64 lg:h-[500px] object-cover bg-gray-200 transition-opacity duration-300 ease-in-out ${isFading ? 'opacity-0' : 'opacity-100'}`}
              />
              <div className="absolute inset-0 flex items-center justify-between p-4">
                <button onClick={goToPrevious} aria-label="Previous image" className="bg-black/50 text-white p-2 rounded-full hover:bg-black/75 transition-colors focus:outline-none focus:ring-2 focus:ring-white">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </button>
                <button onClick={goToNext} aria-label="Next image" className="bg-black/50 text-white p-2 rounded-full hover:bg-black/75 transition-colors focus:outline-none focus:ring-2 focus:ring-white">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-5 gap-2 p-2 bg-gray-100">
              {property.imageUrls.map((url, index) => (
                <button key={index} onClick={() => changeImage(index)} className={`rounded overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ${index === currentImageIndex ? 'ring-2 ring-primary ring-offset-2' : ''}`} aria-label={`View image ${index + 1}`}>
                  <img src={url} alt={`Thumbnail ${index + 1}`} className={`w-full h-20 object-cover transition-opacity duration-200 ${index === currentImageIndex ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`} loading="lazy"/>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 p-6 lg:p-8">
            <div className={`inline-block px-3 py-1 mb-4 rounded-full text-sm font-semibold text-white ${property.status === 'For Sale' ? 'bg-green-600' : 'bg-blue-600'}`}>
              {property.status}
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-dark mb-2">{property.title}</h1>
            <div className="flex items-center text-gray-600 mb-4">
              <LocationIcon className="w-5 h-5 mr-2 text-gray-400" />
              <span>{property.location.address}, {property.location.city}, {property.location.state}</span>
            </div>
            <p className="text-4xl lg:text-5xl font-extrabold text-primary mb-6">{formattedPrice}</p>

            <div className="grid grid-cols-3 gap-4 text-center mb-6 py-4 border-y border-gray-200">
              <div className="flex flex-col items-center justify-center"><BedIcon className="w-8 h-8 text-primary mb-1" /><span className="font-bold">{property.details.bedrooms}</span><span className="text-sm text-gray-500">Beds</span></div>
              <div className="flex flex-col items-center justify-center"><BathIcon className="w-8 h-8 text-primary mb-1" /><span className="font-bold">{property.details.bathrooms}</span><span className="text-sm text-gray-500">Baths</span></div>
              <div className="flex flex-col items-center justify-center"><AreaIcon className="w-8 h-8 text-primary mb-1" /><span className="font-bold">{property.details.area}</span><span className="text-sm text-gray-500">m²</span></div>
            </div>

            <h2 className="text-xl font-semibold text-dark mb-3">About this property</h2>
            <p className="text-gray-600 leading-relaxed mb-6">{property.description}</p>

            <h2 className="text-xl font-semibold text-dark mb-3">Amenities</h2>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {property.amenities.map(amenity => (
                <div key={amenity} className="flex items-center gap-3">
                  <AmenityIconMapper amenity={amenity} className="w-6 h-6 text-primary" />
                  <span className="text-gray-700">{amenity}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
                <a href={`mailto:agent@emmyhousing.co?subject=Inquiry about: ${property.title} (ID: ${property.id})`} className="flex-1 bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300 text-lg text-center">
                    Contact Agent
                </a>
                <div className="relative" ref={shareRef}>
                    <button onClick={() => setIsShareOpen(prev => !prev)} className="p-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
                        <ShareIcon className="w-6 h-6" />
                    </button>
                    {isShareOpen && (
                        <div className="absolute bottom-full right-0 mb-2 w-56 bg-white rounded-lg shadow-2xl border border-gray-100 p-2 z-10">
                            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(propertyUrl)}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                                <FacebookIcon className="w-5 h-5" /> Share on Facebook
                            </a>
                            <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(propertyUrl)}&text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                                <TwitterIcon className="w-5 h-5" /> Share on Twitter
                            </a>
                             <a href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + propertyUrl)}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                                <WhatsAppIcon className="w-5 h-5" /> Share on WhatsApp
                            </a>
                            <div className="my-1 border-t border-gray-200"></div>
                            <button onClick={handleCopyLink} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md">
                                <CopyIcon className="w-5 h-5" /> {copyStatus}
                            </button>
                        </div>
                    )}
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
