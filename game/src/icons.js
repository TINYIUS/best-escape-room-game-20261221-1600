// icons.js — hand-drawn inline SVG for the inventory slots.
function keyIcon(color, dark) {
  return `<svg viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="15" cy="15" r="9" fill="none" stroke="${color}" stroke-width="5"/>
    <path d="M21 21 L40 40" stroke="${color}" stroke-width="5" stroke-linecap="round"/>
    <path d="M33 33 L40 29 M37 37 L44 33" stroke="${dark}" stroke-width="4" stroke-linecap="round"/>
  </svg>`;
}

export const ITEM_ICONS = {
  brassKey: keyIcon('#d9a521', '#8a5f10'),
  silverKey: keyIcon('#d7dce6', '#8a93a6'),
  ironKey: keyIcon('#5a606e', '#2c3038'),
  screwdriver: `<svg viewBox="0 0 48 48" aria-hidden="true">
    <path d="M8 40 L26 22" stroke="#c9ccd4" stroke-width="5" stroke-linecap="round"/>
    <path d="M5 43 L10 38" stroke="#8a93a6" stroke-width="6" stroke-linecap="round"/>
    <rect x="24" y="8" width="15" height="15" rx="4" transform="rotate(45 31.5 15.5)" fill="#a4123f"/>
    <path d="M27 12 L36 21" stroke="#f0dfae" stroke-width="2.5"/>
  </svg>`,
  note: `<svg viewBox="0 0 48 48" aria-hidden="true">
    <rect x="10" y="6" width="28" height="36" rx="2" fill="#f3e6c4" transform="rotate(-4 24 24)"/>
    <path d="M16 16 H32 M16 23 H32 M16 30 H27" stroke="#7a5a34" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="32" cy="36" r="5" fill="#a4123f"/>
  </svg>`,
};
