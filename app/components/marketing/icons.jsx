function createIcon(path) {
  return function IconShape({ className = '' }) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className={className}
      >
        {path}
      </svg>
    );
  };
}

const CloudIcon = createIcon(
  <>
    <path d="M7 18h9a4 4 0 0 0 1-7.87A6 6 0 0 0 5.62 9.1 3.5 3.5 0 0 0 7 18Z" />
    <path d="m12 8 2 2-2 2" />
    <path d="M10 10h4" />
  </>,
);

const ShieldIcon = createIcon(
  <>
    <path d="M12 3.5 5.5 6v5.2c0 4.2 2.8 8.1 6.5 9.3 3.7-1.2 6.5-5.1 6.5-9.3V6L12 3.5Z" />
    <path d="m9.6 12.2 1.7 1.8 3.3-3.7" />
  </>,
);

const PulseIcon = createIcon(
  <>
    <path d="M4 12h3l2-4 3 8 2-4h6" />
    <path d="M12 21c-4.97 0-9-4.03-9-9s4.03-9 9-9 9 4.03 9 9" />
  </>,
);

const LayersIcon = createIcon(
  <>
    <path d="m12 4 8 4-8 4-8-4 8-4Z" />
    <path d="m4 12 8 4 8-4" />
    <path d="m4 16 8 4 8-4" />
  </>,
);

const iconMap = {
  cloud: CloudIcon,
  shield: ShieldIcon,
  pulse: PulseIcon,
  layers: LayersIcon,
};

export function Icon({ name, className = '' }) {
  const SelectedIcon = iconMap[name];

  if (!SelectedIcon) {
    return null;
  }

  return <SelectedIcon className={className} />;
}
