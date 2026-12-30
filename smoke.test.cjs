const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];

function setup(initialBag = '{}') {
  const nodes = new Map();
  function element(id) {
    if (!nodes.has(id)) {
      nodes.set(id, {
        value: id === 'sort' ? 'featured' : '',
        textContent: '', innerHTML: '', style: {}, open: false,
        addEventListener() {}
      });
    }
    return nodes.get(id);
  }
  const saved = new Map([['morrowBag', initialBag]]);
  const context = vm.createContext({
    document: {
      getElementById: element,
      querySelectorAll: () => [],
      addEventListener() {}
    },
    localStorage: {
      getItem: key => saved.get(key),
      setItem: (key, value) => saved.set(key, value)
    },
    setTimeout: () => 1,
    clearTimeout() {}
  });
  vm.runInContext(script, context);
  return { element, saved, run: code => vm.runInContext(code, context) };
}

test('embedded script loads all six sample products with unique IDs and positive prices', () => {
  const app = setup();
  assert.equal(app.element('count').textContent, '6 products');
  assert.equal(app.run('new Set(products.map(p => p.id)).size'), 6);
  assert.equal(app.run('products.every(p => p.price > 0)'), true);
});

test('category and text search narrow the catalogue', () => {
  const app = setup();
  app.run("selectCat('Kitchen')");
  assert.equal(app.element('count').textContent, '2 products');
  app.element('search').value = 'mug';
  app.run('render()');
  assert.equal(app.element('count').textContent, '1 product');
  assert.match(app.element('grid').innerHTML, /Sage Stoneware Mug/);
  app.element('search').value = 'no matching item';
  app.run('render()');
  assert.equal(app.element('count').textContent, '0 products');
  assert.match(app.element('grid').innerHTML, /No products match/);
});

test('price sorting displays lower-priced items before higher-priced items', () => {
  const app = setup();
  app.element('sort').value = 'low';
  app.run('render()');
  const markup = app.element('grid').innerHTML;
  assert.ok(markup.indexOf('Sage Stoneware Mug') < markup.indexOf('Amber Candle'));
  assert.ok(markup.indexOf('Amber Candle') < markup.indexOf('Natural Linen Throw'));
});

test('bag quantities, subtotal and browser persistence agree', () => {
  const app = setup();
  app.run('add(1); add(1); add(3)');
  assert.equal(app.run('total()'), 1797);
  assert.equal(app.element('cartCount').textContent, 3);
  assert.deepEqual(JSON.parse(app.saved.get('morrowBag')), { '1': 2, '3': 1 });
  const reopened = setup(app.saved.get('morrowBag'));
  assert.equal(reopened.run('total()'), 1797);
  assert.equal(reopened.element('cartCount').textContent, 3);
});

test('invalid stored JSON falls back to an empty bag', () => {
  const app = setup('not valid JSON');
  assert.equal(app.run('total()'), 0);
  assert.equal(app.element('cartCount').textContent, 0);
});

test('local product image asset is available', () => {
  assert.ok(fs.statSync(path.join(__dirname, 'products.png')).size > 0);
  assert.match(html, /url\('products\.png'\)/);
});
