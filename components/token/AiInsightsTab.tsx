import React, { useState } from 'react';
import { Token } from '../../types';
import { analyzeTokenStream } from '../../services/geminiService';
import SparklesIcon from '../icons/SparklesIcon';
import MarkdownRenderer from '../ui/MarkdownRenderer';

interface AiInsightsTabProps {
    token: Token;
}

const AiInsightsTab: React.FC<AiInsightsTabProps> = ({ token }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [analysis, setAnalysis] = useState('');
    const [hasGenerated, setHasGenerated] = useState(false);
    const [error, setError] = useState('');

    const handleGenerateAnalysis = async () => {
        setIsLoading(true);
        setHasGenerated(true);
        setAnalysis('');
        setError('');

        try {
            const stream = analyzeTokenStream(token);
            for await (const chunk of stream) {
                setAnalysis(prev => prev + chunk);
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
            setError(`Failed to generate analysis: ${errorMessage}`);
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            <h3 className="text-xl font-bold mb-4">Gemini AI Insights</h3>
            
            {!hasGenerated && (
                <div className="text-center py-12 flex flex-col items-center">
                     <p className="text-text-secondary mb-6 max-w-md">
                        Get an instant, AI-powered analysis of this token based on its current data. 
                        The report will cover a summary, potential strengths, and risks.
                    </p>
                    <button
                        onClick={handleGenerateAnalysis}
                        disabled={isLoading}
                        className="bg-primary hover:bg-primary-hover text-white font-semibold py-3 px-6 rounded-lg transition disabled:opacity-50 flex items-center gap-2 text-lg"
                    >
                        <SparklesIcon className="w-6 h-6" />
                        <span>Analyze with Gemini</span>
                    </button>
                </div>
            )}

            {hasGenerated && (
                <div className="bg-background p-4 sm:p-6 rounded-lg border border-border min-h-[300px]">
                    {isLoading && !analysis && (
                        <div className="flex items-center justify-center h-full">
                            <div className="flex flex-col items-center gap-2 text-text-secondary">
                                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                                <span>Analyzing token data...</span>
                            </div>
                        </div>
                    )}

                    {error && <p className="text-red-400">{error}</p>}
                    
                    {analysis && (
                        <div className="prose prose-invert prose-sm sm:prose-base max-w-none">
                           <MarkdownRenderer content={analysis} />
                           {isLoading && <span className="inline-block w-2 h-5 bg-primary animate-blinking-cursor -mb-1 ml-1"></span>}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AiInsightsTab;
