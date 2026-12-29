/* PackTuning | scheduled perpetual licence and bundle price transition, 2027-01-01.
   Shared by the catalog and all affected product/bundle pages. */
(function () {
  'use strict';
  const EFFECTIVE = Date.UTC(2026, 11, 31, 22); // midnight Asia/Jerusalem, existing announcement cutoff
  const MAP = {
  "boxpalletizer": {
    "9900": 11900,
    "49990": 69900,
    "69900": 99900
  },
  "optcutting": {
    "9900": 11900,
    "99000": 119000
  },
  "optpacker": {
    "9900": 11900,
    "69000": 79900,
    "99000": 119000
  },
  "unificator": {
    "149000": 169000
  },
  "gofrotechcard": {
    "9900": 11900,
    "99000": 119000,
    "119000": 149000
  },
  "boxpricecalculator": {
    "9900": 11900,
    "49990": 69900
  },
  "bottleoptimizer": {
    "69000": 79900,
    "99000": 119000
  },
  "truckloader-site": {
    "69900": 79900
  },
  "rollslitter": {
    "69000": 79900
  },
  "packsizer": {
    "39000": 44900
  },
  "palletizer-site": {
    "29900": 39900
  },
  "boxtypes": {
    "39900": 44900
  },
  "standards": {
    "9900": 11900,
    "15900": 19900,
    "19800": 23800
  },
  "gost": {
    "9900": 11900,
    "15900": 19900,
    "19800": 23800
  },
  "gostbundle": {
    "9900": 11900,
    "15900": 19900,
    "19800": 23800
  },
  "start": {
    "199000": 239000
  },
  "business": {
    "319000": 389000
  },
  "pro": {
    "699000": 849000
  },
  "consumerstart": {
    "149000": 199000
  },
  "consumerbusiness": {
    "279000": 349000
  },
  "consumerpro": {
    "449000": 549000
  }
};
  const ALIAS = {
    truckloader: 'truckloader-site', platepalletizer: 'palletizer-site',
    gost914290: 'gost', 'bundle-producer-start': 'start',
    'bundle-producer-business': 'business', 'bundle-producer-pro': 'pro',
    'bundle-consumer-start': 'consumerstart', 'bundle-consumer-business': 'consumerbusiness',
    'bundle-consumer-pro': 'consumerpro'
  };
  const route = location.pathname.split('/').filter(Boolean)[0]?.toLowerCase() || '';
  const routes = key => MAP[ALIAS[key] || key];
  const active = (now = Date.now()) => now >= EFFECTIVE;
  // Match full currency-qualified amounts, never bare numbers, dates, versions or account numbers.
  const rub = /₽[ \u00a0\u202f]*\d+(?:[, \u00a0\u202f]\d{3})*|(?<![\d.,])\d+(?:[, \u00a0\u202f]\d{3})*(?=[ \u00a0\u202f]*(?:₽|руб(?:\.|лей)?(?![а-я])|р\.))/giu;
  const eur = /€[ \u00a0\u202f]*\d+(?:[, \u00a0\u202f]\d{3})*(?:\.\d{1,2})?(?!\d)|(?<![\d.,])\d+(?:[ \u00a0\u202f,]\d{3})*(?:\.\d{1,2})?(?=[ \u00a0\u202f]*€)/gu;
  function replaceDisplay(value, key, now = Date.now()) {
    const map = routes(key);
    if (!active(now) || !map || typeof value !== 'string') return value;
    const replaceRub = raw => {
      const prefix = raw.match(/^₽[ \u00a0\u202f]*/)?.[0] || '';
      const numeric = raw.slice(prefix.length);
      const n = Number(numeric.replace(/[, \u00a0\u202f]/g,''));
      const next = map[n];
      if (next == null) return raw;
      const sep = numeric.match(/[, \u00a0\u202f]/)?.[0] || (prefix ? ',' : ' ');
      return prefix + String(next).replace(/\B(?=(\d{3})+(?!\d))/g,sep);
    };
    const replaceEur = raw => {
      const hasPrefix = raw.startsWith('€');
      const prefix = hasPrefix ? raw.match(/^€[ \u00a0\u202f]*/)[0] : '';
      const numeric = raw.slice(prefix.length);
      const n = Math.round(Number(numeric.replace(/[, \u00a0\u202f]/g,''))*100);
      const next = map[n];
      if (next == null) return raw;
      const sep = numeric.match(/[, \u00a0\u202f]/)?.[0] || (hasPrefix ? ',' : ' ');
      const formatted = (next / 100).toLocaleString('en-US',{maximumFractionDigits:2}).replace(/,/g,sep);
      return prefix + formatted;
    };
    return value.replace(rub,replaceRub).replace(eur,replaceEur);
  }
  function offerPrice(value, currency, key, now = Date.now()) {
    const map = routes(key);
    if (!active(now) || !map || !['RUB','EUR'].includes(currency)) return value;
    const n = Number(value);
    if (!Number.isFinite(n)) return value;
    const price = map[currency === 'EUR' ? Math.round(n*100) : n];
    if (price == null) return value;
    const result = currency === 'EUR' ? price/100 : price;
    return typeof value === 'string' ? String(result) : result;
  }
  window.PTPriceSwitch = Object.freeze({effective: EFFECTIVE, active, replaceDisplay, offerPrice});
  // The catalog calls replaceDisplay with its actual product id, not a global amount substitution.
  const product = !!routes(route);
  const writtenText = new WeakMap(), writtenMeta = new WeakMap(), writtenOffer = new WeakMap();
  function textNode(node) {
    const parent = node.parentElement;
    if (!parent || parent.closest('script, style, noscript, textarea, input, select, [contenteditable], [data-news], #pt-program-news')) return;
    const old = node.nodeValue;
    if (writtenText.get(node) === old) return;
    const next = replaceDisplay(old,route);
    if (next !== old) { writtenText.set(node,next); node.nodeValue = next; }
  }
  function meta(node) {
    const old = node.getAttribute('content');
    if (old == null || writtenMeta.get(node) === old) return;
    const next = replaceDisplay(old,route);
    if (next !== old) { writtenMeta.set(node,next); node.setAttribute('content', next); }
  }
  function offer(node) {
    const old = node.textContent;
    if (writtenOffer.get(node) === old) return;
    try {
      const json = JSON.parse(old);
      let changed = false;
      const visit = obj => {
        if (!obj || typeof obj !== 'object') return;
        if ((obj['@type'] === 'Offer' || obj['@type'] === 'UnitPriceSpecification') && 'price' in obj) {
          const next = offerPrice(obj.price,obj.priceCurrency,route);
          if (next !== obj.price) { obj.price = next; changed = true; }
        }
        Object.values(obj).forEach(visit);
      };
      visit(json);
      if (changed) { const next = JSON.stringify(json); writtenOffer.set(node,next); node.textContent = next; }
    } catch (_) { /* Other page metadata remains untouched. */ }
  }
  function hideNotice(node) {
    if (node.matches?.('[data-news="price-increase-2027"]')) { node.hidden = true; node.style.display = 'none'; }
    node.querySelectorAll?.('[data-news="price-increase-2027"]').forEach(n => { n.hidden = true; n.style.display = 'none'; });
  }
  function scan(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (product && node.parentElement?.matches('script[type="application/ld+json"]')) offer(node.parentElement);
      else if (product) textNode(node);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.DOCUMENT_NODE) return;
    hideNotice(node);
    if (!product) return;
    if (node.matches?.('script[type="application/ld+json"]')) offer(node);
    if (node.matches?.('meta[content]')) meta(node);
    node.querySelectorAll?.('script[type="application/ld+json"]').forEach(offer);
    node.querySelectorAll?.('meta[content]').forEach(meta);
    const walker = document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) textNode(walker.currentNode);
  }
  let started = false;
  function apply() {
    if (!active() || started) return;
    started = true;
    scan(document);
    // Localized pages rewrite text and JSON-LD from old strings when switching language.
    // Observe only actual mutations; WeakMaps prevent chaining e.g. 49,990 → 69,900 → 99,900.
    new MutationObserver(records => {
      for (const r of records) {
        if (r.type === 'attributes') { if (product && r.target.matches('meta[content]')) meta(r.target); }
        else if (r.type === 'characterData') scan(r.target);
        else {
          if (product && r.target.matches?.('script[type="application/ld+json"]')) offer(r.target);
          r.addedNodes.forEach(scan);
        }
      }
    }).observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['content']});
    window.dispatchEvent(new Event('pt-prices-effective'));
  }
  function schedule() {
    if (active()) apply();
    else setTimeout(schedule,Math.min(EFFECTIVE - Date.now(), 2147483647));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',schedule,{once:true});
  else schedule();
})();
