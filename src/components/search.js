export function initSearchButton(){
// ========== SEARCH FUNCTIONALITY ==========
const searchBtn = document.querySelector('.searchButton');
const searchOverlay = document.getElementById('search-overlay');
const closeSearch = document.getElementById('close-search');
const searchInput = document.getElementById('search-input');

function openSearch() {
  searchOverlay.classList.remove('hidden');
  searchInput.focus();
}

function closeSearchFunc() {
  searchOverlay.classList.add('hidden');
}

searchBtn.addEventListener('click', openSearch);
closeSearch.addEventListener('click', closeSearchFunc);

searchOverlay.addEventListener('click', (e) => {
  if (e.target === searchOverlay) {
    closeSearchFunc();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !searchOverlay.classList.contains('hidden')) {
    closeSearchFunc();
  }
});
}