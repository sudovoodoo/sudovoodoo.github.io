const article = document.querySelector('.article-body');
const bar = document.getElementById('reading-bar');
const links = [...document.querySelectorAll('[data-section]')];
function updateReading() {
  const end = article.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
  const ratio = end > 0 ? Math.max(0, Math.min(1, window.scrollY / end)) : 1;
  bar.style.width = (ratio * 100) + '%';
}
window.addEventListener('scroll', updateReading, {passive: true});
window.addEventListener('resize', updateReading);
document.querySelectorAll('details').forEach(el => el.addEventListener('toggle', updateReading));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      links.forEach(link => link.classList.toggle('current', link.dataset.section === entry.target.id));
    }
  }, {rootMargin: '-18% 0px -65% 0px'});
  links.forEach(link => observer.observe(document.getElementById(link.dataset.section)));
}
updateReading();
