// shots.js — deterministic screenshot states (?shot=cover|keypad|safe|escaped).
// Each state is a real moment of play, reached by the same puzzle chain a
// player walks; nothing here draws anything the game itself cannot show.
import { DIAL_COLORS } from './puzzles.js';

export function applyShot(state, name) {
  if (!name) return null;
  if (name === 'cover') {
    // Mid-escape: rug searched, drawer open, vent open, painting aside,
    // four finds in the inventory, all three locks still on the door.
    state.rugSearched = true;
    state.drawerOpen = true;
    state.noteRead = true;
    state.ventOpen = true;
    state.paintingMoved = true;
    state.inventory = ['brassKey', 'screwdriver', 'note', 'silverKey'];
    state.selected = 'silverKey';
    return 'Four finds in hand. The chain, the keypad and the deadbolt still hold.';
  }
  if (name === 'keypad') {
    state.rugSearched = true;
    state.drawerOpen = true;
    state.noteRead = true;
    state.ventOpen = true;
    state.chainOpen = true;
    state.inventory = ['brassKey', 'screwdriver', 'note', 'silverKey'];
    return 'keypad';
  }
  if (name === 'safe') {
    state.rugSearched = true;
    state.drawerOpen = true;
    state.noteRead = true;
    state.ventOpen = true;
    state.chainOpen = true;
    state.keypadOpen = true;
    state.paintingMoved = true;
    state.dials = [DIAL_COLORS[0], DIAL_COLORS[1], DIAL_COLORS[3]];
    state.inventory = ['brassKey', 'screwdriver', 'note', 'silverKey'];
    return 'safe';
  }
  if (name === 'escaped') {
    state.rugSearched = true;
    state.drawerOpen = true;
    state.noteRead = true;
    state.ventOpen = true;
    state.chainOpen = true;
    state.keypadOpen = true;
    state.paintingMoved = true;
    state.safeOpen = true;
    state.deadboltOpen = true;
    state.escaped = true;
    state.dials = [DIAL_COLORS[0], DIAL_COLORS[1], DIAL_COLORS[2]];
    state.inventory = ['brassKey', 'screwdriver', 'note', 'silverKey', 'ironKey'];
    return 'Dawn, and the kettle is already on.';
  }
  return null;
}
