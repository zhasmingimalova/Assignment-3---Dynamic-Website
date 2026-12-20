const grid = document.getElementById('article-grid');
try {
  for (const article of getArticles()) {
    const card = document.createElement('article');
    card.className = 'article-card';
    const link = document.createElement('a');
    link.className = 'card-link';
    link.href = `article.html?id=${encodeURIComponent(article.id)}`;
    const frame = document.createElement('span');
    frame.className = 'image-frame';
    const image = document.createElement('img');
    image.className = 'card-image';
    showImage(image, article);
    frame.append(image);
    const meta = document.createElement('p');
    meta.className = 'meta';
    meta.textContent = articleMeta(article);
    const title = document.createElement('h2');
    title.textContent = article.title;
    link.append(frame, meta, title);
    card.append(link);
    grid.append(card);
  }
} catch (error) {
  console.error(error);
  showMessage('collection-message', 'Browser storage is unavailable. Please open the site through a local server.');
}
