export interface InkIconProps {
  className?: string;
}

/**
 * Hand-drawn ink & sketch SVG icon set inspired by expressive organic doodle linework.
 * Replaces generic geometric icon sets across ECHO.
 */

export function InkHeartFilled({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M14.2 23.4C9.1 19.6 4.4 15.2 4.6 10.1C4.8 6.9 7.6 4.9 10.6 5.5C12.3 5.8 13.5 7.1 14.1 8.4C14.8 6.9 16.4 5.3 18.6 5.4C21.7 5.5 23.8 8.2 23.4 11.4C22.8 16.2 18.1 20.1 14.2 23.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function InkHeartLoop({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M14.1 22.8C9.2 19.2 5.2 15.1 5.4 10.4C5.5 7.2 8.2 5.4 10.8 6.1C12.5 6.5 13.7 8.1 13.9 9.7C14.1 10.9 12.9 11.3 12.5 10.1C12.1 8.6 14.5 5.4 18.3 5.8C21.2 6.1 22.9 8.7 22.4 11.8C21.7 16.1 17.5 19.7 13.8 22.9"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InkHomeIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M4.5 13.4C7.9 10.3 11.2 7.2 14.2 4.8C17.4 7.3 20.7 10.2 23.6 13.1"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M7.4 11.8C7.1 15.8 7.2 19.4 7.5 22.3C10.5 22.6 17.4 22.5 20.6 22.1C20.9 18.7 20.8 15.2 20.5 11.6"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.3 22.1C12.2 19.1 12.4 16.8 14.1 16.7C15.8 16.6 15.9 19.1 15.8 22.1"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function InkCompassIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M14.2 4.3C19.8 4.1 23.9 8.4 23.7 14.1C23.5 19.6 19.2 23.6 13.7 23.5C8.3 23.4 4.2 19.2 4.4 13.6C4.6 8.2 9.1 4.4 14.6 4.4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M16.9 10.8L11.5 12.6L10.3 17.6L15.6 15.8L16.9 10.8Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="14" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function InkCloudRainIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M8.1 16.6C5.6 16.5 4.2 14.8 4.4 12.6C4.6 10.7 6.3 9.4 8.2 9.6C8.9 7.1 11.4 5.6 14.2 6C16.7 6.3 18.6 8.1 19 10.3C21.4 10.3 23.3 11.8 23.2 13.9C23.1 15.8 21.4 16.8 19.1 16.8C15.5 16.8 11.6 16.7 8.1 16.6Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9.6 19.6L8.5 22.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M14.1 19.8L13.1 23" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M18.6 19.5L17.6 22.3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function InkSunSkyIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M14.1 9.2C16.9 9.1 19.1 11.2 19 14C18.9 16.8 16.7 19 13.9 18.9C11.2 18.8 9 16.6 9.1 13.9C9.2 11.2 11.4 9.2 14.1 9.2Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path d="M14 4.2V6.3M14 21.7V23.8M4.3 14H6.5M21.6 14H23.7M7.2 7.2L8.8 8.8M19.3 19.3L20.9 20.9M20.8 7.3L19.2 8.9M8.9 19.2L7.1 20.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function InkMistIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path d="M5.2 10.4C8.4 8.9 11.8 11.5 15.1 10.2C18.2 9 20.7 10.6 22.8 9.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M4.6 15.1C8.3 13.7 12.1 16.4 16.1 14.9C19.2 13.8 21.3 15.3 23.4 14.7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M6.8 19.7C10.2 18.5 13.7 20.9 17.4 19.6C19.6 18.8 21.2 19.7 22.4 19.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function InkMoonDuskIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M17.4 5.2C11.9 5.5 7.4 9.7 7.2 14.9C7 20.2 11.3 23.5 16.9 23C19.4 22.8 21.3 21.7 22.4 20.3C18.2 20.8 14.4 18.1 14.1 13.7C13.8 9.9 15.2 7.1 17.4 5.2Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M21 7.6L21.5 9.2L23.1 9.7L21.5 10.2L21 11.8L20.5 10.2L18.9 9.7L20.5 9.2L21 7.6Z" fill="currentColor" />
    </svg>
  );
}

export function InkWindBreezeIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M4.8 11.4H17.6C19.9 11.4 21.3 10.1 21.2 8.4C21.1 6.8 19.4 6 17.9 6.7"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M4.4 15.4H20.8C22.8 15.4 23.8 16.8 23.5 18.4C23.2 20.1 21.4 20.8 19.8 19.8"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path d="M6.4 19.4H14.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function InkWaterIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <ellipse cx="14" cy="14.5" rx="9" ry="5.5" stroke="currentColor" strokeWidth="1.8" />
      <ellipse cx="14" cy="14.5" rx="4.5" ry="2.4" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="14" cy="14.5" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function InkJournalIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M5.5 6.8C8.3 5.9 11.5 6.3 14 7.8C16.6 6.2 19.7 5.9 22.5 6.8C22.8 11.6 22.7 16.5 22.4 21.1C19.6 20.3 16.5 20.6 14 22.1C11.4 20.6 8.3 20.4 5.6 21.2C5.3 16.4 5.2 11.5 5.5 6.8Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M14 8.1V21.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8.1 11.4H11.4M8.1 14.8H11.2M16.7 11.4H19.9M16.7 14.8H19.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function InkQuestionIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M14.1 4.4C19.6 4.2 23.8 8.5 23.6 14.1C23.4 19.5 19.1 23.6 13.7 23.4C8.2 23.2 4.3 19.1 4.4 13.6C4.6 8.1 9.1 4.5 14.1 4.4Z"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M11.2 10.6C11.4 8.7 13.1 7.8 14.8 8.1C16.4 8.4 17.3 9.8 16.9 11.4C16.5 12.9 14.2 13.4 14.1 15.6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="14.1" cy="19.1" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function InkMicVoiceIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M14 4.8C15.9 4.8 17.1 6.2 17.1 8.4V13.4C17.1 15.5 15.8 16.8 14 16.8C12.1 16.8 10.9 15.4 10.9 13.4V8.4C10.9 6.2 12.1 4.8 14 4.8Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path
        d="M8.1 13.4C8.3 17.1 10.9 19.5 14.1 19.5C17.3 19.5 19.7 17.1 19.9 13.4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path d="M14 19.7V23.4M10.8 23.4H17.2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function InkConstellationIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path d="M7.1 9.5L14.2 6.1L21.3 11.4L16.8 20.6L8.2 18.2L7.1 9.5Z" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2.5 2.5" strokeLinecap="round" />
      <circle cx="7.1" cy="9.5" r="2.1" fill="currentColor" />
      <circle cx="14.2" cy="6.1" r="2.3" fill="currentColor" />
      <circle cx="21.3" cy="11.4" r="2" fill="currentColor" />
      <circle cx="16.8" cy="20.6" r="2.2" fill="currentColor" />
      <circle cx="8.2" cy="18.2" r="1.9" fill="currentColor" />
    </svg>
  );
}

export function InkFeatherIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M22.2 5.4C15.9 5.5 10.6 9.1 8.4 15.8C7.7 17.9 7.5 19.8 7.8 21.4C10.9 21.1 15.4 18.9 18.8 14.5C21.1 11.5 22.3 8.1 22.2 5.4Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M5.4 23.1C9.5 19.1 14.3 13.7 19.4 8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function InkClockTimelineIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M14.3 4.5C19.8 4.4 23.8 8.7 23.5 14.2C23.2 19.6 18.9 23.5 13.6 23.4C8.2 23.3 4.3 19.1 4.5 13.6C4.7 8.4 9.1 4.6 14.3 4.5Z"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path d="M14 8.8V14.3L17.9 16.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function InkScaleIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path d="M5.5 10.2C11.1 8.8 17.1 8.9 22.5 10.1" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M14 6.2V22.4M9.8 22.4H18.2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M5.4 16.4C5.4 18.3 7.1 19.4 8.8 19.4C10.5 19.4 11.9 18.3 11.9 16.4L8.6 10.1L5.4 16.4Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M16.1 16.4C16.1 18.3 17.7 19.4 19.4 19.4C21.1 19.4 22.6 18.3 22.6 16.4L19.4 10.1L16.1 16.4Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function InkFlaskIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path d="M10.4 5.2H17.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M11.6 5.4V10.6L6.6 19.3C5.8 20.8 6.8 22.6 8.5 22.6H19.5C21.2 22.6 22.2 20.8 21.4 19.3L16.4 10.6V5.4"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12.2" cy="17.8" r="1.3" fill="currentColor" />
      <circle cx="16.1" cy="19.1" r="1" fill="currentColor" />
    </svg>
  );
}

export function InkCapsuleIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path d="M7.2 5.4H20.8M7.2 22.6H20.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M8.8 5.6C8.8 10.4 12.6 12.6 14 14C12.6 15.4 8.8 17.6 8.8 22.4H19.2C19.2 17.6 15.4 15.4 14 14C15.4 12.6 19.2 10.4 19.2 5.6H8.8Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InkReplayIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M21.8 10.4C20.2 6.8 16.5 4.7 12.5 5.2C7.8 5.8 4.6 9.8 5 14.5C5.4 19.3 9.4 22.9 14.3 22.7C18.6 22.5 22.1 19.4 22.6 15.2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path d="M18.8 10.7L22.3 10.9L22.5 7.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12.1 10.8L17.3 13.9L12.1 17.1V10.8Z" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

export function InkRecapCalendarIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <rect
        x="5"
        y="6.8"
        width="18"
        height="16.2"
        rx="3.5"
        fill="currentColor"
        fillOpacity="0.13"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path d="M9.4 4.5V8.1M18.6 4.5V8.1M5.4 11.6H22.6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="10.4" cy="16.2" r="1.4" fill="currentColor" />
      <circle cx="14.2" cy="16.2" r="1.4" fill="currentColor" />
      <circle cx="17.9" cy="16.2" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function InkShieldPrivacyIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M14 4.6C17.2 6.2 20.1 6.7 22.1 7.1C22.2 13.7 19.7 19.4 14 23.4C8.3 19.4 5.8 13.7 5.9 7.1C7.9 6.7 10.8 6.2 14 4.6Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M14 17.5C11.9 15.8 10.3 14.3 10.4 12.4C10.5 11.1 11.7 10.3 12.8 10.6C13.4 10.8 13.8 11.3 14 11.9C14.2 11.3 14.7 10.8 15.3 10.6C16.4 10.3 17.6 11.1 17.6 12.4C17.7 14.3 16.1 15.8 14 17.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function InkSparkleIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M14.2 4.5C14.8 9.9 16.9 12 22.3 12.6C16.9 13.2 14.8 15.3 14.2 20.7C13.6 15.3 11.5 13.2 6.1 12.6C11.5 12 13.6 9.9 14.2 4.5Z"
        fill="currentColor"
        fillOpacity="0.25"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="21" cy="20.2" r="1.4" fill="currentColor" />
      <circle cx="7.4" cy="6.6" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function InkPenIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <path
        d="M18.9 5.5L22.5 9.1L10.4 21.2L5.6 22.4L6.8 17.6L18.9 5.5Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M16.1 8.4L19.6 11.9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function InkArrowRightIcon({ className = 'h-4 w-4' }: InkIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M5 12.2C9.5 11.9 14.1 12 18.6 12.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M13.8 7.3L19.1 12.1L13.7 16.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function InkArrowLeftIcon({ className = 'h-4 w-4' }: InkIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M19 12.2C14.5 11.9 9.9 12 5.4 12.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M10.2 7.3L4.9 12.1L10.3 16.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function InkPlusIcon({ className = 'h-4 w-4' }: InkIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M12.1 5.2V18.8M5.2 12.1H18.8" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

export function InkCloseIcon({ className = 'h-4 w-4' }: InkIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M6.3 6.3L17.7 17.7M17.6 6.4L6.4 17.6" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

export function InkCheckIcon({ className = 'h-4 w-4' }: InkIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M5.2 12.7L10.1 17.2L19.1 7.3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function InkSearchIcon({ className = 'h-4 w-4' }: InkIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="5.8" stroke="currentColor" strokeWidth="1.9" />
      <path d="M15.2 15.2L19.6 19.6" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

export function InkLockIcon({ className = 'h-4 w-4' }: InkIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M8.3 10.6V8.1C8.3 5.9 9.9 4.5 12 4.5C14.1 4.5 15.7 5.9 15.7 8.1V10.6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <rect x="6" y="10.6" width="12" height="9" rx="2.6" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="12" cy="15.1" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function InkUnlockIcon({ className = 'h-4 w-4' }: InkIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M6.2 9.4L12 13.6L17.8 9.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="5" y="7.5" width="14" height="10.5" rx="2.5" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.9" />
    </svg>
  );
}

export function InkTrashIcon({ className = 'h-4 w-4' }: InkIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M5.5 7.2H18.5M9.5 4.8H14.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M7.5 7.4L8.3 18.8C8.4 19.6 9.1 20.2 9.9 20.2H14.1C14.9 20.2 15.6 19.6 15.7 18.8L16.5 7.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function InkDownloadIcon({ className = 'h-4 w-4' }: InkIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M12 4.8V14.8M8.1 11.4L12 15.3L15.9 11.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5.4 18.7H18.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function InkResetIcon({ className = 'h-4 w-4' }: InkIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M6.6 8.3C8.2 6.1 11.2 5.1 14 5.8C17.4 6.6 19.6 10 18.8 13.5C18.1 16.9 14.7 19.1 11.2 18.4C8.9 17.9 7.1 16.3 6.3 14.2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M6 5.2L6.3 8.8L9.8 8.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function InkMenuIcon({ className = 'h-5 w-5' }: InkIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M4.8 7.4C9.4 7.1 14.6 7.3 19.2 7.4" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M4.8 12.2C9.1 12 13.5 12.1 17.4 12.2" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M4.8 16.9C9.6 16.7 14.5 16.8 19.2 16.9" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

export function InkPlayIcon({ className = 'h-4 w-4' }: InkIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M7.5 5.9L18.4 12.1L7.5 18.3V5.9Z" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
    </svg>
  );
}

export function InkPauseIcon({ className = 'h-4 w-4' }: InkIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M9 6.3V17.7M15 6.3V17.7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function InkStopIcon({ className = 'h-4 w-4' }: InkIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <rect x="6.5" y="6.5" width="11" height="11" rx="2.4" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.9" />
    </svg>
  );
}

export function InkLogoutIcon({ className = 'h-4 w-4' }: InkIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M10.5 5.4H6.8C5.9 5.4 5.2 6.1 5.2 7V17C5.2 17.9 5.9 18.6 6.8 18.6H10.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M10.8 12H18.9M15.4 8.6L19.1 12L15.4 15.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function InkInfoIcon({ className = 'h-4 w-4' }: InkIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="8.4" r="1.1" fill="currentColor" />
      <path d="M12 11.4V16.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
