import React from 'react';

export function TechBadgeIcon({ id, className = 'w-6 h-6' }) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M15.8 3.5c-6.2 0-5.8 2.7-5.8 2.7v2.8h5.9v.9H7.7s-3.9-.4-3.9 5.9 3.4 6.1 3.4 6.1h2.1v-2.9s-.1-3.4 3.3-3.4h5.7s3.2.1 3.2-3.1V6.8s.5-3.3-5.7-3.3Zm-3.2 1.9a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z"
            fill="#3776AB"
          />
          <path
            d="M16.2 28.5c6.2 0 5.8-2.7 5.8-2.7V23h-5.9v-.9h8.2s3.9.4 3.9-5.9-3.4-6.1-3.4-6.1h-2.1v2.9s.1 3.4-3.3 3.4h-5.7s-3.2-.1-3.2 3.1v5.7s-.5 3.3 5.7 3.3Zm3.2-1.9a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'sql':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <ellipse cx="16" cy="7.5" rx="10" ry="3.8" fill="#5895B0" />
          <path
            d="M6 7.5v6.2c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8V7.5"
            stroke="#7EC4DF"
            strokeWidth="1.8"
            fill="#3B6B82"
            fillOpacity="0.65"
          />
          <path
            d="M6 13.7v6.2c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8v-6.2"
            stroke="#7EC4DF"
            strokeWidth="1.8"
            fill="#285063"
            fillOpacity="0.7"
          />
          <path
            d="M6 19.9v4.6c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8v-4.6"
            stroke="#7EC4DF"
            strokeWidth="1.8"
            fill="#1D3C4B"
            fillOpacity="0.8"
          />
        </svg>
      );

    case 'powerbi':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="19" y="4" width="6.5" height="24" rx="2" fill="#F2C811" />
          <rect x="12.5" y="10.5" width="6.5" height="17.5" rx="2" fill="#E6AD10" />
          <rect x="6" y="17" width="6.5" height="11" rx="2" fill="#C98A08" />
        </svg>
      );

    case 'tableau':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          {/* Center cross */}
          <path d="M16 11v10M11 16h10" stroke="#E97627" strokeWidth="2.4" strokeLinecap="round" />
          {/* Top & bottom crosses */}
          <path d="M16 3.5v4.5M13.8 5.75h4.4" stroke="#4E79A7" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M16 24v4.5M13.8 26.25h4.4" stroke="#59A14F" strokeWidth="1.8" strokeLinecap="round" />
          {/* Left & right crosses */}
          <path d="M5.75 13.8v4.4M3.5 16H8" stroke="#E15759" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M26.25 13.8v4.4M24 16h4.5" stroke="#EDC948" strokeWidth="1.8" strokeLinecap="round" />
          {/* Corner accents */}
          <path d="M9 7.5v3M7.5 9h3" stroke="#76B7B2" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M23 7.5v3M21.5 9h3" stroke="#B07AA1" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M9 21.5v3M7.5 23h3" stroke="#FF9DA7" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M23 21.5v3M21.5 23h3" stroke="#9C755F" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'pandas':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          {/* Stylized cute panda + dataframe bars */}
          <circle cx="9.5" cy="9" r="3" fill="#F1F5F9" />
          <circle cx="22.5" cy="9" r="3" fill="#F1F5F9" />
          <circle cx="9.5" cy="9" r="1.5" fill="#1E293B" />
          <circle cx="22.5" cy="9" r="1.5" fill="#1E293B" />
          <circle cx="16" cy="17.5" r="9.5" fill="#F1F5F9" />
          <ellipse cx="12.2" cy="16" rx="2.6" ry="3" transform="rotate(-12 12.2 16)" fill="#150458" />
          <ellipse cx="19.8" cy="16" rx="2.6" ry="3" transform="rotate(12 19.8 16)" fill="#150458" />
          <circle cx="12.5" cy="15.6" r="1" fill="#F1F5F9" />
          <circle cx="19.5" cy="15.6" r="1" fill="#F1F5F9" />
          <ellipse cx="16" cy="20.2" rx="1.7" ry="1.1" fill="#150458" />
          <rect x="6" y="27.2" width="6" height="2" rx="1" fill="#FFCA00" />
          <rect x="13" y="27.2" width="6" height="2" rx="1" fill="#E70488" />
          <rect x="20" y="27.2" width="6" height="2" rx="1" fill="#5895B0" />
        </svg>
      );

    case 'excel':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="10" y="5" width="17" height="22" rx="2.5" fill="#185C37" />
          <rect x="18.5" y="5" width="8.5" height="7.5" rx="1" fill="#33C481" />
          <rect x="18.5" y="12.5" width="8.5" height="7" fill="#21A366" />
          <rect x="18.5" y="19.5" width="8.5" height="7.5" rx="1" fill="#107C41" />
          <rect x="4.5" y="9" width="14" height="14" rx="2.5" fill="#107C41" />
          <path
            d="M8.8 12.6L14.2 19.4M14.2 12.6L8.8 19.4"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'streamlit':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M4.5 11.5L16 24.5L27.5 11.5L21 15.2L16 7.5L11 15.2L4.5 11.5Z"
            fill="#FF4B4B"
          />
          <path
            d="M16 7.5L21 15.2L16 24.5L11 15.2L16 7.5Z"
            fill="#FF7B7B"
          />
        </svg>
      );

    case 'github':
    default:
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 4C9.37 4 4 9.37 4 16c0 5.31 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49.99.11-.77.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.02 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.9-.01 3.29 0 .32.22.69.82.58C24.56 25.8 28 21.31 28 16c0-6.63-5.37-12-12-12Z"
            fill="#F1F5F9"
          />
        </svg>
      );
  }
}
