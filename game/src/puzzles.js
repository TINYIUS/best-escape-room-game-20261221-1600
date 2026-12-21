// puzzles.js — the escape chain. Three locks on one door, each opened by a
// different kind of clue: a silver key hidden behind the vent screws, a
// keypad code read off the stopped clock (7:42), and an iron key in a
// colour-dial safe whose order the ribbon books remember.
export const DIAL_COLORS = [
  { name: 'crimson', hex: '#a4123f' },
  { name: 'gold', hex: '#d9a521' },
  { name: 'violet', hex: '#7b4bb7' },
  { name: 'teal', hex: '#1f7a72' },
  { name: 'ivory', hex: '#e8ddc8' },
];
export const SAFE_ANSWER = ['crimson', 'gold', 'violet'];
export const KEYPAD_CODE = '742';

export const ITEMS = {
  brassKey: { name: 'Brass key', blurb: 'Warm from under the rug.' },
  screwdriver: { name: 'Screwdriver', blurb: 'Flat head, well used.' },
  silverKey: { name: 'Silver key', blurb: 'It smells of dust and rain.' },
  note: { name: 'Her note', blurb: 'Read it again.' },
  ironKey: { name: 'Iron key', blurb: 'Heavy as a promise.' },
};

export function freshState() {
  return {
    inventory: [],
    selected: null,
    rugSearched: false,
    drawerOpen: false,
    noteRead: false,
    ventOpen: false,
    paintingMoved: false,
    dials: [DIAL_COLORS[3], DIAL_COLORS[4], DIAL_COLORS[1]],
    safeOpen: false,
    chainOpen: false,
    keypadOpen: false,
    deadboltOpen: false,
    escaped: false,
    moves: 0,
    hintsUsed: 0,
    startedAt: Date.now(),
    lastProgressAt: Date.now(),
  };
}

export function locksOpen(state) {
  return [state.chainOpen, state.keypadOpen, state.deadboltOpen].filter(Boolean).length;
}

export function nextHint(state) {
  if (!state.rugSearched) return 'Something small and hard is hiding where feet would not feel it. Check under the rug.';
  if (!state.drawerOpen) return 'The brass key fits a lock at waist height. Try the desk drawer.';
  if (!state.noteRead) return 'Read her note — it names where the safe combination hides.';
  if (!state.ventOpen) return 'Four slotted screws guard the vent. The screwdriver turns them.';
  if (!state.chainOpen) return 'The silver key was made for the chain padlock on the door.';
  if (!state.keypadOpen) return 'The clock stopped at 7:42, the hour she left. Three digits, in order.';
  if (!state.paintingMoved) return 'The painting of the tower hangs a little too proud of the wall. Slide it aside.';
  if (!state.safeOpen) return 'Her ribbons, in order: crimson, gold, violet. Set the three dials so.';
  if (!state.deadboltOpen) return 'The iron key from the safe turns the deadbolt — the last lock.';
  return 'All three locks are open. Walk out into the morning.';
}

// Each hotspot click returns { message, toast?, overlay?, sound? } and may
// mutate state. Overlays ('keypad' | 'safe' | 'note' | 'clock' | 'books')
// are rendered by main.js.
export function clickHotspot(state, id) {
  state.moves += 1;
  const give = (item) => {
    if (!state.inventory.includes(item)) state.inventory.push(item);
    state.lastProgressAt = Date.now();
  };
  switch (id) {
    case 'rug': {
      if (!state.rugSearched) {
        state.rugSearched = true;
        give('brassKey');
        return { message: 'Under the turned corner of the rug: a brass key, still warm from the floorboards.', toast: 'Found: Brass key', sound: 'pickup' };
      }
      return { message: 'Only dust and a pale rectangle where the rug kept the sun away.', sound: 'tap' };
    }
    case 'desk': {
      if (state.drawerOpen) return { message: 'The drawer holds gear blanks and the smell of machine oil. Nothing more.', sound: 'tap' };
      if (state.selected === 'brassKey' || state.inventory.includes('brassKey')) {
        state.drawerOpen = true;
        state.selected = null;
        give('screwdriver');
        give('note');
        return { message: 'The brass key turns. Inside: a screwdriver, and a note in her hand. Click the note to read it.', toast: 'Found: Screwdriver + Her note', sound: 'unlock', overlay: 'note' };
      }
      return { message: 'The desk drawer is locked. Its keyhole is brass, worn bright.', sound: 'rattle' };
    }
    case 'vent': {
      if (state.ventOpen) return { message: 'The vent gapes dark and empty now.', sound: 'tap' };
      if (state.inventory.includes('screwdriver')) {
        state.ventOpen = true;
        give('silverKey');
        return { message: 'Four screws, four sighs of dust. Behind the grille, taped to the duct: a silver key.', toast: 'Found: Silver key', sound: 'unlock' };
      }
      return { message: 'The vent grille is held by four slotted screws. Fingernails will not do it.', sound: 'rattle' };
    }
    case 'padlock': {
      if (state.chainOpen) return { message: 'The chain hangs slack, its work done.', sound: 'tap' };
      if (state.inventory.includes('silverKey')) {
        state.chainOpen = true;
        state.lastProgressAt = Date.now();
        return { message: 'The silver key clicks home. Lock one of three falls open, chain sighing to the floor.', toast: 'Lock 1 open — the chain', sound: 'unlock' };
      }
      return { message: 'A heavy padlock on a heavier chain. It wants a silver key.', sound: 'rattle' };
    }
    case 'keypad': {
      if (state.keypadOpen) return { message: 'The keypad glows green and satisfied.', sound: 'tap' };
      return { message: 'Three digits. The room already told you them, in plain sight.', overlay: 'keypad', sound: 'tap' };
    }
    case 'clock': {
      return { message: 'The pendulum rests mid-swing. The hands stopped at 7:42 — the hour she left, kept like a pressed flower.', overlay: 'clock', sound: 'tap' };
    }
    case 'books': {
      return { message: 'Three books stand proud of the shelf, ribbons hanging: crimson, gold, violet — in that order, like a held breath.', overlay: 'books', sound: 'tap' };
    }
    case 'painting': {
      if (!state.paintingMoved) {
        state.paintingMoved = true;
        state.lastProgressAt = Date.now();
        return { message: 'The painting swings on a hidden hinge. Behind it: a wall safe with three colour dials.', toast: 'A safe behind the painting', sound: 'creak', overlay: 'safe' };
      }
      if (!state.safeOpen) return { message: 'Three dials, five colours each. The books remember the order.', overlay: 'safe', sound: 'tap' };
      return { message: 'The safe stands open and empty, its secret spent.', sound: 'tap' };
    }
    case 'window': {
      return { message: 'Barred, and three floors up. The moon is no help at all, but it is beautiful.', sound: 'tap' };
    }
    case 'door': {
      if (state.escaped) return { message: 'Morning. Real morning.', sound: 'win' };
      if (!state.deadboltOpen && state.inventory.includes('ironKey')) {
        state.deadboltOpen = true;
        state.lastProgressAt = Date.now();
        return { message: 'The iron key turns like it was always meant to. Lock three of three — open. Click the door once more.', toast: 'Lock 3 open — the deadbolt', sound: 'unlock' };
      }
      const open = locksOpen(state);
      if (open === 3) {
        state.escaped = true;
        return { message: 'The door opens on a rose-gold dawn. You are out — and the clock, behind you, begins to tick.', toast: 'You escaped!', sound: 'win', overlay: 'escaped' };
      }
      const shut = [
        state.chainOpen ? null : 'the chain',
        state.keypadOpen ? null : 'the keypad',
        state.deadboltOpen ? null : 'the deadbolt',
      ].filter(Boolean).join(', ');
      return { message: `The door does not move. Still shut: ${shut}. (${open} of 3 locks open)`, sound: 'rattle' };
    }
    default:
      return { message: 'Nothing there but lamplight.', sound: 'tap' };
  }
}

export function tryKeypad(state, entry) {
  if (entry === KEYPAD_CODE) {
    state.keypadOpen = true;
    state.lastProgressAt = Date.now();
    return { ok: true, message: '7-4-2. The keypad chirps green. Lock two of three — open.' };
  }
  return { ok: false, message: 'A flat buzz. The hour she left is written on the wall, if you look.' };
}

export function turnDial(state, index) {
  const current = DIAL_COLORS.indexOf(state.dials[index]);
  state.dials[index] = DIAL_COLORS[(current + 1) % DIAL_COLORS.length];
  const solved = state.dials.every((d, i) => d.name === SAFE_ANSWER[i]);
  if (solved && !state.safeOpen) {
    state.safeOpen = true;
    if (!state.inventory.includes('ironKey')) state.inventory.push('ironKey');
    state.lastProgressAt = Date.now();
    return { solved: true, message: 'Crimson, gold, violet. The safe sighs open: an iron key on green baize.' };
  }
  return { solved: false, message: null };
}

export const NOTE_TEXT = [
  '“If you are reading this, I have locked you in — forgive me.',
  'The clock stopped when I left; it keeps the hour for the keypad.',
  'The books remember the order of my ribbons.',
  'And what the vent hides opens the chain.',
  'Come and find me before the kettle boils. — M.”',
];
