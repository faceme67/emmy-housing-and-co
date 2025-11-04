
import React from 'react';

export const GymIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75h6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.375 18h11.25" />
    </svg>
);