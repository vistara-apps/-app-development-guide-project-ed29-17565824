export interface User {
  userId: string;
  email: string;
  companyName: string;
  subscriptionTier: 'Basic' | 'Pro' | 'Premium';
  paymentInfo?: string;
}

export interface Influencer {
  influencerId: string;
  name: string;
  socialHandle: string;
  niche: string;
  audienceSize: number;
  engagementRate: number;
  authenticityScore: number;
  pastCampaigns: number;
  avatar?: string;
  bio?: string;
  platform: 'instagram' | 'tiktok' | 'youtube' | 'twitter';
}

export interface Campaign {
  campaignId: string;
  userId: string;
  title: string;
  brief: string;
  startDate: string;
  endDate: string;
  status: 'draft' | 'active' | 'completed' | 'paused';
  influencerIds: string[];
  performanceMetrics: {
    reach: number;
    engagement: number;
    conversions: number;
    roi: number;
  };
}

export interface SearchFilters {
  niche: string;
  minAudienceSize: number;
  maxAudienceSize: number;
  minEngagementRate: number;
  platform: string;
}
