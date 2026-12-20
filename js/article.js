const articleId = new URLSearchParams(location.search).get('id');
try {
  const article = getArticles().find(item => item.id === articleId);
  if (!article) {
    showMessage('article-message', 'Article not found. Return to the collection to choose another.');
  } else {
    document.title = `${article.title} | Duolingo Learning Hub`;
    document.getElementById('article-title').textContent = article.title;
    document.getElementById('article-description').textContent = article.description;
    document.getElementById('article-meta').textContent = articleMeta(article);
    document.getElementById('article-text').textContent = article.text;
    const image = document.getElementById('article-image');
    showImage(image, article);
    document.getElementById('article-detail').hidden = false;
  }
} catch (error) {
  console.error(error);
  showMessage('article-message', 'Could not read browser storage. Please open the site through a local server.');
}
