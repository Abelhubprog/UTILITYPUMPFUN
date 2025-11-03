import React, { useState } from 'react';
import { Token } from '../../../types';
import { useToast } from '../../../contexts/ToastContext';
import ShieldCheckIcon from '../../icons/ShieldCheckIcon';

interface DnsVerificationProps {
    token: Token;
    onSuccess: () => void;
}

const DnsVerification: React.FC<DnsVerificationProps> = ({ token, onSuccess }) => {
    const [isLoading, setIsLoading] = useState(false);
    const { addToast } = useToast();

    const domain = new URL(token.utility.details.url || token.utility.details.apiEndpoint!).hostname;
    const verificationRecord = `utilitypump-verification=${token.id}`;

    const handleVerify = () => {
        setIsLoading(true);
        // Simulate a backend API call to check DNS records
        setTimeout(() => {
            setIsLoading(false);
            onSuccess();
        }, 3000);
    };

    const handleCopyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        addToast('Copied to clipboard!', 'info');
    }

    return (
        <div className="space-y-4 text-text-secondary">
            <p>To verify ownership of <span className="font-bold text-primary">{domain}</span>, please add the following TXT record to your DNS settings. This proves you control the domain associated with this token's utility.</p>
            
            <div className="space-y-2">
                <label className="font-semibold text-sm">Record Type</label>
                <p className="font-mono bg-background p-2 rounded border border-border">TXT</p>
            </div>
             <div className="space-y-2">
                <label className="font-semibold text-sm">Host / Name</label>
                <p className="font-mono bg-background p-2 rounded border border-border">@ or {domain}</p>
                 <p className="text-xs">Your DNS provider's documentation will specify whether to use '@' or the root domain.</p>
            </div>
             <div className="space-y-2">
                <label className="font-semibold text-sm">Value / Content</label>
                <div className="flex items-center gap-2">
                    <p className="font-mono bg-background p-2 rounded border border-border flex-grow">{verificationRecord}</p>
                    <button onClick={() => handleCopyToClipboard(verificationRecord)} className="bg-border hover:bg-opacity-70 p-2 rounded">Copy</button>
                </div>
            </div>

            <p className="text-sm pt-2">DNS changes can take some time to propagate. Once you've added the record, click the button below to check. It may take a few minutes for our system to see the update.</p>

            <div className="pt-4 text-center">
                 <button 
                    onClick={handleVerify}
                    disabled={isLoading}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-semibold py-2 px-6 rounded-lg transition disabled:opacity-50"
                >
                    {isLoading ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Verifying...</span>
                        </>
                    ) : (
                        <>
                            <ShieldCheckIcon className="w-5 h-5" />
                            <span>Check Verification</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default DnsVerification;
