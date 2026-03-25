import Image from 'next/image';

export default function BrandMark({ compact = false }) {
  return (
    <span className={`brand-lockup${compact ? ' brand-lockup-compact' : ''}`}>
      <span className="brand-logo-wrap">
        <Image
          src="/ssgnetq-logo.webp"
          alt="SSG NetQ"
          fill
          sizes={compact ? '144px' : '176px'}
          className="brand-logo-image"
          priority={compact}
        />
      </span>
      {!compact && (
        <span className="brand-copy">
          <strong>SSG NetQ</strong>
          <span>Enterprise cloud, cybersecurity, and managed infrastructure operations</span>
        </span>
      )}
    </span>
  );
}
