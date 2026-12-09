export default function Logo({ light = false }) {
  return (
    <span className={`brand ${light ? "brand-light" : ""}`}>
      <svg className="brand-mark" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" fill="#141414" />
        <path
          fill="#F5C518"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinejoin="round"
          d="M16 8 L32 24 L48 8 L56 16 L40 32 L56 48 L48 56 L32 40 L16 56 L8 48 L24 32 L8 16 Z"
        />
      </svg>
      <span className="brand-word">
        <strong>HOME</strong>
        <small>Вътрешни ремонти</small>
      </span>
    </span>
  );
}
