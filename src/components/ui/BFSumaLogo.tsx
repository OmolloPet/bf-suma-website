interface LogoProps {
  size?: number;
  className?: string;
}

export default function BFSumaLogo({ size = 40, className = '' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="BF Suma logo"
    >
      <g transform="translate(100,100)">
        <path d="M0,-80 A80,80 0 0,1 56,-57" stroke="#00B4CC" strokeWidth="14" fill="none" strokeLinecap="round" transform="rotate(0)" />
        <path d="M0,-80 A80,80 0 0,1 56,-57" stroke="#6B21A8" strokeWidth="14" fill="none" strokeLinecap="round" transform="rotate(45)" />
        <path d="M0,-80 A80,80 0 0,1 56,-57" stroke="#C0392B" strokeWidth="14" fill="none" strokeLinecap="round" transform="rotate(90)" />
        <path d="M0,-80 A80,80 0 0,1 56,-57" stroke="#E67E22" strokeWidth="14" fill="none" strokeLinecap="round" transform="rotate(135)" />
        <path d="M0,-80 A80,80 0 0,1 56,-57" stroke="#27AE60" strokeWidth="14" fill="none" strokeLinecap="round" transform="rotate(180)" />
        <path d="M0,-80 A80,80 0 0,1 56,-57" stroke="#00B4CC" strokeWidth="10" fill="none" strokeLinecap="round" transform="rotate(225)" opacity="0.7" />
        <path d="M0,-80 A80,80 0 0,1 56,-57" stroke="#6B21A8" strokeWidth="10" fill="none" strokeLinecap="round" transform="rotate(270)" opacity="0.7" />
        <path d="M0,-80 A80,80 0 0,1 56,-57" stroke="#E67E22" strokeWidth="10" fill="none" strokeLinecap="round" transform="rotate(315)" opacity="0.7" />
      </g>
    </svg>
  );
}
