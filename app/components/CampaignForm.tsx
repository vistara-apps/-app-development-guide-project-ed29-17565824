"use client";

import { useState } from 'react';
import { Calendar, Target, DollarSign } from 'lucide-react';

interface CampaignFormProps {
  variant?: 'create' | 'edit';
  onSubmit?: (data: any) => void;
  onCancel?: () => void;
}

export default function CampaignForm({ 
  variant = 'create', 
  onSubmit,
  onCancel 
}: CampaignFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    brief: '',
    startDate: '',
    endDate: '',
    budget: '',
    objectives: '',
    deliverables: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(formData);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="card animate-slide-up">
      <div className="mb-6">
        <h2 className="heading-text mb-2">
          {variant === 'create' ? 'Create New Campaign' : 'Edit Campaign'}
        </h2>
        <p className="text-text-secondary">Set up your influencer marketing campaign</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Campaign Title
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            className="input-field w-full"
            placeholder="Enter campaign title"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Campaign Brief
          </label>
          <textarea
            value={formData.brief}
            onChange={(e) => handleChange('brief', e.target.value)}
            className="input-field w-full h-24 resize-none"
            placeholder="Describe your campaign goals and requirements"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              <Calendar size={16} className="inline mr-1" />
              Start Date
            </label>
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => handleChange('startDate', e.target.value)}
              className="input-field w-full"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              <Calendar size={16} className="inline mr-1" />
              End Date
            </label>
            <input
              type="date"
              value={formData.endDate}
              onChange={(e) => handleChange('endDate', e.target.value)}
              className="input-field w-full"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            <DollarSign size={16} className="inline mr-1" />
            Budget
          </label>
          <input
            type="number"
            value={formData.budget}
            onChange={(e) => handleChange('budget', e.target.value)}
            className="input-field w-full"
            placeholder="Enter budget amount"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            <Target size={16} className="inline mr-1" />
            Campaign Objectives
          </label>
          <textarea
            value={formData.objectives}
            onChange={(e) => handleChange('objectives', e.target.value)}
            className="input-field w-full h-20 resize-none"
            placeholder="What do you want to achieve with this campaign?"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Deliverables
          </label>
          <textarea
            value={formData.deliverables}
            onChange={(e) => handleChange('deliverables', e.target.value)}
            className="input-field w-full h-20 resize-none"
            placeholder="Specify required content and deliverables"
          />
        </div>

        <div className="flex space-x-3 pt-4">
          <button type="submit" className="btn-primary flex-1">
            {variant === 'create' ? 'Create Campaign' : 'Update Campaign'}
          </button>
          {onCancel && (
            <button 
              type="button" 
              onClick={onCancel}
              className="btn-secondary"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
