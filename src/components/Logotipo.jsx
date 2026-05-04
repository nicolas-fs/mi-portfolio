const Logotipo = ({ className = "" }) => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`drop-shadow-[0_0_8px_rgba(212,175,55,0.4)] ${className}`}
  >
    {/* Fondo oscuro con borde dorado */}
    <rect x="2" y="2" width="44" height="44" rx="12" fill="#0a0f1e" />
    <rect
      x="2"
      y="2"
      width="44"
      height="44"
      rx="12"
      stroke="url(#gradiente-oro)"
      strokeWidth="2"
      fill="none"
    />

    {/* Letra N estilizada */}
    <path
      d="M14 32V16L24 28L24 16"
      stroke="url(#gradiente-oro)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />

    {/* Letra M estilizada */}
    <path
      d="M26 32V16L32 26L38 16V32"
      stroke="url(#gradiente-oro)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />

    {/* Punto decorativo */}
    <circle cx="24" cy="14" r="2" fill="#d4af37" />

    {/* Gradiente dorado */}
    <defs>
      <linearGradient id="gradiente-oro" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f5e6a3" />
        <stop offset="50%" stopColor="#d4af37" />
        <stop offset="100%" stopColor="#b8941f" />
      </linearGradient>
    </defs>
  </svg>
);

export default Logotipo;