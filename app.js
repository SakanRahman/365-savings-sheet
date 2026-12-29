'use strict';

const DAYS = 365;
const GOAL_TOTAL = DAYS * (DAYS + 1) / 2; // 66,795
const KEY = 'jomar-khata';
const BANDS = [
  { id: 'low', from: 1, to: 100 },
  { id: 'mid', from: 101, to: 230 },
  { id: 'high', from: 231, to: 365 },
];

const TEXT = {
  bn: {
    title: '৩৬৫ দিনের জমার খাতা: বছর শেষে ৬৬,৭৯৫ টাকা',
    switchTo: 'English',
    low: 'হাতে কম', mid: 'মোটামুটি', high: 'ভালোই',
    pickHint: 'একটা বেছে নাও, খাতা থেকে মানানসই একটা সংখ্যা দেব। নিচের খাতায় নিজেও বেছে কাটতে পারো।',
    todayDone: a => `আজ ${a} জমিয়েছো। চাইলে আরও একটা কাটতে পারো।`,
    left: n => `${n}টা বাকি`,
    save: a => `${a} জমালাম`,
    progress: (n, rest) => `৩৬৫টার মধ্যে ${n}টা কাটা। আর ${rest} বাকি।`,
    before: (d, n) => `চ্যালেঞ্জ শুরু ${d}, আর ${n} দিন বাকি।`,
    onTrack: d => `আজ ${d} নম্বর দিন। তুমি ঠিক পথেই আছো।`,
    ahead: n => `তুমি ${n} দিন এগিয়ে আছো।`,
    behind: n => `${n} দিন পিছিয়ে আছো। একদিনে দুটো কেটে ধরে ফেলো।`,
    over: n => `বছর শেষ, তবে ${n}টা সংখ্যা এখনো বাকি। কাটতে থাকো।`,
    goalPh: 'যেমন: প্রথম ব্যবসা',
    sheetTitle: y => `${y} সালের খাতা`,
    cellOpen: a => `${a}, এখনো বাকি`,
    cellDone: (a, d) => `${a}, ${d} তারিখে জমা`,
    savedToast: a => `${a} জমা হলো।`,
    removedToast: a => `${a} আবার খাতায় ফিরেছে।`,
    undo: 'ফিরিয়ে নাও',
    pot: n => `মাটির ব্যাংক, ৩৬৫টা ফোঁটার মধ্যে ${n}টা আঁকা`,
    resetAsk: n => `কাটা ${n}টা সংখ্যার হিসাব মুছে যাবে। ব্যাকআপ না থাকলে আর ফেরানো যাবে না।`,
    resetYes: 'সব মুছে দাও',
    restoreAsk: (a, b) => `ব্যাকআপে ${a}টা সংখ্যা কাটা আছে। এখনকার খাতার ${b}টার জায়গায় সেটা বসবে।`,
    restoreYes: 'ব্যাকআপ ফেরাও',
    restored: 'ব্যাকআপ ফিরে এসেছে।',
    badFile: 'এই ফাইলটা ৩৬৫ দিনের জমার খাতার ব্যাকআপ নয়। যে .json ফাইলটা এখান থেকে নামিয়েছিলে, সেটা দাও।',
    noStore: 'এই ব্রাউজারে হিসাব সেভ হচ্ছে না। প্রাইভেট মোড বন্ধ করো, অথবা এখনই ব্যাকআপ নামাও।',
    cancel: 'থাক',
    eventTitle: 'আজকের টাকা জমাও',
    eventText: 'খাতা থেকে একটা সংখ্যা বেছে নাও, তত টাকা জমাও, তারপর সংখ্যাটা কেটে দাও।',
    fileToast: 'রিমাইন্ডার ফাইল নেমেছে। ফাইলটা খুলে ক্যালেন্ডারে যোগ করো।',
  },
  en: {
    title: 'The 365 Savings Sheet: save ৳66,795 in a year',
    switchTo: 'বাংলা',
    name: 'The 365 Savings Sheet',
    headline: 'Cross off one number a day. End the year with ৳66,795.',
    ask: 'How much can you spare today?',
    low: 'Not much', mid: 'Some', high: 'Plenty',
    another: 'Give me another',
    pickHint: 'Choose one and you’ll get a number to match. You can also cross off any number yourself on the sheet below.',
    todayDone: a => `You saved ${a} today. You can cross off another if you like.`,
    left: n => `${n} left`,
    save: a => `I saved ${a}`,
    doneTitle: 'All 365 numbers are crossed off!',
    doneText: 'Time to break the bank. The full ৳66,795 is yours.',
    saved: 'Saved',
    progress: (n, rest) => `${n} of 365 crossed off. ${rest} to go.`,
    before: (d, n) => `The challenge starts ${d}, ${n} ${n === '1' ? 'day' : 'days'} from now.`,
    onTrack: d => `Today is day ${d}. You’re on track.`,
    ahead: n => `You’re ${n} ${n === '1' ? 'day' : 'days'} ahead.`,
    behind: n => `You’re ${n} ${n === '1' ? 'day' : 'days'} behind. Cross off two in a day to catch up.`,
    over: n => `The year is over with ${n} left. Keep crossing them off.`,
    goal: 'What are you saving for?',
    goalPh: 'e.g. my first business',
    sheetTitle: y => `The ${y} sheet`,
    sheetHint: 'Tap the number that matches what you saved. Tap it again if you made a mistake.',
    cellOpen: a => `${a}, not saved yet`,
    cellDone: (a, d) => `${a}, saved on ${d}`,
    howTitle: 'How it works',
    how1: 'Pick any number on the sheet.',
    how2: 'Put exactly that much money aside.',
    how3: 'Cross the number off. You won’t need it again.',
    howMiss: 'Missed a day? Cross off two the next day.',
    orderTitle: 'Going 1, 2, 3 leaves you stuck in December',
    orderText: 'In order, January costs only ৳496 but December alone costs ৳10,850. So cross off a small number when money is tight and a big one on payday. The total is the same in any order.',
    keepTitle: 'Keep it out of your everyday account',
    keepText: 'If your savings sit in the bKash or bank account you spend from, they’ll disappear into top-ups and meals. Use a clay bank, or a separate account you never touch.',
    recentTitle: 'Your latest savings',
    recentEmpty: 'Nothing crossed off yet. Start with a small number.',
    careTitle: 'Look after your sheet',
    careText: 'Your record is kept only in this browser. Clearing browser data or changing phones will lose it, so download a backup once a month.',
    backup: 'Download backup', restore: 'Restore backup', print: 'Print the sheet',
    start: 'Challenge start date',
    reset: 'Erase everything and start over',
    credit: 'The idea comes from a video by Asif Rayhan:',
    creditLink: 'watch the video',
    open: 'Free for everyone, and the code is open too:',
    openLink: 'see it on GitHub',
    savedToast: a => `${a} saved.`,
    removedToast: a => `${a} is back on the sheet.`,
    undo: 'Undo',
    pot: n => `Clay bank with ${n} of 365 dots painted`,
    resetAsk: n => `This erases ${n} crossed-off numbers. Without a backup you can’t get them back.`,
    resetYes: 'Erase everything',
    restoreAsk: (a, b) => `The backup has ${a} numbers crossed off. It will replace the ${b} on your current sheet.`,
    restoreYes: 'Restore backup',
    restored: 'Backup restored.',
    badFile: 'That file isn’t a backup from The 365 Savings Sheet. Choose the .json file you downloaded from here.',
    noStore: 'This browser isn’t saving your record. Turn off private mode, or download a backup now.',
    cancel: 'Cancel',
    remindOpen: 'Remind me every day',
    remindTitle: 'When should we remind you?',
    remindText: 'This adds a daily reminder to your calendar until the last day of the challenge. To stop it, delete it from your calendar.',
    remindTime: 'Time',
    remindGoogle: 'Add to Google Calendar',
    remindFile: 'Add to iPhone or another calendar',
    remindClose: 'Cancel',
    eventTitle: 'Save today’s taka',
    eventText: 'Pick a number from the sheet, save that much, then cross it off.',
    fileToast: 'Reminder file downloaded. Open it to add it to your calendar.',
  },
};

const $ = id => document.getElementById(id);

// The Bengali copy lives in the HTML; keep it so we can switch back.
document.querySelectorAll('[data-t]').forEach(el => { TEXT.bn[el.dataset.t] = el.textContent; });

/* ---------- Dates (local calendar days as YYYY-MM-DD) ---------- */

const isoOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => isoOf(new Date());
const dayNo = iso => { const [y, m, d] = iso.split('-').map(Number); return Date.UTC(y, m - 1, d) / 864e5; };
const validDate = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && new Date(dayNo(s) * 864e5).toISOString().startsWith(s);

const validTime = s => typeof s === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(s);

/* ---------- State ---------- */

// done: { "118": "2027-01-04", ... }
const fresh = () => ({ done: {}, goal: '', start: '2027-01-01', remind: '21:00', lang: 'bn' });

function clean(raw) {
  if (!raw || typeof raw !== 'object' || !raw.done || typeof raw.done !== 'object') return null;
  const s = fresh();
  for (const [k, date] of Object.entries(raw.done)) {
    const n = Number(k);
    if (Number.isInteger(n) && n >= 1 && n <= DAYS && validDate(date)) s.done[n] = date;
  }
  if (typeof raw.goal === 'string') s.goal = raw.goal.slice(0, 60);
  if (validDate(raw.start)) s.start = raw.start;
  if (validTime(raw.remind)) s.remind = raw.remind;
  if (raw.lang === 'en') s.lang = 'en';
  return s;
}

function load() {
  try { return clean(JSON.parse(localStorage.getItem(KEY))) || fresh(); } catch { return fresh(); }
}

let state = load();
let band = null;
let picked = null;

function store() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch { return false; }
}
function commit() {
  const ok = store();
  render();
  if (!ok) toast(t('noStore'));
}

/* ---------- Formatting ---------- */

const t = (key, ...args) => { const v = TEXT[state.lang][key]; return typeof v === 'function' ? v(...args) : v; };
const num = (n, group = true) => new Intl.NumberFormat(state.lang === 'bn' ? 'bn-BD' : 'en-IN', { useGrouping: group }).format(n);
const taka = n => '৳' + num(n);
const niceDate = iso => new Intl.DateTimeFormat(state.lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(dayNo(iso) * 864e5));

/* ---------- Build the sheet, bands and clay bank once ---------- */

const cells = [];
for (let n = 1; n <= DAYS; n++) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'cell';
  b.tabIndex = n === 1 ? 0 : -1;
  b.append(document.createElement('span'));
  b.addEventListener('click', () => toggle(n));
  cells[n] = b;
  $('grid').append(b);
}

// One tab stop for the sheet; arrow keys move inside it.
$('grid').addEventListener('focusin', e => {
  cells.forEach(c => { c.tabIndex = c === e.target ? 0 : -1; });
});
$('grid').addEventListener('keydown', e => {
  const n = cells.indexOf(document.activeElement);
  if (n < 1) return;
  const cols = getComputedStyle($('grid')).gridTemplateColumns.split(' ').length;
  const to = { ArrowRight: n + 1, ArrowLeft: n - 1, ArrowDown: n + cols, ArrowUp: n - cols, Home: 1, End: DAYS }[e.key];
  if (to === undefined) return;
  e.preventDefault();
  if (cells[to]) cells[to].focus();
});

for (const b of BANDS) {
  b.el = document.createElement('button');
  b.el.type = 'button';
  b.el.className = 'band';
  b.el.append(document.createElement('b'), document.createElement('span'), document.createElement('span'));
  b.el.addEventListener('click', () => { band = b; suggest(); });
  $('bands').append(b.el);
}

const SVG = 'http://www.w3.org/2000/svg';
const dots = [];
(function paintableDots() {
  // 365 dots in rings around a slightly tilted ball, laid from the base upward.
  const rings = 15, tilt = 0.25, lat = i => (-42 + 89 * i / (rings - 1)) * Math.PI / 180;
  const weights = Array.from({ length: rings }, (_, i) => Math.cos(lat(i)));
  const sum = weights.reduce((a, b) => a + b);
  let used = 0, acc = 0;
  for (let i = 0; i < rings; i++) {
    acc += weights[i];
    const count = Math.round(DAYS * acc / sum) - used;
    used += count;
    const p = lat(i);
    for (let j = 0; j < count; j++) {
      const u = 2 * j / (count - 1) - 1;
      const l = (Math.asin(u * 0.95) + u * 1.25) / 2; // evens out the crowding at the edges
      const dot = document.createElementNS(SVG, 'ellipse');
      const big = i % 4 === 2;
      dot.setAttribute('cx', (240 + 200 * Math.cos(p) * Math.sin(l)).toFixed(1));
      dot.setAttribute('cy', (262 - 178 * (Math.sin(p) * Math.cos(tilt) - Math.cos(p) * Math.cos(l) * Math.sin(tilt))).toFixed(1));
      dot.setAttribute('rx', ((big ? 7.4 : 5.4) * Math.max(Math.cos(l), 0.4)).toFixed(1));
      dot.setAttribute('ry', big ? 7.4 : 5.4);
      dot.setAttribute('class', 'dot');
      dot.yellow = big ? j % 2 === 0 : i % 4 === 0;
      $('dots').append(dot);
      dots.push(dot);
    }
  }
})();

/* ---------- Actions ---------- */

const openIn = b => { const out = []; for (let n = b.from; n <= b.to; n++) if (!state.done[n]) out.push(n); return out; };

function suggest() {
  let pool = openIn(band);
  if (pool.length > 1) pool = pool.filter(n => n !== picked);
  picked = pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
  render();
}

function setDone(n, date) {
  if (date) state.done[n] = date; else delete state.done[n];
  band = null;
  picked = null;
  document.querySelectorAll('.new').forEach(el => el.classList.remove('new'));
  if (date) {
    cells[n].classList.add('new');
    dots[Object.keys(state.done).length - 1].classList.add('new');
    $('coin').classList.remove('drop');
    void $('coin').getBoundingClientRect();
    $('coin').classList.add('drop');
  }
  commit();
}

function toggle(n) {
  const was = state.done[n];
  setDone(n, was ? null : today());
  if (store()) toast(t(was ? 'removedToast' : 'savedToast', taka(n)), () => setDone(n, was || null));
}

let toastTimer;
function toast(text, undo) {
  clearTimeout(toastTimer);
  $('toast-text').textContent = text;
  $('toast-undo').hidden = !undo;
  $('toast-undo').textContent = t('undo');
  $('toast-undo').onclick = () => { $('toast').hidden = true; undo(); };
  $('toast').hidden = false;
  toastTimer = setTimeout(() => { $('toast').hidden = true; }, 7000);
}

function confirmThen(text, yes, action) {
  $('dialog-text').textContent = text;
  $('dialog-yes').textContent = yes;
  $('dialog-no').textContent = t('cancel');
  $('dialog').returnValue = 'no';
  $('dialog').onclose = () => { if ($('dialog').returnValue === 'yes') action(); };
  $('dialog').showModal();
}

/* ---------- Render ---------- */

function paceText(count) {
  const day = dayNo(today()) - dayNo(state.start) + 1;
  if (count === DAYS) return '';
  if (day < 1) return t('before', niceDate(state.start), num(1 - day));
  if (day > DAYS) return t('over', num(DAYS - count));
  if (count > day) return t('ahead', num(count - day));
  if (count < day - 1) return t('behind', num(day - 1 - count)); // today itself isn't late yet
  return t('onTrack', num(day));
}

function render() {
  const nums = Object.keys(state.done).map(Number);
  const count = nums.length;
  const total = nums.reduce((a, b) => a + b, 0);
  const now = today();
  const savedToday = nums.filter(n => state.done[n] === now).reduce((a, b) => a + b, 0);
  const full = count === DAYS;

  document.documentElement.lang = state.lang;
  document.title = t('title');
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
  $('lang').textContent = t('switchTo');
  $('lang').lang = state.lang === 'bn' ? 'en' : 'bn';

  for (const b of BANDS) {
    const left = openIn(b).length;
    b.el.children[0].textContent = t(b.id);
    b.el.children[1].textContent = `৳${num(b.from)}–${num(b.to)}`;
    b.el.children[2].textContent = t('left', num(left));
    b.el.disabled = left === 0;
    b.el.setAttribute('aria-pressed', String(b === band));
  }
  $('ask').hidden = full;
  $('finished').hidden = !full;
  $('pick-on').hidden = picked === null;
  $('pick-empty').hidden = picked !== null;
  $('pick-empty').textContent = savedToday ? t('todayDone', taka(savedToday)) : t('pickHint');
  if (picked !== null) {
    $('pick-num').textContent = taka(picked);
    $('save').textContent = t('save', taka(picked));
    $('another').hidden = openIn(band).length < 2;
  }

  $('total').textContent = taka(total);
  $('progress').textContent = t('progress', num(count), taka(GOAL_TOTAL - total));
  $('pace').textContent = paceText(count);
  $('pot-title').textContent = t('pot', num(count));
  $('pot').classList.toggle('full', full);
  dots.forEach((d, i) => { d.classList.toggle('on', i < count); d.classList.toggle('y', d.yellow); });
  if (document.activeElement !== $('goal')) $('goal').value = state.goal;
  $('goal').placeholder = t('goalPh');
  if (document.activeElement !== $('start')) $('start').value = state.start;

  $('sheet-title').textContent = t('sheetTitle', num(Number(state.start.slice(0, 4)), false));
  for (let n = 1; n <= DAYS; n++) {
    const c = cells[n], date = state.done[n];
    c.firstChild.textContent = num(n);
    c.setAttribute('aria-pressed', String(!!date));
    c.setAttribute('aria-label', date ? t('cellDone', taka(n), niceDate(date)) : t('cellOpen', taka(n)));
    c.classList.toggle('picked', n === picked);
    c.classList.toggle('dim', !!band && (n < band.from || n > band.to));
    if (date && c.children.length === 1) c.insertAdjacentHTML('beforeend', cross(n));
    if (!date && c.children.length > 1) c.lastChild.remove();
  }

  const recent = nums.map((n, i) => ({ n, date: state.done[n], i }))
    .sort((a, b) => b.date.localeCompare(a.date) || b.n - a.n).slice(0, 7);
  $('recent-empty').hidden = count > 0;
  $('recent').replaceChildren(...recent.map(({ n, date }) => {
    const li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span');
    b.textContent = taka(n);
    s.textContent = niceDate(date);
    li.append(b, s);
    return li;
  }));
  $('reset').hidden = count === 0;
}

// Every cross is a little different, like pen on paper, but stable per number.
function cross(n) {
  const j = k => ((n * 37 + k * 53) % 11) - 5;
  return `<svg viewBox="0 0 44 44" preserveAspectRatio="xMidYMid meet" aria-hidden="true">` +
    `<path pathLength="1" d="M${9 + j(1) / 2} ${10 + j(2) / 2} Q${22 + j(3) / 2} ${20 + j(4) / 2} ${35 + j(5) / 2} ${34 + j(6) / 2}"/>` +
    `<path pathLength="1" d="M${35 + j(7) / 2} ${9 + j(8) / 2} Q${23 + j(9) / 2} ${23 + j(10) / 2} ${9 + j(11) / 2} ${35 + j(12) / 2}"/></svg>`;
}

/* ---------- Daily reminder (a repeating event in the person's own calendar) ---------- */

function reminder() {
  const now = new Date();
  const [h, m] = state.remind.split(':').map(Number);
  // First reminder: the challenge's first day, or the next time that hour comes round.
  let first = Math.max(dayNo(state.start), dayNo(today()));
  if (first === dayNo(today()) && (now.getHours() * 60 + now.getMinutes()) >= h * 60 + m) first += 1;
  const daysLeft = dayNo(state.start) + DAYS - first;
  const count = daysLeft > 0 ? daysLeft : Math.max(1, DAYS - Object.keys(state.done).length);
  // Times carry no zone, so 9pm stays 9pm wherever the calendar is.
  const stamp = mins => new Date(first * 864e5 + (h * 60 + m + mins) * 6e4).toISOString().slice(0, 19).replace(/[-:]/g, '');
  const online = location.protocol === 'https:' ? location.origin + location.pathname : '';
  return {
    from: stamp(0), to: stamp(10), rule: `FREQ=DAILY;COUNT=${count}`,
    text: t('eventText') + (online ? '\n' + online : ''),
  };
}

function googleLink() {
  const r = reminder();
  return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
    action: 'TEMPLATE', text: t('eventTitle'), details: r.text, dates: `${r.from}/${r.to}`, recur: `RRULE:${r.rule}`,
  });
}

function calendarFile() {
  const r = reminder();
  const esc = s => s.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');
  // Calendar files allow 75 bytes per line, and a Bengali letter takes three.
  const fold = line => {
    let out = '', size = 0;
    for (const ch of line) {
      const bytes = new TextEncoder().encode(ch).length;
      if (size + bytes > 73) { out += '\r\n '; size = 1; }
      out += ch;
      size += bytes;
    }
    return out;
  };
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//365 Savings Sheet//Reminder//EN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}-${Math.random().toString(36).slice(2)}@365-savings-sheet`,
    `DTSTAMP:${new Date().toISOString().slice(0, 19).replace(/[-:]/g, '')}Z`,
    `DTSTART:${r.from}`, `DTEND:${r.to}`, `RRULE:${r.rule}`,
    `SUMMARY:${esc(t('eventTitle'))}`, `DESCRIPTION:${esc(r.text)}`, 'TRANSP:TRANSPARENT',
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(t('eventTitle'))}`, 'TRIGGER:PT0M', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', '',
  ].map(fold).join('\r\n');
}

function download(name, type, content) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- Wire up ---------- */

$('remind-open').addEventListener('click', () => {
  $('remind-time').value = state.remind;
  $('remind-google').href = googleLink();
  $('remind').showModal();
});
$('remind-time').addEventListener('input', () => {
  if (!validTime($('remind-time').value)) return;
  state.remind = $('remind-time').value;
  store();
  $('remind-google').href = googleLink();
});
$('remind-google').addEventListener('click', e => {
  if (!$('remind-time').reportValidity()) return e.preventDefault();
  $('remind').close();
});
$('remind-file').addEventListener('click', () => {
  if (!$('remind-time').reportValidity()) return;
  download('365-savings-reminder.ics', 'text/calendar;charset=utf-8', calendarFile());
  $('remind').close();
  toast(t('fileToast'));
});
$('remind-close').addEventListener('click', () => $('remind').close());


$('save').addEventListener('click', () => {
  if (picked === null) return;
  const from = band;
  toggle(picked);
  if (from) from.el.focus({ preventScroll: true }); // the save button just disappeared
});
$('another').addEventListener('click', suggest);
$('lang').addEventListener('click', () => {
  state.lang = state.lang === 'bn' ? 'en' : 'bn';
  $('toast').hidden = true;
  commit();
});
$('goal').addEventListener('input', () => { state.goal = $('goal').value; store(); });
$('start').addEventListener('change', () => { if (validDate($('start').value)) { state.start = $('start').value; commit(); } });
$('print').addEventListener('click', () => window.print());

$('backup').addEventListener('click', () => {
  download(`365-savings-sheet-${today()}.json`, 'application/json', JSON.stringify(state, null, 2));
});
$('restore').addEventListener('click', () => $('file').click());
$('file').addEventListener('change', async () => {
  const file = $('file').files[0];
  $('file').value = '';
  if (!file) return;
  let next = null;
  try { next = clean(JSON.parse(await file.text())); } catch { /* reported below */ }
  if (!next) return toast(t('badFile'));
  const count = s => num(Object.keys(s.done).length);
  confirmThen(t('restoreAsk', count(next), count(state)), t('restoreYes'), () => {
    state = { ...next, lang: state.lang };
    band = picked = null;
    commit();
    toast(t('restored'));
  });
});
$('reset').addEventListener('click', () => {
  confirmThen(t('resetAsk', num(Object.keys(state.done).length)), t('resetYes'), () => {
    state = { ...fresh(), lang: state.lang, start: state.start };
    band = picked = null;
    $('toast').hidden = true;
    commit();
  });
});

// Another tab changed the sheet, or the day rolled over while this one was open.
window.addEventListener('storage', e => { if (e.key === KEY) { state = load(); band = picked = null; $('toast').hidden = true; render(); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden) render(); });

render();
