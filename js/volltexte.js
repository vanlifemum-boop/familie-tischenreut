(() => {
  const search = document.getElementById('volltext-search'), court = document.getElementById('volltext-court'), sort = document.getElementById('volltext-sort');
  const list = document.getElementById('volltext-list'), status = document.getElementById('volltext-status'), empty = document.getElementById('volltext-empty');
  if (!search || !court || !sort || !list || !status || !empty) return;
  const cards = Array.from(list.querySelectorAll('.fulltexts-card'));
  const normalize = s => s.toLocaleLowerCase('de-DE').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
  const filter = () => {
    const q = normalize(search.value); let n = 0;
    cards.forEach(card => {
      const match = (!court.value || card.dataset.court === court.value) && (!q || normalize(card.dataset.query + ' ' + card.dataset.date).includes(q));
      card.hidden = !match; if (match) n++;
    });
    status.textContent = n + (n === 1 ? ' Entscheidung gefunden' : ' Entscheidungen gefunden');
    empty.hidden = n !== 0;
  };
  search.addEventListener('input',filter); court.addEventListener('change',filter);
  sort.addEventListener('change',() => {
    const dir = sort.value === 'asc' ? 1 : -1;
    cards.sort((a,b) => dir*a.dataset.date.localeCompare(b.dataset.date) || a.dataset.court.localeCompare(b.dataset.court,'de') || a.dataset.query.localeCompare(b.dataset.query,'de')).forEach(card=>list.appendChild(card));
    filter();
  });
  filter();
})();