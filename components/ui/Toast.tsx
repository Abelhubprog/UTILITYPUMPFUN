import React, { useEffect, useState } from 'react';
import { ToastMessage } from '../../contexts/ToastContext';
import CheckCircleIcon from '../icons/CheckCircleIcon';
import InfoIcon from '../icons/InfoIcon';

const toastStyles = {
  success: {
    bg: 'bg-secondary/20 border-secondary',
    icon: <CheckCircleIcon className="w-6 h-6 text-secondary" />,
  },
  error: {
    bg: 'bg-red-500/20 border-red-500',
    icon: <InfoIcon className="w-6 h-6 text-red-500" />,
  },
  info: {
    bg: 'bg-blue-500/20 border-blue-500',
    icon: <InfoIcon className="w-6 h-6 text-blue-500" />,
  },
};

interface ToastProps {
  toast: ToastMessage;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ toast, onClose }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      const exitTimer = setTimeout(onClose, 300); // Corresponds to animation duration
      return () => clearTimeout(exitTimer);
    }, 4700);

    return () => clearTimeout(timer);
  }, [onClose]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(onClose, 300);
  };

  const styles = toastStyles[toast.type];

  return (
    <div
      className={`flex items-center p-4 rounded-lg shadow-lg border text-text-primary ${styles.bg} ${isExiting ? 'animate-toast-out' : 'animate-toast-in'}`}
      role="alert"
    >
      <div className="flex-shrink-0">{styles.icon}</div>
      <div className="ml-3 text-sm font-medium">{toast.message}</div>
      <button
        type="button"
        className="ml-auto -mx-1.5 -my-1.5 bg-transparent text-text-secondary hover:text-text-primary rounded-lg focus:ring-2 focus:ring-gray-400 p-1.5 inline-flex h-8 w-8"
        onClick={handleClose}
        aria-label="Close"
      >
        <span className="sr-only">Close</span>
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path
            fillRule="evenodd"
            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
            clipRule="evenodd"
          ></path>
        </svg>
      </button>
    </div>
  );
};

export default Toast;