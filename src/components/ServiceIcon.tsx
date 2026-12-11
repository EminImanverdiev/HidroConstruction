import React from 'react';
import {
  Waves,
  Compass,
  Layers,
  Droplets,
  ShieldCheck,
  Building2,
  Trees,
  Wrench,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Waves,
  Compass,
  Layers,
  Droplets,
  ShieldCheck,
  Building2,
  Trees,
};

interface ServiceIconProps {
  name: string;
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({ name, className = 'w-6 h-6' }) => {
  const Icon = ICON_MAP[name] || Wrench;
  return <Icon className={className} />;
};
