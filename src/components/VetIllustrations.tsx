import React from 'react';
import type { IllustrationKey } from '../data/clinicData';

export const VeridianLogoMark: React.FC<{ className?: string }> = ({
  className = 'w-8 h-8',
}) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M20 4C11.163 4 4 11.163 4 20c0 8.837 7.163 16 16 16s16-7.163 16-16"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M34.5 9.5C28 9.5 22.5 14 21 20.5c6.5-1.5 11.5-6.5 13.5-11Z"
      fill="#A8C5A0"
      fillOpacity="0.45"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M20 14v12M14 20h12"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

export const PawContourBackdrop: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 260 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.22">
      <ellipse cx="130" cy="158" rx="44" ry="36" />
      <ellipse cx="78" cy="108" rx="16" ry="22" transform="rotate(-18 78 108)" />
      <ellipse cx="114" cy="84" rx="15" ry="22" transform="rotate(-6 114 84)" />
      <ellipse cx="152" cy="84" rx="15" ry="22" transform="rotate(6 152 84)" />
      <ellipse cx="186" cy="110" rx="16" ry="22" transform="rotate(18 186 110)" />
      <path
        d="M112 158h36M130 140v36"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.28"
      />
    </g>
  </svg>
);

export const DogCatLineIllustration: React.FC<{ className?: string }> = ({
  className = 'w-full h-auto',
}) => (
  <svg
    viewBox="0 0 360 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Subtle botanical ground arch */}
    <path
      d="M24 192h312"
      stroke="#A8C5A0"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M52 192c0-74 58-134 130-134s130 60 130 134"
      stroke="#A8C5A0"
      strokeOpacity="0.45"
      strokeWidth="1.2"
      strokeDasharray="4 6"
    />
    {/* Architectural Dog Contour */}
    <path
      d="M84 192v-54c0-18 11-32 24-38l8-28c2-6 10-7 13-1l8 16c12-3 24-1 33 6l12 9c8 6 12 15 10 25l-4 18c-2 8-9 13-17 13h-16v34"
      stroke="#164E43"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="144" cy="108" r="2.5" fill="#164E43" />
    <path
      d="M174 115c3 0 6 2 6 5s-4 5-8 5"
      stroke="#164E43"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    {/* Architectural Cat Contour */}
    <path
      d="M206 192v-42c0-14 8-26 19-31l2-23c1-5 7-7 11-3l11 11c8-2 16-2 24 0l11-11c4-4 10-2 11 3l2 23c11 5 18 17 18 31v42"
      stroke="#164E43"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M315 178c18 0 26-14 20-28-4-9-13-10-16-3"
      stroke="#A8C5A0"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="248" cy="126" r="2.2" fill="#164E43" />
    <circle cx="274" cy="126" r="2.2" fill="#164E43" />
    {/* Heartbeat medical emblem bridging both */}
    <path
      d="M175 56h15l6-12 9 24 7-12h15"
      stroke="#164E43"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ServiceLineArt: React.FC<{
  type: IllustrationKey;
  className?: string;
}> = ({ type, className = 'w-12 h-12' }) => {
  switch (type) {
    case 'consultation':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 10v10a10 10 0 0 0 20 0V10"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="14" cy="9" r="2" fill="currentColor" />
          <circle cx="34" cy="9" r="2" fill="currentColor" />
          <path
            d="M24 30v5a6 6 0 0 0 12 0v-6"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="36" cy="26" r="3.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M19 20h3l2-4 2 8 2-4h2" stroke="#A8C5A0" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'vaccination':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 7l13 5.5v10.5c0 9-5.5 15.8-13 18.5-7.5-2.7-13-9.5-13-18.5V12.5L24 7Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M24 17v12M18 23h12" stroke="#A8C5A0" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'surgery':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="15" stroke="currentColor" strokeWidth="1.75" strokeDasharray="3 3" />
          <path d="M13 33l17-17 5 5-17 17H13v-5Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M26 20l5 5" stroke="#A8C5A0" strokeWidth="1.75" />
        </svg>
      );
    case 'diagnostics':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M19 10h6v13h-6V10Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M22 23v4M14 38h20M17 34h14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M25 16a9 9 0 0 1 6 15" stroke="#A8C5A0" strokeWidth="1.75" strokeLinecap="round" />
          <circle cx="22" cy="14" r="1.5" fill="#A8C5A0" />
        </svg>
      );
    case 'dental':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M15 13c-3 2-4 7-2 12l3 13c.5 2 3 2 3.8 0l2.7-8c.5-1.4 2.5-1.4 3 0l2.7 8c.8 2 3.3 2 3.8 0l3-13c2-5 1-10-2-12-3-2-6.5-.5-9 1-2.5-1.5-6-3-9-1Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M19 19c2 1.2 4 1.2 6 0" stroke="#A8C5A0" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'dermatology':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M36 12c-12 0-22 9-22 21 12 0 22-9 22-21Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M14 33l14-14M20 27h6M24 23v-5" stroke="#A8C5A0" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'nutrition':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M10 24h28l-3 12H13l-3-12Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M16 20c0-4 3-7 8-7s8 3 8 7" stroke="#A8C5A0" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M24 10v3" stroke="#A8C5A0" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'preventive':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="1.75" />
          <path d="M24 15v9l6 4" stroke="#A8C5A0" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M35 12l3-3M13 12l-3-3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'emergency':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 24h8l4-10 6 20 5-10h9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="24" r="17" stroke="#A8C5A0" strokeWidth="1.4" strokeDasharray="4 4" />
        </svg>
      );
    case 'puppy-kitten':
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M15 27c0-6 4-11 9-11s9 5 9 11c0 5-4 9-9 9s-9-4-9-9Z"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path d="M16 20l-2-7 6 3M32 20l2-7-6 3" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
          <circle cx="21" cy="25" r="1.3" fill="currentColor" />
          <circle cx="27" cy="25" r="1.3" fill="currentColor" />
          <path d="M22.5 29c1 1 2 1 3 0" stroke="#A8C5A0" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
  }
};
