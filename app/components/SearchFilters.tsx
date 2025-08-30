"use client";

import { useState } from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { SearchFilters as SearchFiltersType } from '../types';

interface SearchFiltersProps {
  onFiltersChange: (filters: SearchFiltersType) => void;
  onSearch: (query: string) => void;
}

export default function SearchFilters({ onFiltersChange, onSearch }: SearchFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<SearchFiltersType>({
    niche: '',
    minAudienceSize: 1000,
    maxAudienceSize: 100000,
    minEngagementRate: 1,
    platform: ''
  });

  const niches = [
    'Fitness & Wellness',
    'Technology',
    'Sustainability',
    'Food & Cooking',
    'Travel',
    'Fashion',
    'Beauty',
    'Gaming',
    'Business',
    'Lifestyle'
  ];

  const platforms = [
    'instagram',
    'tiktok',
    'youtube',
    'twitter'
  ];

  const handleFilterChange = (key: keyof SearchFiltersType, value: string | number) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <div className="card animate-slide-up">
      <form onSubmit={handleSearch} className="mb-4">
        <div className="flex space-x-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field w-full pl-10"
              placeholder="Search influencers by name, niche, or keywords..."
            />
          </div>
          <button type="submit" className="btn-primary">
            Search
          </button>
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={`btn-secondary ${showAdvanced ? 'bg-primary text-white' : ''}`}
          >
            <SlidersHorizontal size={16} />
          </button>
        </div>
      </form>

      {showAdvanced && (
        <div className="border-t border-gray-100 pt-4 animate-slide-up">
          <h4 className="font-medium mb-3 flex items-center">
            <Filter size={16} className="mr-2" />
            Advanced Filters
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Niche
              </label>
              <select
                value={filters.niche}
                onChange={(e) => handleFilterChange('niche', e.target.value)}
                className="input-field w-full"
              >
                <option value="">All Niches</option>
                {niches.map(niche => (
                  <option key={niche} value={niche}>{niche}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Platform
              </label>
              <select
                value={filters.platform}
                onChange={(e) => handleFilterChange('platform', e.target.value)}
                className="input-field w-full"
              >
                <option value="">All Platforms</option>
                {platforms.map(platform => (
                  <option key={platform} value={platform}>
                    {platform.charAt(0).toUpperCase() + platform.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Min Audience Size
              </label>
              <input
                type="number"
                value={filters.minAudienceSize}
                onChange={(e) => handleFilterChange('minAudienceSize', parseInt(e.target.value))}
                className="input-field w-full"
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Min Engagement Rate (%)
              </label>
              <input
                type="number"
                value={filters.minEngagementRate}
                onChange={(e) => handleFilterChange('minEngagementRate', parseFloat(e.target.value))}
                className="input-field w-full"
                min="0"
                max="100"
                step="0.1"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
