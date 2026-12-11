import { useState, useEffect } from 'react';
import { getFallbackPhoto } from '../data/siteData';

// Remember failed local asset paths across route transitions to avoid redundant 404s
const failedLocalAssets = new Set();

export default function SmartImage({ src, alt = '', ...props }) {
  const normalized = src?.startsWith('http') || src?.startsWith('/') ? src : `/${src || ''}`;
  const initialSrc = failedLocalAssets.has(normalized)
    ? getFallbackPhoto(normalized)
    : normalized;

  const [currentSrc, setCurrentSrc] = useState(initialSrc);

  useEffect(() => {
    const nextNorm = src?.startsWith('http') || src?.startsWith('/') ? src : `/${src || ''}`;
    setCurrentSrc(
      failedLocalAssets.has(nextNorm) ? getFallbackPhoto(nextNorm) : nextNorm
    );
  }, [src]);

  function handleError() {
    if (currentSrc === normalized) {
      failedLocalAssets.add(normalized);
      setCurrentSrc(getFallbackPhoto(normalized));
    }
  }

  return <img src={currentSrc} alt={alt} onError={handleError} {...props} />;
}
