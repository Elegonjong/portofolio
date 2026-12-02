import { useId } from 'react';
import { siGithub, siGmail, siInstagram, siWhatsapp } from 'simple-icons';

export function GitHubIcon({ size = 18, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d={siGithub.path} />
    </svg>
  );
}

export function LinkedInIcon({ size = 18, colored = true, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={colored ? '#0A66C2' : 'currentColor'}
      aria-hidden="true"
      {...props}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function InstagramIcon({ size = 18, colored = true, ...props }) {
  const gradId = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={colored ? `url(#${gradId})` : 'currentColor'}
      aria-hidden="true"
      {...props}
    >
      {colored && (
        <defs>
          <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F09433" />
            <stop offset="25%" stopColor="#E6683C" />
            <stop offset="50%" stopColor="#DC2743" />
            <stop offset="75%" stopColor="#CC2366" />
            <stop offset="100%" stopColor="#BC1888" />
          </linearGradient>
        </defs>
      )}
      <path d={siInstagram.path} />
    </svg>
  );
}

export function WhatsAppIcon({ size = 18, colored = true, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={colored ? `#${siWhatsapp.hex}` : 'currentColor'}
      aria-hidden="true"
      {...props}
    >
      <path d={siWhatsapp.path} />
    </svg>
  );
}

export function EmailIcon({ size = 18, colored = true, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={colored ? `#${siGmail.hex}` : 'currentColor'}
      aria-hidden="true"
      {...props}
    >
      <path d={siGmail.path} />
    </svg>
  );
}
