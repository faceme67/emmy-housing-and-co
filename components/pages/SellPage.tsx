
import React from 'react';

const SellPage: React.FC = () => {
    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
                    <div>
                        <h2 className="text-3xl font-extrabold text-primary sm:text-4xl">
                            Sell Your Property with Emmy Housing & Co
                        </h2>
                        <p className="mt-3 text-lg text-gray-500">
                            Ready to sell? We're here to help you get the best value for your property with a hassle-free process. Our expert agents use cutting-edge market analysis and a vast network to connect you with the right buyers.
                        </p>
                        <div className="mt-8 space-y-4">
                            <div className="flex items-start">
                                <div className="flex-shrink-0">
                                    <svg className="h-6 w-6 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div className="ml-4">
                                    <dt className="text-lg leading-6 font-medium text-dark">
                                        Expert Valuation
                                    </dt>
                                    <dd className="mt-1 text-base text-gray-500">
                                        Get an accurate, data-driven valuation of your property to ensure you're priced competitively.
                                    </dd>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="flex-shrink-0">
                                     <svg className="h-6 w-6 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div className="ml-4">
                                    <dt className="text-lg leading-6 font-medium text-dark">
                                        Professional Marketing
                                    </dt>
                                    <dd className="mt-1 text-base text-gray-500">
                                        We showcase your property with high-quality photos and targeted online campaigns to reach millions.
                                    </dd>
                                </div>
                            </div>
                             <div className="flex items-start">
                                <div className="flex-shrink-0">
                                     <svg className="h-6 w-6 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div className="ml-4">
                                    <dt className="text-lg leading-6 font-medium text-dark">
                                        Dedicated Agent Support
                                    </dt>
                                    <dd className="mt-1 text-base text-gray-500">
                                        From listing to closing, a dedicated agent will be with you every step of the way.
                                    </dd>
                                </div>
                            </div>
                        </div>
                         <a href="#/contact" className="mt-10 inline-block bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors duration-300 text-lg">
                            Contact an Agent Today
                        </a>
                    </div>
                    <div className="mt-10 lg:mt-0">
                        <img className="rounded-lg shadow-xl" src="https://picsum.photos/seed/sell/600/800" alt="Happy couple receiving keys" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SellPage;
