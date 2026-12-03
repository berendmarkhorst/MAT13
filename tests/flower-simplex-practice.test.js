const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

test('practice pivots advance only on the correct entering and leaving choices', () => {
  const page = fs.readFileSync(path.join(__dirname, '../modules/week-04.md'), 'utf8');
  const script = page.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
  const element = () => ({
    attrs: {}, handlers: {}, value: '', hidden: false,
    setAttribute(name, value) { this.attrs[name] = String(value); },
    addEventListener(name, handler) { this.handlers[name] = handler; }
  });
  const ids = ['table', 'entering', 'leaving', 'controls', 'current', 'feedback', 'graph', 'point', 'path', 'check', 'hint', 'reset', 'configuration', 'model', 'region', 'corners', 'line-1', 'line-2', 'line-3'];
  const nodes = Object.fromEntries(ids.map(id => ['simplex-practice-' + id, element()]));
  vm.runInNewContext(script, {document: {getElementById: id => nodes[id]}});

  const get = id => nodes['simplex-practice-' + id];
  assert.match(get('current').textContent, /\(0, 0\); profit €0/);
  assert.match(get('table').innerHTML, /<td>-4<\/td>/);
  assert.equal(get('point').attrs.fill, '#b45309');
  assert.match(get('model').innerHTML, /z = 3x \+ 4y/);

  get('entering').value = 'x';
  get('leaving').value = 's3';
  get('check').handlers.click();
  assert.match(get('current').textContent, /\(0, 0\)/);
  assert.match(get('feedback').textContent, /most negative/);

  get('entering').value = 'y';
  get('leaving').value = 's2';
  get('check').handlers.click();
  assert.match(get('feedback').textContent, /smallest positive/);
  assert.match(get('current').textContent, /\(0, 0\)/);

  get('leaving').value = 's3';
  get('check').handlers.click();
  assert.match(get('current').textContent, /\(0, 5\); profit €200/);
  assert.equal(get('path').attrs.points, '70,380 70,130');
  assert.match(get('table').innerHTML, /<td>-1<\/td>/);

  get('hint').handlers.click();
  assert.match(get('feedback').textContent, /10\/3/);
  get('entering').value = 'x';
  get('leaving').value = 's2';
  get('check').handlers.click();
  assert.match(get('current').textContent, /\(2, 4\); profit €220/);
  assert.equal(get('path').attrs.points, '70,380 70,130 170,180');
  assert.equal(get('point').attrs.fill, '#047857');
  assert.equal(get('controls').hidden, true);
  assert.match(get('table').innerHTML, /<td>22<\/td>/);

  get('reset').handlers.click();
  assert.equal(get('controls').hidden, false);
  assert.equal(get('point').attrs.fill, '#b45309');
  assert.match(get('current').textContent, /\(0, 0\); profit €0/);

  get('configuration').value = '1';
  get('configuration').handlers.change();
  assert.match(get('model').innerHTML, /z = 4x \+ 3y/);
  assert.equal(get('line-1').attrs.d, 'M145 80 L295 380');
  get('entering').value = 'x';
  get('leaving').value = 's1';
  get('check').handlers.click();
  assert.match(get('current').textContent, /\(4.5, 0\); profit €180/);
  get('entering').value = 'y';
  get('leaving').value = 's2';
  get('check').handlers.click();
  assert.match(get('current').textContent, /\(3, 3\); profit €210/);
  assert.equal(get('point').attrs.fill, '#047857');

  get('configuration').value = '2';
  get('configuration').handlers.change();
  assert.match(get('model').innerHTML, /z = 2x \+ 5y/);
  assert.equal(get('region').attrs.points, '70,380 270,380 220,280 170,230 70,180');
  get('entering').value = 'y';
  get('leaving').value = 's3';
  get('check').handlers.click();
  assert.match(get('current').textContent, /\(0, 4\); profit €200/);
  assert.match(get('table').innerHTML, /Tableau 2 of 2/);
  assert.equal(get('controls').hidden, true);
});
