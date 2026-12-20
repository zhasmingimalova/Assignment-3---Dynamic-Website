# Duolingo Learning Hub

This student website follows the supplied mockup using HTML, CSS, Arial and vanilla JavaScript. It includes the seven supplied illustrations. It does not connect to Firebase.

## Pages

- `index.html` displays the article collection in a responsive grid.
- `article.html?id=...` displays the selected article and a link back to the collection.
- `add-article.html` collects the title, image URL, description, article text, date and author.

## Open the website

Open the folder in your code editor and use a static server such as the Live Server extension. Start with `index.html`. A static host such as GitHub Pages also works. Browser storage behavior for directly opened `file://` pages varies, so use a server for reliable saving.

## Add an article

Choose **Add New Article** below the collection. Fill in the fields and use an HTTPS image URL or a bundled image path such as `images/article-01-.png`. Submit the form to return to the collection. The new card opens its own reading view.

New articles are saved in the current browser's local storage. They are not shared with other visitors or devices. Clearing browser data removes them. This is a temporary implementation for the mockup stage. Firebase can replace the storage functions later.

## Edit the sample content

The seven starter articles are in `js/articles.js`. Their text is original sample copy for this student concept. Images are in `images/`, styles are in `css/style.css`, and page behavior is in `js/`. The layout adds rows as the collection grows, wraps long titles, and crops images into consistent frames.
