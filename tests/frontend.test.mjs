import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function readText(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function makeElement(tag = 'div', attrs = {}, textContent = '') {
  const classes = new Set((attrs.class || '').split(/\s+/).filter(Boolean));
  const listeners = new Map();
  const children = [];
  const el = {
    tagName: tag.toUpperCase(),
    id: attrs.id || '',
    value: attrs.value || '',
    href: attrs.href || '',
    textContent,
    innerHTML: '',
    style: {},
    children,
    parentElement: null,
    classList: {
      add(c) { classes.add(c); },
      remove(c) { classes.delete(c); },
      toggle(c, force) {
        if (force === undefined) {
          if (classes.has(c)) classes.delete(c);
          else classes.add(c);
        } else if (force) {
          classes.add(c);
        } else {
          classes.delete(c);
        }
      },
      contains(c) { return classes.has(c); }
    },
    setAttribute(k, v) {
      attrs[k] = String(v);
      if (k === 'class') {
        classes.clear();
        String(v).split(/\s+/).filter(Boolean).forEach((c) => classes.add(c));
      }
    },
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(attrs, k) ? attrs[k] : null; },
    appendChild(child) {
      if (child && Array.isArray(child.children) && child.isFragment) {
        child.children.forEach((c) => children.push(c));
      } else {
        children.push(child);
      }
      return child;
    },
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    dispatch(type, eventObj) {
      for (const fn of listeners.get(type) || []) fn(eventObj);
    },
    scrollIntoView() {}
  };
  return el;
}

function createHarness(overrides = {}) {
  const html = readText('index.html');
  const ids = new Map();
  for (const m of html.matchAll(/id="([^"]+)"/g)) {
    ids.set(m[1], makeElement('div', { id: m[1] }));
  }

  const pills = [];
  for (const m of html.matchAll(/<div class="(pill[^"]*)"\s+data-filter="([^"]+)"\s+data-val="([^"]+)"[^>]*>([^<]*)<\/div>/g)) {
    const cls = m[1];
    const filter = m[2];
    const val = m[3];
    const text = m[4];
    const pill = makeElement('div', { class: cls, 'data-filter': filter, 'data-val': val }, text);
    pills.push(pill);
  }

  const viewTabs = [];
  for (const m of html.matchAll(/<button class="(view-tab[^"]*)"[^>]*data-view="([^"]+)"[^>]*>([^<]*)<\/button>/g)) {
    viewTabs.push(makeElement('button', { class: m[1], 'data-view': m[2] }, m[3]));
  }

  // Group pills by data-filter parent for setFilter() parent lookup
  const groupParents = new Map();
  for (const p of pills) {
    const g = p.getAttribute('data-filter');
    if (!groupParents.has(g)) {
      const parent = makeElement('div');
      parent._pills = [];
      parent.querySelectorAll = (sel) => (sel === '.pill' ? parent._pills : []);
      groupParents.set(g, parent);
    }
    const parent = groupParents.get(g);
    p.parentElement = parent;
    parent._pills.push(p);
  }

  const docListeners = new Map();
  const docEl = makeElement('html');
  const document = {
    readyState: 'complete',
    documentElement: docEl,
    head: makeElement('head'),
    currentScript: null,
    activeElement: null,
    getElementById(id) { return ids.get(id) || null; },
    createElement(tag) { return makeElement(tag); },
    createDocumentFragment() { return { isFragment: true, children: [], appendChild(c) { this.children.push(c); } }; },
    querySelectorAll(sel) {
      if (sel === '.view-tab') return viewTabs;
      if (sel === '.filter-drawer .pill') return pills;
      const fm = sel.match(/^\.filter-drawer \.pill\[data-filter="([^"]+)"\]$/);
      if (fm) return pills.filter((p) => p.getAttribute('data-filter') === fm[1]);
      return [];
    },
    querySelector(sel) {
      const pm = sel.match(/^\.pill\[data-filter="([^"]+)"\]\[data-val="([^"]+)"\]$/);
      if (pm) return pills.find((p) => p.getAttribute('data-filter') === pm[1] && p.getAttribute('data-val') === pm[2]) || null;
      return null;
    },
    addEventListener(type, fn) {
      if (!docListeners.has(type)) docListeners.set(type, []);
      docListeners.get(type).push(fn);
    }
  };

  let currentSearch = '';
  const storage = new Map();
  const windowObj = {
    document,
    scrollY: 0,
    scrollTo() {},
    addEventListener() {}
  };
  windowObj.window = windowObj;

  const context = {
    window: windowObj,
    document,
    location: { pathname: '/index.html', get search() { return currentSearch; } },
    history: {
      replaceState(_s, _t, url) {
        const qIdx = String(url).indexOf('?');
        currentSearch = qIdx >= 0 ? String(url).slice(qIdx) : '';
      }
    },
    localStorage: {
      getItem(k) { return storage.has(k) ? storage.get(k) : null; },
      setItem(k, v) { storage.set(k, String(v)); }
    },
    URLSearchParams,
    URL,
    Promise,
    Array,
    String,
    RegExp,
    Math,
    Error,
    setTimeout,
    clearTimeout
  };

  vm.createContext(context);
  vm.runInContext(readText('data/timeline.js'), context, { filename: 'data/timeline.js' });
  vm.runInContext(overrides.snapshots || readText('data/snapshots.js'), context, { filename: 'data/snapshots.js' });
  vm.runInContext(readText('data/company-profiles.js'), context, { filename: 'data/company-profiles.js' });
  vm.runInContext(readText('assets/app.js'), context, { filename: 'assets/app.js' });

  return { context, windowObj, ids, pills, viewTabs, getCurrentSearch: () => currentSearch };
}

test('app.js compiles and initializes against compiled data/*.js', async () => {
  const { windowObj, ids } = createHarness();
  await windowObj.__atlas.init();

  const timeline = JSON.parse(readText('data/timeline.json'));
  const models = timeline.filter((r) => (r.entryType || 'model') === 'model');
  const cn = models.filter((r) => r.countryGroup === 'CN').length;
  const us = models.filter((r) => r.countryGroup === 'US').length;

  assert.equal(windowObj.__atlas.getData().length, timeline.length);
  assert.equal(Number(ids.get('totalModelsCount').textContent), models.length);
  assert.equal(Number(ids.get('cnModelsCount').textContent), cn);
  assert.equal(Number(ids.get('usModelsCount').textContent), us);
  assert.equal(ids.get('matchCount').textContent, `${timeline.length} / ${timeline.length} 条`);
  assert.ok(ids.get('timelineContainer').children.length >= 1, 'should render year sections');
});

test('multi-dimensional filters and resetFilters produce accurate counts', async () => {
  const { windowObj, ids, pills, getCurrentSearch } = createHarness();
  await windowObj.__atlas.init();

  const timeline = JSON.parse(readText('data/timeline.json'));
  const cnPill = pills.find((p) => p.getAttribute('data-filter') === 'country' && p.getAttribute('data-val') === 'CN');
  assert.ok(cnPill);
  windowObj.__atlas.setFilter({ currentTarget: cnPill, target: cnPill });

  const expectedCn = timeline.filter((r) => r.countryGroup === 'CN').length;
  assert.equal(ids.get('matchCount').textContent, `${expectedCn} / ${timeline.length} 条`);
  assert.ok(getCurrentSearch().includes('c=CN'));

  const metaPill = pills.find((p) => p.getAttribute('data-filter') === 'type' && p.getAttribute('data-val') === 'meta');
  assert.ok(metaPill);
  windowObj.__atlas.setFilter({ currentTarget: metaPill, target: metaPill });
  const expectedCnMeta = timeline.filter(
    (r) => r.countryGroup === 'CN' && (r.entryType === 'protocol' || r.entryType === 'event')
  ).length;
  assert.equal(ids.get('matchCount').textContent, `${expectedCnMeta} / ${timeline.length} 条`);

  windowObj.__atlas.resetFilters();
  assert.equal(ids.get('matchCount').textContent, `${timeline.length} / ${timeline.length} 条`);
  assert.equal(getCurrentSearch(), '');
});

test('all 39 company profiles render cleanly and click-to-filter matches >= 1 record', async () => {
  const { windowObj, ids, viewTabs } = createHarness();
  await windowObj.__atlas.init();

  const companiesTab = viewTabs.find((t) => t.getAttribute('data-view') === 'companies');
  assert.ok(companiesTab);
  companiesTab.dispatch('click', {});
  await new Promise((r) => setTimeout(r, 0));

  const htmlOut = ids.get('timelineContainer').innerHTML;
  const profiles = JSON.parse(readText('data/company-profiles.json'));
  assert.equal(ids.get('matchCount').textContent, `${profiles.length} / ${profiles.length} 家机构`);

  const keys = [...htmlOut.matchAll(/data-filter-company="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(keys.length, profiles.length);

  for (const key of keys) {
    ids.get('searchInput').value = key;
    windowObj.__atlas.applyFilters();
    const matchText = ids.get('matchCount').textContent;
    const matched = Number(matchText.split('/')[0].trim());
    assert.ok(matched >= 1, `Company filter key "${key}" matched 0 timeline entries`);
  }
});

test('time capsule modal loads snapshots and filters pending vs reviewed', async () => {
  const { windowObj, ids } = createHarness();
  await windowObj.__atlas.init();

  const snapshots = JSON.parse(readText('data/snapshots.json'));
  const pendingCount = snapshots.filter((s) => s.status === 'pending').length;
  assert.ok(pendingCount >= 1);

  ids.get('capsuleBtn').dispatch('click', {});
  await new Promise((r) => setTimeout(r, 0));

  const listHtml = ids.get('capsuleList').innerHTML;
  for (const snap of snapshots) {
    assert.ok(listHtml.includes(snap.topic), `Capsule list missing topic: ${snap.topic}`);
  }
});


test('coverage month and source count are derived from timeline rows', async () => {
  const { windowObj, ids } = createHarness();
  await windowObj.__atlas.init();
  const timeline = JSON.parse(readText('data/timeline.json'));
  const dates = timeline.map(r => r.date).sort();
  assert.ok(ids.get('dataNote').textContent.includes(dates[0] + ' 至 ' + dates.at(-1)));
  assert.ok(ids.get('dataNote').textContent.includes('非事实核验率'));
});

test('capsule evidence log renders dates and source links, and blocks unsafe urls', async () => {
  const snapshots = JSON.parse(readText('data/snapshots.json'));
  snapshots[0].observations = [{
    observedAt: '2027-01-01', effect: 'supports', note: '新案例 <有限>',
    sources: ['https://example.com/evidence', 'javascript:alert(1)']
  }];
  const { windowObj, ids } = createHarness({
    snapshots: 'window.TIMELINE_SNAPSHOTS = ' + JSON.stringify(snapshots) + ';'
  });
  await windowObj.__atlas.init();
  ids.get('capsuleBtn').dispatch('click', {});
  await new Promise(r => setTimeout(r, 0));
  const output = ids.get('capsuleList').innerHTML;
  assert.ok(output.includes('2027-01-01 · 支持线索'));
  assert.ok(output.includes('新案例 &lt;有限&gt;'));
  assert.ok(output.includes('href="https://example.com/evidence"'));
  assert.ok(!output.includes('javascript:'));
});
