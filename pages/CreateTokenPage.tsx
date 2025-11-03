import React, { useState } from 'react';
import { NewTokenData, UtilityType } from '../types';
import Stepper from '../components/create/Stepper';
import Step1_TokenDetails from '../components/create/Step1_TokenDetails';
import Step2_UtilityDefinition from '../components/create/Step2_UtilityDefinition';
import Step3_LaunchConfig from '../components/create/Step3_LaunchConfig';
import Step4_Review from '../components/create/Step4_Review';
import { useToast } from '../contexts/ToastContext';

interface CreateTokenPageProps {
    onBack: () => void;
    onCreateToken: (data: NewTokenData) => void;
}

const STEPS = ['Token Details', 'Utility', 'Configuration', 'Review & Launch'];

const CreateTokenPage: React.FC<CreateTokenPageProps> = ({ onBack, onCreateToken }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const { addToast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [tokenData, setTokenData] = useState<NewTokenData>({
        name: '',
        symbol: '',
        imageUrl: '',
        socials: {
            website: '',
            twitter: '',
            telegram: '',
        },
        utility: {
            type: UtilityType.Content,
            description: '',
            details: {}
        },
        creatorInitialBuyPercent: 5,
    });

    const updateTokenData = (data: Partial<NewTokenData>) => {
        setTokenData(prev => ({ ...prev, ...data }));
    };

    const handleNext = () => {
        if (validateStep()) {
            setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
        }
    };

    const handleBack = () => {
        setCurrentStep(prev => Math.max(prev - 1, 1));
    };

    const validateStep = (): boolean => {
        switch(currentStep) {
            case 1:
                if (!tokenData.name || !tokenData.symbol) {
                    addToast('Token Name and Symbol are required.', 'error');
                    return false;
                }
                 if (tokenData.symbol.length > 8) {
                    addToast('Symbol must be 8 characters or less.', 'error');
                    return false;
                }
                return true;
            case 2:
                 if (!tokenData.utility.description) {
                    addToast('Utility description is required.', 'error');
                    return false;
                }
                const details = tokenData.utility.details;
                if (!details.apiEndpoint && !details.repo && !details.url && !details.media) {
                    addToast('A URL, API Endpoint, GitHub Repo, or media upload is required for the utility.', 'error');
                    return false;
                }
                return true;
            case 3:
                if (tokenData.creatorInitialBuyPercent < 0 || tokenData.creatorInitialBuyPercent > 20) {
                    addToast('Initial buy percentage must be between 0 and 20.', 'error');
                    return false;
                }
                return true;
            default:
                return true;
        }
    }

    const handleLaunch = () => {
        setIsSubmitting(true);
        // Simulate blockchain transaction
        setTimeout(() => {
            onCreateToken(tokenData);
            setIsSubmitting(false);
        }, 2000);
    }

    return (
        <div className="max-w-4xl mx-auto animate-fade-in">
             <button onClick={onBack} className="text-sm text-primary hover:underline mb-6">&larr; Back to Explorer</button>
            <div className="text-center mb-8">
                <h1 className="text-4xl font-extrabold">Create Your Utility Token</h1>
                <p className="text-text-secondary mt-2">Bring your project to life on Solana with a token backed by real utility.</p>
            </div>

            <Stepper steps={STEPS} currentStep={currentStep} />

            <div className="bg-surface border border-border rounded-xl p-6 md:p-8 mt-8 min-h-[300px]">
                {currentStep === 1 && <Step1_TokenDetails data={tokenData} onUpdate={updateTokenData} />}
                {currentStep === 2 && <Step2_UtilityDefinition data={tokenData} onUpdate={updateTokenData} />}
                {currentStep === 3 && <Step3_LaunchConfig data={tokenData} onUpdate={updateTokenData} />}
                {currentStep === 4 && <Step4_Review data={tokenData} />}
            </div>

            <div className="flex justify-between items-center mt-8">
                <button 
                    onClick={handleBack}
                    disabled={currentStep === 1 || isSubmitting}
                    className="bg-border text-text-primary font-semibold py-2 px-6 rounded-lg transition hover:bg-opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Back
                </button>

                {currentStep < STEPS.length ? (
                     <button 
                        onClick={handleNext}
                        className="bg-primary hover:bg-primary-hover text-white font-semibold py-2 px-6 rounded-lg transition"
                    >
                        Next
                    </button>
                ) : (
                    <button 
                        onClick={handleLaunch}
                        disabled={isSubmitting}
                        className="bg-secondary hover:bg-opacity-80 text-white font-semibold py-2 px-6 rounded-lg transition disabled:opacity-50 flex items-center gap-2"
                    >
                        {isSubmitting && <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>}
                        {isSubmitting ? 'Launching...' : 'Launch Token'}
                    </button>
                )}
            </div>
        </div>
    );
};

export default CreateTokenPage;
