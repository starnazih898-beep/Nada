const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

const beginButton = document.getElementById('beginButton');
beginButton.addEventListener('click', () => document.getElementById('journey').scrollIntoView({ behavior: 'smooth' }));

document.getElementById('openLetter').addEventListener('click', (event) => {
  const letter = document.getElementById('letterContent');
  const isOpening = letter.hidden;
  letter.hidden = !isOpening;
  event.currentTarget.textContent = isOpening ? 'Tutup surat' : 'Buka suratnya ↗';
  if (isOpening) letter.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

document.getElementById('secretButton').addEventListener('click', () => {
  const secret = document.getElementById('secretMessage');
  secret.hidden = !secret.hidden;
  if (!secret.hidden) secret.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

const audio = document.getElementById('backgroundAudio');
const soundToggle = document.getElementById('soundToggle');
const volumeControl = document.getElementById('volumeControl');
let soundOn = false;
audio.volume = volumeControl ? Number(volumeControl.value) : 0.32;

function updateSoundButton() {
  soundToggle.innerHTML = soundOn ? '♫ <span>Matikan musik</span>' : '♫ <span>Putar musik</span>';
  soundToggle.setAttribute('aria-label', soundOn ? 'Matikan musik' : 'Putar musik');
}

async function startBackgroundMusic() {
  if (soundOn) return;
  try {
    await audio.play();
    soundOn = true;
    updateSoundButton();
  } catch (error) {
    // Browser autoplay policy may require a user interaction first.
    updateSoundButton();
  }
}

// Try autoplay on page load. If the browser blocks audible autoplay,
// start the music on the visitor's first interaction with the page.
startBackgroundMusic();
const startOnFirstInteraction = () => {
  if (!soundOn) startBackgroundMusic();
  window.removeEventListener('pointerdown', startOnFirstInteraction);
  window.removeEventListener('keydown', startOnFirstInteraction);
  window.removeEventListener('touchstart', startOnFirstInteraction);
};
window.addEventListener('pointerdown', startOnFirstInteraction, { once: true });
window.addEventListener('keydown', startOnFirstInteraction, { once: true });
window.addEventListener('touchstart', startOnFirstInteraction, { once: true, passive: true });

soundToggle.addEventListener('click', async () => {
  if (!soundOn) {
    await startBackgroundMusic();
  } else {
    audio.pause();
    soundOn = false;
    updateSoundButton();
  }
});
if (volumeControl) {
  volumeControl.addEventListener('input', () => { audio.volume = Number(volumeControl.value); });
}

// Accessible photo lightbox for the personal gallery.
const photoLightbox = document.getElementById('photoLightbox');
const lightboxImage = document.getElementById('lightboxImage');
const closeLightbox = document.getElementById('closeLightbox');
document.querySelectorAll('.photo-open').forEach((button) => {
  button.addEventListener('click', () => {
    const image = button.querySelector('img');
    if (!image || !photoLightbox || !lightboxImage) return;
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt || 'Foto kenangan';
    if (typeof photoLightbox.showModal === 'function') photoLightbox.showModal();
  });
});
if (closeLightbox && photoLightbox) {
  closeLightbox.addEventListener('click', () => photoLightbox.close());
  photoLightbox.addEventListener('click', (event) => {
    if (event.target === photoLightbox) photoLightbox.close();
  });
}
