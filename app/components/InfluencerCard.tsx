"use client";

import { Influencer } from '../types';
import { Heart, Eye, TrendingUp, CheckCircle } from 'lucide-react';

interface InfluencerCardProps {
  influencer: Influencer;
  variant?: 'preview' | 'detail';
  onSelect?: (influencer: Influencer) => void;
}

export default function InfluencerCard({ 
  influencer, 
  variant = 'preview',
  onSelect 
}: InfluencerCardProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const getAuthenticityColor = (score: number) => {
    if (score >= 9) return 'text-green-600';
    if (score >= 7) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (variant === 'detail') {
    return (
      <div className="card animate-slide-up">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">{influencer.avatar}</div>
            <div>
              <h3 className="heading-text">{influencer.name}</h3>
              <p className="text-text-secondary">{influencer.socialHandle}</p>
              <span className="inline-block px-2 py-1 bg-accent/20 text-accent text-xs rounded-md mt-1">
                {influencer.niche}
              </span>
            </div>
          </div>
          <div className={`flex items-center space-x-1 ${getAuthenticityColor(influencer.authenticityScore)}`}>
            <CheckCircle size={16} />
            <span className="text-sm font-medium">{influencer.authenticityScore}/10</span>
          </div>
        </div>

        <p className="body-text text-text-secondary mb-4">{influencer.bio}</p>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="text-center p-3 bg-bg rounded-md">
            <div className="flex items-center justify-center space-x-1 text-text-secondary mb-1">
              <Eye size={14} />
              <span className="text-xs">Audience</span>
            </div>
            <div className="font-semibold">{formatNumber(influencer.audienceSize)}</div>
          </div>
          
          <div className="text-center p-3 bg-bg rounded-md">
            <div className="flex items-center justify-center space-x-1 text-text-secondary mb-1">
              <Heart size={14} />
              <span className="text-xs">Engagement</span>
            </div>
            <div className="font-semibold">{influencer.engagementRate}%</div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-text-secondary">
            {influencer.pastCampaigns} past campaigns
          </span>
          <button 
            onClick={() => onSelect?.(influencer)}
            className="btn-primary"
          >
            Add to Campaign
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="card cursor-pointer hover:shadow-lg transition-shadow duration-200 animate-slide-up"
      onClick={() => onSelect?.(influencer)}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="text-xl">{influencer.avatar}</div>
          <div>
            <h4 className="font-semibold">{influencer.name}</h4>
            <p className="text-sm text-text-secondary">{influencer.socialHandle}</p>
          </div>
        </div>
        <span className="inline-block px-2 py-1 bg-accent/20 text-accent text-xs rounded-md">
          {influencer.platform}
        </span>
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1">
            <Eye size={12} />
            <span>{formatNumber(influencer.audienceSize)}</span>
          </span>
          <span className="flex items-center space-x-1">
            <TrendingUp size={12} />
            <span>{influencer.engagementRate}%</span>
          </span>
        </div>
        <div className={`flex items-center space-x-1 ${getAuthenticityColor(influencer.authenticityScore)}`}>
          <CheckCircle size={12} />
          <span>{influencer.authenticityScore}</span>
        </div>
      </div>
    </div>
  );
}
