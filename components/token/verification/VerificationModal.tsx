import React from 'react';
import { Token, UtilityType } from '../../../types';
import XIcon from '../../icons/XIcon';
import DnsVerification from './DnsVerification';
import GitHubVerification from './GitHubVerification';

interface VerificationModalProps {
    isOpen: boolean;
    onClose: () => void;
    token: Token;
    onSuccess: () => void;
}

const VerificationModal: React.FC<VerificationModalProps> = ({ isOpen, onClose, token, onSuccess }) => {
    if (!isOpen) return null;

    const utilityType = token.utility.type;

    const renderVerificationContent = () => {
        switch (utilityType) {
            case UtilityType.API:
            case UtilityType.AIAgent:
                return <DnsVerification token={token} onSuccess={onSuccess} />;
            case UtilityType.GitHubRepo:
                return <GitHubVerification token={token} onSuccess={onSuccess} />;
            default:
                return (
                    <div className="text-center text-text-secondary">
                        <p>This utility type does not have an automated verification process yet.</p>
                    </div>
                );
        }
    }

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-70 z-[60] flex items-center justify-center p-4 animate-fade-in"
            onClick={onClose}
        >
            <div 
                className="bg-surface rounded-xl border border-border w-full max-w-2xl"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-4 border-b border-border">
                    <h2 className="text-xl font-bold">Verify Utility: {utilityType}</h2>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-border transition">
                        <XIcon className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-6">
                    {renderVerificationContent()}
                </div>
            </div>
        </div>
    );
};

export default VerificationModal;
