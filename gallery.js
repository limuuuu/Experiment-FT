const track = document.querySelector('.slides');
const slides = Array.from(track.querySelectorAll('img'));
const rail = document.querySelector('.rail');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
const counter = document.querySelector('#counter');
const activeIndex = () => Math.round(track.scrollLeft / track.clientWidth);

function showSlide(index) {
  const target = Math.max(0, Math.min(index, slides.length - 1));
  track.scrollTo({left: target * track.clientWidth, behavior: 'instant'});
}

const thumbs = slides.map((slide, index) => {
  const button = document.createElement('button');
  const photo = new Image();
  photo.src = slide.src;
  photo.alt = '';
  button.append(photo, slide.alt);
  button.addEventListener('click', () => showSlide(index));
  rail.append(button);
  return button;
});

function updateGallery() {
  const index = activeIndex();
  counter.textContent = (index + 1) + '/' + slides.length;
  thumbs.forEach((thumb, i) => thumb.setAttribute('aria-pressed', String(i === index)));
  prev.disabled = index === 0;
  next.disabled = index === slides.length - 1;
}

prev.onclick = () => showSlide(activeIndex() - 1);
next.onclick = () => showSlide(activeIndex() + 1);
track.onkeydown = event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showSlide(activeIndex() + (event.key === 'ArrowRight' ? 1 : -1));
  }
};
track.addEventListener('scroll', updateGallery, {passive:true});
new ResizeObserver(updateGallery).observe(track);
updateGallery();
