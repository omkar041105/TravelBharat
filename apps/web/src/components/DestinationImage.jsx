import { useState } from 'react';
import { ImageOff } from 'lucide-react';

export default function DestinationImage({ src, alt, className = '', loading = 'lazy', ...props }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`destination-image-fallback ${className}`} role="img" aria-label={`${alt}. Image unavailable.`}>
        <ImageOff size={24} aria-hidden="true" />
        <span>Image temporarily unavailable</span>
      </div>
    );
  }

  return <img className={className} src={src} alt={alt} loading={loading} onError={() => setFailed(true)} {...props} />;
}
