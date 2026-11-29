export function initGallery(memories) {
  const grid = document.querySelector('#gallery-grid');
  const lightbox = document.querySelector('#lightbox');
  const image = document.querySelector('#lightbox-image');
  const caption = document.querySelector('#lightbox-caption');
  let activeIndex = 0;
  const safeText = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

  memories.forEach((memory, index) => {
    const figure = document.createElement('figure');
    figure.className = 'polaroid';
    figure.style.setProperty('--tilt', `${[-2, 2, -1, 1.5, -2.5, 1][index % 6]}deg`);
    const photo = document.createElement('img');
    photo.src = memory.src;
    photo.alt = `Memory ${index + 1}`;
    photo.loading = 'lazy';
    photo.onerror = () => {
      const placeholder = document.createElement('div');
      placeholder.className = 'placeholder-photo';
      placeholder.textContent = '♡';
      photo.replaceWith(placeholder);
    };
    const captionEl = document.createElement('figcaption');
    captionEl.textContent = memory.caption;
    figure.append(photo, captionEl);
    figure.addEventListener('click', () => openPhoto(index));
    grid.append(figure);
  });

  function openPhoto(index) {
    activeIndex = (index + memories.length) % memories.length;
    const item = memories[activeIndex];
    image.src = item.src;
    image.alt = `Memory ${activeIndex + 1}`;
    caption.textContent = item.caption;
    lightbox.classList.remove('hidden');
  }
  document.querySelector('#lightbox-close').addEventListener('click', () => lightbox.classList.add('hidden'));
  document.querySelector('#lightbox-prev').addEventListener('click', () => openPhoto(activeIndex - 1));
  document.querySelector('#lightbox-next').addEventListener('click', () => openPhoto(activeIndex + 1));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.classList.add('hidden'); });
}
