
export interface Property {
  id: string;
  title: string;
  status: 'For Sale' | 'For Rent';
  price: number;
  location: {
    city: string;
    state: string;
    address: string;
  };
  details: {
    bedrooms: number;
    bathrooms: number;
    area: number; // in square meters
  };
  imageUrls: string[];
  amenities: string[];
  description: string;
}

export interface Filters {
  status: 'For Sale' | 'For Rent' | 'All';
  location: string;
  propertyType: string;
}

export type View = 'list' | 'detail' | 'admin' | 'about' | 'contact' | 'sell' | 'login' | 'signup';
