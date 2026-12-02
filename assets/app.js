/* LLM Evolution Atlas — 交互逻辑
 *
 * 数据契约见 data/schema.md。每条记录至少包含：
 *   licenseType : open | closed | other
 *   entryType   : model | product | protocol | event | infrastructure
 *   countryGroup: CN | US | EU | other
 * 页面只按枚举筛选，不再猜测 license 字符串；缺失字段时自动回退到旧行为。
 */
(function () {
  'use strict';

  var GITHUB_REPO = 'https://github.com/TranslationSacrifice/llm-evolution-timeline';
  var TYPE_LABELS = {
    model: '模型',
    architecture: '架构 / 算法',
    infrastructure: '基础设施',
    product: '产品 / 工具',
    protocol: '协议',
    event: '事件'
  };
  var FLAGS = { CN: '🇨🇳', US: '🇺🇸', EU: '🇪🇺' };
  var URL_KEYS = { country: 'c', license: 'l', type: 't', cat: 'cat', search: 'q', sort: 's' };
  var FILTER_GROUPS = ['country', 'license', 'type', 'cat'];
  var THEME_KEY = 'llm-atlas-theme';

  var DATA = [];
  var SNAPSHOTS = [];
  var capsuleFilter = 'all';
  var state = { country: 'all', license: 'all', type: 'all', cat: 'all', search: '', sort: 'asc' };

  function $(id) { return document.getElementById(id); }

  function setText(id, value) {
    var el = $(id);
    if (el) el.textContent = value;
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function hasDigit(value) { return /\d/.test(String(value == null ? '' : value)); }
  function typeOf(record) { return record.entryType || 'model'; }
  function groupOf(record) { return record.countryGroup || 'other'; }

  /* ---------- 数据加载 ---------- */

  function loadScriptVar(relPath, varName) {
    if (Array.isArray(window[varName])) {
      return Promise.resolve(window[varName]);
    }
    var self = document.currentScript || document.querySelector('script[src$="app.js"]');
    var url = self && self.src ? new URL(relPath, self.src).href : relPath.replace(/^\.\.\//, '');
    return new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = url;
      script.onload = function () {
        if (Array.isArray(window[varName])) resolve(window[varName]);
        else reject(new Error('已加载 ' + url + '，但没有得到 window.' + varName));
      };
      script.onerror = function () { reject(new Error('无法加载数据文件：' + url)); };
      document.head.appendChild(script);
    });
  }

  function loadData() {
    return loadScriptVar('../data/timeline.js', 'TIMELINE_DATA');
  }

  function loadSnapshots() {
    if (SNAPSHOTS.length) return Promise.resolve(SNAPSHOTS);
    return loadScriptVar('../data/snapshots.js', 'TIMELINE_SNAPSHOTS').then(function (rows) {
      SNAPSHOTS = rows;
      return rows;
    }).catch(function () { return []; });
  }

  /* ---------- 统计 ---------- */

  function modelsOnly(rows) {
    return rows.filter(function (row) { return typeOf(row) === 'model'; });
  }

  function renderStats() {
    var models = modelsOnly(DATA);
    var cn = models.filter(function (r) { return groupOf(r) === 'CN'; }).length;
    var us = models.filter(function (r) { return groupOf(r) === 'US'; }).length;
    var open = models.filter(function (r) { return r.licenseType === 'open'; }).length;
    var closed = models.filter(function (r) { return r.licenseType === 'closed'; }).length;
    var ratio = open + closed ? Math.round((open / (open + closed)) * 100) + '%' : '0%';

    setText('totalModelsCount', models.length);
    setText('cnModelsCount', cn);
    setText('usModelsCount', us);
    setText('openRatio', ratio);

    var others = DATA.length - models.length;
    setText('dataNote', '时间线共 ' + DATA.length + ' 条：' + models.length + ' 个模型' +
      (others ? '，另含 ' + others + ' 条架构 / 基础设施 / 产品 / 协议 / 事件' : '') +
      '；开源比例仅按有明确授权属性的模型计算。');
  }

  /* ---------- 筛选 ---------- */

  function matches(record) {
    if (state.country !== 'all' && groupOf(record) !== state.country) return false;
    if (state.license !== 'all' && record.licenseType !== state.license) return false;
    if (state.type !== 'all') {
      var t = typeOf(record);
      if (state.type === 'meta') {
        if (t !== 'protocol' && t !== 'event') return false;
      } else if (t !== state.type) {
        return false;
      }
    }
    if (state.cat !== 'all' && record.category !== state.cat) return false;
    if (state.search) {
      var haystack = [
        record.name, record.company, record.highlight, record.category,
        record.parameters, record.contextWindow, record.era
      ].concat(record.keyTech || []).join(' ').toLowerCase();
      if (haystack.indexOf(state.search) === -1) return false;
    }
    return true;
  }

  /* ---------- 渲染 ---------- */

  function licenseBadge(record) {
    if (record.licenseType === 'open') return '<span class="badge badge-open">开源权重</span>';
    if (record.licenseType === 'closed') return '<span class="badge badge-closed">闭源</span>';
    return '<span class="badge badge-other">协议 / 论文</span>';
  }

  function cardHtml(record) {
    var type = typeOf(record);
    var specs = [];
    if (record.parameters && record.parameters !== 'N/A') {
      specs.push('<span><strong>参数:</strong> ' + esc(record.parameters) + '</span>');
    }
    if (hasDigit(record.contextWindow)) {
      specs.push('<span><strong>上下文:</strong> ' + esc(record.contextWindow) + '</span>');
    }
    if (type !== 'model') {
      specs.push('<span><strong>类型:</strong> ' + esc(TYPE_LABELS[type] || type) + '</span>');
    }
    var tags = (record.keyTech || []).slice(0, 6).map(function (tag) {
      return '<span class="tech-tag">' + esc(tag) + '</span>';
    }).join('');

    return '<div class="timeline-dot" aria-hidden="true"></div>' +
      '<div class="card" role="button" tabindex="0" data-id="' + esc(record.id) + '">' +
        '<div class="card-header">' +
          '<span class="card-date">' + esc(record.date) + '</span>' +
          '<div><span class="badge badge-cat">' + esc(record.category) + '</span>' +
          licenseBadge(record) + '</div>' +
        '</div>' +
        '<div class="card-title">' + esc(record.name) + '</div>' +
        '<div class="card-company">' + (FLAGS[groupOf(record)] || '🌐') + ' ' + esc(record.company) + '</div>' +
        (specs.length ? '<div class="card-specs">' + specs.join('') + '</div>' : '') +
        '<div class="card-highlight">' + esc(record.highlight) + '</div>' +
        (tags ? '<div class="tag-container">' + tags + '</div>' : '') +
      '</div>';
  }

  function renderTimeline() {
    var wrap = $('timelineContainer');
    if (!wrap) return;
    Array.prototype.slice.call(wrap.querySelectorAll('.timeline-item, .year-marker, .empty-state'))
      .forEach(function (node) { node.remove(); });

    var rows = DATA.filter(matches);
    if (state.sort === 'desc') {
      rows = rows.slice().reverse();
    }
    setText('matchCount', '显示 ' + rows.length + ' / ' + DATA.length + ' 条');

    var yearNavRow = $('yearNavRow');
    var yearNav = $('yearNav');
    if (yearNav && yearNavRow) {
      var years = [];
      rows.forEach(function (record) {
        var y = String(record.date || '').slice(0, 4);
        if (y && years.indexOf(y) === -1) years.push(y);
      });
      if (years.length > 1) {
        yearNav.innerHTML = years.map(function (y) {
          return '<button class="year-pill" type="button" data-jump-year="' + esc(y) + '">' + esc(y) + '</button>';
        }).join('');
        yearNavRow.style.display = 'flex';
      } else {
        yearNav.innerHTML = '';
        yearNavRow.style.display = 'none';
      }
    }

    if (!rows.length) {
      var empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = '没有找到符合当前筛选条件的模型，试试放宽条件或点击"重置"。';
      wrap.appendChild(empty);
      return;
    }

    var fragment = document.createDocumentFragment();
    var previousYear = '';
    var index = 0;

    rows.forEach(function (record) {
      var year = String(record.date || '').slice(0, 4);
      if (year !== previousYear) {
        previousYear = year;
        var marker = document.createElement('div');
        marker.className = 'year-marker';
        marker.setAttribute('data-year', year);
        marker.innerHTML = '<span>' + esc(year) + '</span>';
        fragment.appendChild(marker);
      }
      var item = document.createElement('div');
      item.className = 'timeline-item ' + (index % 2 === 0 ? 'left' : 'right');
      item.innerHTML = cardHtml(record);
      fragment.appendChild(item);
      index += 1;
    });

    wrap.appendChild(fragment);
  }

  /* ---------- 详情弹窗 ---------- */

  function openModal(id) {
    var record = DATA.filter(function (row) { return row.id === id; })[0];
    if (!record) return;

    var badgeClass = record.licenseType === 'open' ? 'badge-open'
      : record.licenseType === 'closed' ? 'badge-closed' : 'badge-other';

    setText('modalDate', record.date + ' · ' + record.category);
    setText('modalTitle', record.name);
    setText('modalHighlight', record.highlight);

    var company = $('modalCompany');
    if (company) {
      company.innerHTML = (FLAGS[groupOf(record)] || '🌐') + ' ' + esc(record.company) +
        ' <span class="badge ' + badgeClass + '" style="margin-left:0.5rem">' + esc(record.license) + '</span>' +
        (typeOf(record) !== 'model' ? ' <span class="badge badge-other" style="margin-left:0.4rem">' + esc(TYPE_LABELS[typeOf(record)]) + '</span>' : '');
    }

    var specs = $('modalSpecs');
    if (specs) {
      var parts = [];
      if (record.parameters && record.parameters !== 'N/A') parts.push('<span><strong>参数规模:</strong> ' + esc(record.parameters) + '</span>');
      if (hasDigit(record.contextWindow)) parts.push('<span><strong>上下文:</strong> ' + esc(record.contextWindow) + '</span>');
      parts.push('<span><strong>阶段:</strong> ' + esc(record.era || '—') + '</span>');
      specs.innerHTML = parts.join('');
    }

    var tags = $('modalTags');
    if (tags) {
      tags.innerHTML = (record.keyTech || []).map(function (tag) {
        return '<button type="button" class="tech-tag tech-tag-btn" data-tag="' + esc(tag) + '" title="点击筛选此关键词">' + esc(tag) + '</button>';
      }).join('');
    }

    var doc = $('modalDocLink');
    if (doc) {
      if (record.docLink) {
        doc.href = GITHUB_REPO + '/blob/main/' + record.docLink;
        doc.style.display = 'inline-block';
      } else {
        doc.style.display = 'none';
      }
    }

    var source = $('modalSource');
    if (source) {
      if (record.source) {
        source.href = record.source;
        source.textContent = '🔗 参考来源';
        source.style.display = 'inline-block';
      } else {
        source.style.display = 'none';
      }
    }

    var modal = $('detailModal');
    if (modal) modal.classList.add('active');
  }

  function closeModal() {
    var modal = $('detailModal');
    if (modal) modal.classList.remove('active');
  }

  /* ---------- 交互与 URL 状态 ---------- */

  function setFilter(event) {
    var el = event.currentTarget || event.target;
    var group = el.getAttribute('data-filter');
    var value = el.getAttribute('data-val');
    var parent = el.parentElement;
    if (parent) {
      Array.prototype.forEach.call(parent.querySelectorAll('.pill'), function (pill) {
        pill.classList.remove('active');
      });
    }
    el.classList.add('active');
    state[group] = value;
    renderTimeline();
    syncUrl();
  }

  function applyFilters() {
    var input = $('searchInput');
    state.search = input ? input.value.trim().toLowerCase() : '';
    renderTimeline();
    syncUrl();
  }

  function resetFilters() {
    state.country = 'all';
    state.license = 'all';
    state.type = 'all';
    state.cat = 'all';
    state.search = '';
    state.sort = 'asc';
    var input = $('searchInput');
    if (input) input.value = '';
    updateSortButton();
    Array.prototype.forEach.call(document.querySelectorAll('.pill'), function (pill) {
      pill.classList.toggle('active', pill.getAttribute('data-val') === 'all');
    });
    renderTimeline();
    syncUrl();
  }

  function updateSortButton() {
    var btn = $('sortBtn');
    if (!btn) return;
    btn.textContent = state.sort === 'desc' ? '⬆️ 最新优先' : '⬇️ 从旧到新';
  }

  function toggleSort() {
    state.sort = state.sort === 'asc' ? 'desc' : 'asc';
    updateSortButton();
    renderTimeline();
    syncUrl();
  }

  function syncUrl() {
    try {
      var params = new URLSearchParams();
      Object.keys(URL_KEYS).forEach(function (key) {
        if (key === 'sort') {
          if (state.sort === 'desc') params.set(URL_KEYS.sort, 'desc');
        } else if (state[key] && state[key] !== 'all') {
          params.set(URL_KEYS[key], state[key]);
        }
      });
      var query = params.toString();
      history.replaceState(null, '', query ? location.pathname + '?' + query : location.pathname);
    } catch (err) {
      /* file:// 或不支持 history API 的环境直接忽略 */
    }
  }

  function readUrl() {
    var params;
    try { params = new URLSearchParams(location.search); } catch (err) { return; }
    state.country = params.get(URL_KEYS.country) || 'all';
    state.license = params.get(URL_KEYS.license) || 'all';
    state.type = params.get(URL_KEYS.type) || 'all';
    state.cat = params.get(URL_KEYS.cat) || 'all';
    state.search = (params.get(URL_KEYS.search) || '').toLowerCase();
    state.sort = params.get(URL_KEYS.sort) === 'desc' ? 'desc' : 'asc';
    updateSortButton();

    FILTER_GROUPS.forEach(function (group) {
      var pills = document.querySelectorAll('.pill[data-filter="' + group + '"]');
      var wanted = state[group];
      var found = false;
      Array.prototype.forEach.call(pills, function (pill) {
        var isMatch = pill.getAttribute('data-val') === wanted;
        pill.classList.toggle('active', isMatch);
        if (isMatch) found = true;
      });
      if (!found) {
        state[group] = 'all';
        Array.prototype.forEach.call(pills, function (pill) {
          pill.classList.toggle('active', pill.getAttribute('data-val') === 'all');
        });
      }
    });

    if (state.search) {
      var input = $('searchInput');
      if (input) input.value = state.search;
    }
  }

  function applyTheme(theme) {
    var root = document.documentElement;
    root.setAttribute('data-theme', theme);
    var btn = $('themeBtn');
    if (btn) btn.textContent = theme === 'light' ? '🌙 切换深色' : '☀️ 切换明亮';
  }

  function loadTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') applyTheme(saved);
    } catch (err) {
      /* ignore */
    }
  }

  function toggleTheme() {
    var root = document.documentElement;
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (err) {
      /* ignore */
    }
  }

  function bindEvents() {
    var wrap = $('timelineContainer');
    if (wrap) {
      wrap.addEventListener('click', function (event) {
        var card = event.target.closest ? event.target.closest('.card') : null;
        if (card) openModal(card.getAttribute('data-id'));
      });
      wrap.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        var card = event.target.closest ? event.target.closest('.card') : null;
        if (!card) return;
        event.preventDefault();
        openModal(card.getAttribute('data-id'));
      });
    }

    Array.prototype.forEach.call(document.querySelectorAll('.pill'), function (pill) {
      pill.addEventListener('click', setFilter);
      pill.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        setFilter({ currentTarget: pill, target: pill });
      });
    });

    var input = $('searchInput');
    if (input) input.addEventListener('input', applyFilters);

    var reset = $('resetBtn');
    if (reset) reset.addEventListener('click', resetFilters);

    var sort = $('sortBtn');
    if (sort) sort.addEventListener('click', toggleSort);

    var yearNav = $('yearNav');
    if (yearNav) {
      yearNav.addEventListener('click', function (event) {
        var btn = event.target.closest ? event.target.closest('[data-jump-year]') : null;
        if (!btn) return;
        var y = btn.getAttribute('data-jump-year');
        var target = document.querySelector('.year-marker[data-year="' + y + '"]');
        if (target && target.scrollIntoView) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    var modalTags = $('modalTags');
    if (modalTags) {
      modalTags.addEventListener('click', function (event) {
        var tagBtn = event.target.closest ? event.target.closest('[data-tag]') : null;
        if (!tagBtn) return;
        var kw = tagBtn.getAttribute('data-tag');
        var searchEl = $('searchInput');
        if (searchEl) searchEl.value = kw;
        closeModal();
        applyFilters();
      });
    }

    var theme = $('themeBtn');
    if (theme) theme.addEventListener('click', toggleTheme);

    var backToTop = $('backToTop');
    if (backToTop) {
      window.addEventListener('scroll', function () {
        backToTop.classList.toggle('visible', window.scrollY > 500);
      }, { passive: true });
      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    var modal = $('detailModal');
    if (modal) {
      modal.addEventListener('click', function (event) {
        if (event.target === modal) closeModal();
      });
      var close = $('modalClose');
      if (close) close.addEventListener('click', closeModal);
    }

    var capsuleBtn = $('capsuleBtn');
    if (capsuleBtn) capsuleBtn.addEventListener('click', openCapsule);

    var capsuleModal = $('capsuleModal');
    if (capsuleModal) {
      capsuleModal.addEventListener('click', function (event) {
        if (event.target === capsuleModal) closeCapsule();
      });
      var capsuleClose = $('capsuleClose');
      if (capsuleClose) capsuleClose.addEventListener('click', closeCapsule);
    }

    var capsuleTabs = $('capsuleTabs');
    if (capsuleTabs) {
      capsuleTabs.addEventListener('click', function (event) {
        var btn = event.target.closest ? event.target.closest('[data-capsule-filter]') : null;
        if (!btn) return;
        capsuleFilter = btn.getAttribute('data-capsule-filter');
        Array.prototype.forEach.call(capsuleTabs.querySelectorAll('.pill'), function (p) {
          p.classList.toggle('active', p === btn);
        });
        renderCapsule();
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeModal();
        closeCapsule();
      } else if (event.key === '/' && document.activeElement &&
          !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
        event.preventDefault();
        var searchEl = $('searchInput');
        if (searchEl) searchEl.focus();
      }
    });
  }

  /* ---------- 时光胶囊 ---------- */

  function statusBadgeClass(status) {
    if (status === 'confirmed') return 'badge-open';
    if (status === 'reversed') return 'badge-closed';
    return 'badge-cat';
  }

  function renderCapsule() {
    var list = $('capsuleList');
    if (!list) return;
    var rows = SNAPSHOTS.filter(function (s) {
      if (capsuleFilter === 'pending') return s.status === 'pending';
      if (capsuleFilter === 'reviewed') return s.status !== 'pending';
      return true;
    });
    if (!rows.length) {
      list.innerHTML = '<div class="empty-state">暂无时光胶囊记录。</div>';
      return;
    }
    list.innerHTML = rows.map(function (s) {
      var revPrefix = s.reviewedAt ? '<strong>[' + esc(s.reviewedAt) + ' 复盘]</strong> ' : '<strong>[待验证]</strong> ';
      return '<div class="capsule-card">' +
        '<div class="capsule-card-head">' +
          '<span class="capsule-topic">' + esc(s.topic) + '</span>' +
          '<div class="capsule-meta">' +
            '<span class="badge badge-other">封存 ' + esc(s.capturedAt) + '</span>' +
            '<span class="badge ' + statusBadgeClass(s.status) + '">' + esc(s.statusLabel) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="capsule-quote"><strong>当时原话：</strong>' + esc(s.originalView) + '</div>' +
        '<div class="capsule-retro">' + revPrefix + esc(s.retrospective) + '</div>' +
      '</div>';
    }).join('');
  }

  function openCapsule() {
    var modal = $('capsuleModal');
    if (!modal) return;
    modal.classList.add('active');
    loadSnapshots().then(renderCapsule);
  }

  function closeCapsule() {
    var modal = $('capsuleModal');
    if (modal) modal.classList.remove('active');
  }

  /* ---------- 启动 ---------- */

  function showError(message) {
    var wrap = $('timelineContainer');
    if (!wrap) return;
    var banner = document.createElement('div');
    banner.className = 'err-banner';
    banner.textContent = '数据加载失败：' + message + '。请确认 data/timeline.js 存在（或通过本地静态服务器打开）。';
    wrap.parentNode.insertBefore(banner, wrap);
  }

  function init() {
    loadTheme();
    return loadData().then(function (rows) {
      DATA = rows;
      readUrl();
      renderStats();
      renderTimeline();
      bindEvents();
      syncUrl();
      return rows;
    }).catch(function (err) {
      showError(err.message);
      return [];
    });
  }

  window.__atlas = {
    init: init,
    applyFilters: applyFilters,
    setFilter: setFilter,
    resetFilters: resetFilters,
    state: state,
    getData: function () { return DATA; }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();