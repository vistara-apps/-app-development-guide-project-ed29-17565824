"use client";

import { Campaign } from '../types';
import { Calendar, TrendingUp, Users, DollarSign } from 'lucide-react';

interface CampaignListProps {
  campaigns: Campaign[];
  onCampaignSelect?: (campaign: Campaign) => void;
}

export default function CampaignList({ campaigns, onCampaignSelect }: CampaignListProps) {
  const getStatusColor = (status: Campaign['status']) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  if (campaigns.length === 0) {
    return (
      <div className="card text-center animate-slide-up">
        <div className="py-8">
          <TrendingUp size={48} className="mx-auto text-text-secondary mb-4" />
          <h3 className="heading-text mb-2">No campaigns yet</h3>
          <p className="text-text-secondary">Create your first campaign to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {campaigns.map((campaign) => (
        <div 
          key={campaign.campaignId}
          className="card cursor-pointer hover:shadow-lg transition-shadow duration-200 animate-slide-up"
          onClick={() => onCampaignSelect?.(campaign)}
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="heading-text">{campaign.title}</h3>
              <p className="text-text-secondary text-sm line-clamp-2">{campaign.brief}</p>
            </div>
            <span className={`px-2 py-1 text-xs rounded-md ${getStatusColor(campaign.status)}`}>
              {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
            </span>
          </div>

          <div className="flex items-center space-x-4 text-sm text-text-secondary mb-4">
            <span className="flex items-center space-x-1">
              <Calendar size={14} />
              <span>{formatDate(campaign.startDate)} - {formatDate(campaign.endDate)}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Users size={14} />
              <span>{campaign.influencerIds.length} influencers</span>
            </span>
          </div>

          {campaign.performanceMetrics && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-100">
              <div className="text-center">
                <div className="text-sm text-text-secondary">Reach</div>
                <div className="font-semibold">{formatNumber(campaign.performanceMetrics.reach)}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-text-secondary">Engagement</div>
                <div className="font-semibold">{formatNumber(campaign.performanceMetrics.engagement)}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-text-secondary">Conversions</div>
                <div className="font-semibold">{campaign.performanceMetrics.conversions}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-text-secondary">ROI</div>
                <div className="font-semibold text-green-600">{campaign.performanceMetrics.roi}x</div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
