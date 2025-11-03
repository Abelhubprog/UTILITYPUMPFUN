import React from 'react';

const CommitIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a5.25 5.25 0 016.385 4.821A5.251 5.251 0 0112 18a5.25 5.25 0 01-6.385-6.429A5.25 5.25 0 0112 6.75z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75V3" />
  </svg>
);

export default CommitIcon;
