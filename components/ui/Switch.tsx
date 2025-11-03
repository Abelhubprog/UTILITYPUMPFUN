import React from 'react';

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}

const Switch: React.FC<SwitchProps> = ({ checked, onChange, label }) => {
  return (
    <label htmlFor="watchlist-toggle" className="flex items-center cursor-pointer">
      <span className="mr-3 text-sm font-medium text-text-secondary">{label}</span>
      <div className="relative">
        <input 
            id="watchlist-toggle"
            type="checkbox" 
            className="sr-only" 
            checked={checked} 
            onChange={(e) => onChange(e.target.checked)} 
        />
        <div className={`block w-14 h-8 rounded-full transition-colors ${checked ? 'bg-primary' : 'bg-border'}`}></div>
        <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${checked ? 'transform translate-x-6' : ''}`}></div>
      </div>
    </label>
  );
};

export default Switch;