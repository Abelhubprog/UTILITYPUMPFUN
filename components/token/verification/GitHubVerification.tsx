import React, { useState } from 'react';
import { Token } from '../../../types';
import { useToast } from '../../../contexts/ToastContext';
import ShieldCheckIcon from '../../icons/ShieldCheckIcon';

interface GitHubVerificationProps {
    token: Token;
    onSuccess: () => void;
}

const GitHubVerification: React.FC<GitHubVerificationProps> = ({ token, onSuccess }) => {
    const [isLoading, setIsLoading] = useState(false);
    const { addToast } = useToast();

    const repoUrl = token.utility.details.repo!;
    const verificationContent = `utilitypump-token-id: ${token.id}`;

    const handleVerify = () => {
        setIsLoading(true);
        // Simulate a backend API call to check the GitHub repository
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
            <p>To verify ownership of the repository <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:underline">{repoUrl}</a>, please complete the following steps.</p>
            
            <ol className="list-decimal list-inside space-y-3 bg-background p-4 rounded-lg border border-border">
                <li>
                    Create a new file named <code className="font-mono bg-border px-1 rounded text-text-primary">UTILITYPUMP.md</code> in the root directory of your repository's default branch.
                </li>
                <li>
                    <p>Paste the following line into the file:</p>
                    <div className="flex items-center gap-2 mt-2">
                        <p className="font-mono bg-border p-2 rounded flex-grow">{verificationContent}</p>
                        <button onClick={() => handleCopyToClipboard(verificationContent)} className="bg-surface hover:bg-opacity-70 p-2 rounded">Copy</button>
                    </div>
                </li>
                 <li>
                    Commit and push the file to your repository.
                </li>
            </ol>

            <p className="text-sm pt-2">Once the file is present in your repository, click the button below to complete the verification process. Our system will check for the file's existence and content.</p>

            <div className="pt-4 text-center">
                 <button 
                    onClick={handleVerify}
                    disabled={isLoading}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-semibold py-2 px-6 rounded-lg transition disabled:opacity-50"
                >
                    {isLoading ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Verifying on GitHub...</span>
                        </>
                    ) : (
                        <>
                            <ShieldCheckIcon className="w-5 h-5" />
                            <span>Verify on GitHub</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default GitHubVerification;
