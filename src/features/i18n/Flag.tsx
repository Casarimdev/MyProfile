import type { Language } from './languages';

type FlagProps = { lang: Language; className?: string };

/** Small inline flags. Always shown next to the language code, never alone. */
export function Flag({ lang, className }: FlagProps) {
  return (
    <svg
      viewBox="0 0 20 14"
      width="20"
      height="14"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={{ borderRadius: 2, flex: 'none' }}
    >
      {lang === 'en' && <FlagUS />}
      {lang === 'pt' && <FlagBR />}
      {lang === 'es' && <FlagES />}
    </svg>
  );
}

function FlagUS() {
  const stripes = Array.from({ length: 7 }, (_, i) => i * 2);
  return (
    <>
      <rect width="20" height="14" fill="#f4f4f4" />
      {stripes.map((y) => (
        <rect key={y} y={y} width="20" height="1.08" fill="#b22234" />
      ))}
      <rect width="9" height="7.5" fill="#3c3b6e" />
      {[1.5, 4.5, 7.5].flatMap((x) =>
        [1.5, 3.75, 6].map((y) => (
          <circle key={`${String(x)}-${String(y)}`} cx={x} cy={y} r="0.55" fill="#f4f4f4" />
        )),
      )}
    </>
  );
}

function FlagBR() {
  return (
    <>
      <rect width="20" height="14" fill="#009b3a" />
      <path d="M10 1.6 18.2 7 10 12.4 1.8 7Z" fill="#fedf00" />
      <circle cx="10" cy="7" r="3.1" fill="#002776" />
      <path
        d="M7.05 6.3c1.9-.35 4.1.05 5.85 1.05"
        stroke="#f4f4f4"
        strokeWidth="0.55"
        fill="none"
      />
    </>
  );
}

function FlagES() {
  return (
    <>
      <rect width="20" height="14" fill="#c60b1e" />
      <rect y="3.5" width="20" height="7" fill="#ffc400" />
    </>
  );
}
