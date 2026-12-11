import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface WhatsAppActionProps {
  label?: string;
  projectTitle?: string;
  variant?: 'solid' | 'outline' | 'compact';
  className?: string;
  onClick?: () => void;
}

export const WhatsAppAction: React.FC<WhatsAppActionProps> = ({
  label = 'WhatsApp-da yaz',
  projectTitle,
  variant = 'solid',
  className = '',
  onClick,
}) => {
  const url = buildWhatsAppUrl(projectTitle);

  const styles = {
    solid:
      'inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#765019] hover:bg-[#5E3F13] text-white text-sm font-semibold tracking-wide transition-colors border border-[#765019]',
    outline:
      'inline-flex items-center justify-center gap-2 px-5 py-3 bg-white hover:bg-[#FAF7F0] text-[#765019] text-sm font-semibold tracking-wide transition-colors border border-[#C79A35]',
    compact:
      'inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#765019] hover:bg-[#5E3F13] text-white text-sm font-semibold transition-colors border border-[#765019]',
  }[variant];

  const combined = `${styles} ${className}`.trim();

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={combined}
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <Link to="/elaqe#whatsapp" onClick={onClick} className={combined}>
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
};
