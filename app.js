const lessons = [
  {
    title: 'A1 — основы общения',
    topic: 'Уровень A1',
    details: 'Приветствия, повседневные фразы, числа, семья.',
    tasks: ['Выучить 10 базовых фраз', 'Спросить имя и возраст', 'Составить 3 коротких диалога']
  },
  {
    title: 'A2 — повседневные задачи',
    topic: 'Уровень A2',
    details: 'Покупки, транспорт, работа, базовые вопросы.',
    tasks: ['Поймать 5 полезных выражений для покупок', 'Спросить время и маршрут', 'Сделать 2 коротких описания дня']
  },
  {
    title: 'B1 — уверенное общение',
    topic: 'Уровень B1',
    details: 'Аргументы, мнения, описания, планирование.',
    tasks: ['Высказать мнение о работе/учёбе', 'Сравнить два варианта', 'Написать 5-6 предложений о планах']
  },
  {
    title: 'B2 — академический и рабочий немецкий',
    topic: 'Уровень B2',
    details: 'Карьера, дискуссии, тексты, деловая коммуникация.',
    tasks: ['Написать короткое резюме на немецком', 'Сделать аргументированное высказывание', 'Рассказать о проекте в 5 предложениях']
  }
];

const vocabulary = [
  {
    word: 'Hallo',
    meaning: 'привет',
    emoji: '👋',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    description: 'простое приветствие'
  },
  {
    word: 'Familie',
    meaning: 'семья',
    emoji: '👨‍👩‍👧',
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=600&q=80',
    description: 'родные и близкие люди'
  },
  {
    word: 'Wasser',
    meaning: 'вода',
    emoji: '💧',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80',
    description: 'вода для питья'
  },
  {
    word: 'Schule',
    meaning: 'школа',
    emoji: '🏫',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80',
    description: 'место, где учатся'
  },
  {
    word: 'Kuchen',
    meaning: 'пирог',
    emoji: '🍰',
    image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=600&q=80',
    description: 'вкусный десерт'
  },
  {
    word: 'Haus',
    meaning: 'дом',
    emoji: '🏠',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80',
    description: 'место, где живут'
  }
];

const voiceWords = [
  { word: 'Hallo', phrase: 'Hallo, wie geht es dir?' },
  { word: 'Familie', phrase: 'Meine Familie ist klein.' },
  { word: 'Wasser', phrase: 'Ich trinke gern Wasser.' },
  { word: 'Schule', phrase: 'Ich gehe heute in die Schule.' }
];

const shortVideos = [
  {
    title: 'A1: как поздороваться по-немецки',
    source: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
  },
  {
    title: 'A1: слова о семье',
    source: 'https://www.w3schools.com/html/mov_bbb.mp4'
  },
  {
    title: 'A1: фразы про школу и дом',
    source: 'https://www.w3schools.com/html/movie.mp4'
  }
];

const miniLessonVideos = [
  {
    title: 'Урок 1: приветствие и имя',
    source: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
  },
  {
    title: 'Урок 2: как спросить время',
    source: 'https://www.w3schools.com/html/mov_bbb.mp4'
  },
  {
    title: 'Урок 3: семья, дом и школа',
    source: 'https://www.w3schools.com/html/movie.mp4'
  }
];

const quizQuestions = [
  {
    prompt: 'Как по-немецки сказать: „Привет“?',
    options: ['Hallo', 'Tschüss', 'Danke', 'Bitte'],
    correct: 'Hallo'
  },
  {
    prompt: 'Какое слово означает „семья“?',
    options: ['Familie', 'Haus', 'Schule', 'Wasser'],
    correct: 'Familie'
  },
  {
    prompt: 'Как сказать: „Я пью воду“?',
    options: ['Ich trinke Wasser.', 'Ich gehe Schule.', 'Ich bin Haus.', 'Ich habe Kuchen.'],
    correct: 'Ich trinke Wasser.'
  },
  {
    prompt: 'Какое слово означает „школа“?',
    options: ['Schule', 'Wasser', 'Familie', 'Hallo'],
    correct: 'Schule'
  }
];

const lessonList = document.getElementById('lessonList');
const lessonDetail = document.getElementById('lessonDetail');
const progressText = document.getElementById('progressText');
const progressFill = document.getElementById('progressFill');
const levelPathBadge = document.getElementById('levelPathBadge');
const pathCaption = document.getElementById('pathCaption');
const levelTiles = [...document.querySelectorAll('.level-tile')];
const resetProgressButton = document.getElementById('resetProgress');
const flashWord = document.getElementById('flashWord');
const flashMeaning = document.getElementById('flashMeaning');
const flashImage = document.getElementById('flashImage');
const showTranslationButton = document.getElementById('showTranslation');
const playFlashWordButton = document.getElementById('playFlashWord');
const nextWordButton = document.getElementById('nextWord');
const flashCard = document.getElementById('flashCard');
const quizPrompt = document.getElementById('quizPrompt');
const quizOptions = document.getElementById('quizOptions');
const quizFeedback = document.getElementById('quizFeedback');
const nextQuestionButton = document.getElementById('nextQuestion');
const studyNote = document.getElementById('studyNote');
const saveNoteButton = document.getElementById('saveNote');
const noteStatus = document.getElementById('noteStatus');
const voiceWordList = document.getElementById('voiceWordList');
const videoList = document.getElementById('videoList');
const miniLessonList = document.getElementById('miniLessonList');
const navButtons = [...document.querySelectorAll('.nav-btn')];
const screens = {
  course: document.getElementById('courseScreen'),
  dictionary: document.getElementById('dictionaryScreen'),
  profile: document.getElementById('profileScreen')
};

const storageKey = 'deutsch-a1-b2-progress';
const noteStorageKey = 'deutsch-a1-b2-note';
let currentWordIndex = 0;
let currentQuestionIndex = 0;
let currentLessonIndex = 0;
let progress = JSON.parse(localStorage.getItem(storageKey) || '{}');

function setActiveScreen(name) {
  Object.entries(screens).forEach(([key, screen]) => {
    screen.classList.toggle('active', key === name);
  });

  navButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.screen === name);
  });
}

function saveProgress() {
  localStorage.setItem(storageKey, JSON.stringify(progress));
}

function renderLevelPath() {
  const completed = Object.values(progress).filter(Boolean).length;
  const nextLevelMap = ['A1', 'A2', 'B1', 'B2'];
  const currentLevel = nextLevelMap[Math.min(completed, nextLevelMap.length - 1)];
  const previousLevel = nextLevelMap[Math.max(0, completed - 1)];

  levelPathBadge.textContent = completed === 0
    ? 'A1 → A2'
    : `${previousLevel} → ${currentLevel}`;

  pathCaption.textContent = completed === 0
    ? 'Старт: A1 → A2 → B1 → B2'
    : `Маршрут: ${nextLevelMap.join(' → ')}`;

  levelTiles.forEach((tile, index) => {
    tile.classList.toggle('done', index < completed);
    tile.classList.toggle('current', index === completed);
    tile.classList.toggle('locked', index > completed);
  });
}

function isLessonUnlocked(index) {
  if (index === 0) return true;
  return Boolean(progress[index - 1]);
}

function renderLessons() {
  const completedCount = Object.values(progress).filter(Boolean).length;
  progressText.textContent = `${completedCount} / ${lessons.length}`;
  progressFill.style.width = `${(completedCount / lessons.length) * 100}%`;
  renderLevelPath();

  lessonList.innerHTML = '';

  lessons.forEach((lesson, index) => {
    const item = document.createElement('article');
    const unlocked = isLessonUnlocked(index);
    item.className = `lesson-item ${progress[index] ? 'completed' : ''} ${unlocked ? '' : 'locked'}`;

    const button = document.createElement('button');
    button.textContent = `${index + 1}. ${lesson.title}`;
    button.disabled = !unlocked;
    button.addEventListener('click', () => {
      if (!isLessonUnlocked(index)) return;
      currentLessonIndex = index;
      progress[index] = true;
      saveProgress();
      renderLessons();
      renderLessonDetail(index);
    });

    const small = document.createElement('small');
    small.textContent = `${lesson.topic} • ${lesson.details}`;

    item.appendChild(button);
    item.appendChild(small);
    lessonList.appendChild(item);
  });

  const firstLockedIndex = lessons.findIndex((_, index) => !isLessonUnlocked(index));
  currentLessonIndex = firstLockedIndex === -1 ? lessons.length - 1 : firstLockedIndex;
  renderLessonDetail(currentLessonIndex);
}

function navigateToLearningStep(step) {
  if (step === 'vocab') {
    setActiveScreen('dictionary');
    flashCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  if (step === 'voice') {
    setActiveScreen('dictionary');
    voiceWordList.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  if (step === 'video') {
    setActiveScreen('dictionary');
    videoList.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  if (step === 'quiz') {
    setActiveScreen('profile');
    quizPrompt.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function renderLessonDetail(index) {
  const lesson = lessons[index];
  lessonDetail.innerHTML = `
    <strong>${lesson.title}</strong>
    <p>${lesson.topic}</p>
    <p>Пошаговый путь A1:</p>
    <ul>
      ${lesson.tasks.map((task) => `<li>${task}</li>`).join('')}
    </ul>
    <div class="lesson-path">
      <button data-step="vocab" class="secondary">1. Слова</button>
      <button data-step="voice" class="secondary">2. Фразы</button>
      <button data-step="video" class="secondary">3. Видео</button>
      <button data-step="quiz" class="secondary">4. Quiz</button>
    </div>
  `;

  lessonDetail.querySelectorAll('[data-step]').forEach((button) => {
    button.addEventListener('click', () => navigateToLearningStep(button.dataset.step));
  });
}

function renderFlashCard() {
  const word = vocabulary[currentWordIndex];
  flashWord.textContent = word.word;
  flashMeaning.textContent = 'Нажмите «Показать перевод».';
  flashImage.src = word.image;
  flashImage.alt = `Иллюстрация к слову ${word.word}`;
}

function playWordPronunciation(text) {
  if (!('speechSynthesis' in window)) {
    alert('Голосовой режим недоступен в этом браузере.');
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'de-DE';
  utterance.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function renderVoiceWords() {
  voiceWordList.innerHTML = '';

  voiceWords.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'voice-card';

    const imageWrap = document.createElement('div');
    imageWrap.className = 'word-illustration';

    const image = document.createElement('img');
    image.loading = 'lazy';
    image.alt = `Иллюстрация к слову ${item.word}`;
    image.src = vocabulary.find((word) => word.word === item.word)?.image || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80';

    imageWrap.appendChild(image);

    const title = document.createElement('strong');
    title.textContent = item.word;

    const phrase = document.createElement('p');
    phrase.textContent = item.phrase;

    const actions = document.createElement('div');
    actions.className = 'voice-actions';

    const readButton = document.createElement('button');
    readButton.className = 'secondary';
    readButton.textContent = 'Читать';
    readButton.addEventListener('click', () => playWordPronunciation(`${item.word}. ${item.phrase}`));

    const listenButton = document.createElement('button');
    listenButton.className = 'secondary';
    listenButton.textContent = 'Прослушать';
    listenButton.addEventListener('click', () => playWordPronunciation(item.word));

    actions.appendChild(readButton);
    actions.appendChild(listenButton);

    card.appendChild(imageWrap);
    card.appendChild(title);
    card.appendChild(phrase);
    card.appendChild(actions);
    voiceWordList.appendChild(card);
  });
}

function renderVideos() {
  videoList.innerHTML = '';

  shortVideos.forEach((video) => {
    const card = document.createElement('article');
    card.className = 'video-card';

    const title = document.createElement('h3');
    title.textContent = video.title;

    const player = document.createElement('video');
    player.controls = true;
    player.playsInline = true;
    player.preload = 'metadata';
    player.src = video.source;

    card.appendChild(title);
    card.appendChild(player);
    videoList.appendChild(card);
  });
}

function renderMiniLessons() {
  miniLessonList.innerHTML = '';

  miniLessonVideos.forEach((video) => {
    const card = document.createElement('article');
    card.className = 'mini-lesson-card';

    const title = document.createElement('h3');
    title.textContent = video.title;

    const player = document.createElement('video');
    player.controls = true;
    player.playsInline = true;
    player.preload = 'metadata';
    player.src = video.source;

    card.appendChild(title);
    card.appendChild(player);
    miniLessonList.appendChild(card);
  });
}

showTranslationButton.addEventListener('click', () => {
  flashMeaning.textContent = vocabulary[currentWordIndex].meaning;
});

playFlashWordButton.addEventListener('click', () => {
  const current = vocabulary[currentWordIndex];
  playWordPronunciation(`${current.word}. ${current.meaning}`);
});

nextWordButton.addEventListener('click', () => {
  currentWordIndex = (currentWordIndex + 1) % vocabulary.length;
  renderFlashCard();
});

let touchStartX = 0;
let touchEndX = 0;

flashCard.addEventListener('touchstart', (event) => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

flashCard.addEventListener('touchend', (event) => {
  touchEndX = event.changedTouches[0].screenX;
  const delta = touchEndX - touchStartX;

  if (Math.abs(delta) > 40) {
    if (delta < 0) {
      currentWordIndex = (currentWordIndex + 1) % vocabulary.length;
    } else {
      currentWordIndex = (currentWordIndex - 1 + vocabulary.length) % vocabulary.length;
    }
    renderFlashCard();
  }
}, { passive: true });

function renderQuiz() {
  const question = quizQuestions[currentQuestionIndex];
  quizPrompt.textContent = question.prompt;
  quizOptions.innerHTML = '';
  quizFeedback.textContent = '';

  question.options.forEach((option) => {
    const optionButton = document.createElement('button');
    optionButton.textContent = option;
    optionButton.addEventListener('click', () => handleAnswer(optionButton, option, question.correct));
    quizOptions.appendChild(optionButton);
  });
}

function handleAnswer(button, selected, correct) {
  const buttons = [...quizOptions.querySelectorAll('button')];
  buttons.forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === correct) {
      btn.classList.add('correct');
    }
    if (btn.textContent === selected && selected !== correct) {
      btn.classList.add('wrong');
    }
  });

  quizFeedback.textContent = selected === correct
    ? 'Правильно! Отлично продолжаем.'
    : `Неправильно. Правильный ответ: ${correct}`;
}

nextQuestionButton.addEventListener('click', () => {
  currentQuestionIndex = (currentQuestionIndex + 1) % quizQuestions.length;
  renderQuiz();
});

resetProgressButton.addEventListener('click', () => {
  progress = {};
  saveProgress();
  renderLessons();
});

saveNoteButton.addEventListener('click', () => {
  localStorage.setItem(noteStorageKey, studyNote.value);
  noteStatus.textContent = 'Запись сохранена локально.';
});

studyNote.value = localStorage.getItem(noteStorageKey) || '';

navButtons.forEach((button) => {
  button.addEventListener('click', () => setActiveScreen(button.dataset.screen));
});

renderLessons();
renderFlashCard();
renderVoiceWords();
renderVideos();
renderMiniLessons();
renderQuiz();
setActiveScreen('course');
renderQuiz();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {
      console.log('Service worker registration failed');
    });
  });
}
