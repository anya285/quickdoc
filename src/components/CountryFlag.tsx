export type FlagCode =
  | 'US'
  | 'UK'
  | 'EU'
  | 'CA'
  | 'IN'
  | 'CN'
  | 'DE'
  | 'FR'
  | 'JP'
  | 'AU'
  | 'NG'
  | 'SG';

interface CountryFlagProps {
  code: FlagCode;
  className?: string;
}

export function CountryFlag({ code, className }: CountryFlagProps) {
  switch (code) {
    case 'US':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="40" fill="#b22234" />
          <rect y="5" width="60" height="4" fill="#fff" />
          <rect y="13" width="60" height="4" fill="#fff" />
          <rect y="21" width="60" height="4" fill="#fff" />
          <rect y="29" width="60" height="4" fill="#fff" />
          <rect y="37" width="60" height="3" fill="#fff" />
          <rect width="26" height="22" fill="#3c3b6e" />
        </svg>
      );
    case 'UK':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="40" fill="#012169" />
          <path d="M0 0L60 40M60 0L0 40" stroke="#fff" strokeWidth="7" />
          <path d="M0 0L60 40M60 0L0 40" stroke="#c8102e" strokeWidth="3.5" />
          <path d="M30 0V40M0 20H60" stroke="#fff" strokeWidth="10" />
          <path d="M30 0V40M0 20H60" stroke="#c8102e" strokeWidth="6" />
        </svg>
      );
    case 'EU':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="40" fill="#003399" />
          <circle
            cx="30"
            cy="20"
            r="11"
            fill="none"
            stroke="#ffcc00"
            strokeWidth="2.4"
            strokeDasharray="2.2 3.5"
          />
        </svg>
      );
    case 'CA':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="40" fill="#fff" />
          <rect width="15" height="40" fill="#d80621" />
          <rect x="45" width="15" height="40" fill="#d80621" />
          <path
            d="M30 9L33 17H39L34 21L36 28L30 24L24 28L26 21L21 17H27Z"
            fill="#d80621"
          />
        </svg>
      );
    case 'IN':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="13.3" fill="#ff9933" />
          <rect y="13.3" width="60" height="13.4" fill="#fff" />
          <rect y="26.7" width="60" height="13.3" fill="#138808" />
          <circle cx="30" cy="20" r="4.5" fill="none" stroke="#000080" strokeWidth="1.5" />
        </svg>
      );
    case 'CN':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="40" fill="#de2910" />
          <polygon
            points="12,7 13.8,12.5 19.5,12.5 14.9,15.8 16.6,21.2 12,17.9 7.4,21.2 9.1,15.8 4.5,12.5 10.2,12.5"
            fill="#ffde00"
          />
          <circle cx="23" cy="8" r="1.4" fill="#ffde00" />
          <circle cx="26" cy="12" r="1.4" fill="#ffde00" />
          <circle cx="26" cy="17" r="1.4" fill="#ffde00" />
          <circle cx="23" cy="21" r="1.4" fill="#ffde00" />
        </svg>
      );
    case 'DE':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="13.3" fill="#000" />
          <rect y="13.3" width="60" height="13.4" fill="#dd0000" />
          <rect y="26.7" width="60" height="13.3" fill="#ffce00" />
        </svg>
      );
    case 'FR':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="20" height="40" fill="#002395" />
          <rect x="20" width="20" height="40" fill="#fff" />
          <rect x="40" width="20" height="40" fill="#ed2939" />
        </svg>
      );
    case 'JP':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="40" fill="#fff" />
          <circle cx="30" cy="20" r="10" fill="#bc002d" />
        </svg>
      );
    case 'AU':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="40" fill="#00008b" />
          <rect width="26" height="18" fill="#012169" />
          <path d="M13 0V18M0 9H26" stroke="#fff" strokeWidth="4" />
          <path d="M13 0V18M0 9H26" stroke="#c8102e" strokeWidth="2.2" />
          <circle cx="45" cy="12" r="2.2" fill="#fff" />
          <circle cx="51" cy="20" r="2" fill="#fff" />
          <circle cx="44" cy="29" r="2.2" fill="#fff" />
          <circle cx="14" cy="29" r="3" fill="#fff" />
        </svg>
      );
    case 'NG':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="20" height="40" fill="#008751" />
          <rect x="20" width="20" height="40" fill="#fff" />
          <rect x="40" width="20" height="40" fill="#008751" />
        </svg>
      );
    case 'SG':
      return (
        <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
          <rect width="60" height="20" fill="#ef3340" />
          <rect y="20" width="60" height="20" fill="#fff" />
          <circle cx="15" cy="10" r="6" fill="#fff" />
          <circle cx="17.5" cy="10" r="5" fill="#ef3340" />
        </svg>
      );
  }
}

export const ALL_BACKDROP_FLAGS: FlagCode[] = [
  'US',
  'UK',
  'EU',
  'CA',
  'IN',
  'CN',
  'DE',
  'FR',
  'JP',
  'AU',
  'NG',
  'SG',
];
