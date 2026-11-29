type IconName =
  | "pen"
  | "brush"
  | "pencil"
  | "heart"
  | "sparkle"
  | "target"
  | "gem"
  | "chat"
  | "create"
  | "refine"
  | "deliver"
  | "custom"
  | "package"
  | "shield"
  | "star"
  | "leaf"
  | "gift"
  | "whatsapp"
  | "instagram"
  | "mail"
  | "location"
  | "arrowRight";

const paths: Record<IconName, React.ReactNode> = {
  pen: (
    <path d="M4 20 L4 16 L15 5 a2.5 2.5 0 0 1 3.5 3.5 L7.5 19.5 Z M13 7 L17 11" />
  ),
  brush: (
    <path d="M15 4 C18 4 20 6 20 9 C20 12 17 13 15 15 L9 21 L3 21 L3 15 L9 9 C11 7 12 4 15 4 Z M9 15 L13 11" />
  ),
  pencil: (
    <path d="M4 20 L4.8 16.2 L15.5 5.5 a2 2 0 0 1 2.8 2.8 L7.6 19 Z M13.5 8 L16.2 10.7" />
  ),
  heart: (
    <path d="M12 20 C6 16 3 12.5 3 9 a4 4 0 0 1 7.5 -2 a4 4 0 0 1 8.5 2 c0 3.5 -3 7 -9 11 Z" />
  ),
  sparkle: (
    <path d="M12 3 L13.2 9 L19 10.5 L13.2 12 L12 18 L10.8 12 L5 10.5 L10.8 9 Z" />
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="0.6" fill="currentColor" />
    </>
  ),
  gem: <path d="M6 4 H18 L22 9 L12 21 L2 9 Z M2 9 H22 M9 4 L12 9 L15 4" />,
  chat: (
    <path d="M4 5 H20 V16 H9 L4 20 Z" />
  ),
  create: <path d="M12 3 V8 M12 16 V21 M3 12 H8 M16 12 H21 M6 6 L9 9 M15 15 L18 18 M18 6 L15 9 M9 15 L6 18" />,
  refine: (
    <>
      <path d="M4 7 H14 M4 12 H20 M4 17 H11" />
      <circle cx="18" cy="7" r="2" />
      <circle cx="7" cy="12" r="2" fill="none" />
      <circle cx="15" cy="17" r="2" />
    </>
  ),
  deliver: <path d="M3 8 L12 3 L21 8 V17 L12 21 L3 17 Z M3 8 L12 12 L21 8 M12 12 V21" />,
  custom: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3 V5.5 M12 18.5 V21 M3 12 H5.5 M18.5 12 H21 M5.6 5.6 L7.3 7.3 M16.7 16.7 L18.4 18.4 M18.4 5.6 L16.7 7.3 M7.3 16.7 L5.6 18.4" />
    </>
  ),
  package: <path d="M3 8 L12 3 L21 8 V17 L12 21 L3 17 Z M3 8 L12 12 L21 8 M12 12 V21 M7 5.5 L16 10.5" />,
  shield: <path d="M12 3 L19 6 V11 C19 16 16 19.5 12 21 C8 19.5 5 16 5 11 V6 Z M8.5 12 L11 14.5 L15.5 9.5" />,
  star: <path d="M12 3 L14.6 9.2 L21.3 9.8 L16.2 14.1 L17.8 20.7 L12 17.1 L6.2 20.7 L7.8 14.1 L2.7 9.8 L9.4 9.2 Z" />,
  leaf: <path d="M20 4 C10 4 4 10 4 18 C4 19 4 20 4.2 21 C13 21 19 15 19 6 C19 5.3 19 4.6 19 4 Z M4.5 20.5 C9 16 12.5 12.5 19 6.5" />,
  gift: <path d="M4 9 H20 V13 H4 Z M5 13 H19 V21 H5 Z M12 9 V21 M12 9 C9 9 8 5 12 5 C16 5 15 9 12 9 Z" />,
  whatsapp: (
    <path d="M6.5 17.5 L4 20 L6.6 19.2 C8 20 9.4 20.4 11 20.4 C16 20.4 20 16.5 20 11.6 C20 6.7 16 3 11 3 C6 3 3 6.7 3 11.6 C3 13.5 3.6 15.2 4.7 16.5 M8.5 8.5 C8.2 9.5 8.8 10.8 9.7 11.8 C10.6 12.8 11.8 13.5 13 13.2 C13.5 13.1 14 12.4 14.1 11.9 C14.2 11.5 13.6 11 13.2 10.8 C12.9 10.6 12.6 10.5 12.4 10.8 C12.2 11 12 11.4 11.8 11.3 C11.3 11.1 10.7 10.6 10.4 10.1 C10.2 9.9 10.5 9.7 10.7 9.5 C10.9 9.3 10.9 9 10.8 8.7 C10.6 8.3 10.3 7.6 10 7.4 C9.6 7.2 9.1 7.3 8.9 7.7" />
  ),
  instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="16.2" cy="7.8" r="0.6" fill="currentColor" />
    </>
  ),
  mail: <path d="M4 6 H20 V18 H4 Z M4 6 L12 13 L20 6" />,
  location: (
    <path d="M12 21 C8 16.5 5 13 5 9.5 a7 7 0 0 1 14 0 C19 13 16 16.5 12 21 Z M12 12 a2.5 2.5 0 1 0 0 -5 a2.5 2.5 0 0 0 0 5 Z" />
  ),
  arrowRight: <path d="M4 12 H20 M14 6 L20 12 L14 18" />,
};

export default function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
