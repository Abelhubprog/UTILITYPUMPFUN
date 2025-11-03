import React from 'react';
import { AreaChart, Area, ResponsiveContainer, YAxis } from 'recharts';
import { ApiHealthCheck, ApiStatus } from '../../types';

interface LiveApiStatusProps {
    healthChecks: ApiHealthCheck[];
}

const statusStyles: { [key in ApiStatus]: { badge: string, dot: string, text: string } } = {
    [ApiStatus.Operational]: {
        badge: 'bg-green-500/20 text-green-300',
        dot: 'bg-green-500',
        text: 'text-green-300',
    },
    [ApiStatus.Degraded]: {
        badge: 'bg-yellow-500/20 text-yellow-300',
        dot: 'bg-yellow-500',
        text: 'text-yellow-300',
    },
    [ApiStatus.Offline]: {
        badge: 'bg-red-500/20 text-red-300',
        dot: 'bg-red-500',
        text: 'text-red-300',
    },
};

const LiveApiStatus: React.FC<LiveApiStatusProps> = ({ healthChecks }) => {
    if (!healthChecks || healthChecks.length === 0) {
        return null;
    }
    
    const latestCheck = healthChecks[0];
    const styles = statusStyles[latestCheck.status];
    const gradientId = `colorStatus-${latestCheck.status}`;

    return (
        <div className="mt-6">
            <h4 className="text-lg font-bold mb-3">Live Status</h4>
            <div className="bg-background p-4 rounded-lg border border-border">
                <div className="flex justify-between items-center mb-4">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 text-sm font-semibold rounded-full ${styles.badge}`}>
                        <span className={`w-2 h-2 rounded-full ${styles.dot}`}></span>
                        {latestCheck.status}
                    </div>
                    <div className="text-xs text-text-secondary">
                        Last check: {new Date(latestCheck.timestamp).toLocaleTimeString()}
                    </div>
                </div>

                <div className="h-24">
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={healthChecks.slice().reverse()} margin={{ top: 5, right: 0, left: 0, bottom: 5 }}>
                             <defs>
                                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={latestCheck.status === ApiStatus.Operational ? '#10B981' : (latestCheck.status === ApiStatus.Degraded ? '#F59E0B' : '#EF4444')} stopOpacity={0.4}/>
                                    <stop offset="95%" stopColor={latestCheck.status === ApiStatus.Operational ? '#10B981' : (latestCheck.status === ApiStatus.Degraded ? '#F59E0B' : '#EF4444')} stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <YAxis domain={['dataMin', 'auto']} hide={true} />
                            <Area 
                                type="monotone" 
                                dataKey="responseTime" 
                                stroke={latestCheck.status === ApiStatus.Operational ? '#10B981' : (latestCheck.status === ApiStatus.Degraded ? '#F59E0B' : '#EF4444')}
                                strokeWidth={2}
                                fill={`url(#${gradientId})`} 
                                isAnimationActive={false}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
                 <p className="text-xs text-text-secondary text-center mt-1">
                    Response Time (ms) - Current: <span className={`font-bold ${styles.text}`}>{latestCheck.responseTime.toFixed(0)}ms</span>
                </p>
            </div>
        </div>
    );
};

export default LiveApiStatus;