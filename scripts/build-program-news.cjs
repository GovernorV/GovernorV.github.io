// Edit the reviewed RU/EN entries in program-news-data.json, then rebuild.
const fs = require('node:fs');
const path = require('node:path');
const assets = path.resolve(__dirname, '../assets');
const data = JSON.parse(fs.readFileSync(path.join(assets, 'program-news-data.json'), 'utf8'));
for (const [route, entries] of Object.entries(data)) {
  if (!entries.ru?.length || entries.ru.length !== entries.en?.length) throw new Error('Incomplete translation: '+route);
}
const template = fs.readFileSync(path.join(assets, 'program-news.template.js'), 'utf8');
const prices = JSON.parse(fs.readFileSync(path.join(assets, 'program-price-plans.json'), 'utf8'));
fs.writeFileSync(path.join(assets, 'program-news.js'), template.replace('/* NEWS_DATA */ {}', JSON.stringify(data, null, 2)).replace('/* PRICE_DATA */ {}', JSON.stringify(prices, null, 2)));
console.log('Built shared news for '+Object.keys(data).length+' product routes.');
