import type React from 'react';
import type { InkIconProps } from '@/components/icons/HandDrawnIcons';
import {
  InkCapsuleIcon,
  InkClockTimelineIcon,
  InkCloudRainIcon,
  InkCompassIcon,
  InkConstellationIcon,
  InkFeatherIcon,
  InkFlaskIcon,
  InkHomeIcon,
  InkJournalIcon,
  InkMicVoiceIcon,
  InkQuestionIcon,
  InkRecapCalendarIcon,
  InkReplayIcon,
  InkScaleIcon,
  InkShieldPrivacyIcon,
  InkSparkleIcon,
} from '@/components/icons/HandDrawnIcons';

export interface NavItem {
  label: string;
  to: string;
  icon: React.ComponentType<InkIconProps>;
  end?: boolean;
}

export interface NavGroup {
  section: string;
  items: NavItem[];
}

export const APP_NAV_GROUPS: NavGroup[] = [
  {
    section: 'Overview',
    items: [{ label: 'Dashboard', to: '/app', icon: InkHomeIcon, end: true }],
  },
  {
    section: 'Explore',
    items: [
      { label: 'Personal State Explorer', to: '/app/explore/states', icon: InkCompassIcon },
      { label: 'Emotional Weather', to: '/app/explore/weather', icon: InkCloudRainIcon },
    ],
  },
  {
    section: 'Reflect',
    items: [
      { label: 'Free Reflection Journal', to: '/app/reflect/journal', icon: InkJournalIcon },
      { label: 'Uncertainty Space', to: '/app/reflect/uncertainty', icon: InkQuestionIcon },
      { label: 'Reflection Voice Notes', to: '/app/reflect/voice-notes', icon: InkMicVoiceIcon },
    ],
  },
  {
    section: 'Discover',
    items: [
      { label: 'Context Constellation', to: '/app/discover/constellation', icon: InkConstellationIcon },
      { label: 'Personal Pattern Journal', to: '/app/discover/patterns', icon: InkFeatherIcon },
      { label: 'Personal Change Timeline', to: '/app/discover/timeline', icon: InkClockTimelineIcon },
    ],
  },
  {
    section: 'Experiment',
    items: [
      { label: 'Expectations vs Reality', to: '/app/experiment/expectations', icon: InkScaleIcon },
      { label: 'Tiny Change Experiment', to: '/app/experiment/tiny-changes', icon: InkFlaskIcon },
    ],
  },
  {
    section: 'Revisit',
    items: [
      { label: 'Emotional Time Capsule', to: '/app/revisit/capsule', icon: InkCapsuleIcon },
      { label: 'Reflection Replay', to: '/app/revisit/replay', icon: InkReplayIcon },
      { label: 'Weekly, Monthly & Yearly Recaps', to: '/app/revisit/recaps', icon: InkRecapCalendarIcon },
    ],
  },
  {
    section: 'My Space',
    items: [{ label: 'My Space & Privacy', to: '/app/privacy', icon: InkShieldPrivacyIcon }],
  },
];

export const CORE_CAPABILITIES = [
  {
    title: 'Explore',
    subtitle: 'Personal State Explorer & Emotional Weather',
    description: 'Name what is present in your own words and textures—without numeric mood scores or clinical labels.',
    icon: InkCompassIcon,
  },
  {
    title: 'Reflect',
    subtitle: 'Journal, Uncertainty Space & Voice Notes',
    description: 'Write freely, sit comfortably with unresolved questions, or capture quiet spoken thoughts.',
    icon: InkJournalIcon,
  },
  {
    title: 'Discover',
    subtitle: 'Constellation, Pattern Journal & Timeline',
    description: 'Notice which places, rhythms, and moments appear together, authored entirely by your own judgment.',
    icon: InkConstellationIcon,
  },
  {
    title: 'Experiment',
    subtitle: 'Expectations vs Reality & Tiny Changes',
    description: 'Compare what you anticipated against what actually unfolded, and test gentle, skip-friendly shifts.',
    icon: InkFlaskIcon,
  },
  {
    title: 'Revisit',
    subtitle: 'Time Capsules, Replay & Personal Recaps',
    description: 'Leave notes for your future self and walk calmly back through how your perspective evolved.',
    icon: InkCapsuleIcon,
  },
  {
    title: 'Your Control',
    subtitle: 'Private Space & Optional AI Boundary',
    description: 'Skip any prompt, export or clear your entries anytime, and keep optional AI strictly separate from facts.',
    icon: InkSparkleIcon,
  },
];
