import React from 'react';

const GitForkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <circle cx="12" cy="18" r="3" />
    <circle cx="6" cy="6" r="3" />
    <circle cx="18" cy="6" r="3" />
    <path d="M12 15V9" />
    <path d="M12 9a3 3 0 0 0-3-3" />
    <path d="M12 9a3 3 0 0 1 3-3" />
  </svg>
);

export default GitForkIcon;