import React from 'react';

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  BASICS = 'BASICS',
  AGENTS_VS_WORKFLOWS = 'AGENTS_VS_WORKFLOWS',
  N8N_BUILDER = 'N8N_BUILDER',
  JOB_AUTOMATION = 'JOB_AUTOMATION',
  BEST_PRACTICES = 'BEST_PRACTICES'
}

export interface NavItem {
  id: ViewState;
  label: string;
  icon: React.ReactNode;
  description: string;
}

export interface JobProfile {
  role: string;
  company: string;
  skills: string;
  experience: string;
}

export interface GeneratedContent {
  coverLetter?: string;
  videoScript?: string;
  resumeSummary?: string;
}