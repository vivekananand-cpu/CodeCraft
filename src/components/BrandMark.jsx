export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M8 7L3 12L8 17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 7L21 12L16 17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13.5 5L10.5 19" stroke="url(#brandGrad)" strokeWidth="2.2" strokeLinecap="round" />
        <defs>
          <linearGradient id="brandGrad" x1="10" y1="5" x2="14" y2="19" gradientUnits="userSpaceOnUse">
            <stop stopColor="#818cf8" />
            <stop offset="1" stopColor="#34d399" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}

export function FooterBrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M8 7L3 12L8 17M16 7L21 12L16 17M13.5 5L10.5 19"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function BrandText() {
  return (
    <span className="brand-text">
      <strong>CodeCraft</strong>
      <small>by Vivek</small>
    </span>
  );
}
