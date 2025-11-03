import React from 'react';
import { GitHubEvent } from '../../types';
import CommitIcon from '../icons/CommitIcon';
import IssueOpenedIcon from '../icons/IssueOpenedIcon';
import PrMergedIcon from '../icons/PrMergedIcon';

interface GitHubActivityFeedProps {
    events: GitHubEvent[];
}

const eventIcons: { [key in GitHubEvent['type']]: React.ReactNode } = {
    commit: <CommitIcon className="w-5 h-5 text-blue-400" />,
    issue: <IssueOpenedIcon className="w-5 h-5 text-green-400" />,
    pr_opened: <PrMergedIcon className="w-5 h-5 text-purple-400" />,
    pr_merged: <PrMergedIcon className="w-5 h-5 text-purple-400" />,
};

const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    if (seconds < 10) return "just now";
    return Math.floor(seconds) + " seconds ago";
};


const GitHubActivityFeed: React.FC<GitHubActivityFeedProps> = ({ events }) => {
    if (!events || events.length === 0) {
        return null;
    }

    return (
        <div className="mt-6">
            <h4 className="text-lg font-bold mb-3">Live Activity Feed</h4>
            <div className="bg-background p-4 rounded-lg border border-border">
                <ul className="space-y-4">
                    {events.map(event => (
                        <li key={event.id} className="flex items-start gap-3 animate-slide-in-down">
                            <div className="flex-shrink-0 mt-1">{eventIcons[event.type]}</div>
                            <div className="flex-1">
                                <p className="text-sm">
                                    <span className="font-semibold text-text-primary">{event.author}</span>
                                    <span className="text-text-secondary"> — {event.message}</span>
                                </p>
                                <p className="text-xs text-text-secondary">{formatTimeAgo(new Date(event.timestamp))}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default GitHubActivityFeed;