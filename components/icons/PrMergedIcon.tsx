import React from 'react';

const PrMergedIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M18.7 3.3a2.1 2.1 0 0 1 3 3L12 16l-4-4 9.7-9.7z" />
  </svg>
);

export default PrMergedIcon;
