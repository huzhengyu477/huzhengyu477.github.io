(() => {
  const list = document.getElementById('paper-list');
  if (!list) return;

  const buttons = document.querySelectorAll('.publication-filter');
  const dataCurationButton = document.querySelector('[data-filter="data-curation"]');
  const dataCurationTopics = document.getElementById('data-curation-topics');
  const dataCurationCategories = Array.from(
    dataCurationTopics.querySelectorAll('.publication-filter'),
    (button) => button.dataset.filter
  );
  const papers = list.querySelectorAll('li[data-category]');
  const emptyState = list.querySelector('.paper-empty-state');
  const yearGroups = Array.from(list.querySelectorAll('.paper-year-group'));

  yearGroups
    .filter((group) => group.hasAttribute('data-year'))
    .sort((a, b) => Number(b.dataset.year) - Number(a.dataset.year))
    .forEach((group) => list.appendChild(group));

  function showCategory(category) {
    const selectedCategories = category === dataCurationButton.dataset.filter
      ? dataCurationCategories
      : [category];

    papers.forEach((paper) => {
      const paperCategories = paper.dataset.category.split(/\s+/);
      paper.hidden = category !== 'all'
        && !paperCategories.some((paperCategory) => selectedCategories.includes(paperCategory));
    });

    yearGroups.forEach((group) => {
      group.hidden = !Array.from(group.querySelectorAll('li[data-category]'))
        .some((paper) => !paper.hidden);
    });

    emptyState.hidden = yearGroups.some((group) => !group.hidden);

    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.filter === category));
    });
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      const expanded = button === dataCurationButton
        ? dataCurationTopics.hidden
        : dataCurationCategories.includes(category);

      dataCurationTopics.hidden = !expanded;
      dataCurationButton.setAttribute('aria-expanded', String(expanded));
      showCategory(category);
    });
  });

  showCategory('all');
})();
