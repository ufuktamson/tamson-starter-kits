/*
 * Homepage terminal demonstration. It replays the interactive flow of create-tamson-app and the
 * NestJS starter's initializer using their real prompt text (src/main.ts, src/output.ts,
 * scripts/init-project.mjs, scripts/lib/onboarding.mjs). It is a recording, not a live CLI.
 */
(function () {
  'use strict';
  var pre = document.getElementById('demo-screen');
  if (!pre) return;
  var replayBtn = document.getElementById('demo-replay');

  function s(cls, text) { return '<span class="' + cls + '">' + text.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>'; }
  var Q = s('t-cyan', '?') + ' ';
  var OK = s('t-green', '✔') + ' ';

  var starterMenu = [
    s('t-bold', '? What do you want to create?'),
    s('t-dim', 'Up/down: move  Enter: choose'),
    '  Mobile app (React Native)',
    '  Web app (Next.js)',
    s('t-cyan', '❯ API (NestJS)'),
    '  Full stack (API, web app and mobile app)',
    s('t-dim', 'A REST API with interactive docs. Docker runs PostgreSQL locally.')
  ];
  var profileMenu = [
    s('t-bold', '? Which features do you want?'),
    s('t-dim', 'Up/down: move  Enter: choose'),
    s('t-cyan', '❯ Recommended'),
    '  Full',
    '  Minimal',
    '  Custom',
    s('t-dim', 'Start with a practical set of features for most projects. Review your choices before creating it.')
  ];
  var advancedMenu = [
    s('t-bold', '? Advanced settings'),
    s('t-dim', 'Up/down: move  Enter: choose'),
    s('t-cyan', '❯ Use development defaults'),
    '  Edit advanced settings',
    s('t-dim', 'Recommended.')
  ];

  /* Operations: ['line', html] | ['type', prefix, text] | ['menu', lines, answerHtml] | ['wait', ms] */
  var SCRIPT = [
    ['type', s('t-acc', '$') + ' ', 'npm create tamson-app@latest'],
    ['wait', 400],
    ['line', s('t-bold', 'Tamson Starter Kits')],
    ['line', 'Start with working code. Learn what powers it.'],
    ['line', ''],
    ['menu', starterMenu, OK + 'What do you want to create? ' + s('t-cyan', 'API (NestJS)')],
    ['type', Q + s('t-bold', 'Project folder name (created in the current directory)') + ' ' + s('t-dim', '(my-nestjs-app)') + ': ', 'acme-api'],
    ['line', 'API (NestJS)'],
    ['line', ''],
    ['line', s('t-cyan', '[1/3]') + ' Get the starter'],
    ['wait', 500],
    ['line', ''],
    ['line', s('t-cyan', '[2/3]') + ' Set up your project'],
    ['line', ''],
    ['line', s('t-bold', 'Set up your NestJS API')],
    ['line', s('t-dim', 'A few questions; press Enter to accept a suggestion. Everything can be changed later.')],
    ['type', Q + s('t-bold', 'Project name') + ': ', 'Acme Inventory API'],
    ['type', Q + s('t-bold', 'One-sentence description') + ': ', 'Inventory service for Acme warehouses.'],
    ['type', Q + s('t-bold', 'Who owns this code?') + ': ', 'Acme Ltd'],
    ['menu', profileMenu, OK + 'Which features do you want? ' + s('t-cyan', 'Recommended')],
    ['menu', advancedMenu, OK + 'Advanced settings ' + s('t-cyan', 'Use development defaults')],
    ['line', ''],
    ['line', s('t-bold', 'Review your project')],
    ['line', '  Name: Acme Inventory API'],
    ['line', '  Code owner (in the license): Acme Ltd'],
    ['line', '  Profile: recommended'],
    ['line', '  Features:'],
    ['line', '    - User accounts'],
    ['line', '    - Account sign-in'],
    ['line', '    - User and administrator permissions'],
    ['line', '    - Request tracing (OpenTelemetry)'],
    ['line', '  Services: PostgreSQL'],
    ['wait', 600],
    ['line', OK + 'Create the project with this plan? ' + s('t-cyan', 'Yes')],
    ['line', '  [1/3] Prepare project files'],
    ['wait', 700],
    ['line', '  [2/3] Install dependencies and verify the project'],
    ['wait', 1300],
    ['line', '  [3/3] Save the verified project'],
    ['wait', 500],
    ['line', ''],
    ['line', s('t-cyan', '[3/3]') + ' Save your project'],
    ['line', ''],
    ['line', s('t-green', '✔') + ' ' + s('t-bold', 'Acme Inventory API is ready (recommended profile).')],
    ['line', 'Created .env with generated local secrets (ignored by Git). API port: 4000.'],
    ['line', ''],
    ['line', 'Next steps'],
    ['line', '  cd acme-api'],
    ['line', '  nvm use                ' + s('t-dim', '# Node.js version from .nvmrc')],
    ['line', '  Start Docker with Compose v2 for PostgreSQL.'],
    ['line', '  npm run dev            ' + s('t-dim', '# http://127.0.0.1:4000/docs')],
    ['line', '  Try GET /health/ready and POST /v1/notes in the API docs.'],
    ['line', '  Register with POST /v1/users.'],
    ['line', '  POST /v1/auth/sessions returns an access token. Use Authorize to try GET /v1/users/me.'],
    ['line', '  /v1/admin/users requires an administrator. A regular account should receive 403.'],
    ['line', '  Trace export requires an OpenTelemetry collector and starts disabled.'],
    ['line', '  To stop the services after development, run docker compose stop.']
  ];

  var lines = [], timer = null, running = false, token = 0;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function render(cursor) {
    pre.innerHTML = lines.join('\n') + (cursor ? '<span class="t-cursor"></span>' : '');
    pre.scrollTop = pre.scrollHeight;
  }
  function finalState() {
    lines = [];
    SCRIPT.forEach(function (op) {
      if (op[0] === 'line') lines.push(op[1]);
      else if (op[0] === 'type') lines.push(op[1] + op[2]);
      else if (op[0] === 'menu') lines.push(op[2]);
    });
    render(false);
  }
  function sleep(ms, my) {
    return new Promise(function (resolve, reject) {
      timer = setTimeout(function () { my === token ? resolve() : reject(new Error('stale')); }, ms);
    });
  }
  function play() {
    token++;
    var my = token;
    clearTimeout(timer);
    lines = [];
    running = true;
    var i = 0;
    function next() {
      if (my !== token) return Promise.reject(new Error('stale'));
      if (i >= SCRIPT.length) { running = false; render(true); return Promise.resolve(); }
      var op = SCRIPT[i++];
      if (op[0] === 'wait') return sleep(op[1], my).then(next);
      if (op[0] === 'line') { lines.push(op[1]); render(true); return sleep(90, my).then(next); }
      if (op[0] === 'type') {
        lines.push(op[1]);
        var idx = lines.length - 1, c = 0;
        var typeChar = function () {
          if (c >= op[2].length) return sleep(260, my);
          lines[idx] = op[1] + op[2].slice(0, ++c);
          render(true);
          return sleep(28 + Math.random() * 40, my).then(typeChar);
        };
        return sleep(300, my).then(typeChar).then(next);
      }
      if (op[0] === 'menu') {
        var start = lines.length;
        op[1].forEach(function (l) { lines.push(l); });
        render(true);
        return sleep(1500, my).then(function () {
          lines.splice(start, op[1].length, op[2]);
          render(true);
          return sleep(200, my);
        }).then(next);
      }
      return next();
    }
    next().catch(function () { /* replaced by a newer run */ });
  }

  if (replayBtn) replayBtn.addEventListener('click', function () { reduce ? finalState() : play(); });

  if (reduce) { finalState(); return; }
  finalState();
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { io.disconnect(); play(); }
    }, { threshold: .35 });
    io.observe(pre);
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && running) { token++; clearTimeout(timer); finalState(); running = false; }
  });
})();
