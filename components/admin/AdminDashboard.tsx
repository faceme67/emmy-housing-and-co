import React, { useState } from 'react';
import { Property } from '../../types';
import AddPropertyForm from './AddPropertyForm';

interface AdminDashboardProps {
    properties: Property[];
    onAddProperty: (newProperty: Omit<Property, 'id'>) => void;
    onUpdateProperty: (updatedProperty: Property) => void;
    onDeleteProperty: (propertyId: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ properties, onAddProperty, onUpdateProperty, onDeleteProperty }) => {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [propertyToEdit, setPropertyToEdit] = useState<Property | null>(null);

    const handleAddNew = () => {
        setPropertyToEdit(null);
        setIsFormOpen(true);
    };

    const handleEdit = (property: Property) => {
        setPropertyToEdit(property);
        setIsFormOpen(true);
    };

    const handleCancel = () => {
        setIsFormOpen(false);
        setPropertyToEdit(null);
    };

    const handleFormSubmit = (propertyData: Omit<Property, 'id'> | Property) => {
        if ('id' in propertyData) {
            onUpdateProperty(propertyData as Property);
        } else {
            onAddProperty(propertyData);
        }
        setIsFormOpen(false);
        setPropertyToEdit(null);
    };

    const formattedPrice = (price: number) => new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        minimumFractionDigits: 0,
    }).format(price || 0);

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-dark">Admin Dashboard</h1>
                <button
                    onClick={handleAddNew}
                    className="px-6 py-2 bg-primary text-white rounded-md font-semibold shadow-md hover:bg-blue-700 transition-all duration-200"
                >
                    + Add New Property
                </button>
            </div>

            {isFormOpen && (
                <div className="mb-8 bg-white p-6 rounded-lg shadow-md transition-all duration-500 ease-in-out">
                    <AddPropertyForm
                        onSubmit={handleFormSubmit}
                        onCancel={handleCancel}
                        propertyToEdit={propertyToEdit}
                    />
                </div>
            )}

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <h2 className="text-2xl font-semibold p-6">Manage Properties ({properties?.length || 0})</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                                <th scope="col" className="relative px-6 py-3">
                                    <span className="sr-only">Actions</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {properties && properties.map((prop) => (
                                <tr key={prop.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-10 w-10">
                                                <img className="h-10 w-10 rounded-md object-cover" src={prop.imageUrls?.[0] || 'https://via.placeholder.com/40'} alt={prop.title} />
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900 truncate max-w-xs">{prop.title}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${prop.status === 'For Sale' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                                            {prop.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formattedPrice(prop.price)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{prop.location?.city}, {prop.location?.state}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button onClick={() => handleEdit(prop)} className="text-primary hover:text-blue-700 mr-4">Edit</button>
                                        <button onClick={() => onDeleteProperty(prop.id)} className="text-red-600 hover:text-red-800">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;