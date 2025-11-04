
import React from 'react';

interface AuthPlaceholderPageProps {
    type: 'Log In' | 'Sign Up';
}

const AuthPlaceholderPage: React.FC<AuthPlaceholderPageProps> = ({ type }) => {
    return (
        <div className="min-h-[50vh] flex items-center justify-center bg-light">
            <div className="text-center p-8">
                <h1 className="text-4xl font-bold text-dark mb-4">{type}</h1>
                <p className="text-lg text-gray-600">
                    This is a placeholder page for the {type} functionality.
                </p>
                <a href="#/" className="mt-8 inline-block bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                    Go Back Home
                </a>
            </div>
        </div>
    );
};

export default AuthPlaceholderPage;
