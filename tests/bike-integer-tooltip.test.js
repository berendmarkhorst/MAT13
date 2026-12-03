const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

test('integer dots reveal their plan on hover, click, and focus', () => {
  const page = fs.readFileSync(path.join(__dirname, '../modules/week-02.md'), 'utf8');
  const script = [...page.matchAll(/<script>\s*([\s\S]*?)<\/script>/g)][1][1];
  const info = {
    attrs: {}, children: [{}, {}, {}],
    getAttribute(name) { return this.attrs[name]; },
    setAttribute(name, value) { this.attrs[name] = value; }
  };
  const dot = label => ({
    handlers: {},
    getAttribute() { return label; },
    addEventListener(name, handler) { this.handlers[name] = handler; }
  });
  const feasible = dot('x=3, y=4; profit €2,500; feasible');
  const infeasible = dot('x=4, y=4; profit €2,800; infeasible');
  const continuous = dot('x=11/3, y=11/3; profit about €2,566.67; continuous optimum');
  const svg = {
    getElementById() { return info; },
    querySelectorAll() { return [feasible, infeasible, continuous]; }
  };
  const graphic = {contentDocument: svg, addEventListener(_name, handler) { this.onLoad = handler; }};
  vm.runInNewContext(script, {document: {getElementById: () => graphic}});

  feasible.handlers.pointerenter();
  assert.deepEqual(info.children.map(child => child.textContent), ['x=3, y=4', 'profit €2,500', 'feasible']);
  infeasible.handlers.click();
  assert.deepEqual(info.children.map(child => child.textContent), ['x=4, y=4', 'profit €2,800', 'infeasible']);
  continuous.handlers.focus();
  assert.deepEqual(info.children.map(child => child.textContent), ['x=11/3, y=11/3', 'profit about €2,566.67', 'continuous optimum']);
  graphic.onLoad();
  assert.equal(info.getAttribute('data-ready'), 'true');
});
