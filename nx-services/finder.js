(() => {
  const byId = id => document.getElementById(id);
  const q = byId('q'), group = byId('group'), level = byId('level');
  const items = [...document.querySelectorAll('details[data-group]')];
  group.value = new URLSearchParams(location.search).get('group') || '';
  if (group.selectedIndex < 0) group.value = '';
  function filter(){
    let count = 0;
    const words = q.value.trim().toLowerCase().split(/\s+/);
    for(const row of items){
      const title = row.querySelector('summary').textContent.toLowerCase();
      row.hidden = Boolean((group.value && group.value !== row.dataset.group) ||
        (level.value && level.value !== row.dataset.level) || !words.every(w=>title.includes(w)));
      if(!row.hidden) count++;
    }
    byId('count').textContent = count ? count + ' of ' + items.length + ' programs' : 'No matches. Try another subject or reset filters.';
  }
  q.addEventListener('input',filter);
  for (const control of [group,level]) control.addEventListener('change',filter);
  byId('clear').onclick = () => { q.value = group.value = level.value = ''; filter(); q.focus(); };
  filter();
})();
