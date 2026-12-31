// ==================== موتور اصلی ====================
const app = document.getElementById('app');

let state = {
  screen: 'home',        // home | lesson | conversation | flashcards | similar
  lessonId: null,
  flashcardIndex: 0,
  learned: JSON.parse(localStorage.getItem('learnedCards') || '{}')
};

// ---------- تلفظ ----------
function speak(text) {
  if (!('speechSynthesis' in window)) {
    alert('مرورگر شما از تلفظ پشتیبانی نمی‌کند.');
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US'; u.rate = 0.85; u.pitch = 1; u.volume = 1;
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => v.lang.startsWith('en') && v.name.includes('Google'))
    || voices.find(v => v.lang === 'en-US')
    || voices.find(v => v.lang.startsWith('en'));
  if (preferred) u.voice = preferred;
  window.speechSynthesis.speak(u);
}

// ---------- رندر ----------
function render() {
  switch (state.screen) {
    case 'home':         renderHome(); break;
    case 'lesson':       renderLessonMenu(); break;
    case 'conversation': renderConversation(); break;
    case 'flashcards':   renderFlashcards(); break;
    case 'similar':      renderSimilar(); break;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---------- صفحه اصلی ----------
function renderHome() {
  app.innerHTML = `
    <div class="header">
      <h1>📚 مکالمه‌های زبان دوازدهم</h1>
      <p>یک درس را انتخاب کن</p>
    </div>
    <div class="home-grid">
      <div class="lesson-card" onclick="openLesson('lesson1')">
        <span class="icon">📖</span>
        <h2>درس ۱</h2>
        <p>Dr. Mohammad Gharib</p>
      </div>
      <div class="lesson-card" onclick="openLesson('lesson2')">
        <span class="icon">📖</span>
        <h2>درس ۲</h2>
        <p>Look it Up!</p>
      </div>
    </div>
  `;
}

function openLesson(id) { state.lessonId = id; state.screen = 'lesson'; render(); }
function goHome() { state.screen = 'home'; state.lessonId = null; render(); }
function goLesson() { state.screen = 'lesson'; render(); }

// ---------- منوی درس ----------
function renderLessonMenu() {
  const lesson = LESSONS[state.lessonId];
  app.innerHTML = `
    <button class="back-btn" onclick="goHome()">⬅ بازگشت</button>
    <div class="header">
      <h1>📖 ${lesson.title}</h1>
      <p>${lesson.subtitle}</p>
    </div>
    <div class="lesson-menu">
      <div class="menu-card" onclick="goConversation()">
        <span class="icon">💬</span>
        <h2>مکالمه</h2>
        <p>متن + ترجمه + تلفظ</p>
      </div>
      <div class="menu-card" onclick="goFlashcards()">
        <span class="icon">🃏</span>
        <h2>فلش کارت</h2>
        <p>مرور واژگان مهم</p>
      </div>
      <div class="menu-card" onclick="goSimilar()">
        <span class="icon">🔗</span>
        <h2>مکالمات مشابه</h2>
        <p>تمرین بیشتر</p>
      </div>
    </div>
  `;
}

function goConversation() { state.screen = 'conversation'; render(); }
function goFlashcards() { state.screen = 'flashcards'; state.flashcardIndex = 0; render(); }
function goSimilar() { state.screen = 'similar'; render(); }

// ---------- مکالمه ----------
function renderConversation() {
  const lesson = LESSONS[state.lessonId];
  app.innerHTML = `
    <button class="back-btn" onclick="goLesson()">⬅ بازگشت</button>
    <div class="header">
      <h1>💬 مکالمه</h1>
      <p>${lesson.title} — ${lesson.subtitle}</p>
    </div>
    <div class="content-box">${lesson.conversationText}</div>
    <div id="sentence-list"></div>
  `;
  const container = document.getElementById('sentence-list');
  lesson.sentences.forEach((s, i) => {
    const div = document.createElement('div');
    div.className = 'sentence-item';
    div.innerHTML = `
      <div class="sentence-text">
        <span>${s.en}</span>
        <button class="speaker-btn" onclick="event.stopPropagation(); speak(${JSON.stringify(s.en)})">🔊</button>
      </div>
      <div class="sentence-details">
        <div class="translation">${s.fa}</div>
        <div class="key-words-title">📌 کلمات مهم:</div>
        <div>${Object.entries(s.words).map(([w, m]) => `<span class="key-word"><b>${w}</b>: ${m}</span>`).join('')}</div>
      </div>
    `;
    div.onclick = () => div.querySelector('.sentence-details').classList.toggle('open');
    container.appendChild(div);
  });
}

// ---------- فلش‌کارت ----------
function renderFlashcards() {
  const lesson = LESSONS[state.lessonId];
  const cards = lesson.flashcards;
  const total = cards.length;
  const learnedSet = state.learned[state.lessonId] || [];
  const knownCount = learnedSet.length;
  const progress = total > 0 ? Math.round((knownCount / total) * 100) : 0;

  if (state.flashcardIndex >= total) {
    app.innerHTML = `
      <button class="back-btn" onclick="goLesson()">⬅ بازگشت</button>
      <div class="header">
        <h1>🃏 فلش کارت</h1>
        <p>${lesson.title} — مرور واژگان مهم</p>
      </div>
      <div class="content-box" style="text-align:center;">
        <h2>🎉 آفرین!</h2>
        <p style="margin:15px 0;">شما ${knownCount} از ${total} کلمه را یاد گرفته‌اید (${progress}%).</p>
        <button class="fc-btn fc-btn-next" onclick="resetFlashcards()">🔄 مرور مجدد</button>
      </div>
    `;
    return;
  }

  const card = cards[state.flashcardIndex];
  const isLearned = learnedSet.includes(card.word);

  app.innerHTML = `
    <button class="back-btn" onclick="goLesson()">⬅ بازگشت</button>
    <div class="header">
      <h1>🃏 فلش کارت</h1>
      <p>${lesson.title} — کلمه ${state.flashcardIndex + 1} از ${total}</p>
    </div>
    <div class="flashcard-container">
      <div class="progress-bar">
        <div class="progress-fill" style="width:${progress}%"></div>
      </div>
      <div class="progress-text">یاد گرفته: ${knownCount} / ${total} (${progress}%)</div>

      <div class="flashcard" id="flashcard" onclick="flipCard()">
        <div class="flashcard-inner">
          <div class="flashcard-face flashcard-front">
            <div class="word">${card.word}</div>
            <div class="hint">برای دیدن معنی کلیک کن</div>
          </div>
          <div class="flashcard-face flashcard-back">
            <div class="meaning">${card.meaning}</div>
            <div class="hint">${card.word}</div>
          </div>
        </div>
      </div>

      <div class="fc-controls">
        <button class="fc-btn fc-btn-known" onclick="markKnown()">✅ یاد گرفتم</button>
        <button class="fc-btn fc-btn-again" onclick="markAgain()">🔁 نمی‌دانم</button>
        <button class="fc-btn fc-btn-next" onclick="nextCard()">➡ بعدی</button>
      </div>
      <p style="color:#fff; margin-top:15px; font-size:.85rem;">
        ${isLearned ? '✅ این کلمه قبلاً یاد گرفته شده' : ''}
      </p>
    </div>
  `;
}

let flipped = false;
function flipCard() {
  const fc = document.getElementById('flashcard');
  if (fc) { fc.classList.toggle('flipped'); flipped = !flipped; }
}

function markKnown() {
  const lesson = LESSONS[state.lessonId];
  const card = lesson.flashcards[state.flashcardIndex];
  if (!state.learned[state.lessonId]) state.learned[state.lessonId] = [];
  if (!state.learned[state.lessonId].includes(card.word)) {
    state.learned[state.lessonId].push(card.word);
    localStorage.setItem('learnedCards', JSON.stringify(state.learned));
  }
  nextCard();
}

function markAgain() { nextCard(); }

function nextCard() {
  state.flashcardIndex++;
  flipped = false;
  render();
}

function resetFlashcards() {
  state.flashcardIndex = 0;
  flipped = false;
  render();
}

// ---------- مکالمات مشابه ----------
function renderSimilar() {
  const lesson = LESSONS[state.lessonId];
  app.innerHTML = `
    <button class="back-btn" onclick="goLesson()">⬅ بازگشت</button>
    <div class="header">
      <h1>🔗 مکالمات مشابه</h1>
      <p>${lesson.title} — ${lesson.subtitle}</p>
    </div>
    <div class="similar-container" id="similar-list"></div>
  `;
  const container = document.getElementById('similar-list');
  lesson.similar.forEach((conv, i) => {
    const card = document.createElement('div');
    card.className = 'similar-card';
    card.innerHTML = `
      <h3><span class="badge">مکالمه ${i + 1}</span> ${conv.title}</h3>
      <div class="similar-dialogue">
        ${conv.lines.map(l => `<div class="line"><span class="speaker">${l.speaker}:</span> ${l.text}</div>`).join('')}
      </div>
    `;
    container.appendChild(card);
  });
}

// ---------- راه‌اندازی ----------
window.speechSynthesis && window.speechSynthesis.getVoices();
render();
