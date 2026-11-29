export function initMusic(track, showToast) {
  const audio = document.querySelector('#birthday-audio');
  const playButton = document.querySelector('#audio-play');
  const progress = document.querySelector('#audio-progress-fill');
  const time = document.querySelector('#audio-time');
  const title = document.querySelector('#track-title');
  const artist = document.querySelector('#track-artist');
  const record = document.querySelector('.record-art');
  const topToggle = document.querySelector('#music-toggle');
  audio.src = track.src;
  title.textContent = track.title;
  artist.textContent = track.artist;

  function format(seconds) {
    if (!Number.isFinite(seconds)) return '00:00';
    return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
  }
  async function toggle() {
    if (audio.paused) {
      try {
        await audio.play();
        playButton.textContent = 'Ⅱ Pause';
        topToggle.classList.add('is-playing');
        record.classList.add('playing');
      } catch {
        showToast('Add your MP3 file to assets/music first.');
      }
    } else {
      audio.pause();
      playButton.textContent = '▶ Play';
      topToggle.classList.remove('is-playing');
      record.classList.remove('playing');
    }
  }
  playButton.addEventListener('click', toggle);
  topToggle.addEventListener('click', toggle);
  audio.addEventListener('timeupdate', () => {
    const percent = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    progress.style.width = `${percent}%`;
    time.textContent = `${format(audio.currentTime)} / ${format(audio.duration)}`;
  });
  audio.addEventListener('ended', () => {
    playButton.textContent = '▶ Play';
    topToggle.classList.remove('is-playing');
    record.classList.remove('playing');
  });
  audio.addEventListener('error', () => {
    // A missing audio file is expected until the owner adds their chosen MP3.
  });
}
