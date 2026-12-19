// Small inline flags for the language switcher, keyed by locale.
// A locale without a flag here falls back to its code in a badge,
// so adding a language in src/i18n/routing.ts never breaks the menu.

const FLAGS = {
  // No clipPath: ids would repeat between the desktop and mobile menus.
  en: (
    <>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0l60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30M60 0L0 30" stroke="#C8102E" strokeWidth="2" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </>
  ),
  fr: (
    <>
      <rect width="20" height="30" fill="#002654" />
      <rect x="20" width="20" height="30" fill="#fff" />
      <rect x="40" width="20" height="30" fill="#CE1126" />
    </>
  ),
  it: (
    <>
      <rect width="20" height="30" fill="#009246" />
      <rect x="20" width="20" height="30" fill="#fff" />
      <rect x="40" width="20" height="30" fill="#CE2B37" />
    </>
  ),
  es: (
    <>
      <rect width="60" height="30" fill="#AA151B" />
      <rect y="7.5" width="60" height="15" fill="#F1BF00" />
    </>
  ),
  de: (
    <>
      <rect width="60" height="10" fill="#000" />
      <rect y="10" width="60" height="10" fill="#DD0000" />
      <rect y="20" width="60" height="10" fill="#FFCE00" />
    </>
  ),
};

export default function Flag({ locale, className }) {
  const flag = FLAGS[locale];

  if (!flag) {
    return (
      <span className={className} data-flag-fallback aria-hidden="true">
        {locale.toUpperCase()}
      </span>
    );
  }

  return (
    <svg
      className={className}
      viewBox="0 0 60 30"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {flag}
    </svg>
  );
}
