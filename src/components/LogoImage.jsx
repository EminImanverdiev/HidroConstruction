import { useState } from 'react';

// Use the bundled SVG logo directly so there are zero 404 console errors
let cachedLogoSrc = '/assets/logo.svg';
let logoHidden = false;

export default function LogoImage({ className, width, height, alt = 'Hidro Construction MMC loqosu' }) {
  const [src, setSrc] = useState(cachedLogoSrc);
  const [hidden, setHidden] = useState(logoHidden);

  if (hidden) return null;

  function handleError() {
    logoHidden = true;
    setHidden(true);
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      width={width}
      height={height}
      onError={handleError}
    />
  );
}
