const form = document.getElementById('article-form');
const now = new Date();
document.getElementById('date').value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
form.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(form);
  const value = name => String(fields.get(name) || '').trim();
  const imageUrl = value('imageUrl');
  if (!safeImageUrl(imageUrl)) {
    showMessage('form-message', 'Enter a valid HTTPS image URL or a bundled image path such as images/article-01-.png.');
    return;
  }
  const article = {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    title: value('title'), imageUrl, description: value('description'),
    text: value('text'), date: value('date'), author: value('author')
  };
  if (!article.title || !article.description || !article.text || !article.author) {
    showMessage('form-message', 'Please complete every field.');
    return;
  }
  try {
    const saved = JSON.parse(localStorage.getItem(articleStorageKey) || '[]');
    if (!Array.isArray(saved)) throw new Error('Invalid saved article data');
    saved.push(article);
    localStorage.setItem(articleStorageKey, JSON.stringify(saved));
    location.href = 'index.html';
  } catch (error) {
    console.error(error);
    showMessage('form-message', 'Could not save this article. Check that browser storage is enabled and has space.');
  }
});
