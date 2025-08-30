"use client";

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
  usePrimaryButton,
  useNotification
} from "@coinbase/onchainkit/minikit";
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from "@coinbase/onchainkit/identity";
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";
import { useEffect, useState, useCallback } from "react";
import AppShell from "./components/AppShell";
import InfluencerCard from "./components/InfluencerCard";
import CampaignForm from "./components/CampaignForm";
import AnalyticsChart from "./components/AnalyticsChart";
import SearchFilters from "./components/SearchFilters";
import CampaignList from "./components/CampaignList";
import { mockInfluencers, mockCampaigns } from "./data/mockData";
import { Influencer, Campaign, SearchFilters as SearchFiltersType } from "./types";
import { Plus, Sparkles } from "lucide-react";

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  const [activeTab, setActiveTab] = useState("discover");
  const [selectedInfluencer, setSelectedInfluencer] = useState<Influencer | null>(null);
  const [filteredInfluencers, setFilteredInfluencers] = useState(mockInfluencers);
  const [campaigns, setCampaigns] = useState(mockCampaigns);
  const [showCampaignForm, setShowCampaignForm] = useState(false);

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();
  const sendNotification = useNotification();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = useCallback(async () => {
    const frameAdded = await addFrame();
    setFrameAdded(Boolean(frameAdded));
    if (frameAdded) {
      console.log('Frame added:', frameAdded.url, frameAdded.token);
    }
  }, [addFrame]);

  // Primary button logic based on active tab
  usePrimaryButton(
    {
      text: activeTab === 'discover' ? 'Search Influencers' : 
            activeTab === 'campaigns' ? 'View Analytics' :
            activeTab === 'create' ? 'Create Campaign' : 'View Profile'
    },
    () => {
      if (activeTab === 'discover') {
        // Refresh search
        setFilteredInfluencers(mockInfluencers);
      } else if (activeTab === 'campaigns') {
        // Show analytics view
        console.log('Show analytics');
      } else if (activeTab === 'create') {
        setShowCampaignForm(true);
      }
    }
  );

  const handleFiltersChange = (filters: SearchFiltersType) => {
    let filtered = mockInfluencers;

    if (filters.niche) {
      filtered = filtered.filter(inf => inf.niche === filters.niche);
    }
    if (filters.platform) {
      filtered = filtered.filter(inf => inf.platform === filters.platform);
    }
    filtered = filtered.filter(inf => 
      inf.audienceSize >= filters.minAudienceSize &&
      inf.audienceSize <= filters.maxAudienceSize &&
      inf.engagementRate >= filters.minEngagementRate
    );

    setFilteredInfluencers(filtered);
  };

  const handleSearch = (query: string) => {
    if (!query.trim()) {
      setFilteredInfluencers(mockInfluencers);
      return;
    }

    const filtered = mockInfluencers.filter(inf =>
      inf.name.toLowerCase().includes(query.toLowerCase()) ||
      inf.niche.toLowerCase().includes(query.toLowerCase()) ||
      inf.socialHandle.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredInfluencers(filtered);
  };

  const handleCampaignSubmit = (campaignData: any) => {
    const newCampaign: Campaign = {
      campaignId: `campaign-${Date.now()}`,
      userId: 'current-user',
      title: campaignData.title,
      brief: campaignData.brief,
      startDate: campaignData.startDate,
      endDate: campaignData.endDate,
      status: 'draft',
      influencerIds: [],
      performanceMetrics: {
        reach: 0,
        engagement: 0,
        conversions: 0,
        roi: 0
      }
    };

    setCampaigns(prev => [newCampaign, ...prev]);
    setShowCampaignForm(false);
    setActiveTab('campaigns');

    // Send notification
    sendNotification({
      title: 'Campaign Created! 🎉',
      body: `Your campaign "${campaignData.title}" has been created successfully.`
    });
  };

  const analyticsData = [
    { name: 'Jan', reach: 4000, engagement: 240, conversions: 12 },
    { name: 'Feb', reach: 3000, engagement: 139, conversions: 8 },
    { name: 'Mar', reach: 2000, engagement: 980, conversions: 22 },
    { name: 'Apr', reach: 2780, engagement: 390, conversions: 18 },
    { name: 'May', reach: 1890, engagement: 480, conversions: 15 },
    { name: 'Jun', reach: 2390, engagement: 380, conversions: 20 },
  ];

  const saveFrameButton = context && !context.client.added ? (
    <button
      onClick={handleAddFrame}
      className="btn-secondary text-sm"
    >
      <Plus size={16} className="mr-1" />
      Save Frame
    </button>
  ) : frameAdded ? (
    <div className="flex items-center space-x-1 text-sm font-medium text-green-600">
      <span>✓ Saved</span>
    </div>
  ) : null;

  const renderContent = () => {
    if (activeTab === 'discover') {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="display-text">Discover Influencers</h2>
              <p className="text-text-secondary">Find verified micro-influencers for your campaigns</p>
            </div>
            {saveFrameButton}
          </div>

          <SearchFilters 
            onFiltersChange={handleFiltersChange}
            onSearch={handleSearch}
          />

          {selectedInfluencer ? (
            <div className="space-y-4">
              <button 
                onClick={() => setSelectedInfluencer(null)}
                className="btn-secondary"
              >
                ← Back to Search
              </button>
              <InfluencerCard 
                influencer={selectedInfluencer} 
                variant="detail"
                onSelect={() => {}}
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredInfluencers.map((influencer) => (
                <InfluencerCard
                  key={influencer.influencerId}
                  influencer={influencer}
                  variant="preview"
                  onSelect={setSelectedInfluencer}
                />
              ))}
            </div>
          )}
        </div>
      );
    }

    if (activeTab === 'campaigns') {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="display-text">Your Campaigns</h2>
              <p className="text-text-secondary">Manage and track your influencer campaigns</p>
            </div>
            <button 
              onClick={() => setActiveTab('create')}
              className="btn-primary"
            >
              <Plus size={16} className="mr-1" />
              New Campaign
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <AnalyticsChart 
              variant="line"
              data={analyticsData}
              title="Campaign Reach"
              dataKey="reach"
              color="#3b82f6"
            />
            <AnalyticsChart 
              variant="bar"
              data={analyticsData}
              title="Engagement"
              dataKey="engagement"
              color="#10b981"
            />
            <AnalyticsChart 
              variant="line"
              data={analyticsData}
              title="Conversions"
              dataKey="conversions"
              color="#f59e0b"
            />
          </div>

          <CampaignList 
            campaigns={campaigns}
            onCampaignSelect={(campaign) => console.log('Selected campaign:', campaign)}
          />
        </div>
      );
    }

    if (activeTab === 'create') {
      return (
        <div className="space-y-6">
          <div>
            <h2 className="display-text">Create Campaign</h2>
            <p className="text-text-secondary">Set up a new influencer marketing campaign</p>
          </div>

          {showCampaignForm ? (
            <CampaignForm 
              variant="create"
              onSubmit={handleCampaignSubmit}
              onCancel={() => setShowCampaignForm(false)}
            />
          ) : (
            <div className="card text-center animate-slide-up">
              <div className="py-8">
                <Sparkles size={48} className="mx-auto text-accent mb-4" />
                <h3 className="heading-text mb-2">Ready to create a campaign?</h3>
                <p className="text-text-secondary mb-6">
                  Launch your next influencer marketing campaign in minutes
                </p>
                <button 
                  onClick={() => setShowCampaignForm(true)}
                  className="btn-primary"
                >
                  Start Campaign
                </button>
              </div>
            </div>
          )}
        </div>
      );
    }

    if (activeTab === 'profile') {
      return (
        <div className="space-y-6">
          <div>
            <h2 className="display-text">Profile</h2>
            <p className="text-text-secondary">Manage your account and subscription</p>
          </div>

          <div className="card animate-slide-up">
            <div className="mb-6">
              <h3 className="heading-text mb-4">Wallet Connection</h3>
              <Wallet className="w-full">
                <ConnectWallet>
                  <Name className="text-inherit" />
                </ConnectWallet>
                <WalletDropdown>
                  <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                    <Avatar />
                    <Name />
                    <Address />
                    <EthBalance />
                  </Identity>
                  <WalletDropdownDisconnect />
                </WalletDropdown>
              </Wallet>
            </div>

            <div className="border-t border-gray-100 pt-6">
              <h3 className="heading-text mb-4">Subscription</h3>
              <div className="bg-bg p-4 rounded-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Current Plan</span>
                  <span className="px-2 py-1 bg-primary/20 text-primary text-sm rounded-md">Pro</span>
                </div>
                <p className="text-text-secondary text-sm">
                  $79/month • Unlimited searches • Advanced analytics
                </p>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-6">
              <button 
                onClick={() => openUrl("https://base.org/builders/minikit")}
                className="btn-secondary w-full"
              >
                Learn more about Base MiniKit
              </button>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </AppShell>
  );
}
