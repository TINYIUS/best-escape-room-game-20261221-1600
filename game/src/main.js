// main.js — wires the room canvas, inventory, overlays and clock together.
import { drawRoom, HOTSPOTS, W, H } from './room.js';
import {
  freshState, clickHotspot, tryKeypad, turnDial, nextHint,
  ITEMS, NOTE_TEXT, locksOpen,
} from './puzzles.js';
import { ITEM_ICONS } from './icons.js';
import { playSound } from './audio.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('room');
const ctx = canvas.getContext('2d');
const messageEl = document.getElementById('message');
const inventoryEl = document.getElementById('inventory');
const locksEl = document.getElementById('locks');
const toastEl = document.getElementById('toast');
const overlayEl = document.getElementById('overlay');
const readoutEl = document.getElementById('clock-readout');

let state = freshState();
let hoverId = null;
let toastTimer = null;
let keypadEntry = '';

const LOCK_NAMES = [
  ['chainOpen', 'Chain'],
  ['keypadOpen', 'Keypad'],
  ['deadboltOpen', 'Deadbolt'],
];

function say(text) {
  messageEl.textContent = text;
}
function toast(text) {
  toastEl.textContent = text;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

function renderLocks() {
  locksEl.innerHTML = LOCK_NAMES.map(([flag, name]) =>
    `<span class="lock-chip${state[flag] ? ' open' : ''}">${state[flag] ? '✓' : '🔒'} ${name}</span>`,
  ).join('');
}

function renderInventory() {
  const slots = [];
  for (let i = 0; i < 5; i++) {
    const item = state.inventory[i];
    if (item) {
      slots.push(
        `<div class="slot${state.selected === item ? ' selected' : ''}" data-item="${item}" title="${ITEMS[item].blurb}">` +
        `${ITEM_ICONS[item]}<span class="slot-name">${ITEMS[item].name}</span></div>`,
      );
    } else {
      slots.push('<div class="slot" aria-hidden="true"></div>');
    }
  }
  inventoryEl.innerHTML = slots.join('');
  inventoryEl.querySelectorAll('.slot[data-item]').forEach((el) => {
    el.addEventListener('click', () => {
      const item = el.dataset.item;
      if (item === 'note') {
        showOverlay('note');
        state.noteRead = true;
        return;
      }
      state.selected = state.selected === item ? null : item;
      say(state.selected
        ? `${ITEMS[item].name} in hand. ${ITEMS[item].blurb} Now click where it belongs.`
        : 'Put away.');
      playSound('tap');
      renderInventory();
    });
  });
}

function refresh() {
  renderLocks();
  renderInventory();
}

function closeOverlay() {
  overlayEl.hidden = true;
  overlayEl.innerHTML = '';
  keypadEntry = '';
}

function panel(html) {
  overlayEl.innerHTML = `<div class="panel">${html}<br><button class="close-btn" type="button">Step back</button></div>`;
  overlayEl.hidden = false;
  overlayEl.querySelector('.close-btn').addEventListener('click', closeOverlay);
  overlayEl.addEventListener('click', (e) => {
    if (e.target === overlayEl) closeOverlay();
  });
}

function showKeypad() {
  keypadEntry = '';
  const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9, 'C', 0, '↵'];
  panel(`
    <h2>The Keypad Lock</h2>
    <p>Three digits, kept somewhere in plain sight.</p>
    <div class="keypad-display" id="kp-display">_ _ _</div>
    <div class="keypad-grid">
      ${digits.map((d) => `<button type="button" data-digit="${d}">${d}</button>`).join('')}
    </div>`);
  const display = document.getElementById('kp-display');
  const paint = () => {
    display.textContent = [0, 1, 2].map((i) => keypadEntry[i] ?? '_').join(' ');
  };
  overlayEl.querySelectorAll('[data-digit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = btn.dataset.digit;
      if (d === 'C') {
        keypadEntry = '';
        playSound('tap');
      } else if (d === '↵') {
        submitKeypad();
        return;
      } else if (keypadEntry.length < 3) {
        keypadEntry += d;
        playSound('key');
        if (keypadEntry.length === 3) {
          paint();
          setTimeout(submitKeypad, 260);
          return;
        }
      }
      paint();
    });
  });
  function submitKeypad() {
    const result = tryKeypad(state, keypadEntry);
    say(result.message);
    if (result.ok) {
      playSound('unlock');
      toast('Lock 2 open — the keypad');
      closeOverlay();
      refresh();
    } else {
      playSound('buzz');
      keypadEntry = '';
      paint();
    }
  }
}

function showSafe() {
  panel(`
    <h2>The Colour Safe</h2>
    <p>Three dials. Click a dial to turn it.<br>The books remember the order of her ribbons.</p>
    <div class="dials">
      ${state.dials.map((d, i) => `
        <div class="dial" data-dial="${i}">
          <div class="wheel" style="background: radial-gradient(circle at 35% 30%, ${d.hex}, #14100a 130%)"></div>
          <div class="dial-name" style="color:${d.hex === '#e8ddc8' ? '#e8ddc8' : d.hex}">${d.name}</div>
        </div>`).join('')}
    </div>`);
  overlayEl.querySelectorAll('[data-dial]').forEach((el) => {
    el.addEventListener('click', () => {
      const result = turnDial(state, Number(el.dataset.dial));
      playSound('dial');
      if (result.solved) {
        say(result.message);
        playSound('unlock');
        toast('Found: Iron key');
        closeOverlay();
        refresh();
      } else {
        showSafe();
      }
    });
  });
}

function showOverlay(kind) {
  if (kind === 'keypad') return showKeypad();
  if (kind === 'safe') return showSafe();
  if (kind === 'note') {
    overlayEl.innerHTML = `<div><div class="note-paper">${NOTE_TEXT.join('<br>')}</div>
      <div style="text-align:center"><button class="close-btn" type="button" style="margin-top:18px;font-family:inherit;font-size:15px;cursor:pointer;background:linear-gradient(#4a3a22,#332712);color:#ecd9a8;border:1px solid #8a6f3f;border-radius:6px;padding:7px 22px">Fold it away</button></div></div>`;
    overlayEl.hidden = false;
    overlayEl.querySelector('.close-btn').addEventListener('click', closeOverlay);
    return undefined;
  }
  if (kind === 'clock') {
    panel(`<h2>The Stopped Clock</h2>
      <p>The pendulum rests mid-swing, arrested like a held breath.<br>
      The hands keep the hour she left: <strong style="color:#f0dfae">seven forty-two</strong>.<br>
      <em>tempus fugit</em> — but not tonight. Tonight it waits.</p>`);
    return undefined;
  }
  if (kind === 'books') {
    panel(`<h2>The Ribbon Books</h2>
      <p>Three volumes stand proud of the shelf, their ribbons hanging<br>
      like bookmarks in a story only she could read:</p>
      <p style="font-size:22px;margin-top:10px">
        <span style="color:#e0507f">crimson</span> ·
        <span style="color:#e8bc4a">gold</span> ·
        <span style="color:#a87fe0">violet</span>
      </p>
      <p style="margin-top:8px">In that order. She was particular about order.</p>`);
    return undefined;
  }
  if (kind === 'escaped') {
    const secs = Math.floor((Date.now() - state.startedAt) / 1000);
    const mm = String(Math.floor(secs / 60)).padStart(2, '0');
    const ss = String(secs % 60).padStart(2, '0');
    panel(`<h2>🌅 You Escaped</h2>
      <p>The door opens on a rose-gold dawn, and somewhere below<br>
      a kettle begins to sing. She kept her promise after all.</p>
      <p style="margin-top:12px">Time in the room: <strong style="color:#f0dfae">${mm}:${ss}</strong> ·
      Clicks: <strong style="color:#f0dfae">${state.moves}</strong> ·
      Hints: <strong style="color:#f0dfae">${state.hintsUsed}</strong></p>`);
    return undefined;
  }
  return undefined;
}

function hotspotAt(px, py) {
  // smallest matching hotspot wins, so locks beat the door behind them
  let best = null;
  for (const spot of HOTSPOTS) {
    if (px >= spot.x && px <= spot.x + spot.w && py >= spot.y && py <= spot.y + spot.h) {
      if (!best || spot.w * spot.h < best.w * best.h) best = spot;
    }
  }
  return best;
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

canvas.addEventListener('mousemove', (event) => {
  const p = canvasPoint(event);
  const spot = hotspotAt(p.x, p.y);
  hoverId = spot ? spot.id : null;
  canvas.style.cursor = spot ? 'pointer' : 'default';
});
canvas.addEventListener('mouseleave', () => { hoverId = null; });
canvas.addEventListener('click', (event) => {
  if (!overlayEl.hidden) return;
  const p = canvasPoint(event);
  const spot = hotspotAt(p.x, p.y);
  if (!spot) {
    say('Lamplight, dust, and the ticking that is not there.');
    return;
  }
  const result = clickHotspot(state, spot.id);
  say(result.message);
  if (result.toast) toast(result.toast);
  if (result.sound) playSound(result.sound);
  if (result.overlay) showOverlay(result.overlay);
  refresh();
});

document.getElementById('hint-btn').addEventListener('click', () => {
  const stalledFor = Date.now() - state.lastProgressAt;
  state.hintsUsed += 1;
  say((stalledFor < 20000 && state.moves > 2 ? 'Patience — but very well. ' : 'A whisper from the room: ') + nextHint(state));
  playSound('tap');
});
document.getElementById('restart-btn').addEventListener('click', () => {
  state = freshState();
  closeOverlay();
  say('The door is chained, keyed and coded. The clock stopped at the hour she left.');
  refresh();
  playSound('creak');
});
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeOverlay();
  if (!overlayEl.hidden && /^[0-9]$/.test(event.key)) {
    const btn = overlayEl.querySelector(`[data-digit="${event.key}"]`);
    if (btn) btn.click();
  }
  if (event.key.toLowerCase() === 'h' && overlayEl.hidden) {
    document.getElementById('hint-btn').click();
  }
});

function tickClock() {
  if (state.escaped) return;
  const secs = Math.floor((Date.now() - state.startedAt) / 1000);
  readoutEl.textContent =
    `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
}
setInterval(tickClock, 500);

const shot = new URLSearchParams(location.search).get('shot');
const shotResult = applyShot(state, shot);
if (shotResult === 'keypad' || shotResult === 'safe') {
  say(shotResult === 'keypad'
    ? 'The chain is off. Three digits stand between you and the dawn.'
    : 'Two locks open. The safe wants the order of her ribbons.');
  showOverlay(shotResult);
} else if (shotResult) {
  say(shotResult);
}
refresh();
void locksOpen;

function frame(t) {
  drawRoom(ctx, state, shot ? 4200 : t, shot ? null : hoverId);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
