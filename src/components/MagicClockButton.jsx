/**
 * Botón de la intro: reloj con carátula de ajedrez y texto curvo alrededor
 * ("DALE CLIC PARA ... EMPEZAR LA MAGIA"). Todo es SVG, escala con su contenedor.
 */
export default function MagicClockButton({ onClick, top = "Dale clic para", bottom = "Empezar la magia", className = "" }) {
  const roman = [
    ["XII", 120, 63],
    ["III", 177, 124],
    ["VI", 120, 185],
    ["IX", 63, 124],
  ];
  const suits = [
    [79, 79],
    [161, 79],
    [79, 161],
    [161, 161],
  ];

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${top} ${bottom}`}
      className={`pulse-soft block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine ${className}`}
    >
      <svg viewBox="0 0 240 240" className="h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <path id="arc-top" d="M 36,120 A 84,84 0 0 1 204,120" />
          <path id="arc-bottom" d="M 20,120 A 100,100 0 0 0 220,120" />
          <pattern id="checker" width="16" height="16" patternUnits="userSpaceOnUse" x="120" y="120">
            <rect width="16" height="16" fill="#b3121f" />
            <rect width="8" height="8" fill="#1a1a1a" />
            <rect x="8" y="8" width="8" height="8" fill="#1a1a1a" />
          </pattern>
          <clipPath id="face">
            <circle cx="120" cy="120" r="42" />
          </clipPath>
        </defs>

        {/* Texto curvo */}
        <g fill="#7d0b14" style={{ fontFamily: "var(--font-hand)", fontSize: 19, letterSpacing: 1.5, textTransform: "uppercase" }}>
          <text textAnchor="middle">
            <textPath href="#arc-top" startOffset="50%">{top}</textPath>
          </text>
          <text textAnchor="middle">
            <textPath href="#arc-bottom" startOffset="50%">{bottom}</textPath>
          </text>
        </g>

        {/* Reloj */}
        <circle cx="120" cy="120" r="74" fill="#6b4a2a" />
        <circle cx="120" cy="120" r="71" fill="#c9a36a" />
        <circle cx="120" cy="120" r="66" fill="#f3e7cf" />
        <circle cx="120" cy="120" r="43" fill="#3a2a1a" />
        <g clipPath="url(#face)">
          <rect x="70" y="70" width="100" height="100" fill="url(#checker)" />
        </g>

        {/* Números romanos y detalles */}
        <g fill="#2b1d17" textAnchor="middle" style={{ fontFamily: "Georgia, serif", fontSize: 11, fontWeight: 700 }}>
          {roman.map(([t, x, y]) => (
            <text key={t} x={x} y={y + 4}>{t}</text>
          ))}
        </g>
        {suits.map(([x, y], i) =>
          i % 2 === 0 ? (
            <polygon key={i} points={`${x},${y - 5} ${x + 3.5},${y} ${x},${y + 5} ${x - 3.5},${y}`} fill="#b3121f" />
          ) : (
            <circle key={i} cx={x} cy={y} r="3.5" fill="#1a1a1a" />
          ),
        )}

        {/* Play */}
        <path d="M108 100 L146 120 L108 140Z" fill="#fff" />
      </svg>
    </button>
  );
}
