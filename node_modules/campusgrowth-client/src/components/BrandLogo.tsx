import { Link } from 'react-router-dom';

interface BrandLogoProps {
  className?: string;
  to?: string;
  badge?: string;
}

/**
 * Shared site brand logo rendering the NxtWave logo asset.
 */
export default function BrandLogo({ className = 'h-9 w-auto', to = '/', badge }: BrandLogoProps) {
  const content = (
    <span className="inline-flex items-center gap-2">
      <img
        src="/nxtwave-logo.png"
        alt="NxtWave"
        className={`${className} object-contain`}
      />
      {badge && (
        <span className="text-xs font-semibold uppercase tracking-wide px-2 py-0.5 rounded bg-primary-50 text-primary-700">
          {badge}
        </span>
      )}
    </span>
  );

  if (!to) {
    return content;
  }

  return (
    <Link to={to} className="inline-flex items-center focus:outline-none">
      {content}
    </Link>
  );
}
