import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import postcss from 'postcss';

const tokens = postcss.parse(
  await readFile(new URL('../src/styles/tokens.css', import.meta.url), 'utf8'),
);
const theme = postcss.parse(
  await readFile(new URL('../src/styles/theme.css', import.meta.url), 'utf8'),
);

function declarations(rule) {
  return Object.fromEntries(
    rule.nodes
      .filter((node) => node.type === 'decl')
      .map(({ prop, value }) => [prop, value]),
  );
}

const rules = tokens.nodes.filter((node) => node.type === 'rule');
const primitives = declarations(
  rules.find((rule) => rule.selector === ':root'),
);
const light = declarations(
  rules.find((rule) => rule.selector.includes("[data-theme='light']")),
);
const dark = declarations(
  rules.find((rule) => rule.selector === "[data-theme='dark']"),
);

function resolve(name, mode, visited = new Set()) {
  assert.ok(
    !visited.has(name),
    `Circular alias: ${[...visited, name].join(' -> ')}`,
  );
  const value = mode[name] ?? primitives[name];
  assert.ok(value, `Missing token: ${name}`);
  const nextVisited = new Set([...visited, name]);
  return value.replace(/var\((--[\w-]+)\)/g, (_, reference) =>
    reference === '--font-inter'
      ? 'Inter'
      : resolve(reference, mode, nextVisited),
  );
}

test('all mapped tokens resolve in both themes without missing or circular aliases', () => {
  const names = new Set(
    [...Object.keys(primitives), ...Object.keys(light)].filter((name) =>
      name.startsWith('--cp-'),
    ),
  );
  assert.equal(names.size, 144);
  for (const mode of [light, dark]) {
    for (const name of names) resolve(name, mode);
  }
});

test('nested theme boundaries rebind semantic and component aliases together', () => {
  assert.deepEqual(Object.keys(dark).sort(), Object.keys(light).sort());
  for (const [mode, surface, text, selected] of [
    [light, '#ffffff', '#1e164e', '#e5dbfd'],
    [dark, '#211a40', '#f8f6ff', '#3c2e60'],
  ]) {
    assert.equal(
      resolve('--cp-token-component-flow-node-background', mode),
      surface,
    );
    assert.equal(
      resolve('--cp-token-component-chat-assistant-foreground', mode),
      text,
    );
    assert.equal(
      resolve('--cp-token-component-flow-node-selected-background', mode),
      selected,
    );
    assert.equal(
      resolve('--cp-token-component-button-background', mode),
      '#ffd60a',
    );
    assert.equal(
      resolve('--cp-token-component-button-foreground', mode),
      '#1e164e',
    );
  }
});

test('Figma units are converted for CSS typography, motion and dimensions', () => {
  assert.equal(primitives['--cp-line-body'], '1.6');
  assert.equal(primitives['--cp-line-heading'], '1.15');
  assert.equal(primitives['--cp-weight-semibold'], '600');
  assert.equal(primitives['--cp-motion-fast'], '0.12s');
  assert.equal(primitives['--cp-motion-base'], '0.18s');
  assert.equal(resolve('--cp-token-component-button-height', light), '44px');
  assert.equal(resolve('--cp-token-component-table-row-height', dark), '56px');
});

test('Tailwind exposes all nine text styles and resolves token references in both themes', () => {
  const inlineTheme = theme.nodes.find(
    (node) => node.type === 'atrule' && node.name === 'theme',
  );
  assert.equal(inlineTheme.params, 'inline');
  const aliases = declarations(inlineTheme);
  const styles = [
    'display-l',
    'heading-h1',
    'heading-h2',
    'body-l',
    'body-m',
    'body-s',
    'label-l',
    'label-m',
    'meta-s',
  ];
  for (const style of styles) {
    for (const suffix of ['', '--line-height', '--font-weight']) {
      assert.ok(
        aliases[`--text-${style}${suffix}`],
        `Missing text style property: ${style}${suffix}`,
      );
    }
  }
  for (const value of Object.values(aliases)) {
    for (const [, name] of value.matchAll(/var\((--[\w-]+)\)/g)) {
      resolve(name, light);
      resolve(name, dark);
    }
  }
});
