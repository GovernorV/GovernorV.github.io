(() => {
  'use strict';
  if (document.getElementById('pt-program-news')) return;
  const NEWS = /* NEWS_DATA */ {};
  const bundles = {
    start: ['optcutting','boxpricecalculator','gofrotechcard'],
    business: ['optcutting','boxpricecalculator','gofrotechcard','boxpalletizer','knifemeter','composer'],
    pro: ['optcutting','boxpricecalculator','gofrotechcard','boxpalletizer','knifemeter','composer','prs','rollslitter','boxtypes','unificator','gratings','limitload','truckloader-site','rotarymachine'],
    consumerstart: ['unificator','boxpalletizer','optpacker'],
    consumerbusiness: ['unificator','boxpalletizer','optpacker','truckloader-site','limitload','gratings'],
    consumerpro: ['unificator','boxpalletizer','optpacker','truckloader-site','limitload','gratings','packsizer','bottleoptimizer','boxpricecalculator'],
    gostbundle: ['gostbundle','standards','gost']
  };
  const authorRoutes = {'bottle-optimizer':'bottleoptimizer','box-designer':'boxtypes','box-palletizer':'boxpalletizer','box-price':'boxpricecalculator','db-search':'dbsearch','gost-load':'gost','license-manager':'licman','opt-cutting':'optcutting','opt-packer':'optpacker','portion-packer':'optpacker','sheet-palletizer':'palletizer-site','tech-card':'gofrotechcard','truck-loader':'truckloader-site'};
  const parts = location.pathname.toLowerCase().split('/').filter(Boolean);
  const route = parts[0];
  let keys;
  if (route === 'author') {
    if (parts.some(part => !['author','en','programs','index.html'].includes(part)) && !parts.includes('programs')) return;
    const slug = parts.includes('programs') ? parts[parts.indexOf('programs') + 1] : null;
    keys = slug && slug !== 'index.html' ? [authorRoutes[slug] || slug] : Object.keys(NEWS);
  } else keys = bundles[route] || (route === 'programcatalog' ? Object.keys(NEWS) : [route]);
  keys = keys.filter(key => NEWS[key]);
  if (!keys.length || /\/reports\//.test(location.pathname) || /USER_GUIDE\.html$/i.test(location.pathname)) return;

  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = '/assets/program-news.css?v=20261205-1';
  document.head.appendChild(style);
  const panel = document.createElement('section');
  panel.id = 'pt-program-news';
  panel.className = 'pt-news';
  const isCollection = keys.length > 1;
  for (const lang of ['ru','en']) {
    const entries = [...new Set(keys.flatMap(key => NEWS[key][lang]))];
    // Dated announcements first, newest first; undated feature notes last.
    const stamp = html => {
      const text = html.replace(/<[^>]*>/g, ' ');
      const ru = text.match(/(\d{2})\.(\d{2})\.(\d{4})/);
      if (ru) return +`${ru[3]}${ru[2]}${ru[1]}`;
      const en = text.match(/(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4})/);
      if (en) return +`${en[3]}${String(['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].indexOf(en[2])+1).padStart(2,'0')}${en[1].padStart(2,'0')}`;
      return 0;
    };
    entries.sort((a,b) => stamp(b)-stamp(a));
    const text = lang === 'ru'
      ? {title:isCollection?'Новости программ':'Новости программы',more:'Все новости PackTuning',label:'Лента новостей программы',hint:'Обновления и возможности — из новостей каталога.'}
      : {title:isCollection?'Product news':'Product news',more:'All PackTuning news',label:'Product news feed',hint:'Updates and features from the catalog news.'};
    const block = document.createElement('div');
    block.className = 'pt-news-' + lang;
    block.lang = lang;
    block.innerHTML = `<div class="pt-news-head"><h2>${text.title}</h2><a href="/?lang=${lang}#catalogNews">${text.more} →</a></div><p class="pt-news-intro">${text.hint}</p><div class="pt-news-scroll" tabindex="0" role="region" aria-label="${text.label}"><ul>${entries.join('')}</ul></div>`;
    panel.appendChild(block);
  }
  const garland = document.getElementById('pt-program-garland');
  const localizedMain = garland?.closest('main[data-lang]');
  if (localizedMain) localizedMain.before(panel);
  else if (garland) garland.after(panel);
  else {
    const main = document.querySelector('main');
    const intro = main?.querySelector(':scope > section, :scope > .hero');
    if (intro) intro.after(panel);
    else if (main) main.prepend(panel);
    else document.querySelector('footer')?.before(panel);
  }
  function syncLanguage() {
    const lang = (document.documentElement.lang || 'ru').toLowerCase().startsWith('en') ? 'en' : 'ru';
    for (const block of panel.children) block.hidden = block.lang !== lang;
    panel.setAttribute('aria-label', lang === 'en' ? 'Product news' : 'Новости программы');
  }
  syncLanguage();
  new MutationObserver(syncLanguage).observe(document.documentElement, {attributes:true,attributeFilter:['lang']});
})();
