export function BrandIcon({ size = 42, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="aventónBg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f2942" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="42" height="42" rx="12" fill="url(#aventónBg)" />
      {/* Camino / curva veredal */}
      <path
        d="M11 35C16 31 20 31 24 35C28 39 32 39 37 34"
        stroke="#fbbf24"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Pin de aventón / ruta */}
      <path
        d="M24 10C18.7533 10 14.5 14.1487 14.5 19.2667C14.5 26.2167 24 33 24 33C24 33 33.5 26.2167 33.5 19.2667C33.5 14.1487 29.2467 10 24 10Z"
        fill="#ffffff"
      />
      {/* Silueta frontal compacta del vehículo */}
      <rect x="19.5" y="17.2" width="9" height="5.2" rx="1.6" fill="#0f2942" />
      <circle cx="21.3" cy="23.4" r="1.2" fill="#f59e0b" />
      <circle cx="26.7" cy="23.4" r="1.2" fill="#f59e0b" />
    </svg>
  );
}