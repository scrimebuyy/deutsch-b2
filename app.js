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
    word: 'Arbeitsmarkt',
    meaning: 'рынок труда',
    emoji: '🏢',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80',
    description: 'работа, офис, поиск вакансий'
  },
  {
    word: 'Qualifikation',
    meaning: 'квалификация',
    emoji: '🧠',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80',
    description: 'образование и профессиональные навыки'
  },
  {
    word: 'nachhaltig',
    meaning: 'устойчивый',
    emoji: '🌱',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=600&q=80',
    description: 'экология и долгосрочная забота'
  },
  {
    word: 'Prävention',
    meaning: 'профилактика',
    emoji: '🩺',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
    description: 'забота о здоровье и предупреждение'
  },
  {
    word: 'Sehenswürdigkeit',
    meaning: 'достопримечательность',
    emoji: '🗼',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
    description: 'памятные места и путешествия'
  },
  {
    word: 'Argumentation',
    meaning: 'аргументация',
    emoji: '💬',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
    description: 'суждения, мнения и обсуждение'
  }
];

const voiceWords = [
  { word: 'Arbeitsmarkt', phrase: 'Der Arbeitsmarkt ist heute sehr aktiv.' },
  { word: 'Qualifikation', phrase: 'Ihre Qualifikation ist sehr wichtig.' },
  { word: 'nachhaltig', phrase: 'Das ist eine nachhaltige Lösung.' },
  { word: 'Prävention', phrase: 'Prävention hilft, Probleme zu vermeiden.' }
];

const shortVideos = [
  {
    title: 'Грамматика: условные предложения',
    source: 'https://www.w3schools.com/html/mov_bbb.mp4'
  },
  {
    title: 'Повторение слов: A1 → A2',
    source: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
  },
  {
    title: 'Пауза и произношение',
    source: 'https://www.w3schools.com/html/movie.mp4'
  }
];

const miniLessonVideos = [
  {
    title: 'Урок 1: 5 полезных фраз',
    source: 'https://www.w3schools.com/html/mov_bbb.mp4'
  },
  {
    title: 'Урок 2: как спрашивать время',
    source: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
  },
  {
    title: 'Урок 3: произношение и паузы',
    source: 'https://www.w3schools.com/html/movie.mp4'
  }
];

const quizQuestions = [
  {
    prompt: 'Выберите правильный вариант: „Wenn ich mehr Zeit hätte, ___ ich öfter Deutsch lernen.“',
    options: ['würde', 'werde', 'bin', 'habe'],
    correct: 'würde'
  },
  {
    prompt: 'Какое слово подходит к смыслу: „обоснование“?',
    options: ['Begründung', 'Störung', 'Vertrag', 'Kunde'],
    correct: 'Begründung'
  },
  {
    prompt: 'Как правильно сказать: „Я уже просмотрел этот документ“?',
    options: ['Ich habe das Dokument schon angesehen.', 'Ich bin das Dokument schon angesehen.', 'Ich habe das Dokument schon gesehen wird.', 'Ich werde das Dokument ansehen.'],
    correct: 'Ich habe das Dokument schon angesehen.'
  },
  {
    prompt: 'Выберите форму, которая выражает условие в сложноподчинённом предложении:',
    options: ['Wenn ich mehr Geld hätte, würde ich reisen.', 'Wenn ich mehr Geld habe, reisen ich.', 'Wenn ich mehr Geld hatte, werde ich reisen.', 'Wenn ich mehr Geld hätte, reise ich.'],
    correct: 'Wenn ich mehr Geld hätte, würde ich reisen.'
  }
];

const lessonList = document.getElementById('lessonList');
const lessonDetail = document.getElementById('lessonDetail');
const progressText = document.getElementById('progressText');
const progressFill = document.getElementById('progressFill');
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

function renderLessons() {
  const completedCount = Object.values(progress).filter(Boolean).length;
  progressText.textContent = `${completedCount} / ${lessons.length}`;
  progressFill.style.width = `${(completedCount / lessons.length) * 100}%`;

  lessonList.innerHTML = '';

  lessons.forEach((lesson, index) => {
    const item = document.createElement('article');
    item.className = `lesson-item ${progress[index] ? 'completed' : ''}`;

    const button = document.createElement('button');
    button.textContent = `${index + 1}. ${lesson.title}`;
    button.addEventListener('click', () => {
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

  renderLessonDetail(currentLessonIndex);
}

function renderLessonDetail(index) {
  const lesson = lessons[index];
  lessonDetail.innerHTML = `
    <strong>${lesson.title}</strong>
    <p>${lesson.topic}</p>
    <ul>
      ${lesson.tasks.map((task) => `<li>${task}</li>`).join('')}
    </ul>
  `;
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
