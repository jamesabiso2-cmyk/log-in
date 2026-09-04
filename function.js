// Floating hearts background
const heartsBg = document.getElementById('heartsBg');
const heartEmojis = ['💖', '💕', '💗', '💓', '❤️', '💘'];

function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('floating-heart');
  heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (16 + Math.random() * 20) + 'px';
  const duration = 4 + Math.random() * 4;
  heart.style.animationDuration = duration + 's';
  heartsBg.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000);
}

setInterval(createHeart, 400);

// Yes / No button logic
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const buttonsWrap = document.querySelector('.buttons');
const question = document.getElementById('question');
const subtitle = document.getElementById('subtitle');
const result = document.getElementById('result');

let noClicks = 0;
const noMessages = [
  'No',
  'Are you sure?',
  'Really sure?',
  'Think again!',
  'Last chance...',
  "You can't click me!",
  'Nope, try Yes 😉'
];

function moveNoButton() {
  const wrapRect = buttonsWrap.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const maxX = wrapRect.width - btnRect.width;
  const maxY = 200; // roam a bit above/below the buttons row too

  const newX = Math.random() * maxX;
  const newY = (Math.random() - 0.5) * maxY;

  noBtn.style.left = newX + 'px';
  noBtn.style.top = newY + 'px';
}

function growYesButton() {
  const scale = Math.min(1 + noClicks * 0.12, 2);
  yesBtn.style.transform = `scale(${scale})`;
  yesBtn.classList.add('pulse');
}

// Escape on hover (desktop) and on click/touch (mobile)
noBtn.addEventListener('mouseenter', () => {
  noClicks++;
  moveNoButton();
  updateNoText();
  growYesButton();
});

noBtn.addEventListener('click', (e) => {
  e.preventDefault();
  noClicks++;
  moveNoButton();
  updateNoText();
  growYesButton();
});

function updateNoText() {
  const msg = noMessages[Math.min(noClicks, noMessages.length - 1)];
  noBtn.textContent = msg;
}

yesBtn.addEventListener('click', () => {
  buttonsWrap.style.display = 'none';
  question.textContent = 'You made my day! 🥰';
  subtitle.style.display = 'none';
  result.classList.remove('hidden');

  // heart burst
  for (let i = 0; i < 30; i++) {
    setTimeout(createHeart, i * 40);
  }
});
