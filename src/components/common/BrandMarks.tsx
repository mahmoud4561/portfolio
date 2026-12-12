import { useState } from 'react';
import { POSTER_ASSET_PATH } from '../../data/profile';

export function MonogramMA({
  className = 'h-7 w-auto',
  textClassName,
}: {
  className?: string;
  textClassName?: string;
}) {
  return (
    <svg
      viewBox="0 0 72 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      direction="ltr"
      style={{ direction: 'ltr' }}
      className={className}
      aria-hidden="true"
    >
      <text
        x="2"
        y="30"
        fill="#D8BC8E"
        textAnchor="start"
        direction="ltr"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="33"
        fontWeight="400"
        letterSpacing="-1.5"
        className={textClassName}
      >
        MA
      </text>
      <line x1="2" y1="36" x2="54" y2="36" stroke="#D8BC8E" strokeOpacity="0.45" strokeWidth="1" />
    </svg>
  );
}

export function SignatureSVG({ className = 'h-10 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      direction="ltr"
      style={{ direction: 'ltr' }}
      className={className}
      aria-hidden="true"
    >
      <text
        x="2"
        y="29"
        fill="#D8BC8E"
        textAnchor="start"
        direction="ltr"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontStyle="italic"
        fontSize="24"
        letterSpacing="0.4"
      >
        Mahmoud Abdelzaher
      </text>
      <path
        d="M4 37 C68 33, 152 33, 224 36"
        stroke="#D8BC8E"
        strokeWidth="0.9"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function EditorialStar({ className = 'w-4 h-4 text-[#D8BC8E]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 1.5L14.4 9.6L22.5 12L14.4 14.4L12 22.5L9.6 14.4L1.5 12L9.6 9.6L12 1.5Z" />
    </svg>
  );
}

export function GoldSilkRibbon({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="goldSilkA" x1="0" y1="0" x2="360" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D8BC8E" stopOpacity="0.02" />
          <stop offset="48%" stopColor="#D8BC8E" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#8C6E42" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id="goldSilkB" x1="340" y1="10" x2="40" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3DFB9" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#B89763" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#09090A" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="goldGlow" cx="65%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#D8BC8E" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#09090A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="360" height="220" fill="url(#goldGlow)" />
      <path
        d="M-20 205 C65 165, 130 95, 225 48 C275 23, 320 12, 380 8 L380 42 C305 50, 235 86, 175 142 C115 198, 45 218, -20 225 Z"
        fill="url(#goldSilkA)"
      />
      <path
        d="M40 225 C120 175, 195 105, 290 62 C325 46, 350 42, 380 40"
        stroke="url(#goldSilkB)"
        strokeWidth="1.5"
      />
      <path
        d="M85 225 C165 182, 230 125, 340 88"
        stroke="#D8BC8E"
        strokeOpacity="0.3"
        strokeWidth="1"
      />
      <path
        d="M155 -10 C190 55, 225 110, 365 155"
        stroke="#D8BC8E"
        strokeOpacity="0.22"
        strokeWidth="1"
      />
    </svg>
  );
}

interface PortraitCropProps {
  alt: string;
  variant?: 'hero' | 'about';
  grayscaleHover?: boolean;
  className?: string;
}

/**
 * Displays Mahmoud's portrait cropped cleanly from the attached editorial poster
 * at /assets/aistudio/Gemini_Generated_Image_5gkagm5gkagm5gka_7e0e1eb0.png.
 * Uses physical left positioning so RTL mode never shifts the photograph off-center,
 * and applies a studio obsidian vignette to melt background edges cleanly.
 */
export function PortraitCrop({
  alt,
  variant = 'hero',
  grayscaleHover = false,
  className = '',
}: PortraitCropProps) {
  const [failed, setFailed] = useState(false);

  // Physical left/top coordinates tuned to center Mahmoud's face & shoulders
  // cleanly inside the frame in both LTR and RTL modes.
  const imgStyle =
    variant === 'hero'
      ? { width: '214%', left: '-60%', top: '-7.5%' }
      : { width: '234%', left: '-70%', top: '-8%' };

  return (
    <div
      dir="ltr"
      className={`relative overflow-hidden rounded-2xl bg-[#0C0B0A] border border-[#D8BC8E]/25 ${className}`}
    >
      {!failed ? (
        <>
          <img
            src={POSTER_ASSET_PATH}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            style={imgStyle}
            className={`absolute max-w-none h-auto pointer-events-none select-none transition-all duration-500 ease-out ${
              grayscaleHover ? 'grayscale hover:grayscale-0 group-hover:grayscale-0' : ''
            }`}
          />
          {/* Sculpted studio portrait vignette to mask side poster letters into deep obsidian */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 58% 72% at 50% 48%, rgba(9, 9, 10, 0) 44%, rgba(9, 9, 10, 0.78) 76%, rgba(9, 9, 10, 0.98) 95%)',
            }}
          />
          {/* Upper side-corner studio shadow for clean headroom */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-32"
            style={{
              background:
                'linear-gradient(90deg, rgba(9, 9, 10, 0.96) 0%, rgba(9, 9, 10, 0.2) 26%, rgba(9, 9, 10, 0) 50%, rgba(9, 9, 10, 0.2) 74%, rgba(9, 9, 10, 0.96) 100%)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
            style={{
              background:
                'linear-gradient(to top, rgba(9, 9, 10, 0.95) 0%, rgba(9, 9, 10, 0.35) 55%, transparent 100%)',
            }}
          />
        </>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
          <MonogramMA className="h-10 w-auto" />
          <p className="font-mono text-xs text-[#A49B8E]">{alt}</p>
        </div>
      )}
    </div>
  );
}
