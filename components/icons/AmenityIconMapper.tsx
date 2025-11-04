
import React from 'react';
import { SwimmingPoolIcon } from './SwimmingPoolIcon';
import { GymIcon } from './GymIcon';
import { BalconyIcon } from './BalconyIcon';
import { SecurityIcon } from './SecurityIcon';
import { ParkingIcon } from './ParkingIcon';
import { GardenIcon } from './GardenIcon';
import { CheckIcon } from './CheckIcon';

interface AmenityIconMapperProps extends React.SVGProps<SVGSVGElement> {
  amenity: string;
}

export const AmenityIconMapper: React.FC<AmenityIconMapperProps> = ({ amenity, ...props }) => {
  switch (amenity) {
    case 'Swimming Pool':
      return <SwimmingPoolIcon {...props} />;
    case 'Gym':
      return <GymIcon {...props} />;
    case 'Balcony':
      return <BalconyIcon {...props} />;
    case '24/7 Security':
      return <SecurityIcon {...props} />;
    case 'Covered Parking':
      return <ParkingIcon {...props} />;
    case 'Garden':
      return <GardenIcon {...props} />;
    default:
      return <CheckIcon {...props} />;
  }
};