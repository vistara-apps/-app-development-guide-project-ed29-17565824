import { Influencer, Campaign } from '../types';

export const mockInfluencers: Influencer[] = [
  {
    influencerId: '1',
    name: 'Sarah Chen',
    socialHandle: '@sarahfitness',
    niche: 'Fitness & Wellness',
    audienceSize: 15000,
    engagementRate: 4.2,
    authenticityScore: 9.1,
    pastCampaigns: 12,
    avatar: '👩‍💼',
    bio: 'Fitness coach helping busy professionals stay healthy',
    platform: 'instagram'
  },
  {
    influencerId: '2',
    name: 'Mike Rodriguez',
    socialHandle: '@techreview_mike',
    niche: 'Technology',
    audienceSize: 8500,
    engagementRate: 5.8,
    authenticityScore: 8.7,
    pastCampaigns: 8,
    avatar: '👨‍💻',
    bio: 'Tech reviewer focusing on productivity tools',
    platform: 'youtube'
  },
  {
    influencerId: '3',
    name: 'Emma Thompson',
    socialHandle: '@sustainable_emma',
    niche: 'Sustainability',
    audienceSize: 22000,
    engagementRate: 6.1,
    authenticityScore: 9.3,
    pastCampaigns: 15,
    avatar: '🌱',
    bio: 'Sustainable living advocate and zero-waste expert',
    platform: 'tiktok'
  },
  {
    influencerId: '4',
    name: 'David Kim',
    socialHandle: '@foodie_david',
    niche: 'Food & Cooking',
    audienceSize: 18500,
    engagementRate: 4.9,
    authenticityScore: 8.9,
    pastCampaigns: 20,
    avatar: '👨‍🍳',
    bio: 'Home chef sharing quick & healthy recipes',
    platform: 'instagram'
  },
  {
    influencerId: '5',
    name: 'Jessica Park',
    socialHandle: '@travel_jess',
    niche: 'Travel',
    audienceSize: 31000,
    engagementRate: 3.7,
    authenticityScore: 8.5,
    pastCampaigns: 25,
    avatar: '✈️',
    bio: 'Digital nomad sharing budget travel tips',
    platform: 'instagram'
  }
];

export const mockCampaigns: Campaign[] = [
  {
    campaignId: '1',
    userId: 'user1',
    title: 'Summer Fitness Challenge',
    brief: 'Promote our new fitness app with workout challenges',
    startDate: '2024-01-15',
    endDate: '2024-02-15',
    status: 'active',
    influencerIds: ['1', '3'],
    performanceMetrics: {
      reach: 45000,
      engagement: 2250,
      conversions: 125,
      roi: 3.2
    }
  },
  {
    campaignId: '2',
    userId: 'user1',
    title: 'Tech Product Launch',
    brief: 'Launch campaign for new productivity software',
    startDate: '2024-01-01',
    endDate: '2024-01-31',
    status: 'completed',
    influencerIds: ['2'],
    performanceMetrics: {
      reach: 12000,
      engagement: 850,
      conversions: 68,
      roi: 4.1
    }
  }
];
