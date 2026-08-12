/* Мелкая графика. Все иконки рисуются линией в 1.5 и наследуют цвет,
   поэтому в бирюзу их красит родитель, а не сами они. */

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function IconSun({ size = 17 }: { size?: number }) {
  return (
    <svg {...base} width={size} height={size}>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 3.4V1.6M12 22.4v-1.8M3.4 12H1.6M22.4 12h-1.8M6.1 6.1 4.8 4.8M19.2 19.2l-1.3-1.3M17.9 6.1l1.3-1.3M6.1 17.9l-1.3 1.3" />
    </svg>
  );
}

export function IconMoon({ size = 17 }: { size?: number }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M20 15.2A8.4 8.4 0 1 1 12.6 3.6 9.6 9.6 0 0 0 20 15.2z" />
    </svg>
  );
}

export function IconPhone({ size = 16 }: { size?: number }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M6.3 3.5h3l1.4 3.6-2 1.4a12 12 0 0 0 5.4 5.4l1.4-2 3.6 1.4v3a1.8 1.8 0 0 1-2 1.8A16.2 16.2 0 0 1 4.5 5.5a1.8 1.8 0 0 1 1.8-2z" />
    </svg>
  );
}

export function IconPin({ size = 16 }: { size?: number }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M12 21s6.4-5.4 6.4-10.2A6.4 6.4 0 0 0 5.6 10.8C5.6 15.6 12 21 12 21z" />
      <circle cx="12" cy="10.6" r="2.3" />
    </svg>
  );
}

export function IconClock({ size = 16 }: { size?: number }) {
  return (
    <svg {...base} width={size} height={size}>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 7.4V12l3 1.8" />
    </svg>
  );
}

export function IconMenu({ size = 20, open = false }: { size?: number; open?: boolean }) {
  return (
    <svg {...base} width={size} height={size}>
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
    </svg>
  );
}

export function IconStar({ size = 14, filled = true }: { size?: number; filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 1.5}
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3.4l2.6 5.5 5.9.8-4.3 4.2 1 6L12 17l-5.2 2.9 1-6-4.3-4.2 5.9-.8z" />
    </svg>
  );
}

/* Марки соцсетей рисуем заливкой, а не линией: в шестнадцати пикселях
   контурный самолётик или трубка перестают узнаваться. */
const mark = { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true };

export function IconTelegram({ size = 17 }: { size?: number }) {
  return (
    <svg {...mark} width={size} height={size}>
      <path d="M21.7 4.3 2.8 11.5c-1 .4-1 1.8.1 2.1l4.7 1.4 1.8 5.5c.3.8 1.2 1 1.7.4l2.5-2.7 4.7 3.4c.7.5 1.7.1 1.9-.7l3.2-15c.2-.9-.7-1.7-1.7-1.6zM9.6 14.6l8.6-5.9-6.9 6.8-.3 3.1z" />
    </svg>
  );
}

export function IconWhatsApp({ size = 17 }: { size?: number }) {
  return (
    <svg {...mark} width={size} height={size}>
      <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2 22.3l5.5-1.5A9.8 9.8 0 1 0 12 2.2zm0 1.8a8 8 0 0 1 6.5 12.6l-.3.5.9 3-3.1-.8-.5.3A8 8 0 1 1 12 4zm-3.5 4c-.2 0-.5.1-.8.4-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.9 4.5 4 2.2.9 2.7.7 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.5-.3l-1.9-.9c-.3-.1-.5-.2-.7.1l-.7.9c-.1.2-.3.2-.5.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.3-1.6-1.5-1.9-.1-.2 0-.4.1-.5l.5-.6c.1-.2.2-.3.3-.5v-.5l-.9-2c-.2-.5-.4-.4-.6-.4z" />
    </svg>
  );
}

export function IconVk({ size = 17 }: { size?: number }) {
  return (
    <svg {...mark} width={size} height={size}>
      <path d="M12.8 17.4c-5.5 0-8.9-3.9-9-10.3h2.9c.1 4.7 2.2 6.7 3.9 7.1V7.1h2.7v4.2c1.6-.2 3.3-2 3.9-4.2h2.7c-.4 2.7-2.2 4.5-3.4 5.2 1.3.6 3.3 2.2 4 5.1h-3c-.6-1.9-2.1-3.3-4.2-3.6v3.6z" />
    </svg>
  );
}
