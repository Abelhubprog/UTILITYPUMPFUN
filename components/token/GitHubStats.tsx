import React from 'react';
import StarIcon from '../icons/StarIcon';
import GitForkIcon from '../icons/GitForkIcon';
import InfoIcon from '../icons/InfoIcon';

interface GitHubStatsProps {
    stars?: number;
    forks?: number;
    openIssues?: number;
}

const GitHubStats: React.FC<GitHubStatsProps> = ({ stars = 0, forks = 0, openIssues = 0 }) => {
    return (
        <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1" title={`${stars} stars`}>
                <StarIcon className="w-4 h-4 text-yellow-400" />
                <span className="font-medium">{stars.toLocaleString()}</span>
            </div>
             <div className="flex items-center space-x-1" title={`${forks} forks`}>
                <GitForkIcon className="w-4 h-4" />
                <span className="font-medium">{forks.toLocaleString()}</span>
            </div>
             <div className="flex items-center space-x-1" title={`${openIssues} open issues`}>
                <InfoIcon className="w-4 h-4 text-orange-400" />
                <span className="font-medium">{openIssues.toLocaleString()}</span>
            </div>
        </div>
    );
};

export default GitHubStats;