import React from 'react';

/**
 * Chunky, rounded Pixar-3D shaded data technology icons with soft volumetric gradients
 */
export function TechBadgeIcon({ id, className = 'w-7 h-7' }) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="pyBlue" x1="4" y1="4" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
            <linearGradient id="pyGold" x1="14" y1="14" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#EAB308" />
            </linearGradient>
          </defs>
          <path
            d="M17.8 4c-6.8 0-6.4 3-6.4 3v3.1h6.5v1H8.7s-4.4-.5-4.4 6.5 3.8 6.8 3.8 6.8h2.4v-3.2s-.1-3.8 3.7-3.8h6.3s3.5.1 3.5-3.4V7.6S24.6 4 17.8 4Zm-3.6 2.1a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Z"
            fill="url(#pyBlue)"
          />
          <path
            d="M18.2 32c6.8 0 6.4-3 6.4-3v-3.1h-6.5v-1h9.2s4.4.5 4.4-6.5-3.8-6.8-3.8-6.8h-2.4v3.2s.1 3.8-3.7 3.8h-6.3s-3.5-.1-3.5 3.4v6.4S11.4 32 18.2 32Zm3.6-2.1a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Z"
            fill="url(#pyGold)"
          />
          <ellipse cx="14.5" cy="7.5" rx="3.2" ry="0.9" fill="#FFFFFF" fillOpacity="0.35" />
        </svg>
      );

    case 'sql':
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="sqlTop" x1="8" y1="5" x2="28" y2="14" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#93D2EC" />
              <stop offset="100%" stopColor="#5693AF" />
            </linearGradient>
            <linearGradient id="sqlBody" x1="7" y1="10" x2="29" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#5693AF" />
              <stop offset="100%" stopColor="#264D60" />
            </linearGradient>
          </defs>
          <path
            d="M7 10v16c0 2.8 4.9 5 11 5s11-2.2 11-5V10H7Z"
            fill="url(#sqlBody)"
          />
          <ellipse cx="18" cy="10" rx="11" ry="4.5" fill="url(#sqlTop)" />
          <path d="M7 16c0 2.5 4.9 4.5 11 4.5S29 18.5 29 16" stroke="#A8DFF4" strokeOpacity="0.65" strokeWidth="1.8" />
          <path d="M7 22c0 2.5 4.9 4.5 11 4.5S29 24.5 29 22" stroke="#A8DFF4" strokeOpacity="0.55" strokeWidth="1.8" />
          <ellipse cx="14.5" cy="9" rx="4.2" ry="1.3" fill="#FFFFFF" fillOpacity="0.35" />
        </svg>
      );

    case 'powerbi':
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="pbi1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#CA8A04" />
            </linearGradient>
            <linearGradient id="pbi2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#A16207" />
            </linearGradient>
          </defs>
          <rect x="21" y="4.5" width="8" height="27" rx="3" fill="url(#pbi1)" />
          <rect x="14" y="11.5" width="8" height="20" rx="3" fill="url(#pbi2)" />
          <rect x="7" y="18.5" width="8" height="13" rx="3" fill="#D97706" />
          <rect x="22.5" y="6" width="2.2" height="8" rx="1.1" fill="#FFFFFF" fillOpacity="0.4" />
        </svg>
      );

    case 'tableau':
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <path d="M18 12v12M12 18h12" stroke="#FB923C" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M18 4v5M15.5 6.5h5" stroke="#60A5FA" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M18 27v5M15.5 29.5h5" stroke="#4ADE80" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M6.5 15.5v5M4 18h5" stroke="#F87171" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M29.5 15.5v5M27 18h5" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M10.2 8.2v3.6M8.4 10h3.6" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <path d="M25.8 8.2v3.6M24 10h3.6" stroke="#C084FC" strokeWidth="2" strokeLinecap="round" />
          <path d="M10.2 24.2v3.6M8.4 26h3.6" stroke="#F472B6" strokeWidth="2" strokeLinecap="round" />
          <path d="M25.8 24.2v3.6M24 26h3.6" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'excel':
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="xlBg" x1="10" y1="5" x2="31" y2="31" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient id="xlFront" x1="4" y1="10" x2="20" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          <rect x="11" y="5" width="20" height="26" rx="4" fill="url(#xlBg)" />
          <rect x="20.5" y="7.5" width="7.5" height="6" rx="1.5" fill="#A7F3D0" fillOpacity="0.45" />
          <rect x="20.5" y="15" width="7.5" height="6" rx="1.5" fill="#A7F3D0" fillOpacity="0.35" />
          <rect x="20.5" y="22.5" width="7.5" height="6" rx="1.5" fill="#A7F3D0" fillOpacity="0.28" />
          <rect x="4" y="10" width="16.5" height="16.5" rx="4" fill="url(#xlFront)" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1" />
          <path d="M9 14.5L15.5 22M15.5 14.5L9 22" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'pandas':
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="pandaHead" cx="45%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </radialGradient>
          </defs>
          <circle cx="10.5" cy="9.5" r="3.6" fill="#1E293B" />
          <circle cx="25.5" cy="9.5" r="3.6" fill="#1E293B" />
          <circle cx="18" cy="19" r="11" fill="url(#pandaHead)" />
          <ellipse cx="13.5" cy="17.2" rx="3" ry="3.4" transform="rotate(-14 13.5 17.2)" fill="#1E1B4B" />
          <ellipse cx="22.5" cy="17.2" rx="3" ry="3.4" transform="rotate(14 22.5 17.2)" fill="#1E1B4B" />
          <circle cx="13.8" cy="16.8" r="1.2" fill="#FFFFFF" />
          <circle cx="22.2" cy="16.8" r="1.2" fill="#FFFFFF" />
          <ellipse cx="18" cy="22" rx="2.1" ry="1.3" fill="#1E1B4B" />
          <rect x="7" y="30" width="6.5" height="2.4" rx="1.2" fill="#FACC15" />
          <rect x="14.7" y="30" width="6.5" height="2.4" rx="1.2" fill="#EC4899" />
          <rect x="22.5" y="30" width="6.5" height="2.4" rx="1.2" fill="#5693AF" />
        </svg>
      );

    case 'streamlit':
    default:
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="stCoral" x1="4" y1="8" x2="32" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
          </defs>
          <path
            d="M4.5 13L18 28L31.5 13L23.5 17.5L18 8L12.5 17.5L4.5 13Z"
            fill="url(#stCoral)"
            stroke="#FFFFFF"
            strokeOpacity="0.25"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <path d="M18 8L23.5 17.5L18 28L12.5 17.5L18 8Z" fill="#FDA4AF" fillOpacity="0.45" />
        </svg>
      );
  }
}
