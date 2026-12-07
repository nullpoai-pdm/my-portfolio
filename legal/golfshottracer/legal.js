const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
const language = ['ja', 'ko', 'en'].includes(requestedLanguage) ? requestedLanguage : 'ja';

document.documentElement.lang = language;
for (const article of document.querySelectorAll('main article')) {
  article.hidden = article.lang !== language;
  if (!article.hidden) {
    document.title = `${article.querySelector('h1').textContent} — ${article.querySelector('.badge').textContent}`;
  }
}
for (const link of document.querySelectorAll('nav a[hreflang]')) {
  if (link.hreflang === language) {
    link.setAttribute('aria-current', 'page');
  } else {
    link.removeAttribute('aria-current');
  }
}
