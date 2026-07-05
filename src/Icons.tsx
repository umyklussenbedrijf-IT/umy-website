type IconProps = { className?: string };

const s = (p: IconProps) => ({
  className: p.className,
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export const ServiceIcon = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case "renovate":
      return (
        <svg {...s({ className })}>
          <path d="M3 21h18" />
          <path d="M5 21V8l7-5 7 5v13" />
          <path d="M9 21v-6h6v6" />
        </svg>
      );
    case "veranda":
      return (
        <svg {...s({ className })}>
          <path d="M3 10 12 4l9 6" />
          <path d="M4 10v11M20 10v11M4 21h16" />
          <path d="M8 14h8v7H8z" />
        </svg>
      );
    case "paint":
      return (
        <svg {...s({ className })}>
          <rect x="3" y="3" width="14" height="7" rx="1.5" />
          <path d="M17 6h2.5A1.5 1.5 0 0 1 21 7.5V11a2 2 0 0 1-2 2h-7" />
          <path d="M12 13v3.5M12 16.5a2 2 0 0 0-2 2V21h4v-2.5a2 2 0 0 0-2-2Z" />
        </svg>
      );
    case "plaster":
      return (
        <svg {...s({ className })}>
          <path d="M14 3 3 14l4 4L21 4 18 1Z" transform="translate(0 1)" />
          <path d="M4 13h11" />
          <path d="M2 22h20" />
        </svg>
      );
    case "tile":
      return (
        <svg {...s({ className })}>
          <rect x="3" y="3" width="7.5" height="7.5" rx="1" />
          <rect x="13.5" y="3" width="7.5" height="7.5" rx="1" />
          <rect x="3" y="13.5" width="7.5" height="7.5" rx="1" />
          <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1" />
        </svg>
      );
    case "floor":
      return (
        <svg {...s({ className })}>
          <path d="M3 7h18M3 12h18M3 17h18" />
          <path d="M8 7v5M14 12v5M16 7v5M10 12v5" />
        </svg>
      );
    case "garden":
      return (
        <svg {...s({ className })}>
          <path d="M12 21c4-3 6-6 6-10a6 6 0 1 0-12 0c0 4 2 7 6 10Z" />
          <path d="M12 11v6M9.5 13l2.5 2 2.5-2" />
        </svg>
      );
    case "wrench":
      return (
        <svg {...s({ className })}>
          <path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L4 16.8 7.2 20l5.3-5.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.3-.4-.4-2.3 2.3-2.9Z" />
        </svg>
      );
    default:
      return <svg {...s({ className })} />;
  }
};

export const WhatsAppIcon = ({ className }: IconProps) => (
  <svg className={className} width={24} height={24} viewBox="0 0 24 24" fill="currentColor">
    <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.157 5.335 5.495 0 12.05 0a11.82 11.82 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.82 9.82 0 0 0 1.523 5.26l-.999 3.648 3.965-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
  </svg>
);

export const PhoneIcon = ({ className }: IconProps) => (
  <svg {...s({ className })}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

export const MailIcon = ({ className }: IconProps) => (
  <svg {...s({ className })}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m2 7 10 6 10-6" />
  </svg>
);

export const PinIcon = ({ className }: IconProps) => (
  <svg {...s({ className })}>
    <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const InstagramIcon = ({ className }: IconProps) => (
  <svg {...s({ className })}>
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);

export const TikTokIcon = ({ className }: IconProps) => (
  <svg className={className} width={24} height={24} viewBox="0 0 24 24" fill="currentColor">
    <path d="M16.6 5.82a4.28 4.28 0 0 1-1.06-2.82h-3.2v12.78a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 1 1 .8-5.05V9.95a5.78 5.78 0 1 0 5 5.72V9.01a7.34 7.34 0 0 0 4.3 1.38V7.18a4.28 4.28 0 0 1-3.25-1.36Z" />
  </svg>
);

export const FacebookIcon = ({ className }: IconProps) => (
  <svg className={className} width={24} height={24} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
  </svg>
);

export const ArrowIcon = ({ className }: IconProps) => (
  <svg {...s({ className })}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const CheckIcon = ({ className }: IconProps) => (
  <svg {...s({ className })}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
