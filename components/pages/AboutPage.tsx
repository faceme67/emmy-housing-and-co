
import React from 'react';

const AboutPage: React.FC = () => {
    return (
        <div className="bg-white py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-primary sm:text-5xl lg:text-6xl">
                        About Emmy Housing & Co
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                        Your trusted partner in Nigerian real estate.
                    </p>
                </div>

                <div className="mt-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-dark">Our Mission</h2>
                            <p className="mt-4 text-lg text-gray-600">
                                At Emmy Housing & Co, our mission is to simplify the process of finding, buying, and selling properties across Nigeria. We leverage technology and local expertise to provide a seamless and transparent experience for all our clients. We are dedicated to helping you find not just a house, but a place you can truly call home.
                            </p>
                            <p className="mt-4 text-lg text-gray-600">
                                We believe in integrity, professionalism, and putting our clients' needs first. Whether you're a first-time buyer, a seasoned investor, or looking to rent your next apartment, our team of dedicated agents is here to guide you every step of the way.
                            </p>
                        </div>
                        <div className="rounded-lg overflow-hidden shadow-xl">
                            <img 
                                src="https://picsum.photos/seed/about/800/600" 
                                alt="Modern building in Nigeria"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
