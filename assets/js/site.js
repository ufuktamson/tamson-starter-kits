/*
 * Tamson Starter Kits — site behavior. Vanilla JavaScript, no dependencies, no build step.
 * Renders the shared header, documentation sidebar and footer, and adds search, theme switching,
 * copy buttons, syntax highlighting, tabs, the table of contents and previous/next links.
 * Every page keeps its own content in static HTML; this script only adds navigation and polish.
 */
(function () {
  'use strict';

  var root = document.documentElement.getAttribute('data-root') || '.';
  var REPO = 'https://github.com/ufuktamson/tamson-starter-kits';
  var SPONSOR = 'https://github.com/sponsors/ufuktamson';
  var GH = 'https://github.com/ufuktamson/';

  /* Documentation map: the single source for the sidebar, search, pager and footer. */
  var NAV = [
    { group: 'Start here', items: [
      ['index.html', 'Documentation overview'],
      ['why-tamson.html', 'Why Tamson?'],
      ['getting-started.html', 'Getting Started'],
      ['cli.html', 'CLI Guide']
    ] },
    { group: 'Starters', items: [
      ['react-native.html', 'React Native Starter'],
      ['nextjs.html', 'Next.js Starter'],
      ['nestjs.html', 'NestJS Starter'],
      ['fullstack.html', 'Full-Stack Starter']
    ] },
    { group: 'Learn', items: [
      ['technology-guides.html', 'Technology Guides'],
      ['architecture.html', 'Architecture'],
      ['ai-assisted-development.html', 'AI-Assisted Development'],
      ['engineering-standards.html', 'Engineering Standards']
    ] },
    { group: 'Operate', items: [
      ['security.html', 'Security'],
      ['testing.html', 'Testing and CI/CD'],
      ['deployment.html', 'Deployment'],
      ['troubleshooting.html', 'Troubleshooting']
    ] },
    { group: 'Project', items: [
      ['faq.html', 'FAQ'],
      ['community.html', 'Community and Contribution']
    ] }
  ];
  var PAGES = [];
  NAV.forEach(function (g) { g.items.forEach(function (it) { PAGES.push({ file: it[0], title: it[1], group: g.group }); }); });

  var isDocs = document.body.classList.contains('docs');
  var currentFile = (location.pathname.split('/').pop() || 'index.html');

  function url(path) { return root + '/' + path; }
  function docUrl(file) { return url('docs/' + file); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var ICONS = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
    sun: '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    mark: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="#0E1014"/><rect x="6" y="7" width="20" height="5" rx="1.2" fill="#FFB547"/><rect x="13" y="14" width="6" height="5" rx="1.2" fill="#E8EAED"/><rect x="13" y="21" width="6" height="5" rx="1.2" fill="#E8EAED" opacity=".55"/></svg>'
  };
  window.TamsonIcons = ICONS;

  /* ---------- Theme ---------- */
  var THEME_KEY = 'tamson-theme';
  function effectiveTheme() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(THEME_KEY, t); } catch (e) { /* storage unavailable */ }
    var btn = document.querySelector('.theme-toggle');
    if (btn) {
      btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      btn.setAttribute('aria-pressed', String(t === 'dark'));
    }
  }

  /* ---------- Header ---------- */
  function renderHeader() {
    var slot = document.getElementById('site-header');
    if (!slot) return;
    var links = [
      ['docs/index.html', 'Documentation', 'index.html'],
      ['docs/getting-started.html', 'Get started', 'getting-started.html'],
      ['index.html#starters', 'Starters', null],
      ['docs/cli.html', 'CLI', 'cli.html'],
      ['docs/ai-assisted-development.html', 'AI guide', 'ai-assisted-development.html']
    ];
    var nav = links.map(function (l) {
      var cur = isDocs && l[2] === currentFile ? ' aria-current="page"' : '';
      return '<a href="' + url(l[0]) + '"' + cur + '>' + l[1] + '</a>';
    }).join('');
    var header = document.createElement('header');
    header.className = 'site-header' + (isDocs ? ' wide' : '');
    header.innerHTML =
      '<div class="container bar">' +
        (isDocs ? '<button class="icon-btn menu-toggle" type="button" aria-label="Open documentation menu" aria-expanded="false" aria-controls="docs-nav">' + ICONS.menu + '</button>' : '') +
        '<a class="brand" href="' + url('index.html') + '" aria-label="Tamson Starter Kits home">' + ICONS.mark + '<span>Tamson <small>Starter Kits</small></span></a>' +
        '<nav class="primary-nav" aria-label="Main">' + nav + '</nav>' +
        '<div class="header-actions">' +
          '<button class="search-trigger" type="button" aria-label="Search documentation" aria-haspopup="dialog">' + ICONS.search + '<span>Search docs…</span><kbd>/</kbd></button>' +
          '<a class="icon-btn github-link" href="' + REPO + '" aria-label="Tamson Starter Kits on GitHub">' + ICONS.github + '</a>' +
          '<button class="icon-btn theme-toggle" type="button">' + ICONS.moon + ICONS.sun + '</button>' +
        '</div>' +
      '</div>';
    slot.replaceWith(header);
    setTheme(effectiveTheme());
    header.querySelector('.theme-toggle').addEventListener('click', function () {
      setTheme(effectiveTheme() === 'dark' ? 'light' : 'dark');
    });
    header.querySelector('.search-trigger').addEventListener('click', openSearch);
  }

  /* ---------- Docs sidebar ---------- */
  function renderSidebar() {
    var slot = document.getElementById('docs-nav');
    if (!slot) return;
    slot.className = 'docs-sidebar';
    slot.setAttribute('aria-label', 'Documentation');
    slot.innerHTML = NAV.map(function (g) {
      return '<h2>' + esc(g.group) + '</h2><ul>' + g.items.map(function (it) {
        var cur = it[0] === currentFile ? ' aria-current="page"' : '';
        return '<li><a href="' + docUrl(it[0]) + '"' + cur + '>' + esc(it[1]) + '</a></li>';
      }).join('') + '</ul>';
    }).join('');
    var backdrop = document.createElement('div');
    backdrop.className = 'sidebar-backdrop';
    slot.after(backdrop);
    var toggle = document.querySelector('.menu-toggle');
    function setOpen(open) {
      slot.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      if (toggle) {
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close documentation menu' : 'Open documentation menu');
      }
      if (open) { var a = slot.querySelector('[aria-current]') || slot.querySelector('a'); if (a) a.focus(); }
    }
    if (toggle) toggle.addEventListener('click', function () { setOpen(!slot.classList.contains('open')); });
    backdrop.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && slot.classList.contains('open')) { setOpen(false); if (toggle) toggle.focus(); }
    });
    var active = slot.querySelector('[aria-current]');
    if (active && active.scrollIntoView && slot.scrollHeight > slot.clientHeight) {
      active.scrollIntoView({ block: 'center' });
    }
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    var slot = document.getElementById('site-footer');
    if (!slot) return;
    var repos = ['create-tamson-app', 'react-native-starter', 'nextjs-starter', 'nestjs-starter', 'fullstack-starter', 'engineering-standards'];
    var footer = document.createElement('footer');
    footer.className = 'site-footer';
    footer.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div><a class="brand" href="' + url('index.html') + '">' + ICONS.mark + '<span>Tamson <small>Starter Kits</small></span></a>' +
            '<p class="footer-slogans">Built for developers. Engineered for AI agents.<br>Stop rebuilding foundations. Start building products.</p></div>' +
          '<div><h2>Documentation</h2><ul>' +
            ['getting-started.html', 'cli.html', 'technology-guides.html', 'ai-assisted-development.html', 'troubleshooting.html', 'faq.html'].map(function (f) {
              var p = PAGES.filter(function (x) { return x.file === f; })[0];
              return '<li><a href="' + docUrl(f) + '">' + esc(p.title) + '</a></li>';
            }).join('') + '</ul></div>' +
          '<div><h2>Repositories</h2><ul>' + repos.map(function (r) {
            return '<li><a href="' + GH + r + '">' + r + '</a></li>';
          }).join('') + '</ul></div>' +
          '<div><h2>Project</h2><ul>' +
            '<li><a href="' + REPO + '">GitHub</a></li>' +
            '<li><a href="' + SPONSOR + '">Sponsor</a></li>' +
            '<li><a href="' + docUrl('community.html') + '">Contribute</a></li>' +
            '<li><a href="' + docUrl('security.html') + '">Security</a></li>' +
            '<li><a href="' + docUrl('community.html#release-status') + '">Release status</a></li>' +
            '<li><a href="' + url('LICENSE') + '">MIT License</a></li>' +
          '</ul></div>' +
        '</div>' +
        '<div class="footer-bottom"><span>© 2026 Niyazi Ufuk Tamson. Released under the MIT License.</span>' +
        '<span>No analytics, no cookies, no tracking.</span></div>' +
      '</div>';
    slot.replaceWith(footer);
  }

  /* ---------- Headings, breadcrumbs, pager ---------- */
  function slugify(s) {
    return s.toLowerCase().replace(/[`'’"]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 64) || 'section';
  }
  function decorateHeadings(main) {
    var used = {};
    Array.prototype.forEach.call(document.querySelectorAll('[id]'), function (el) { used[el.id] = true; });
    Array.prototype.forEach.call(main.querySelectorAll('h2, h3'), function (h) {
      if (!h.id) {
        var base = slugify(h.textContent), id = base, n = 2;
        while (used[id]) id = base + '-' + n++;
        h.id = id; used[id] = true;
      }
      var a = document.createElement('a');
      a.className = 'anchor';
      a.href = '#' + h.id;
      a.setAttribute('aria-label', 'Link to this section: ' + h.textContent.trim());
      a.textContent = '#';
      h.appendChild(a);
    });
  }
  function renderBreadcrumbAndPager(main) {
    var i = -1;
    PAGES.forEach(function (p, idx) { if (p.file === currentFile) i = idx; });
    if (i < 0) return;
    var page = PAGES[i];
    if (!main.querySelector('.breadcrumb')) {
      var bc = document.createElement('nav');
      bc.className = 'breadcrumb';
      bc.setAttribute('aria-label', 'Breadcrumb');
      bc.innerHTML = '<a href="' + docUrl('index.html') + '">Documentation</a><span aria-hidden="true">/</span><span>' + esc(page.group) + '</span>';
      main.insertBefore(bc, main.firstChild);
    }
    var prev = PAGES[i - 1], next = PAGES[i + 1];
    var pager = document.createElement('nav');
    pager.className = 'pager';
    pager.setAttribute('aria-label', 'Previous and next pages');
    pager.innerHTML =
      (prev ? '<a class="prev" href="' + docUrl(prev.file) + '"><span>← Previous</span><strong>' + esc(prev.title) + '</strong></a>' : '') +
      (next ? '<a class="next" href="' + docUrl(next.file) + '"><span>Next →</span><strong>' + esc(next.title) + '</strong></a>' : '');
    main.appendChild(pager);
  }

  /* ---------- Table of contents ---------- */
  function renderToc(main) {
    var slot = document.getElementById('toc');
    if (!slot) return;
    var heads = main.querySelectorAll('h2, h3');
    if (heads.length < 3) { slot.remove(); return; }
    slot.className = 'toc';
    var html = '<h2>On this page</h2><ul>';
    Array.prototype.forEach.call(heads, function (h) {
      var text = h.firstChild && h.childNodes.length ? h.textContent.replace(/#$/, '').trim() : '';
      html += '<li' + (h.tagName === 'H3' ? ' class="sub"' : '') + '><a href="#' + h.id + '">' + esc(text) + '</a></li>';
    });
    slot.innerHTML = html + '</ul>';
    if (!('IntersectionObserver' in window)) return;
    var links = {};
    Array.prototype.forEach.call(slot.querySelectorAll('a'), function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var visible = {};
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
      var activeId = null;
      for (var j = 0; j < heads.length; j++) { if (visible[heads[j].id]) { activeId = heads[j].id; break; } }
      if (!activeId) {
        for (var k = heads.length - 1; k >= 0; k--) { if (heads[k].getBoundingClientRect().top < 120) { activeId = heads[k].id; break; } }
      }
      Object.keys(links).forEach(function (id) { links[id].classList.toggle('active', id === activeId); });
    }, { rootMargin: '-64px 0px -65% 0px' });
    Array.prototype.forEach.call(heads, function (h) { obs.observe(h); });
  }

  /* ---------- Syntax highlighting ---------- */
  var TS_KW = 'import|from|export|default|const|let|var|function|return|async|await|if|else|for|of|in|new|class|extends|implements|interface|type|readonly|private|public|protected|static|throw|try|catch|finally|typeof|keyof|as|satisfies|null|undefined|true|false|this|void|enum|declare|while|switch|case|break|use';
  var RULES = {
    ts: [
      ['c', /\/\/[^\n]*|\/\*[\s\S]*?\*\//y],
      ['s', /`(?:\\[\s\S]|[^`\\])*`|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"/y],
      ['d', /@[A-Za-z_]\w*/y],
      ['k', new RegExp('\\b(?:' + TS_KW + ')\\b', 'y')],
      ['t', /\b[A-Z][A-Za-z0-9_]*\b/y],
      ['n', /\b\d[\d_]*(?:\.\d+)?\b/y],
      ['f', /[a-zA-Z_$][\w$]*(?=\s*\()/y],
      ['', /[a-zA-Z_$][\w$]*/y]
    ],
    json: [
      ['p', /"(?:\\.|[^"\\\n])*"(?=\s*:)/y],
      ['s', /"(?:\\.|[^"\\\n])*"/y],
      ['n', /-?\b\d+(?:\.\d+)?\b/y],
      ['k', /\b(?:true|false|null)\b/y]
    ],
    sh: [
      ['c', /(?:^|(?<=\s))#[^\n]*/my],
      ['s', /'[^'\n]*'|"(?:\\.|[^"\\\n])*"/y],
      ['p', /\b[A-Z][A-Z0-9_]*(?==)/y],
      ['o', /(?<=\s)--?[A-Za-z][\w-]*/y],
      ['f', /(?<=(?:^|&&|\|\||;|\|)[ \t]*)[a-z][\w.\/-]*/my],
      ['', /[\w.\/-]+/y]
    ],
    prisma: [
      ['c', /\/\/[^\n]*/y],
      ['s', /"(?:\\.|[^"\\\n])*"/y],
      ['d', /@@?[A-Za-z_][\w.]*/y],
      ['k', /\b(?:model|enum|generator|datasource)\b/y],
      ['t', /\b[A-Z][A-Za-z0-9_]*\b/y],
      ['n', /\b\d+\b/y],
      ['', /[a-zA-Z_]\w*/y]
    ],
    env: [
      ['c', /#[^\n]*/y],
      ['p', /^[A-Z][A-Z0-9_]*(?==)/my],
      ['s', /(?<==)[^\n]*/y]
    ]
  };
  RULES.tsx = RULES.js = RULES.typescript = RULES.ts;
  RULES.bash = RULES.shell = RULES.sh;
  function highlight(code, lang) {
    var rules = RULES[lang];
    if (!rules) return esc(code);
    var out = '', plain = '', i = 0;
    while (i < code.length) {
      var matched = false;
      for (var r = 0; r < rules.length; r++) {
        var re = rules[r][1];
        re.lastIndex = i;
        var m = re.exec(code);
        if (m && m[0].length) {
          if (plain) { out += esc(plain); plain = ''; }
          out += rules[r][0] ? '<span class="tok-' + rules[r][0] + '">' + esc(m[0]) + '</span>' : esc(m[0]);
          i += m[0].length; matched = true; break;
        }
      }
      if (!matched) { plain += code[i]; i++; }
    }
    return out + esc(plain);
  }

  /* ---------- Copy ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? resolve() : reject(new Error('copy failed')); } catch (e) { reject(e); }
      ta.remove();
    });
  }
  var live;
  function announce(msg) {
    if (!live) {
      live = document.createElement('div');
      live.className = 'visually-hidden'; live.setAttribute('aria-live', 'polite');
      document.body.appendChild(live);
    }
    live.textContent = ''; setTimeout(function () { live.textContent = msg; }, 30);
  }
  function makeCopyButton(getText, label) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'copy-btn';
    b.setAttribute('aria-label', label || 'Copy to clipboard');
    b.innerHTML = ICONS.copy + '<span>Copy</span>';
    b.addEventListener('click', function () {
      copyText(getText()).then(function () {
        b.classList.add('copied'); b.innerHTML = ICONS.check + '<span>Copied</span>'; announce('Copied to clipboard');
        setTimeout(function () { b.classList.remove('copied'); b.innerHTML = ICONS.copy + '<span>Copy</span>'; }, 1600);
      }, function () { announce('Copy failed. Select the text and copy it manually.'); });
    });
    return b;
  }
  window.TamsonCopyButton = makeCopyButton;

  var LANG_NAMES = { ts: 'TypeScript', tsx: 'TSX', js: 'JavaScript', json: 'JSON', sh: 'Shell', prisma: 'Prisma', env: '.env', text: 'Text', yaml: 'YAML', md: 'Markdown' };
  function enhanceCode() {
    Array.prototype.forEach.call(document.querySelectorAll('pre > code'), function (code) {
      var pre = code.parentElement;
      if (pre.closest('.terminal') || pre.closest('.prompt-card') || pre.dataset.enhanced) return;
      pre.dataset.enhanced = '1';
      pre.tabIndex = 0;
      var m = /language-(\w+)/.exec(code.className);
      var lang = m ? m[1] : 'text';
      var raw = code.textContent.replace(/^\n/, '').replace(/\s+$/, '');
      code.innerHTML = highlight(raw, lang);
      var wrap = document.createElement('div');
      wrap.className = 'code-block';
      var head = document.createElement('div');
      head.className = 'code-head';
      head.innerHTML = '<span class="lang">' + esc(LANG_NAMES[lang] || lang) + '</span>' +
        (code.dataset.file ? '<span class="file">' + esc(code.dataset.file) + '</span>' : '');
      var actions = document.createElement('div');
      actions.className = 'code-actions';
      var kind = code.dataset.kind;
      if (kind === 'repo') actions.innerHTML = '<span class="badge ok" title="Copied from the repository">From the repo</span>';
      else if (kind === 'illustrative') actions.innerHTML = '<span class="badge info" title="Written for this guide; not in the repository">Illustrative</span>';
      else if (kind === 'excerpt') actions.innerHTML = '<span class="badge ok" title="Shortened excerpt of repository code">Repo excerpt</span>';
      actions.appendChild(makeCopyButton(function () { return raw; }, 'Copy code'));
      head.appendChild(actions);
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(head);
      wrap.appendChild(pre);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-copy-target]'), function (btnSlot) {
      var target = document.getElementById(btnSlot.getAttribute('data-copy-target'));
      if (!target) return;
      btnSlot.replaceWith(makeCopyButton(function () { return target.textContent.trim(); }, btnSlot.getAttribute('aria-label') || 'Copy command'));
    });
  }

  /* ---------- Tabs ---------- */
  function enhanceTabs() {
    Array.prototype.forEach.call(document.querySelectorAll('.tabs'), function (tabs) {
      var list = tabs.querySelector('[role="tablist"]');
      if (!list) return;
      var btns = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
      function select(btn, focus) {
        btns.forEach(function (b) {
          var on = b === btn;
          b.setAttribute('aria-selected', String(on));
          b.tabIndex = on ? 0 : -1;
          var panel = document.getElementById(b.getAttribute('aria-controls'));
          if (panel) panel.hidden = !on;
        });
        if (focus) btn.focus();
      }
      btns.forEach(function (b, i) {
        b.addEventListener('click', function () { select(b); });
        b.addEventListener('keydown', function (e) {
          var n = null;
          if (e.key === 'ArrowRight') n = btns[(i + 1) % btns.length];
          if (e.key === 'ArrowLeft') n = btns[(i - 1 + btns.length) % btns.length];
          if (e.key === 'Home') n = btns[0];
          if (e.key === 'End') n = btns[btns.length - 1];
          if (n) { e.preventDefault(); select(n, true); }
        });
      });
      select(btns.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; })[0] || btns[0]);
    });
  }

  /* ---------- Search ---------- */
  var dialog, input, resultsEl, bodyEl, index = null, indexing = null, selected = -1, lastFocus = null;
  var SUGGEST = ['profiles', 'refresh token', 'ports', 'AGENTS.md', 'Android emulator', 'migrations'];

  function buildDialog() {
    dialog = document.createElement('dialog');
    dialog.className = 'search';
    dialog.setAttribute('aria-label', 'Search documentation');
    dialog.innerHTML =
      '<div class="search-head">' + ICONS.search +
        '<input type="search" placeholder="Search the documentation" aria-label="Search the documentation" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="search-results" aria-autocomplete="list">' +
        '<kbd>Esc</kbd></div>' +
      '<div class="search-body"><ul class="search-results" id="search-results" role="listbox" aria-label="Results"></ul><div class="search-state" aria-live="polite"></div></div>' +
      '<div class="search-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> to move</span><span><kbd>Enter</kbd> to open</span><span><kbd>Esc</kbd> to close</span></div>';
    document.body.appendChild(dialog);
    input = dialog.querySelector('input');
    resultsEl = dialog.querySelector('.search-results');
    bodyEl = dialog.querySelector('.search-state');
    input.addEventListener('input', function () { run(input.value); });
    input.addEventListener('keydown', onKey);
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', function () { if (lastFocus) lastFocus.focus(); });
  }
  function openSearch() {
    if (!dialog) buildDialog();
    lastFocus = document.activeElement;
    if (!dialog.open) dialog.showModal();
    input.focus(); input.select();
    ensureIndex().then(function () { run(input.value); });
    if (!index) showState('<div class="search-empty"><strong>Preparing search…</strong>Reading the documentation pages.</div>');
  }
  function ensureIndex() {
    if (index) return Promise.resolve(index);
    if (indexing) return indexing;
    var parser = new DOMParser();
    indexing = Promise.all(PAGES.map(function (p) {
      return fetch(docUrl(p.file)).then(function (r) { return r.ok ? r.text() : ''; }).then(function (html) {
        if (!html) return [];
        var doc = parser.parseFromString(html, 'text/html');
        var main = doc.querySelector('main');
        if (!main) return [];
        var entries = [], cur = { page: p, title: p.title, id: '', text: '' };
        Array.prototype.forEach.call(main.querySelectorAll('h1, h2, h3, p, li, td, dd, pre, figcaption'), function (el) {
          if (/^H[23]$/.test(el.tagName)) {
            entries.push(cur);
            cur = { page: p, title: el.textContent.trim(), id: el.id || slugify(el.textContent), text: '' };
          } else if (el.tagName === 'H1') {
            cur.title = el.textContent.trim();
          } else if (!el.closest('li li') || el.tagName !== 'LI') {
            cur.text += ' ' + el.textContent.replace(/\s+/g, ' ').trim();
          }
        });
        entries.push(cur);
        return entries;
      }).catch(function () { return []; });
    })).then(function (lists) {
      index = [].concat.apply([], lists).map(function (e) {
        e.lTitle = e.title.toLowerCase(); e.lText = e.text.toLowerCase(); e.lPage = e.page.title.toLowerCase();
        return e;
      });
      return index;
    });
    return indexing;
  }
  function showState(html) { resultsEl.innerHTML = ''; bodyEl.innerHTML = html; selected = -1; }
  function run(q) {
    if (!index) return;
    q = q.trim().toLowerCase();
    if (!q) {
      showState('<div class="search-empty"><strong>Search all ' + PAGES.length + ' documentation pages</strong>Try a topic, a command or a file name.<div class="chips">' +
        SUGGEST.map(function (s) { return '<button type="button" class="chip">' + esc(s) + '</button>'; }).join('') + '</div></div>');
      Array.prototype.forEach.call(bodyEl.querySelectorAll('.chip'), function (c) {
        c.addEventListener('click', function () { input.value = c.textContent; run(c.textContent); input.focus(); });
      });
      return;
    }
    var terms = q.split(/\s+/).filter(Boolean);
    var scored = [];
    index.forEach(function (e) {
      var score = 0;
      for (var t = 0; t < terms.length; t++) {
        var term = terms[t], s = 0;
        if (e.lTitle.indexOf(term) >= 0) s += e.lTitle === term ? 30 : 12;
        if (e.lPage.indexOf(term) >= 0) s += 4;
        var c = 0, pos = e.lText.indexOf(term);
        while (pos >= 0 && c < 6) { c++; pos = e.lText.indexOf(term, pos + term.length); }
        s += c * 1.5;
        if (!s) return;
        score += s;
      }
      if (e.lTitle.indexOf(q) >= 0) score += 10;
      if (e.lText.indexOf(q) >= 0 && terms.length > 1) score += 8;
      scored.push({ e: e, score: score });
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    var top = scored.slice(0, 12);
    if (!top.length) {
      showState('<div class="search-empty"><strong>No results for “' + esc(q) + '”</strong>Check the spelling, use fewer words, or try one of these:<div class="chips">' +
        SUGGEST.map(function (s) { return '<button type="button" class="chip">' + esc(s) + '</button>'; }).join('') +
        '</div><p style="margin-top:14px">Still stuck? <a href="' + docUrl('troubleshooting.html') + '">Troubleshooting</a> · <a href="' + docUrl('faq.html') + '">FAQ</a></p></div>');
      Array.prototype.forEach.call(bodyEl.querySelectorAll('.chip'), function (c) {
        c.addEventListener('click', function () { input.value = c.textContent; run(c.textContent); input.focus(); });
      });
      return;
    }
    bodyEl.innerHTML = '';
    resultsEl.innerHTML = top.map(function (r, i) {
      var e = r.e;
      var href = docUrl(e.page.file) + (e.id ? '#' + e.id : '');
      return '<li role="option" id="sr-' + i + '" aria-selected="false"><a href="' + href + '" tabindex="-1">' +
        '<span class="r-page">' + esc(e.page.group + ' / ' + e.page.title) + '</span>' +
        '<span class="r-title">' + mark(e.title, terms) + '</span>' +
        '<span class="r-snip">' + snippet(e.text, terms) + '</span></a></li>';
    }).join('');
    Array.prototype.forEach.call(resultsEl.querySelectorAll('a'), function (a) {
      a.addEventListener('click', function () { dialog.close(); });
    });
    select(0);
  }
  function mark(text, terms) {
    var out = esc(text);
    terms.forEach(function (t) {
      if (t.length < 2) return;
      out = out.replace(new RegExp('(' + esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![^<]*>)', 'gi'), '<mark>$1</mark>');
    });
    return out;
  }
  function snippet(text, terms) {
    var lower = text.toLowerCase(), at = -1;
    for (var i = 0; i < terms.length && at < 0; i++) at = lower.indexOf(terms[i]);
    var start = Math.max(0, at - 60);
    var s = (start > 0 ? '…' : '') + text.slice(start, start + 180).trim() + (text.length > start + 180 ? '…' : '');
    return mark(s, terms);
  }
  function select(i) {
    var items = resultsEl.querySelectorAll('li');
    if (!items.length) return;
    selected = (i + items.length) % items.length;
    Array.prototype.forEach.call(items, function (li, j) { li.setAttribute('aria-selected', String(j === selected)); });
    input.setAttribute('aria-activedescendant', 'sr-' + selected);
    items[selected].scrollIntoView({ block: 'nearest' });
  }
  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); dialog.close(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); select(selected + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); select(selected - 1); }
    else if (e.key === 'Enter') {
      var li = resultsEl.querySelectorAll('li')[selected];
      if (li) { e.preventDefault(); var href = li.querySelector('a').href; dialog.close(); location.href = href; }
    }
  }
  document.addEventListener('keydown', function (e) {
    var t = e.target, typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
      e.preventDefault(); openSearch();
    }
  });

  /* ---------- Reveal on scroll (home) ---------- */
  function reveal() {
    var els = document.querySelectorAll('.reveal');
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!('IntersectionObserver' in window) || reduce) {
      Array.prototype.forEach.call(els, function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    Array.prototype.forEach.call(els, function (el) { io.observe(el); });
  }

  /* ---------- Init ---------- */
  function init() {
    renderHeader();
    renderSidebar();
    renderFooter();
    var main = document.querySelector('main.doc');
    if (main) {
      decorateHeadings(main);
      renderBreadcrumbAndPager(main);
      renderToc(main);
      if (location.hash) {
        var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (target) target.scrollIntoView();
      }
    }
    enhanceCode();
    enhanceTabs();
    reveal();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.Tamson = { highlight: highlight, openSearch: openSearch, ensureIndex: ensureIndex };
})();
