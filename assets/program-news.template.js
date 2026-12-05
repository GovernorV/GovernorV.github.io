(() => {
  'use strict';
  if (document.getElementById('pt-program-news')) return;
  const NEWS = /* NEWS_DATA */ {};
  const PRICE_PLANS = /* PRICE_DATA */ {};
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
  style.href = '/assets/program-news.css?v=20261205-3';
  document.head.appendChild(style);
  const panel = document.createElement('aside');
  panel.id = 'pt-program-news';
  panel.className = 'pt-news';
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
      ? {title:'Новости',more:'Все новости',label:'Лента новостей программы'}
      : {title:'News',more:'All news',label:'Product news feed'};
    const compact = entries.map(html => {
      const item = document.createElement('div');
      item.innerHTML = html;
      const headline = item.querySelector('a:has(b)') || item.querySelector('a');
      const title = headline?.textContent.trim() || '';
      const href = headline?.getAttribute('href') || '/?lang=' + lang + '#catalogNews';
      item.querySelector('.newsMeta')?.remove();
      headline?.remove();
      const body = item.textContent.replace(/\s+/g, ' ').trim();
      const sentence = body.match(/^.*?[.!?](?:\s|$)/)?.[0].trim() || body;
      const summary = sentence.length > 220 ? sentence.slice(0, 217).replace(/\s+\S*$/, '') + '…' : sentence;
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = href;
      link.textContent = title;
      const description = document.createElement('p');
      description.textContent = summary;
      li.append(link, description);
      return li.outerHTML;
    });
    const plan = PRICE_PLANS[route] || (keys.length === 1 ? PRICE_PLANS[keys[0]] : null);
    const generalNotice = route === 'programcatalog' || (route === 'author' && keys.length > 1);
    if ((plan || generalNotice) && Date.now() < Date.UTC(2026, 11, 31, 22)) {
      const name = plan?.title[lang] || 'PackTuning';
      const prices = plan?.prices.map(p => (p.edition ? p.edition + ' — ' : '') + new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'en-US').format(p.rub) + ' ₽').join('; ');
      const priceTitle = lang === 'ru' ? name + ': повышение цен с 1 января' : name + ': price increases from 1 January';
      const priceSummary = plan
        ? (lang === 'ru'
          ? 'С 1 января 2027 года планируется новая стоимость бессрочной лицензии на одно рабочее место: ' + prices + '. Купите сейчас, пока действует текущая цена.'
          : 'Planned prices from 1 January 2027 for a perpetual single-workstation licence: ' + prices + ' (RUB). Buy now while the current price applies.')
        : (lang === 'ru'
          ? 'С 1 января 2027 года планируется повышение цен на 14 программ и 7 комплектов. Купите нужную программу сейчас, пока действуют текущие цены.'
          : 'Prices for 14 applications and 7 bundles are scheduled to rise from 1 January 2027. Buy now while current prices apply.');
      const priceBuy = lang === 'ru' ? 'Купить по текущей цене →' : 'Buy at the current price →';
      compact.unshift(`<li class="pt-news-price" data-news="price-increase-2027"><a href="#" data-pt-price-link>${priceTitle}</a><p>${priceSummary}</p><a class="pt-news-buy" href="#" data-pt-price-link>${priceBuy}</a></li>`);
    }
    const block = document.createElement('div');
    block.className = 'pt-news-' + lang;
    block.lang = lang;
    block.innerHTML = `<div class="pt-news-head"><h2>${text.title}</h2></div><div class="pt-news-scroll" tabindex="0" role="region" aria-label="${text.label}"><ul>${compact.join('')}</ul></div><a class="pt-news-more" href="/?lang=${lang}#catalogNews">${text.more} →</a>`;
    panel.appendChild(block);
  }
  const layouts = new Map();
  for (const heading of document.querySelectorAll('h1')) {
    let intro = heading.closest('section');
    const main = heading.closest('main');
    if (main) {
      intro = heading;
      while (intro.parentElement !== main) intro = intro.parentElement;
    }
    const introGrid = heading.closest('.hero-grid, .heroGrid, .grid2, .hero-inner, .hero-content');
    if (introGrid) intro = introGrid;
    if (!intro || intro === document.body || intro.closest('.pt-news-layout')) continue;
    const layout = document.createElement('div');
    layout.className = 'pt-news-layout';
    intro.before(layout);
    const lead = document.createElement('div');
    lead.className = 'pt-news-lead';
    layout.appendChild(lead);
    lead.appendChild(intro);
    const language = main?.getAttribute('data-lang');
    layouts.set(language === 'en' || language === 'ru' ? language : 'both', layout);
  }
  if (!layouts.size) {
    const intro = document.querySelector('main > section');
    if (!intro) return;
    const layout = document.createElement('div');
    layout.className = 'pt-news-layout';
    intro.before(layout);
    intro.classList.add('pt-news-lead');
    layout.appendChild(intro);
    layouts.set('both', layout);
  }
  function currentPriceHref(lang) {
    const key = PRICE_PLANS[route] ? route : keys.length === 1 ? keys[0] : null;
    const special = {
      boxpalletizer: {ru:'ru-price',en:'en-pricing'},
      boxpricecalculator: {ru:'ru-pricing',en:'en-pricing'},
      gost: {ru:'ru-price',en:'en-price'},
      'truckloader-site': {ru:'prices',en:'prices'}
    };
    const id = special[key]?.[lang] || (key === 'standards' ? 'pt-current-prices' : 'pricing');
    if (route === 'author' || route === 'programcatalog') {
      const plan = PRICE_PLANS[key];
      return plan ? '/' + plan.path + '?lang=' + lang + '#' + id : '/?lang=' + lang + '#products';
    }
    let target = document.getElementById(id);
    if (!target) {
      const heading = [...document.querySelectorAll('h2')].find(h => !h.closest('#pt-program-news') && /₽|€|стоимость|pricing/i.test(h.textContent));
      target = heading?.closest('section');
      if (target && !target.id) target.id = 'pt-current-prices';
    }
    if (target) target.classList.add('pt-current-prices-target');
    return target ? '#' + target.id : '/?lang=' + lang + '#products';
  }
  function syncLanguage() {
    const lang = (document.documentElement.lang || 'ru').toLowerCase().startsWith('en') ? 'en' : 'ru';
    for (const block of panel.children) block.hidden = block.lang !== lang;
    panel.setAttribute('aria-label', lang === 'en' ? 'Product news' : 'Новости программы');
    for (const link of panel.querySelectorAll('[data-pt-price-link]')) link.setAttribute('href', currentPriceHref(link.closest('[lang]').lang));
    const layout = layouts.get(lang) || layouts.get('both') || layouts.values().next().value;
    if (panel.parentElement !== layout) layout.appendChild(panel);
  }
  panel.addEventListener('click', event => {
    const link = event.target.closest('[data-pt-price-link]');
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const href = link.getAttribute('href');
    if (!href?.startsWith('#')) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    history.pushState(null, '', href);
    target.scrollIntoView({behavior:'instant',block:'start'});
  });
  syncLanguage();
  new MutationObserver(syncLanguage).observe(document.documentElement, {attributes:true,attributeFilter:['lang']});
})();
