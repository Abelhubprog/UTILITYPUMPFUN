import React from 'react';

interface SortIconProps extends React.SVGProps<SVGSVGElement> {
    direction: 'asc' | 'desc';
}

const SortIcon: React.FC<SortIconProps> = ({ direction, ...props }) => {
    if (direction === 'asc') {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 4.5h14.25M3 9h9.75M3 13.5h5.25m8.25-7.5L14.25 3m0 0L12 5.25m2.25-2.25v12" />
            </svg>
        );
    }
    return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 4.5h14.25M3 9h9.75M3 13.5h5.25m5.25-.75L17.25 9m0 0L19.5 11.25M17.25 9v8.25" />
        </svg>
    );
};

export default SortIcon;
