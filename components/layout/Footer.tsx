
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-6 text-center text-text-secondary">
        <p>&copy; {new Date().getFullYear()} Utilitypump.fun. All rights reserved.</p>
        <div className="flex justify-center space-x-4 mt-2">
            <a href="#" className="hover:text-primary transition">Twitter</a>
            <a href="#" className="hover:text-primary transition">Telegram</a>
            <a href="#" className="hover:text-primary transition">Docs</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
