import {useState} from 'react';
import {Building2} from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function ClinicImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EBE6DD] text-[#5C5750] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-8 h-8 mb-2 text-[#7C634B]" strokeWidth={1.5} />
        <p className="text-sm font-medium text-[#1C1B19]">{fallbackTitle || alt}</p>
        <p className="text-xs mt-1 text-[#5C5750]">바로미 피부과의원 청담 클리닉</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
