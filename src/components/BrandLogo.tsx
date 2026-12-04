type BrandLogoProps = { className?: string }

export function BrandLogo({ className = '' }: BrandLogoProps) {
  return (
    <svg className={`brand-logo ${className}`} viewBox="0 0 274 64" role="img" aria-labelledby="brand-title brand-desc">
      <title id="brand-title">Studio 3D 100 Noção</title>
      <desc id="brand-desc">Emblema geométrico roxo e verde ao lado da marca 3D 100 Noção, Studio 3D.</desc>
      <g transform="translate(2 5)">
        <path d="M25 1 47 13v25L25 51 3 38V13L25 1Z" fill="#5B21B6" />
        <path d="m25 1 22 12v25L25 51V26l12-7-12-7V1Z" fill="#4C1D95" />
        <path d="m25 1 22 12-22 13L3 13 25 1Z" fill="#7C3AED" />
        <path d="M14 18v12l11 6V24l-11-6Z" fill="#10B981" />
        <path d="m25 24 11-6v12l-11 6V24Z" fill="#F59E0B" />
        <path d="m3 13 11 5v12L3 38V13Z" fill="#5B21B6" />
        <path d="m47 13-11 5v12l11 8V13Z" fill="#10B981" />
        <circle cx="25" cy="12" r="2" fill="#F8FAFC" />
      </g>
      <text x="62" y="34" className="logo-wordmark">3D 100 NOÇÃO</text>
      <text x="63" y="50" className="logo-subtitle">STUDIO 3D · IMPRESSÃO COM AFETO</text>
    </svg>
  )
}
