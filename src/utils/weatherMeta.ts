import type { WeatherKind } from '@/types/echo';

export interface WeatherOption {
  kind: WeatherKind;
  label: string;
  description: string;
  accentVar: string;
}

export const WEATHER_OPTIONS: WeatherOption[] = [
  {
    kind: 'clear-sky',
    label: 'Clear Sky',
    description: 'Open horizon, easy breathing room',
    accentVar: 'var(--echo-accent-5)',
  },
  {
    kind: 'soft-mist',
    label: 'Soft Mist',
    description: 'Things are gentle and still taking shape',
    accentVar: 'var(--echo-accent-1)',
  },
  {
    kind: 'passing-clouds',
    label: 'Passing Clouds',
    description: 'Moments shifting in and out',
    accentVar: 'var(--echo-accent-4)',
  },
  {
    kind: 'steady-rain',
    label: 'Steady Rain',
    description: 'Quietly inward, asking for slower pacing',
    accentVar: 'var(--echo-accent-3)',
  },
  {
    kind: 'quiet-dusk',
    label: 'Quiet Dusk',
    description: 'Winding down after carrying a lot',
    accentVar: 'var(--echo-accent-2)',
  },
  {
    kind: 'shifting-breeze',
    label: 'Shifting Breeze',
    description: 'Changeable, restless, or curious',
    accentVar: 'var(--echo-accent-4)',
  },
  {
    kind: 'still-water',
    label: 'Still Water',
    description: 'Even, unhurried, settled',
    accentVar: 'var(--echo-accent-5)',
  },
];

export function getWeatherMeta(kind: WeatherKind): WeatherOption {
  return WEATHER_OPTIONS.find((w) => w.kind === kind) ?? WEATHER_OPTIONS[1];
}
