let activeTab = 'quickstart';
let clBotFilter = 'All';
const navEl = document.getElementById('docs-nav');
const contentEl = document.getElementById('docs-content');
const titleEl = document.getElementById('docs-title');
const filtersEl = document.getElementById('cl-filters');
const searchEl = document.getElementById('docs-search');

function renderNav() {
  const catBtns = PRISM_DOCS.categories.map(c =>
    '<button class="docs-nav-btn ' + (activeTab === c.id ? 'active' : '') + '" onclick="selectTab(\'' + c.id + '\')">' +
    '<span>' + c.name + '</span><span class="docs-count">' + c.items.length + '</span></button>'
  ).join('');
  const clBtn = '<button class="docs-nav-btn ' + (activeTab === 'changelog' ? 'active' : '') + '" onclick="selectTab(\'changelog\')">' +
    '<span>Change Logs</span><span class="docs-count">' + PRISM_DOCS.changelog.length + '</span></button>';
  navEl.innerHTML = catBtns + clBtn;
}

function selectTab(id) { activeTab = id; searchEl.value = ''; renderNav(); renderContent(); }
function setBotFilter(bot) { clBotFilter = bot; renderContent(); }

function renderContent() {
  const q = searchEl.value.trim().toLowerCase();
  if (activeTab === 'changelog' && !q) {
    titleEl.textContent = 'Change Logs';
    filtersEl.style.display = 'flex';
    const bots = ['All', 'Prism', 'Prism Premium', 'Prismapalooza', 'Website'];
    filtersEl.innerHTML = bots.map(b =>
      '<button class="cl-filter ' + (clBotFilter === b ? 'active' : '') + '" onclick="setBotFilter(\'' + b + '\')">' + b + '</button>'
    ).join('');
    const entries = PRISM_DOCS.changelog.filter(e => clBotFilter === 'All' || e.bot === clBotFilter);
    contentEl.innerHTML = entries.map(e =>
      '<article class="doc-card"><div class="doc-card-top"><h3>' + e.version + ' — ' + e.title + '</h3>' +
      '<span class="doc-tag">' + e.bot + ' • ' + e.badge + '</span></div>' +
      '<div class="cl-meta">' + e.date + '</div>' +
      '<ul class="cl-list">' + e.changes.map(c => '<li>' + c + '</li>').join('') + '</ul></article>'
    ).join('');
    return;
  }
  filtersEl.style.display = 'none';
  if (q) {
    titleEl.textContent = 'Search Results';
    const docMatches = PRISM_DOCS.categories.flatMap(c => c.items.map(i => ({ ...i, cat: c.name })))
      .filter(i => (i.title + ' ' + i.body + ' ' + i.tag).toLowerCase().includes(q));
    const clMatches = PRISM_DOCS.changelog.filter(e => (e.title + ' ' + e.bot + ' ' + e.changes.join(' ')).toLowerCase().includes(q));
    const html1 = docMatches.map(i =>
      '<article class="doc-card"><div class="doc-card-top"><h3>' + i.title + '</h3><span class="doc-tag ' + (i.tag === 'Coming Soon' ? 'soon' : '') + '">' + i.cat + ' • ' + i.tag + '</span></div><p>' + i.body + '</p></article>'
    ).join('');
    const html2 = clMatches.map(e =>
      '<article class="doc-card"><div class="doc-card-top"><h3>' + e.version + ' — ' + e.title + '</h3><span class="doc-tag">' + e.bot + '</span></div><ul class="cl-list">' + e.changes.map(c => '<li>' + c + '</li>').join('') + '</ul></article>'
    ).join('');
    contentEl.innerHTML = (html1 + html2) || '<p style="color:#94a3b8">No matching guides or changelog entries found.</p>';
    return;
  }
  const cat = PRISM_DOCS.categories.find(c => c.id === activeTab) || PRISM_DOCS.categories[0];
  titleEl.textContent = cat.name;
  contentEl.innerHTML = cat.items.map(i =>
    '<article class="doc-card"><div class="doc-card-top"><h3>' + i.title + '</h3><span class="doc-tag ' + (i.tag === 'Coming Soon' ? 'soon' : '') + '">' + i.tag + '</span></div><p>' + i.body + '</p></article>'
  ).join('');
}

searchEl.addEventListener('input', renderContent);
renderNav();
renderContent();
