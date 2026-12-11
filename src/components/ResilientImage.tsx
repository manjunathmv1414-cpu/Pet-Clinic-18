import React, { useState } from 'react';
import { VeridianLogoMark } from './VetIllustrations';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E8F0E6] via-[#F8F6EF] to-[#F4C8B5]/40 text-[#164E43] p-6 text-center ${className}`}
      >
        <VeridianLogoMark className="w-10 h-10 mb-2 opacity-70" />
        {fallbackTitle && (
          <span className="text-xs font-medium tracking-wide text-[#164E43]/80">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
