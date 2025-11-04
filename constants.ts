
import { Property } from './types';

const nigerianStates = [
  { state: 'Lagos', cities: ['Ikeja', 'Lekki', 'Victoria Island', 'Surulere', 'Yaba'] },
  { state: 'Abuja (FCT)', cities: ['Maitama', 'Asokoro', 'Wuse', 'Garki', 'Jabi'] },
  { state: 'Rivers', cities: ['Port Harcourt', 'Bonny Island', 'Eleme'] },
  { state: 'Oyo', cities: ['Ibadan', 'Ogbomosho', 'Oyo'] },
  { state: 'Kano', cities: ['Kano', 'Fagge', 'Nassarawa'] },
  { state: 'Kaduna', cities: ['Kaduna', 'Zaria', 'Kafanchan'] },
  { state: 'Anambra', cities: ['Onitsha', 'Awka', 'Nnewi'] },
  { state: 'Enugu', cities: ['Enugu', 'Nsukka', 'Agbani'] }
];

const propertyTypes = ['Duplex', 'Bungalow', 'Apartment', 'Mansion', 'Terrace'];
const statuses: Array<'For Sale' | 'For Rent'> = ['For Sale', 'For Rent'];
const possibleAmenities = [
  'Swimming Pool', 'Gym', 'Balcony', '24/7 Security', 'Covered Parking', 'Garden'
];

const getRandomItem = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

// Function to get a random subset of an array
const getRandomAmenities = (arr: string[], count: number): string[] => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
};


export const PROPERTIES: Property[] = Array.from({ length: 24 }, (_, i) => {
  const stateData = getRandomItem(nigerianStates);
  const city = getRandomItem(stateData.cities);
  const bedrooms = Math.floor(Math.random() * 5) + 2; // 2 to 6 bedrooms
  const bathrooms = bedrooms - Math.floor(Math.random() * 2); // bathrooms <= bedrooms
  const status = getRandomItem(statuses);
  const price = status === 'For Sale' 
    ? (Math.floor(Math.random() * 250) + 50) * 1000000 // 50M - 300M for sale
    : (Math.floor(Math.random() * 8) + 2) * 1000000; // 2M - 10M for rent
  const propertyType = getRandomItem(propertyTypes);
  
  const numImages = Math.floor(Math.random() * 3) + 3; // 3 to 5 images
  const imageUrls = Array.from({ length: numImages }, (__, j) => {
      return `https://picsum.photos/seed/${i + 1}-${j}/1200/800`;
  });
  
  const numAmenities = Math.floor(Math.random() * 3) + 3; // 3 to 5 amenities
  const amenities = getRandomAmenities(possibleAmenities, numAmenities);

  return {
    id: `prop-${i + 1}`,
    title: `Modern ${bedrooms}-Bedroom ${propertyType}`,
    status: status,
    price: price,
    location: {
      state: stateData.state,
      city: city,
      address: `${Math.floor(Math.random() * 100) + 1} Adekunle Way, ${city}`
    },
    details: {
      bedrooms,
      bathrooms,
      area: (bedrooms * 50) + Math.floor(Math.random() * 50) + 100, // 150 - 400 sqm
    },
    imageUrls: imageUrls,
    amenities: amenities,
    description: `A stunning and spacious ${propertyType} located in the heart of ${city}. This property boasts modern amenities, a serene environment, and excellent accessibility. Perfect for families and professionals alike.`,
  };
});