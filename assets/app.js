/* LLM Evolution Atlas — 交互逻辑（多视图 + 年份智能折叠 + 时光胶囊）
 *
 * 数据契约见 data/schema.md。每条记录至少包含：
 *   licenseType : open | closed | other
 *   entryType   : model | architecture | infrastructure | product | protocol | event
 *   countryGroup: CN | US | EU | other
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
  var RELEASE_LABELS = { announced: '公开宣布', preview: '预览', api: 'API 发布', weights: '开放权重', research: '研究发布', product: '产品发布', unknown: '发布阶段待核' };
  var EFFECT_LABELS = { supports: '支持线索', challenges: '反向线索', mixed: '混合证据', neutral: '中性观察' };
  var FLAGS = { CN: '🇨🇳', US: '🇺🇸', EU: '🇪🇺' };
  var ERA_LABELS = {
    '2027': '前沿演进（持续记录）',
    '2026': '超级模型、端侧压缩与具身爆发',
    '2025': '深度推理、MCP 与自主智能体元年',
    '2024': 'MoE 能效革命、长上下文与原生多模态',
    '2023': 'GPT-4、开源星火与中美百模大战',
    '2022': '尺度修正与 ChatGPT 对齐引爆',
    '2021': '千亿竞赛与多模态萌芽',
    '2020': 'Scaling Laws 与 GPT-3 涌现',
    '2019': 'Zero-Shot 探索与 T5 大一统',
    '2018': 'GPT-1 与 BERT 双范式奠基',
    '2017': 'Transformer 架构起源'
  };
  var URL_KEYS = { country: 'c', license: 'l', type: 't', cat: 'cat', search: 'q', sort: 's', view: 'v' };
  var FILTER_GROUPS = ['country', 'license', 'type', 'cat'];
  var THEME_KEY = 'llm-atlas-theme';
  var INITIAL_PER_YEAR = 18;

  var DATA = [];
  var SNAPSHOTS = [];
  var COMPANIES = [];
  var capsuleFilter = 'all';
  var drawerOpen = false;
  var expandedYears = {};
  var showAllInYear = {};
  var allYearsExpanded = false;

  var state = {
    country: 'all',
    license: 'all',
    type: 'all',
    cat: 'all',
    search: '',
    sort: 'desc',
    view: 'grid'
  };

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

  function safeHttpLink(value) {
    try {
      var url = new URL(String(value));
      return (url.protocol === 'https:' || url.protocol === 'http:') && url.hostname &&
        !url.username && !url.password ? url.href : '';
    } catch (_) { return ''; }
  }

  function releaseDateLabel(record) {
    return record.releaseDate || record.date;
  }

  function hasDigit(value) { return /\d/.test(String(value == null ? '' : value)); }
  function typeOf(record) { return record.entryType || 'model'; }
  function groupOf(record) { return record.countryGroup || 'other'; }

  function hasActiveFilters() {
    return state.country !== 'all' || state.license !== 'all' ||
      state.type !== 'all' || state.cat !== 'all' || !!state.search;
  }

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

  function loadCompanies() {
    if (COMPANIES.length) return Promise.resolve(COMPANIES);
    return loadScriptVar('../data/company-profiles.js', 'TIMELINE_COMPANIES').then(function (rows) {
      COMPANIES = rows;
      return rows;
    }).catch(function () { return []; });
  }

  /* ---------- 统计与工具栏状态 ---------- */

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
    var dates = DATA.map(function (record) { return record.date; }).filter(function (date) { return typeof date === 'string' && /^\d{4}-\d{2}$/.test(date); }).sort();
    var coverage = dates.length ? dates[0] + ' 至 ' + dates[dates.length - 1] : '尚无记录';
    var sourced = DATA.filter(function (record) { return !!safeHttpLink(record.source); }).length;
    setText('dataNote', '总计 ' + DATA.length + ' 条：' + models.length + ' 个模型' +
      (others ? ' + ' + others + ' 条架构 / 基建 / 产品 / 协议' : '') +
      ' · 收录月份 ' + coverage + ' · 附来源链接 ' + sourced + '/' + DATA.length + '（非事实核验率）' +
      ' · 默认按年份智能折叠最新优先，可自由切换网格 / 时间轴 / 机构视图');
  }

  function renderActiveFilterChips() {
    var bar = $('activeFiltersBar');
    var toggleBtn = $('filterToggleBtn');
    var activeCount = 0;
    var chips = [];

    FILTER_GROUPS.forEach(function (group) {
      if (state[group] !== 'all') {
        activeCount += 1;
        var pill = document.querySelector('.pill[data-filter="' + group + '"][data-val="' + state[group] + '"]');
        var label = pill ? pill.textContent.trim() : state[group];
        chips.push('<button type="button" class="active-chip" data-clear-group="' + esc(group) + '" title="点击清除此筛选">' +
          esc(label) + ' ✕</button>');
      }
    });

    if (state.search) {
      chips.push('<button type="button" class="active-chip" data-clear-group="search" title="点击清除搜索词">🔍 “' +
        esc(state.search) + '” ✕</button>');
    }

    if (toggleBtn) {
      toggleBtn.textContent = (drawerOpen ? '🎛️ 收起筛选' : '🎛️ 筛选维度') + (activeCount ? ' (' + activeCount + ')' : '');
      toggleBtn.classList.toggle('active-btn', drawerOpen || activeCount > 0);
      toggleBtn.setAttribute('aria-expanded', drawerOpen ? 'true' : 'false');
    }

    if (bar) {
      if (chips.length) {
        bar.innerHTML = '<span class="filter-label" style="min-width:auto;">已激活:</span>' + chips.join('');
        bar.style.display = 'flex';
      } else {
        bar.innerHTML = '';
        bar.style.display = 'none';
      }
    }
  }

  /* ---------- 筛选匹配 ---------- */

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

  /* ---------- 卡片 HTML 生成 ---------- */

  function licenseBadge(record) {
    if (record.licenseType === 'open') return '<span class="badge badge-open">开源权重</span>';
    if (record.licenseType === 'closed') return '<span class="badge badge-closed">闭源</span>';
    return '<span class="badge badge-other">协议 / 论文</span>';
  }

  function cardInnerHtml(record) {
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
    var tags = (record.keyTech || []).slice(0, 5).map(function (tag) {
      return '<span class="tech-tag">' + esc(tag) + '</span>';
    }).join('');
    var licCls = record.licenseType === 'open' ? 'lic-open' : record.licenseType === 'closed' ? 'lic-closed' : 'lic-other';

    return '<div class="card ' + licCls + '" role="button" tabindex="0" data-id="' + esc(record.id) + '">' +
      '<div class="card-header">' +
        '<span class="card-date">' + esc(releaseDateLabel(record)) + '</span>' +
        '<div class="card-badges"><span class="badge badge-cat">' + esc(record.category) + '</span>' +
        licenseBadge(record) + '</div>' +
      '</div>' +
      '<div class="card-title">' + esc(record.name) + '</div>' +
      '<div class="card-company">' + (FLAGS[groupOf(record)] || '🌐') + ' ' + esc(record.company) + '</div>' +
      (specs.length ? '<div class="card-specs">' + specs.join('') + '</div>' : '') +
      '<div class="card-highlight">' + esc(record.highlight) + '</div>' +
      (tags ? '<div class="tag-container">' + tags + '</div>' : '') +
    '</div>';
  }

  /* ---------- 主渲染调度 ---------- */

  function renderMain() {
    renderActiveFilterChips();
    updateViewTabs();
    updateSortButton();
    updateExpandAllButton();

    if (state.view === 'companies') {
      renderCompaniesView();
      return;
    }
    renderYearGroupedView();
  }

  function updateViewTabs() {
    Array.prototype.forEach.call(document.querySelectorAll('.view-tab'), function (tab) {
      tab.classList.toggle('active', tab.getAttribute('data-view') === state.view);
    });
    var sortBtn = $('sortBtn');
    var expBtn = $('expandAllBtn');
    var showTimelineControls = state.view !== 'companies';
    if (sortBtn) sortBtn.style.display = showTimelineControls ? '' : 'none';
    if (expBtn) expBtn.style.display = showTimelineControls ? '' : 'none';
  }

  function updateSortButton() {
    var btn = $('sortBtn');
    if (!btn) return;
    btn.textContent = state.sort === 'desc' ? '⬆️ 最新优先' : '⬇️ 从旧到新';
  }

  function updateExpandAllButton() {
    var btn = $('expandAllBtn');
    if (!btn) return;
    btn.textContent = allYearsExpanded ? '📁 仅展首年' : '📂 展开全部';
  }

  function renderYearGroupedView() {
    var wrap = $('timelineContainer');
    if (!wrap) return;
    wrap.innerHTML = '';

    var rows = DATA.filter(matches);
    if (state.sort === 'desc') rows = rows.slice().reverse();
    setText('matchCount', rows.length + ' / ' + DATA.length + ' 条');

    var yearOrder = [];
    var groups = {};
    rows.forEach(function (record) {
      var y = String(record.date || '').slice(0, 4) || '未知';
      if (!groups[y]) {
        groups[y] = [];
        yearOrder.push(y);
      }
      groups[y].push(record);
    });

    var filtering = hasActiveFilters();

    var yearNavRow = $('yearNavRow');
    var yearNav = $('yearNav');
    if (yearNav && yearNavRow) {
      if (yearOrder.length > 1) {
        yearNav.innerHTML = yearOrder.map(function (y, idx) {
          var isExp = filtering || allYearsExpanded || (y in expandedYears ? expandedYears[y] : idx === 0);
          return '<button class="year-pill' + (isExp ? ' expanded' : '') + '" type="button" data-jump-year="' +
            esc(y) + '">' + esc(y) + ' (' + groups[y].length + ')</button>';
        }).join('');
        yearNavRow.style.display = 'flex';
      } else {
        yearNav.innerHTML = '';
        yearNavRow.style.display = 'none';
      }
    }

    if (!rows.length) {
      wrap.innerHTML = '<div class="empty-state">没有找到符合当前筛选条件的模型，试试放宽条件或点击“重置”。</div>';
      return;
    }

    var fragment = document.createDocumentFragment();
    yearOrder.forEach(function (year, idx) {
      var list = groups[year];
      var isExpanded = filtering || allYearsExpanded || (year in expandedYears ? expandedYears[year] : idx === 0);
      var showAll = filtering || allYearsExpanded || !!showAllInYear[year];
      var visibleList = showAll ? list : list.slice(0, INITIAL_PER_YEAR);
      var hiddenCount = list.length - visibleList.length;

      var section = document.createElement('section');
      section.className = 'year-section';
      section.setAttribute('data-year', year);

      var previews = list.slice(0, 3).map(function (item) {
        return '<span class="year-preview-chip">' + esc(item.name) + '</span>';
      }).join('');

      var headerBtn = document.createElement('button');
      headerBtn.type = 'button';
      headerBtn.className = 'year-header-bar';
      headerBtn.setAttribute('data-toggle-year', year);
      headerBtn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
      headerBtn.innerHTML =
        '<div class="year-header-left">' +
          '<span class="year-title-num">' + esc(year) + '</span>' +
          '<span class="year-count-badge">' + list.length + ' 条</span>' +
          (ERA_LABELS[year] ? '<span class="year-era-tag">' + esc(ERA_LABELS[year]) + '</span>' : '') +
        '</div>' +
        (!isExpanded ? '<div class="year-preview-strip">' + previews + '</div>' : '') +
        '<span class="year-chevron">' + (isExpanded ? '▴ 收起' : '▾ 展开') + '</span>';

      section.appendChild(headerBtn);

      if (isExpanded) {
        var body = document.createElement('div');
        body.className = 'year-body';

        if (state.view === 'timeline') {
          var spineWrap = document.createElement('div');
          spineWrap.className = 'timeline-spine-wrap';
          spineWrap.innerHTML = '<div class="timeline-line"></div>' + visibleList.map(function (record, i) {
            return '<div class="timeline-item ' + (i % 2 === 0 ? 'left' : 'right') + '">' +
              '<div class="timeline-dot" aria-hidden="true"></div>' + cardInnerHtml(record) + '</div>';
          }).join('');
          body.appendChild(spineWrap);
        } else {
          var grid = document.createElement('div');
          grid.className = 'cards-grid';
          grid.innerHTML = visibleList.map(cardInnerHtml).join('');
          body.appendChild(grid);
        }

        if (hiddenCount > 0) {
          var moreWrap = document.createElement('div');
          moreWrap.className = 'year-more-wrap';
          moreWrap.innerHTML = '<button type="button" class="btn-show-more" data-show-year-all="' + esc(year) + '">' +
            '展开 ' + esc(year) + ' 年剩余 ' + hiddenCount + ' 条记录（共 ' + list.length + ' 条）</button>';
          body.appendChild(moreWrap);
        }

        section.appendChild(body);
      }

      fragment.appendChild(section);
    });

    wrap.appendChild(fragment);
  }

  /* ---------- 机构图谱视图 ---------- */

  var COMPANY_SEARCH_KEY = {
    'alibaba': 'Alibaba',
    'google-deepmind': 'Google',
    'meta': 'Meta',
    'bytedance': '字节跳动',
    'zhipu-ai': '智谱',
    'moonshot-ai': '月之暗面',
    'internlm-shanghai': '上海人工智能',
    '360-ai': '360',
    'allen-ai': 'Allen',
    'kunlun-tech': '昆仑'
  };

  function queryKeyForCompany(profile) {
    return COMPANY_SEARCH_KEY[profile.id] || profile.name.split('/')[0].trim();
  }

  function countForCompany(profile) {
    var key = queryKeyForCompany(profile).toLowerCase();
    var cnFirst = profile.chineseName.split('(')[0].split(' ')[0].trim().toLowerCase();
    return DATA.filter(function (r) {
      var c = (r.company || '').toLowerCase();
      return c.indexOf(key) !== -1 || (cnFirst && c.indexOf(cnFirst) !== -1);
    }).length;
  }

  function renderCompaniesView() {
    var wrap = $('timelineContainer');
    var yearNavRow = $('yearNavRow');
    if (yearNavRow) yearNavRow.style.display = 'none';
    if (!wrap) return;

    wrap.innerHTML = '<div class="empty-state">正在加载机构档案…</div>';
    loadCompanies().then(function (profiles) {
      var filtered = profiles.filter(function (p) {
        if (state.country !== 'all') {
          var cg = (p.country === 'US' || p.country === 'CN' || p.country === 'EU') ? p.country : 'other';
          if (cg !== state.country) return false;
        }
        if (state.search) {
          var arc = p.evolutionArc || {};
          var hay = [p.name, p.chineseName, p.coreStrengths, p.openSourceStrategy,
            arc.essence, arc.origin, arc.pivot, arc.now]
            .concat(p.flagshipModels || []).join(' ').toLowerCase();
          if (hay.indexOf(state.search) === -1) return false;
        }
        return true;
      });

      // 把具备深度路线演进提炼（evolutionArc）的核心机构排在前面
      filtered.sort(function (a, b) {
        return (b.evolutionArc ? 1 : 0) - (a.evolutionArc ? 1 : 0);
      });

      setText('matchCount', filtered.length + ' / ' + profiles.length + ' 家机构');
      if (!filtered.length) {
        wrap.innerHTML = '<div class="empty-state">没有匹配的研发机构，请尝试调整国别或关键词。</div>';
        return;
      }

      wrap.innerHTML = '<div class="companies-grid">' + filtered.map(function (p) {
        var cg = (p.country === 'US' || p.country === 'CN' || p.country === 'EU') ? p.country : 'other';
        var queryKey = queryKeyForCompany(p);
        var count = countForCompany(p);
        var chips = (p.flagshipModels || []).slice(0, 5).map(function (m) {
          return '<span class="tech-tag">' + esc(m) + '</span>';
        }).join('');

        var arcHtml = '';
        if (p.evolutionArc) {
          var a = p.evolutionArc;
          arcHtml = '<div class="company-arc-box">' +
            '<div class="arc-essence">💡 <strong>本质破局：</strong>' + esc(a.essence) + '</div>' +
            '<div class="arc-steps">' +
              '<div class="arc-step"><span class="arc-label">起点</span><span>' + esc(a.origin) + '</span></div>' +
              '<div class="arc-step"><span class="arc-label">演变</span><span>' + esc(a.pivot) + '</span></div>' +
              '<div class="arc-step"><span class="arc-label">今朝</span><span>' + esc(a.now) + '</span></div>' +
            '</div>' +
          '</div>';
        }

        return '<div class="company-card">' +
          '<div class="company-card-head">' +
            '<div>' +
              '<div class="company-name">' + (FLAGS[cg] || '🌐') + ' ' + esc(p.chineseName) + '</div>' +
              '<div class="company-sub">' + esc(p.name) + ' · ' + esc(p.type || '') + '</div>' +
            '</div>' +
            (count ? '<span class="year-count-badge">' + count + ' 条记录</span>' : '') +
          '</div>' +
          '<div class="company-strategy">' + esc(p.openSourceStrategy || '') + '</div>' +
          (arcHtml || '<div class="company-desc">' + esc(p.coreStrengths || '') + '</div>') +
          '<div class="tag-container">' + chips + '</div>' +
          '<button type="button" class="company-action-btn" data-filter-company="' + esc(queryKey) + '">' +
            '查看该机构时间线 →' +
          '</button>' +
        '</div>';
      }).join('') + '</div>';
    });
  }

  /* ---------- 详情弹窗 ---------- */

  function openModal(id) {
    var record = DATA.filter(function (row) { return row.id === id; })[0];
    if (!record) return;

    var badgeClass = record.licenseType === 'open' ? 'badge-open'
      : record.licenseType === 'closed' ? 'badge-closed' : 'badge-other';

    setText('modalDate', releaseDateLabel(record) + ' · ' + record.category);
    setText('modalTitle', record.name);
    setText('modalHighlight', record.highlight);

    var company = $('modalCompany');
    if (company) {
      company.innerHTML = (FLAGS[groupOf(record)] || '🌐') + ' ' + esc(record.company) +
        ' <span class="badge ' + badgeClass + '" style="margin-left:0.4rem">' + esc(record.license) + '</span>' +
        (typeOf(record) !== 'model' ? ' <span class="badge badge-other" style="margin-left:0.35rem">' + esc(TYPE_LABELS[typeOf(record)]) + '</span>' : '');
    }

    var specs = $('modalSpecs');
    if (specs) {
      var parts = [];
      if (record.parameters && record.parameters !== 'N/A') parts.push('<span><strong>参数规模:</strong> ' + esc(record.parameters) + '</span>');
      if (hasDigit(record.contextWindow)) parts.push('<span><strong>上下文:</strong> ' + esc(record.contextWindow) + '</span>');
      parts.push('<span><strong>阶段:</strong> ' + esc(record.era || '—') + '</span>');
      if (RELEASE_LABELS[record.releaseStage]) parts.push('<span><strong>发布形态:</strong> ' + esc(RELEASE_LABELS[record.releaseStage]) + '</span>');
      if (record.sourceCheckedAt) parts.push('<span><strong>来源核查日期:</strong> ' + esc(record.sourceCheckedAt) + '</span>');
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
      var sourceUrl = safeHttpLink(record.source);
      if (sourceUrl) {
        source.href = sourceUrl;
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

  /* ---------- 时光胶囊 ---------- */

  function statusBadgeClass(status) {
    if (status === 'confirmed') return 'badge-open';
    if (status === 'reversed') return 'badge-closed';
    return 'badge-cat';
  }

  function renderObservations(observations) {
    if (!Array.isArray(observations) || !observations.length) return '';
    return '<div class="capsule-observations"><strong>后续观察（不等于结论）</strong><ol>' +
      observations.map(function (o) {
        var links = (Array.isArray(o.sources) ? o.sources : []).map(function (source, index) {
          var url = safeHttpLink(source);
          return url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">来源 ' + (index + 1) + '</a>' : '';
        }).filter(Boolean).join(' · ');
        return '<li><span class="badge badge-other">' + esc(o.observedAt) + ' · ' +
          esc(EFFECT_LABELS[o.effect] || '观察') + '</span> ' + esc(o.note) +
          (links ? ' <span class="capsule-sources">(' + links + ')</span>' : '') + '</li>';
      }).join('') + '</ol></div>';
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
        renderObservations(s.observations) +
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
    renderMain();
    syncUrl();
  }

  function applyFilters() {
    var input = $('searchInput');
    state.search = input ? input.value.trim().toLowerCase() : '';
    renderMain();
    syncUrl();
  }

  function resetFilters() {
    state.country = 'all';
    state.license = 'all';
    state.type = 'all';
    state.cat = 'all';
    state.search = '';
    state.sort = 'desc';
    allYearsExpanded = false;
    expandedYears = {};
    showAllInYear = {};
    var input = $('searchInput');
    if (input) input.value = '';
    Array.prototype.forEach.call(document.querySelectorAll('.filter-drawer .pill'), function (pill) {
      pill.classList.toggle('active', pill.getAttribute('data-val') === 'all');
    });
    renderMain();
    syncUrl();
  }

  function toggleSort() {
    state.sort = state.sort === 'desc' ? 'asc' : 'desc';
    expandedYears = {};
    renderMain();
    syncUrl();
  }

  function toggleExpandAll() {
    allYearsExpanded = !allYearsExpanded;
    if (!allYearsExpanded) {
      expandedYears = {};
      showAllInYear = {};
    }
    renderMain();
  }

  function syncUrl() {
    try {
      var params = new URLSearchParams();
      if (state.country !== 'all') params.set(URL_KEYS.country, state.country);
      if (state.license !== 'all') params.set(URL_KEYS.license, state.license);
      if (state.type !== 'all') params.set(URL_KEYS.type, state.type);
      if (state.cat !== 'all') params.set(URL_KEYS.cat, state.cat);
      if (state.search) params.set(URL_KEYS.search, state.search);
      if (state.sort === 'asc') params.set(URL_KEYS.sort, 'asc');
      if (state.view !== 'grid') params.set(URL_KEYS.view, state.view);
      var query = params.toString();
      history.replaceState(null, '', query ? location.pathname + '?' + query : location.pathname);
    } catch (err) {
      /* ignore */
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
    state.sort = params.get(URL_KEYS.sort) === 'asc' ? 'asc' : 'desc';
    var v = params.get(URL_KEYS.view);
    state.view = (v === 'timeline' || v === 'companies') ? v : 'grid';

    FILTER_GROUPS.forEach(function (group) {
      var pills = document.querySelectorAll('.filter-drawer .pill[data-filter="' + group + '"]');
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
    } catch (err) { /* ignore */ }
  }

  function toggleTheme() {
    var root = document.documentElement;
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (err) { /* ignore */ }
  }

  function bindEvents() {
    var wrap = $('timelineContainer');
    if (wrap) {
      wrap.addEventListener('click', function (event) {
        var yearBtn = event.target.closest ? event.target.closest('[data-toggle-year]') : null;
        if (yearBtn) {
          var y = yearBtn.getAttribute('data-toggle-year');
          var currentlyOpen = yearBtn.getAttribute('aria-expanded') === 'true';
          expandedYears[y] = !currentlyOpen;
          if (allYearsExpanded && currentlyOpen) allYearsExpanded = false;
          renderMain();
          return;
        }
        var moreBtn = event.target.closest ? event.target.closest('[data-show-year-all]') : null;
        if (moreBtn) {
          showAllInYear[moreBtn.getAttribute('data-show-year-all')] = true;
          renderMain();
          return;
        }
        var compBtn = event.target.closest ? event.target.closest('[data-filter-company]') : null;
        if (compBtn) {
          var kw = compBtn.getAttribute('data-filter-company');
          state.view = 'grid';
          state.search = kw.toLowerCase();
          var input = $('searchInput');
          if (input) input.value = kw;
          renderMain();
          syncUrl();
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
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

    Array.prototype.forEach.call(document.querySelectorAll('.view-tab'), function (tab) {
      tab.addEventListener('click', function () {
        state.view = tab.getAttribute('data-view') || 'grid';
        renderMain();
        syncUrl();
      });
    });

    var filterToggle = $('filterToggleBtn');
    var drawer = $('filterDrawer');
    if (filterToggle && drawer) {
      filterToggle.addEventListener('click', function () {
        drawerOpen = !drawerOpen;
        drawer.style.display = drawerOpen ? 'flex' : 'none';
        renderActiveFilterChips();
      });
    }

    var activeBar = $('activeFiltersBar');
    if (activeBar) {
      activeBar.addEventListener('click', function (event) {
        var chip = event.target.closest ? event.target.closest('[data-clear-group]') : null;
        if (!chip) return;
        var g = chip.getAttribute('data-clear-group');
        if (g === 'search') {
          state.search = '';
          var input = $('searchInput');
          if (input) input.value = '';
        } else {
          state[g] = 'all';
          Array.prototype.forEach.call(document.querySelectorAll('.filter-drawer .pill[data-filter="' + g + '"]'), function (p) {
            p.classList.toggle('active', p.getAttribute('data-val') === 'all');
          });
        }
        renderMain();
        syncUrl();
      });
    }

    Array.prototype.forEach.call(document.querySelectorAll('.filter-drawer .pill'), function (pill) {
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

    var expandAllBtn = $('expandAllBtn');
    if (expandAllBtn) expandAllBtn.addEventListener('click', toggleExpandAll);

    var yearNav = $('yearNav');
    if (yearNav) {
      yearNav.addEventListener('click', function (event) {
        var btn = event.target.closest ? event.target.closest('[data-jump-year]') : null;
        if (!btn) return;
        var y = btn.getAttribute('data-jump-year');
        expandedYears[y] = true;
        renderMain();
        var target = document.querySelector('.year-section[data-year="' + y + '"]');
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
        if (state.view === 'companies') state.view = 'grid';
        applyFilters();
      });
    }

    var theme = $('themeBtn');
    if (theme) theme.addEventListener('click', toggleTheme);

    var backToTop = $('backToTop');
    if (backToTop) {
      window.addEventListener('scroll', function () {
        backToTop.classList.toggle('visible', window.scrollY > 450);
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

  /* ---------- 启动 ---------- */

  function showError(message) {
    var wrap = $('timelineContainer');
    if (!wrap) return;
    wrap.innerHTML = '<div class="err-banner">数据加载失败：' + esc(message) +
      '。请确认 data/timeline.js 存在（或通过本地静态服务器打开）。</div>';
  }

  function init() {
    loadTheme();
    return loadData().then(function (rows) {
      DATA = rows;
      readUrl();
      renderStats();
      renderMain();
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
