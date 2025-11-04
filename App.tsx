
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PropertyList } from './components/PropertyList';
import { Footer } from './components/Footer';
import { PROPERTIES } from './constants';
import { Property, Filters, View } from './types';
import { PropertyDetail } from './components/PropertyDetail';
import AdminDashboard from './components/admin/AdminDashboard';
import AboutPage from './components/pages/AboutPage';
import ContactPage from './components/pages/ContactPage';
import SellPage from './components/pages/SellPage';
import AuthPlaceholderPage from './components/pages/AuthPlaceholderPage';


const App: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>(() => {
    try {
      const savedProperties = localStorage.getItem('emmy-housing-properties');
      if (savedProperties) {
        return JSON.parse(savedProperties);
      }
      localStorage.setItem('emmy-housing-properties', JSON.stringify(PROPERTIES));
      return PROPERTIES;
    } catch (error) {
      console.error("Could not parse properties from localStorage", error);
      return PROPERTIES;
    }
  });

  const [filteredProperties, setFilteredProperties] = useState<Property[]>(properties);
  const [currentView, setCurrentView] = useState<View>('list');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('emmy-housing-properties', JSON.stringify(properties));
    // When properties change, we should probably re-run the filter
    // For simplicity, we just reset to the full list. A search action will refine it.
    setFilteredProperties(properties);
  }, [properties]);

  const handleSearch = useCallback((filters: Filters) => {
    window.location.hash = '#/'; // Go to list view on new search

    let tempProperties = [...properties];

    if (filters.status !== 'All') {
      tempProperties = tempProperties.filter(p => p.status === filters.status);
    }
    
    if (filters.location) {
      tempProperties = tempProperties.filter(p => 
        p.location.city.toLowerCase().includes(filters.location.toLowerCase()) ||
        p.location.state.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.propertyType && filters.propertyType !== 'All') {
        tempProperties = tempProperties.filter(p => 
          p.title.toLowerCase().includes(filters.propertyType.toLowerCase())
        );
    }
    
    setFilteredProperties(tempProperties);
  }, [properties]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/property/')) {
        setSelectedPropertyId(hash.substring('#/property/'.length));
        setCurrentView('detail');
      } else if (hash === '#/admin') {
        setCurrentView('admin');
      } else if (hash === '#/about') {
        setCurrentView('about');
      } else if (hash === '#/contact') {
        setCurrentView('contact');
      } else if (hash === '#/sell') {
        setCurrentView('sell');
      } else if (hash === '#/login') {
        setCurrentView('login');
      } else if (hash === '#/signup') {
        setCurrentView('signup');
      } else {
        setSelectedPropertyId(null);
        setCurrentView('list');
        if (hash === '#/buy') {
            handleSearch({ status: 'For Sale', location: '', propertyType: 'All'});
        } else if (hash === '#/rent') {
            handleSearch({ status: 'For Rent', location: '', propertyType: 'All'});
        } else {
            // Reset filter for homepage
            handleSearch({ status: 'All', location: '', propertyType: 'All'});
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange, false);
    handleHashChange(); // Check hash on initial load

    return () => {
      window.removeEventListener('hashchange', handleHashChange, false);
    };
  }, [handleSearch]);
  
  const handleBackToListings = () => {
      window.location.hash = '#/';
  }

  const handleAddProperty = (newProperty: Omit<Property, 'id'>) => {
    const propertyWithId: Property = {
        ...newProperty,
        id: `prop-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    setProperties(prev => [propertyWithId, ...prev]);
  };

  const handleUpdateProperty = (updatedProperty: Property) => {
    setProperties(prev => prev.map(p => p.id === updatedProperty.id ? updatedProperty : p));
  };

  const handleDeleteProperty = (propertyId: string) => {
    if (window.confirm('Are you sure you want to delete this property? This action cannot be undone.')) {
        setProperties(prev => prev.filter(p => p.id !== propertyId));
    }
  };

  const selectedProperty = selectedPropertyId 
    ? properties.find(p => p.id === selectedPropertyId) 
    : null;

  const renderContent = () => {
    switch (currentView) {
        case 'detail':
            if (selectedProperty) {
                return <PropertyDetail property={selectedProperty} onBack={handleBackToListings} />;
            }
            handleBackToListings();
            return null;
        case 'admin':
            return <AdminDashboard 
                        properties={properties} 
                        onAddProperty={handleAddProperty} 
                        onUpdateProperty={handleUpdateProperty}
                        onDeleteProperty={handleDeleteProperty}
                    />;
        case 'about':
            return <AboutPage />;
        case 'contact':
            return <ContactPage />;
        case 'sell':
            return <SellPage />;
        case 'login':
            return <AuthPlaceholderPage type="Log In" />;
        case 'signup':
            return <AuthPlaceholderPage type="Sign Up" />;
        case 'list':
        default:
            return (
                <>
                    <Hero onSearch={handleSearch} />
                    <PropertyList properties={filteredProperties} />
                </>
            );
    }
  };

  return (
    <div className="bg-light font-sans text-dark min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
