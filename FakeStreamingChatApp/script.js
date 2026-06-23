const startBtn = document.getElementById('startBtn');
const chatBox = document.getElementById('chat');
let isRunning = false;
let intervalId = null;

const names = [
  'PixelHunter', 'VibeQueen', 'NeoShadow', 'DriftWave', 'LunaSpark',
  'EchoRider', 'FrostNova', 'BlazePulse', 'CyberMuse', 'RavenGlitch',
  'StormFlash', 'NekoNinja', 'NovaBreeze', 'TurboToast', 'MidnightGamer'
];

const messages = [
  'Привет, какво слушаме днес?',
  'Този стрийм е 🔥!',
  'Обичам атмосферата тук!',
  'Кой е най-добрият момент до сега?',
  'Хаха, това беше епично!',
  'Някой има ли въпрос към стриймъра?',
  'Чатът е супер активен!',
  'Този ефект е много готин!',
  'Кой е с мен за повторение?',
  'Очаквам следващата част!' 
];

function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomColor() {
  const hue = Math.floor(Math.random() * 360);
  return `hsl(${hue}, 78%, 60%)`;
}

function createMessage() {
  const name = getRandomItem(names);
  const text = getRandomItem(messages);
  const color = getRandomColor();

  const message = document.createElement('div');
  message.className = 'message';

  const user = document.createElement('div');
  user.className = 'user';

  const badge = document.createElement('span');
  badge.className = 'user-badge';
  badge.style.backgroundColor = color;

  const userName = document.createElement('span');
  userName.className = 'user-name';
  userName.textContent = name;

  user.append(badge, userName);

  const textEl = document.createElement('div');
  textEl.className = 'text';
  textEl.textContent = text;

  message.append(user, textEl);
  return message;
}

function appendMessage() {
  const message = createMessage();
  chatBox.appendChild(message);
  chatBox.scrollTo({ top: chatBox.scrollHeight, behavior: 'smooth' });
  if (chatBox.children.length > 30) {
    chatBox.removeChild(chatBox.firstChild);
  }
}

function startChat() {
  if (isRunning) return;
  isRunning = true;
  startBtn.textContent = 'CHAT RUNNING';
  startBtn.disabled = true;
  appendMessage();
  intervalId = setInterval(appendMessage, 1300);
}

startBtn.addEventListener('click', startChat);
