import { Globe, Mail, Phone, Linkedin } from 'lucide-react';

interface LeadInfoBarProps {
  from: {
    name: string;
    title: string;
    company: string;
    avatar: string;
    linkedin: string;
    email: string;
    website: string;
  };
  campaign: string;
}

export function LeadInfoBar({ from, campaign }: LeadInfoBarProps) {
  return (
    <div className="flex-shrink-0 border-b border-border p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-medium text-blue-800">
          {from.avatar}
        </div>
        <div className="min-w-0 flex-1">
          {/* Name + title + company on first row */}
          <div className="flex items-baseline gap-2">
            <h3 className="text-base font-semibold text-text-primary">{from.name}</h3>
            <span className="text-[13px] text-text-secondary">{from.title} · {from.company}</span>
          </div>

          {/* Contact chips — single row */}
          <div className="mt-1.5 flex items-center gap-3">
            {from.website && (
              <span className="flex items-center gap-1 text-xs text-text-secondary">
                <Globe size={12} /> {from.website}
              </span>
            )}
            {from.email && (
              <span className="flex items-center gap-1 text-xs text-text-secondary">
                <Mail size={12} /> {from.email}
              </span>
            )}
            <span className="flex items-center gap-1 text-xs text-text-secondary">
              <Phone size={12} /> +44 ...
            </span>
            {from.linkedin && (
              <span className="flex items-center gap-1 text-xs text-text-secondary">
                <Linkedin size={12} /> {from.linkedin}
              </span>
            )}
          </div>

          {/* Campaign + date meta row */}
          <div className="mt-1 flex items-center gap-3 text-xs text-text-muted">
            <span>Campaign: {campaign}</span>
            <span>Connected: 12 Jan 2025</span>
          </div>
        </div>
      </div>
    </div>
  );
}
