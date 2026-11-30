import type { SVGProps } from 'react';

/** One stroke weight (2) and round caps across every icon in the builder. */
function Icon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    />
  );
}

export const PlusIcon = () => (
  <Icon>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);

export const MinusIcon = () => (
  <Icon>
    <path d="M5 12h14" />
  </Icon>
);

export const SearchIcon = () => (
  <Icon>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </Icon>
);

export const TrashIcon = () => (
  <Icon>
    <path d="M4 7h16M10 7V4.5h4V7M6.5 7l1 12.5h9l1-12.5" />
  </Icon>
);

export const ChevronUpIcon = () => (
  <Icon>
    <path d="m6 14 6-6 6 6" />
  </Icon>
);

/** An open gift box: lid and body with a ribbon. */
export const GiftIcon = () => (
  <Icon>
    <path d="M4 10h16v10H4zM3 6.5h18V10H3zM12 6.5V20" />
    <path d="M12 6.5C10 3 6.5 3.5 7.5 5.5c.7 1.2 2.9 1 4.5 1ZM12 6.5c2-3.5 5.5-3 4.5-1-.7 1.2-2.9 1-4.5 1Z" />
  </Icon>
);

/** A speech bubble: stands for the WhatsApp chat without using the brand glyph. */
export const ChatIcon = () => (
  <Icon>
    <path d="M4 5.5h16v10.5H10.5L6 19.5V16H4z" />
    <path d="M8.5 10h7" />
  </Icon>
);

/** Triangle with an exclamation mark, used with every error message. */
export const AlertIcon = () => (
  <Icon width="18" height="18">
    <path d="M12 4 21 19.5H3z" />
    <path d="M12 10v4.5M12 17.2v.01" />
  </Icon>
);

export const CheckIcon = () => (
  <Icon>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Icon>
);
