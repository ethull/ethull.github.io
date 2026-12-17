document.addEventListener('DOMContentLoaded', function() {
  const tabsContainer = document.getElementById('category-tabs');
  const tabs = document.querySelectorAll('#category-tabs li');
  const sections = document.querySelectorAll('.category-section');

  // Handle tab clicks
  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const filter = this.dataset.filter;
      setActiveFilter(filter);
      updateURL(filter);
    });
  });

  // Handle URL hash on load and hash changes
  function handleHashChange() {
    const hash = window.location.hash.replace('#category-', '').replace('#', '');
    if (hash && hash !== '') {
      setActiveFilter(hash);
    } else {
      setActiveFilter('all');
    }
  }

  // Set active filter
  function setActiveFilter(filter) {
    // Update tabs
    tabs.forEach(tab => {
      tab.classList.remove('is-active');
      if (tab.dataset.filter === filter) {
        tab.classList.add('is-active');
        scrollTabIntoView(tab);
      }
    });

    // Show/hide sections
    sections.forEach(section => {
      if (filter === 'all') {
        section.style.display = 'block';
      } else {
        section.style.display = section.dataset.category === filter ? 'block' : 'none';
      }
    });
  }

  // On phones/tablets the tab row scrolls sideways: bring the active tab to the middle.
  // Scrolls only the tab row (never the page), and does nothing when the tabs wrap (desktop)
  // because there is nothing to scroll there.
  function scrollTabIntoView(tab) {
    if (!tabsContainer) return;
    const box = tabsContainer.getBoundingClientRect();
    const rect = tab.getBoundingClientRect();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    tabsContainer.scrollBy({
      left: (rect.left - box.left) - (box.width - rect.width) / 2,
      behavior: reduceMotion ? 'auto' : 'smooth'
    });
  }

  // Update URL without page reload
  function updateURL(filter) {
    const newHash = filter === 'all' ? '' : '#category-' + filter;
    history.pushState(null, null, newHash);
  }

  // Listen for hash changes (back/forward buttons)
  window.addEventListener('hashchange', handleHashChange);

  // Initialize on page load
  handleHashChange();
});