const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

test('profit slider stays on the chart and stops at the feasible optimum', () => {
  const page = fs.readFileSync(path.join(__dirname, '../modules/week-02.md'), 'utf8');
  const script = page.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
  const element = () => ({attrs: {}, setAttribute(name, value) { this.attrs[name] = String(value); }});
  const line = element(), optimum = element(), answer = element(), value = {}, feedback = {};
  const svg = {getElementById(id) {
    return {'bike-profit-line': line, 'bike-profit-optimum': optimum, 'bike-profit-answer': answer}[id];
  }};
  const graphic = {contentDocument: svg, addEventListener() {}};
  const slider = {disabled: true, value: '54', max: '77', addEventListener(_name, handler) { this.onInput = handler; }, setAttribute() {}};
  const nodes = {'bike-profit-graphic': graphic, 'bike-profit-slider': slider, 'bike-profit-value': value, 'bike-profit-feedback': feedback};
  vm.runInNewContext(script, {document: {getElementById: id => nodes[id]}, Intl});

  assert.equal(slider.value, '54');
  assert.equal(slider.disabled, false);
  assert.equal(value.textContent, '€1,800.00');
  for (let position = 0; position <= 77; position++) {
    slider.value = String(position);
    slider.onInput();
    for (const endpoint of [['x1', 'y1'], ['x2', 'y2']]) {
      const x = (Number(line.attrs[endpoint[0]]) - 76) / 55;
      const y = (444 - Number(line.attrs[endpoint[1]])) / 55;
      assert.ok(x >= -1e-9 && x <= 6 + 1e-9 && y >= -1e-9 && y <= 6 + 1e-9);
      assert.ok(Math.abs(3 * x + 4 * y - position / 3) < 1e-9);
    }
    assert.equal(optimum.attrs.opacity, position === 77 ? '1' : '0');
  }
  assert.equal(answer.attrs.opacity, '1');
  assert.equal(value.textContent, '€2,566.67');
  assert.ok(Math.abs(Math.max(...[[0, 0], [5.5, 0], [11 / 3, 11 / 3], [0, 5.5]].map(([x, y]) => 3 * x + 4 * y)) - 77 / 3) < 1e-9);
});
