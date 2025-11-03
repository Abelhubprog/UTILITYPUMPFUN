import React from 'react';
import { Utility, UtilityType } from '../../types';
import CheckCircleIcon from '../icons/CheckCircleIcon';
import GitHubIcon from '../icons/GitHubIcon';
import GlobeIcon from '../icons/GlobeIcon';
import BotIcon from '../icons/BotIcon';
import GitHubStats from './GitHubStats';
import ShieldCheckIcon from '../icons/ShieldCheckIcon';
import LiveApiStatus from './LiveApiStatus';
import GitHubActivityFeed from './GitHubActivityFeed';

interface UtilityDisplayProps {
  utility: Utility;
  isCreator: boolean;
  onVerifyClick: () => void;
}

const getYoutubeEmbedUrl = (url: string): string | null => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    if (match && match[2].length === 11) {
        return `https://www.youtube.com/embed/${match[2]}`;
    }
    return null;
};

const UtilityDisplay: React.FC<UtilityDisplayProps> = ({ utility, isCreator, onVerifyClick }) => {
  const renderDetails = () => {
    switch (utility.type) {
      case UtilityType.AIAgent:
      case UtilityType.API:
        return (
          <div className="flex items-center space-x-2">
            <BotIcon className="w-5 h-5" />
            <a href={utility.details.apiEndpoint || utility.details.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline truncate">
              {utility.details.apiEndpoint || utility.details.url}
            </a>
          </div>
        );
      case UtilityType.GitHubRepo:
        return (
          <div className="space-y-3">
             <div className="flex items-center space-x-2">
                <GitHubIcon className="w-5 h-5" />
                <a href={utility.details.repo} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline truncate">
                  {utility.details.repo}
                </a>
              </div>
              <GitHubStats
                  stars={utility.details.stars}
                  forks={utility.details.forks}
                  openIssues={utility.details.openIssues}
              />
          </div>
        );
      case UtilityType.Content:
      case UtilityType.Brand:
        return (
          <div className="flex items-center space-x-2">
            <GlobeIcon className="w-5 h-5" />
            <a href={utility.details.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline truncate">
              {utility.details.url}
            </a>
          </div>
        );
      default:
        return null;
    }
  };

  const renderMedia = () => {
    const { media, url } = utility.details;

    if (media) {
      return (
        <div className="mt-4">
          {media.type === 'image' && <img src={media.dataUrl} alt={media.name} className="max-w-full rounded-lg border border-border" />}
          {media.type === 'video' && <video src={media.dataUrl} controls className="w-full rounded-lg border border-border" />}
          {media.type === 'audio' && <audio src={media.dataUrl} controls className="w-full" />}
        </div>
      );
    }
    
    if (url) {
        const embedUrl = getYoutubeEmbedUrl(url);
        if (embedUrl) {
            return (
                 <div className="mt-4 aspect-video">
                    <iframe 
                        className="w-full h-full rounded-lg border border-border"
                        src={embedUrl}
                        title="YouTube video player" 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen>
                    </iframe>
                </div>
            )
        }
    }

    return null;
  }

  const renderLiveStatus = () => {
    if (utility.apiHealthHistory) {
      return <LiveApiStatus healthChecks={utility.apiHealthHistory} />;
    }
    if (utility.githubActivityFeed) {
      return <GitHubActivityFeed events={utility.githubActivityFeed} />;
    }
    return null;
  }

  return (
    <div>
      <h3 className="text-xl font-bold mb-4">Token Utility</h3>
      <div className="bg-background p-4 rounded-lg border border-border space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-lg font-semibold">{utility.type}</p>
            <p className="text-text-secondary text-sm">{utility.description}</p>
          </div>
          {utility.verified ? (
            <div className="flex items-center space-x-2 text-secondary font-semibold text-sm flex-shrink-0 ml-4">
              <CheckCircleIcon className="w-5 h-5" />
              <span>Verified</span>
            </div>
          ) : isCreator && (
            <button 
              onClick={onVerifyClick}
              className="flex items-center space-x-2 bg-primary hover:bg-primary-hover text-white font-semibold text-sm py-2 px-3 rounded-lg transition duration-200"
            >
              <ShieldCheckIcon className="w-5 h-5" />
              <span>Verify Utility</span>
            </button>
          )}
        </div>
        <div className="text-sm text-text-secondary pt-2 border-t border-border">{renderDetails()}</div>
        {renderMedia()}
      </div>
      
      {renderLiveStatus()}

    </div>
  );
};

export default UtilityDisplay;
