import React, { useState, useEffect } from 'react';
import { Property } from '../../types';

interface AddPropertyFormProps {
    onSubmit: (propertyData: Omit<Property, 'id'> | Property) => void;
    onCancel: () => void;
    propertyToEdit: Property | null;
}

const allAmenities = ['Swimming Pool', 'Gym', 'Balcony', '24/7 Security', 'Covered Parking', 'Garden'];

const AddPropertyForm: React.FC<AddPropertyFormProps> = ({ onSubmit, onCancel, propertyToEdit }) => {
    const isEditing = !!propertyToEdit;

    const getInitialState = (propToEdit: Property | null) => {
        if (propToEdit) {
            return {
                title: propToEdit.title ?? '',
                description: propToEdit.description ?? '',
                status: propToEdit.status ?? 'For Sale',
                price: (propToEdit.price ?? 0).toString(),
                address: propToEdit.location?.address ?? '',
                city: propToEdit.location?.city ?? '',
                state: propToEdit.location?.state ?? '',
                bedrooms: (propToEdit.details?.bedrooms ?? 0).toString(),
                bathrooms: (propToEdit.details?.bathrooms ?? 0).toString(),
                area: (propToEdit.details?.area ?? 0).toString(),
                amenities: propToEdit.amenities ?? [],
                imageUrls: (propToEdit.imageUrls ?? []).join(', ')
            };
        }
        return {
            title: 'Modern 4-Bedroom Duplex',
            description: 'A brand new property with state-of-the-art facilities.',
            status: 'For Sale' as 'For Sale' | 'For Rent',
            price: '150000000',
            address: '10 Freedom Way',
            city: 'Lekki',
            state: 'Lagos',
            bedrooms: '4',
            bathrooms: '4',
            area: '300',
            amenities: ['Swimming Pool', '24/7 Security'],
            imageUrls: 'https://picsum.photos/seed/new-1/1200/800, https://picsum.photos/seed/new-2/1200/800, https://picsum.photos/seed/new-3/1200/800'
        };
    };
    
    const [formData, setFormData] = useState(() => getInitialState(propertyToEdit));

    useEffect(() => {
        setFormData(getInitialState(propertyToEdit));
    }, [propertyToEdit]);


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleAmenityChange = (amenity: string) => {
        setFormData(prev => {
            const newAmenities = prev.amenities.includes(amenity)
                ? prev.amenities.filter(a => a !== amenity)
                : [...prev.amenities, amenity];
            return { ...prev, amenities: newAmenities };
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const commonData = {
            title: formData.title,
            description: formData.description,
            status: formData.status,
            price: parseInt(formData.price, 10) || 0,
            location: {
                address: formData.address,
                city: formData.city,
                state: formData.state,
            },
            details: {
                bedrooms: parseInt(formData.bedrooms, 10) || 0,
                bathrooms: parseInt(formData.bathrooms, 10) || 0,
                area: parseInt(formData.area, 10) || 0,
            },
            amenities: formData.amenities,
            imageUrls: formData.imageUrls.split(',').map(url => url.trim()).filter(Boolean),
        };

        if (isEditing && propertyToEdit) {
            onSubmit({ ...commonData, id: propertyToEdit.id });
        } else {
            onSubmit(commonData);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <h3 className="text-xl font-semibold text-dark">{isEditing ? 'Edit Property Details' : 'Add New Property Details'}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Column 1 */}
                <div className="space-y-4">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
                        <input type="text" name="title" id="title" value={formData.title} onChange={handleChange} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"/>
                    </div>
                     <div>
                        <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label>
                        <select name="status" id="status" value={formData.status} onChange={handleChange} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary bg-white">
                            <option>For Sale</option>
                            <option>For Rent</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price (NGN)</label>
                        <input type="number" name="price" id="price" value={formData.price} onChange={handleChange} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"/>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label htmlFor="bedrooms" className="block text-sm font-medium text-gray-700">Bedrooms</label>
                            <input type="number" name="bedrooms" id="bedrooms" value={formData.bedrooms} onChange={handleChange} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"/>
                        </div>
                        <div>
                            <label htmlFor="bathrooms" className="block text-sm font-medium text-gray-700">Bathrooms</label>
                            <input type="number" name="bathrooms" id="bathrooms" value={formData.bathrooms} onChange={handleChange} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"/>
                        </div>
                        <div>
                            <label htmlFor="area" className="block text-sm font-medium text-gray-700">Area (m²)</label>
                            <input type="number" name="area" id="area" value={formData.area} onChange={handleChange} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"/>
                        </div>
                    </div>
                </div>
                {/* Column 2 */}
                <div className="space-y-4">
                    <div>
                        <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
                        <input type="text" name="address" id="address" value={formData.address} onChange={handleChange} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"/>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
                            <input type="text" name="city" id="city" value={formData.city} onChange={handleChange} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"/>
                        </div>
                        <div>
                            <label htmlFor="state" className="block text-sm font-medium text-gray-700">State</label>
                            <input type="text" name="state" id="state" value={formData.state} onChange={handleChange} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"/>
                        </div>
                    </div>
                     <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea name="description" id="description" value={formData.description} onChange={handleChange} rows={3} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"></textarea>
                    </div>
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amenities</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {allAmenities.map(amenity => (
                        <div key={amenity} className="flex items-center">
                            <input
                                id={`amenity-${amenity}`}
                                type="checkbox"
                                checked={formData.amenities.includes(amenity)}
                                onChange={() => handleAmenityChange(amenity)}
                                className="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary"
                            />
                            <label htmlFor={`amenity-${amenity}`} className="ml-2 block text-sm text-gray-900">{amenity}</label>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <label htmlFor="imageUrls" className="block text-sm font-medium text-gray-700">Image URLs (comma-separated)</label>
                <p className="text-xs text-gray-500 mb-1">Simulating image upload. Please provide comma-separated URLs.</p>
                <textarea name="imageUrls" id="imageUrls" value={formData.imageUrls} onChange={handleChange} rows={2} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"></textarea>
            </div>
            
            <div className="flex justify-end gap-4">
                 <button type="button" onClick={onCancel} className="px-8 py-2 bg-gray-200 text-gray-700 rounded-md font-semibold hover:bg-gray-300 transition-all duration-200">
                    Cancel
                </button>
                <button type="submit" className="px-8 py-2 bg-green-600 text-white rounded-md font-semibold shadow-md hover:bg-green-700 transition-all duration-200">
                    {isEditing ? 'Update Property' : 'Save Property'}
                </button>
            </div>
        </form>
    );
};

export default AddPropertyForm;