import { initNavigation } from './navigation.js';
import { initGallery } from './gallery.js';
import { initSecrets } from './secrets.js';
import { initGame } from './game.js';
import { initMusic } from './music.js';
import { birthdayConfig } from './config.js';
import { initLetter } from './letter.js';

const $ = (selector, root = document) => root.querySelector(selector);
const bootScreen = $('#boot-screen');
const welcomeScreen = $('#welcome-screen');
const museumScreen = $('#museum-screen');
const progress = $('#boot-progress');
const status = $('#boot-status');
const enterButton = $('#boot-enter');
let toastTimer;

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
}

function runBootSequence() {
  const steps = [
    'Waking up the tiny stars...',
    'Arranging your little memories...',
    'Polishing the happy pixels...',
    'Almost ready, birthday star...'
  ];
  let value = 0;
  const timer = setInterval(() => {
    value = Math.min(100, value + Math.floor(Math.random() * 12) + 5);
    progress.style.width = `${value}%`;
    status.textContent = `${steps[Math.min(steps.length - 1, Math.floor(value / 27))]} ${value}%`;
    if (value >= 100) {
      clearInterval(timer);
      status.textContent = 'All set. A little world is ready for you ♡';
      enterButton.classList.remove('hidden');
    }
  }, 180);
}

function startMuseum() {
  welcomeScreen.classList.add('hidden');
  museumScreen.classList.remove('hidden');
  showToast(`Welcome to your little museum, ${birthdayConfig.name} ♡`);
}

function updateClock() {
  const clock = $('#clock');
  if (clock) clock.textContent = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' }).format(new Date());
}

function init() {
  runBootSequence();
  enterButton.addEventListener('click', () => {
    bootScreen.classList.add('hidden');
    welcomeScreen.classList.remove('hidden');
  });
  $('#enter-museum').addEventListener('click', startMuseum);
  initNavigation(showToast);
  initGallery(birthdayConfig.memories);
  initSecrets(birthdayConfig.secrets);
  initGame(showToast);
  initMusic(birthdayConfig.track, showToast);
  initLetter(birthdayConfig.letter);
  $('#home-button').addEventListener('click', () => {
    document.querySelectorAll('.app-window').forEach(win => win.classList.add('hidden'));
    showToast('Back to the museum desktop ♡');
  });
  $('#sound-toggle').addEventListener('click', event => {
    const active = event.currentTarget.classList.toggle('muted-control');
    event.currentTarget.textContent = active ? '♪̸' : '♪';
    showToast(active ? 'Sound effects are off.' : 'Sound effects are on.');
  });
  updateClock();
  setInterval(updateClock, 30000);
}

init();
