// The first seven articles appear on the collection page.
// Replace this browser storage layer with Firebase when you are ready.
const starterArticles = [
  {
    id: 'sample-01', title: '5 ways to improve engineering velocity',
    imageUrl: 'images/article-01-.png', date: '2026-12-10', author: 'Duolingo Team',
    description: 'There’s no silver bullet for moving fast, but there are best practices worth stealing!',
    text: 'A faster team starts with clear goals. Agree on the problem before choosing a solution, and keep the first version small enough to share early.\n\nReview work in manageable pieces, automate repetitive tasks, and make time to learn from each release. The best improvements are the ones the whole team can keep using.'
  },
  {
    id: 'sample-02', title: 'The learning trends and highlights of 2026',
    imageUrl: 'images/article-02.png', date: '2026-12-11', author: 'Duolingo Team',
    description: 'A look back at the ideas that made learning feel fresh this year.',
    text: 'A year of learning brings plenty of ways to practise. Short sessions, playful challenges and shared goals can help learners find a rhythm that fits their day.\n\nAs the year comes to a close, notice which habits kept you coming back and choose one to carry into the new year.'
  },
  {
    id: 'sample-03', title: 'What does it mean for languages to be related?',
    imageUrl: 'images/article-03.png', date: '2026-12-12', author: 'Duolingo Team',
    description: 'Explore how languages can share roots, sounds and patterns.',
    text: 'Languages are related when they descend from a common earlier language. Over time, pronunciation and grammar change, but clues can remain in familiar words.\n\nCompare a few words across related languages and look for regular patterns.'
  },
  {
    id: 'sample-04', title: 'How to toast the new year in 20 languages',
    imageUrl: 'images/article-04.png', date: '2026-12-13', author: 'Duolingo Team',
    description: 'Celebrate the new year with greetings from around the world.',
    text: 'A toast can be a small way to share a celebration. In English, try “Cheers!” or “Happy New Year!” In French, “Santé !” wishes someone good health.\n\nPractise a greeting out loud and ask a speaker about the customs behind it.'
  },
  {
    id: 'sample-05', title: '100+ jobs and professions in English',
    imageUrl: 'images/article-05.png', date: '2026-12-14', author: 'Duolingo Team',
    description: 'Build your vocabulary for the world of work.',
    text: 'Job titles often describe what a person does. A baker makes bread, a designer creates visual work, and a teacher helps students learn.\n\nTry grouping professions by workplace. Write a sentence about what each person does.'
  },
  {
    id: 'sample-06', title: 'What are batteries in chess?',
    imageUrl: 'images/article-06.png', date: '2026-12-15', author: 'Duolingo Team',
    description: 'See how chess pieces can work together along a line.',
    text: 'A battery is a formation in which two or more pieces work along the same rank, file or diagonal. A queen and rook on the same file are one example.\n\nLook for open lines and consider what happens if the front piece moves.'
  },
  {
    id: 'sample-07', title: 'How one city’s dialect became a nation’s language',
    imageUrl: 'images/article-07.png', date: '2026-12-16', author: 'Duolingo Team',
    description: 'Consider how local speech can shape a national standard.',
    text: 'A local variety of a language can gain wider use through publishing, education and government. The process often reflects history and power as well as everyday speech.\n\nStandard forms continue to change, and regional dialects remain valuable expressions of identity and community.'
  }
];

const articleStorageKey = 'duolingo-learning-hub-articles-v1';
function getArticles() {
  const saved = localStorage.getItem(articleStorageKey);
  const additions = saved ? JSON.parse(saved) : [];
  return [...starterArticles, ...(Array.isArray(additions) ? additions : [])];
}
function safeImageUrl(value) {
  if (/^images\/article-0[1-7]-?\.png$/.test(value)) return value;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : '';
  } catch { return ''; }
}
function showImage(image, article) {
  image.alt = `Illustration for ${article.title}`;
  const url = safeImageUrl(article.imageUrl || '');
  const fallback = () => { image.style.visibility = 'hidden'; };
  image.addEventListener('error', fallback, { once: true });
  if (url) image.src = url;
  else fallback();
}
function displayDate(value) {
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
function articleMeta(article) { return `${displayDate(article.date)}  |  ${article.author}`; }
function showMessage(id, text) {
  const element = document.getElementById(id);
  element.textContent = text;
  element.hidden = false;
}
