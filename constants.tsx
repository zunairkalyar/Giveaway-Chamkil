
import React from 'react';
import { TrendingUp, Gift, Archive } from 'lucide-react';

export const APP_CONFIG = {
  COUPON_VALUE: "15% OFF",
  COUPON_CODE: "GIVEAWAY",
  PKT_OFFSET: 5, // UTC +5
};

export const SKINCARE_PRODUCTS = [
  "Anti-Acne Face Serum",
  "Daily Aura Glow Alpha Arbutin Face Serum",
  "SPF 60 PA+++ Sunscreen Moisturizer",
  "ChamKili Daily Glow Facial Cleanser",
  "Overnight Brightening Miracle Cream for Dark Spots"
];

export const GLOBAL_SETTINGS = {
  // CORE THEME
  brandColor: "#5A1A2A",
  accentColor: "#8E2D40",
  goldColor: "#B8905A",
  bgColor: "#FDF9F6",
  secondaryBg: "#F5EFEC",
  textColor: "#5A1A2A",
  secondaryText: "#6B5B5B",
  borderColor: "#E7DED9",
  
  // LOGIC SETTINGS
  minParticipantsForFanFavorite: 1000,
  votingCooldownHours: 24,
  referralVoteWeight: 2,
  requireInstagram: true,
  enableVoting: true,
  
  // SETTINGS
  themeMode: 'Light',
  enableSocialSharingBonus: true,
  referralLinkPrefix: 'glow',
  allowedEmailDomains: ['all'],
  blacklistedHandles: ['admin', 'test', 'spam'],
  celebrationSoundEffect: 'Sparkle_Pop',
  winnerAnnouncementDelay: 5000,
  enableEntryConfirmationEmail: false,
  maintenanceMode: false,
  debugMode: false,
  maxEntriesPerIP: 3,
  showConfettiOnWin: true,
  currencySymbol: "Rs.",
  dataPrivacyLevel: 'GDPR_Compliant',
  participationLimit: "Weekly",
};

export const NAVIGATION_ITEMS = [
  { id: 'giveaway', label: 'Draw', icon: <Gift className="w-4 h-4" /> },
  { id: 'leaderboard', label: 'Leaderboard', icon: <TrendingUp className="w-4 h-4" /> },
  { id: 'archive', label: 'Winners', icon: <Archive className="w-4 h-4" /> },
];

export const MOCK_PARTICIPANTS: any[] = [
  { id: '1', name: 'Zain Ahmed', instagram: '@zain_ahmed', votes: 154, referrals: 12, streak: 3, entryDate: '2024-05-15', badge: 'Top 10' },
  { id: '2', name: 'Sara Khan', instagram: '@sara_k', votes: 210, referrals: 25, streak: 5, entryDate: '2024-05-16', badge: 'Fan Favorite' },
  { id: '3', name: 'Bilal Malik', instagram: '@bilal_m', votes: 98, referrals: 5, streak: 1, entryDate: '2024-05-17', badge: 'Loyal Member' },
  { id: '4', name: 'Ayesha Omer', instagram: '@ayesha_o', votes: 320, referrals: 40, streak: 8, entryDate: '2024-05-14', badge: 'Top 10' },
  { id: '5', name: 'Hamza Ali', instagram: '@hamza_ali', votes: 45, referrals: 2, streak: 2, entryDate: '2024-05-18' },
];

export const MOCK_LAST_WINNER = {
  id: 'winner_0',
  name: 'Mariam Noor',
  instagram: '@mariam_n',
  votes: 412,
  referrals: 55,
  streak: 12,
  entryDate: '2024-05-08',
  badge: 'Fan Favorite'
};

export const MOCK_PREVIOUS_WINNERS = [
  { week: 'Week 42', name: 'Ahmad Raza', instagram: '@ahmad_r', prize: 'Face Glow Kit' },
  { week: 'Week 41', name: 'Fatima Z.', instagram: '@fatima_z', prize: 'Cleanser Pack' },
  { week: 'Week 40', name: 'Usman Ali', instagram: '@usman_a', prize: 'Serum Trio' },
  { week: 'Week 39', name: 'Zoya Khan', instagram: '@zoya_k', prize: 'Aura Glow Bundle' },
];
