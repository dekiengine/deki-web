/*
 * The developer page, /store/developer/. Asks the store's API who is signed
 * in and shows the step they are at: sign in, accept the terms, or send an
 * app and see what was sent.
 *
 * A submission is one app, one version, and a file for each system it runs
 * on. A Tactility .app says its own id, name, version and chip in its
 * manifest, so dropping one is most of the form; only the file names and
 * that manifest are read here, nothing in the file is run.
 *
 * The API takes it in three steps: describe every build at once (each one's
 * SHA-256, worked out here, and one Turnstile token), send the screenshots,
 * then send each build's bytes. If a step after the first fails, every build
 * of the submission is withdrawn so none holds the developer's room.
 *
 * What a device needs is the build's own word: the editor writes it, with
 * the app's id, version and system, in deki-app.json inside the file. Every
 * board of its system that has that and a large enough screen gets it,
 * boards the store adds later too, unless the developer leaves some out
 * ("Where to offer it", folded away). Once it is in the store, the
 * developer can mark a board it does not run on without a new upload; that
 * change is reviewed like one.
 *
 * Everything the API answers goes on the page as text (textContent), never
 * as HTML: names, summaries and review notes are the developer's or the
 * reviewer's own words.
 */
(function () {
  'use strict';

  const root = document.getElementById('dev');
  if (!root || !window.fetch || !window.crypto || !crypto.subtle) return;

  const API = root.dataset.api;
  const SITE_KEY = root.dataset.turnstile;
  const LANG = root.dataset.lang || 'en';
  const TEXT = JSON.parse(document.getElementById('dev-text').textContent);
  const DEVICES = JSON.parse(document.getElementById('dev-devices').textContent) || [];

  const LIVE = ['uploading', 'receiving', 'pending'];
  const MAX_SHOTS = 4;
  const MAX_SHOT_BYTES = 1024 * 1024;

  const form = document.getElementById('dev-form');
  const message = document.getElementById('dev-msg');
  const progress = document.getElementById('dev-progress');
  const submit = document.getElementById('dev-submit');
  const buildsBox = document.getElementById('dev-builds');
  const shotsBox = document.getElementById('dev-shots');

  let me = null;
  let uploads = [];
  let builds = [];
  let shots = [];
  let busy = false;
  let turnstileId = null;
  let turnstileToken = '';

  /* ------------------------------------------------------------- helpers */

  /** A text from the page's language, with {name} marks filled in. */
  function say(key, values) {
    let text = TEXT[key] || key;
    if (values) {
      text = text.replace(/\{(\w+)\}/g, function (all, name) {
        return Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : all;
      });
    }
    return text;
  }

  /** An element with text children only. */
  function el(tag, className, children) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    (children || []).forEach(function (child) {
      if (child === null || child === undefined) return;
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    });
    return node;
  }

  function button(className, text, onClick) {
    const node = el('button', className, [text]);
    node.type = 'button';
    if (onClick) node.addEventListener('click', onClick);
    return node;
  }

  /** A size as people read it: KiB under a MiB, else MiB. Zero stays "0 MiB". */
  function mib(bytes) {
    if (bytes > 0 && bytes < 1024 * 1024) {
      return Math.max(1, Math.round(bytes / 1024)).toLocaleString(LANG) + ' KiB';
    }
    return (bytes / (1024 * 1024)).toLocaleString(LANG, { maximumFractionDigits: 1 }) + ' MiB';
  }

  function words(text) {
    return (text || '').split(' ').filter(Boolean);
  }

  function show(view) {
    root.querySelectorAll('[data-view]').forEach(function (node) {
      const name = node.dataset.view;
      node.hidden = !(name === view || (name === 'who' && (view === 'terms' || view === 'upload')));
    });
  }

  function tell(text, isError) {
    message.textContent = text || '';
    message.hidden = !text;
    message.classList.toggle('is-error', Boolean(isError));
    if (text && isError) message.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  async function hex(buffer) {
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', buffer));
    return Array.from(digest, function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }

  /**
   * One call to the API. The session cookie goes along; a call that changes
   * something carries the header the API asks for. Answers with the status
   * and the JSON body, or status 0 when the API could not be reached.
   */
  async function call(method, path, body, headers) {
    const init = { method: method, credentials: 'include', headers: Object.assign({}, headers) };
    if (method !== 'GET') init.headers['X-Deki-Store'] = '1';
    if (body !== undefined) {
      if (body instanceof Blob) {
        init.body = body;
      } else {
        init.headers['Content-Type'] = 'application/json';
        init.body = JSON.stringify(body);
      }
    }
    let response;
    try {
      response = await fetch(API + path, init);
    } catch (error) {
      return { status: 0, data: {} };
    }
    const data = await response.json().catch(function () { return {}; });
    return { status: response.status, data: data || {} };
  }

  /** What to tell the developer about a failed call. A build's own problem names its system. */
  function problem(result) {
    const code = result.data.error;
    if (result.status === 0) return say('dev_err_offline');
    if (result.status === 401) return say('dev_err_signed_out');
    // The zone's rate limit answers before the API does, with no JSON.
    if (result.status === 429 && !code) return say('dev_err_rate');
    const known = {
      turnstile_failed: 'dev_err_turnstile',
      app_id_taken: 'dev_err_app_id_taken',
      version_already_uploaded: 'dev_err_version_uploaded',
      too_many_uploads_today: 'dev_err_today',
      too_many_waiting_uploads: 'dev_err_waiting',
      store_full: 'dev_err_store_full',
      store_busy_today: 'dev_err_store_busy',
      too_many_apps: 'dev_err_too_many_apps',
      upload_failed: 'dev_err_upload',
      not_a_png: 'dev_err_upload',
      wrong_size_or_type: 'dev_err_upload',
      nothing_changed: 'dev_err_nothing_changed',
      too_many_changes_today: 'dev_err_changes_today',
    };
    let text;
    if (code === 'bad_field') {
      const labels = {
        appId: 'dev_app_id', name: 'dev_name', summary: 'dev_summary', category: 'dev_kind', target: 'dev_target',
        version: 'dev_version', versionCode: 'dev_version_code', testedOn: 'dev_where', notOn: 'dev_where',
        needs: 'dev_needs', minScreen: 'dev_min_screen', screenshots: 'dev_shots',
      };
      text = say('dev_err_field', { field: say(labels[result.data.field] || result.data.field) });
    } else if (code === 'version_not_newer') {
      text = say('dev_err_version_not_newer', { newest: result.data.newest });
    } else {
      text = known[code] ? say(known[code]) : say('dev_err_other', { code: code || result.status });
    }
    const build = typeof result.data.file === 'number' ? builds[result.data.file] : null;
    if (build) {
      build.card.classList.add('is-bad');
      return targetName(build.target) + ': ' + text;
    }
    return text;
  }

  /* ---------------------------------------------------------- the steps */

  async function start() {
    // Back from GitHub with a reason it did not work.
    const params = new URLSearchParams(location.search);
    const error = params.get('error');
    if (error) {
      const reasons = { login_failed: 'dev_err_login_failed', account_too_new: 'dev_err_account_too_new', blocked: 'dev_err_blocked' };
      tell(say(reasons[error] || 'dev_err_login_failed'), true);
      history.replaceState(null, '', location.pathname);
    }
    await refresh();
  }

  async function refresh() {
    const result = await call('GET', '/v1/me');
    if (result.status === 401) {
      me = null;
      show('signin');
      return;
    }
    if (result.status !== 200) {
      show('none');
      tell(problem(result), true);
      return;
    }
    me = result.data;
    document.getElementById('dev-login').textContent = me.login;
    if (!me.termsAccepted) {
      show('terms');
      return;
    }
    show('upload');
    loadTurnstile();
    await listUploads();
    builds.forEach(drawBuild);
    updateForm();
  }

  document.getElementById('dev-terms-ok').addEventListener('change', function (event) {
    document.getElementById('dev-terms-accept').disabled = !event.target.checked;
  });

  document.getElementById('dev-terms-accept').addEventListener('click', async function (event) {
    event.target.disabled = true;
    const result = await call('POST', '/v1/terms', { version: me.termsVersion });
    if (result.status !== 200) {
      tell(problem(result), true);
      event.target.disabled = false;
      return;
    }
    tell('');
    await refresh();
  });

  document.getElementById('dev-signout').addEventListener('click', async function () {
    await call('POST', '/v1/logout', {});
    tell('');
    me = null;
    show('signin');
  });

  /* ------------------------------------------------- systems and devices */

  /** A system's name as people know it: the system its devices run, or the one device it is for. */
  function targetName(target) {
    const devices = DEVICES.filter(function (device) { return device.target === target; });
    const system = devices.find(function (device) { return device.system; });
    if (system) return system.system;
    if (devices.length === 1) return devices[0].name;
    return target;
  }

  function devicesOf(target) {
    return DEVICES.filter(function (device) { return device.target === target; });
  }

  /**
   * The families of a system's boards, each once: the boards that are the
   * same machine for an app. Tested and "does not run" are said of a family,
   * so a developer marks one T-Deck and every T-Deck model counts.
   */
  function familiesOf(target) {
    const families = [];
    devicesOf(target).forEach(function (device) {
      if (!families.some(function (family) { return family.id === device.family; })) {
        families.push({ id: device.family, name: device.familyName });
      }
    });
    return families;
  }

  /** A switch that looks like a pill: a checkbox and its words. */
  function chip(value, label, checked, onChange) {
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = value;
    input.checked = checked;
    input.addEventListener('change', onChange);
    return el('label', 'dev-chip', [input, el('span', '', [label])]);
  }

  /* ------------------------------------------------------- the app list */

  /** The newest upload of each app the developer has sent. */
  function apps() {
    const newest = {};
    uploads.forEach(function (upload) {
      const have = newest[upload.appId];
      if (!have || upload.versionCode > have.versionCode) newest[upload.appId] = upload;
    });
    return newest;
  }

  /** Fills what the store shows from an app's newest upload, where it is still empty. */
  function fillFromApp(appId) {
    const upload = apps()[appId];
    if (!upload) return;
    if (!form.elements.name.value) form.elements.name.value = upload.name;
    if (!form.elements.summary.value) form.elements.summary.value = upload.summary || '';
    form.elements.category.value = upload.category;
  }

  /** Starts a new version of an app: its details filled in, its files still to add. */
  function newVersion(appId) {
    if (busy) return;
    const highest = uploads.filter(function (u) { return u.appId === appId; })
      .reduce(function (most, u) { return Math.max(most, u.versionCode); }, 0);
    form.elements.name.value = '';
    form.elements.summary.value = '';
    fillFromApp(appId);
    form.elements.appId.value = appId;
    form.elements.version.value = '';
    form.elements.versionCode.value = highest + 1;
    form.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  /** A file starts from where the app's newest upload for its system was offered. */
  function carryOver(build) {
    const appId = form.elements.appId.value.trim();
    const before = uploads.filter(function (u) { return u.appId === appId && u.target === build.target; })
      .sort(function (a, b) { return b.versionCode - a.versionCode; })[0];
    if (!before || build.touched) return;
    build.place = placeOf(before);
  }

  /* ------------------------------------------------- where a file goes */

  /**
   * Where a file is offered, as the page holds it: everywhere it fits but
   * the families in `left`, and the families it was tested on. A family is
   * the boards that are one machine for an app. What a board must have is
   * the build's own word; this is only what the developer adds.
   */
  function placeOf(lists) {
    return { left: words(lists.notOn), tested: words(lists.testedOn) };
  }

  /** The lists the API takes for a place. */
  function listsOf(place) {
    return { testedOn: place.tested.join(' '), notOn: place.left.join(' ') };
  }

  function familyNames(target, ids) {
    return familiesOf(target).filter(function (family) { return ids.indexOf(family.id) >= 0; })
      .map(function (family) { return family.name; }).join(', ');
  }

  /** A place in a few words: "everywhere it fits, except ..., tested on ...". */
  function placeText(place, target) {
    const left = familyNames(target, place.left);
    let text = left ? say('dev_where_except', { names: left }) : say('dev_where_all');
    const tested = familyNames(target, place.tested);
    if (tested) text += ' · ' + say('dev_tested_on', { names: tested });
    return text;
  }

  /**
   * The fields of a place: the families to leave out, and the ones it was
   * tested on. A family is never both: ticking it in one list takes it out
   * of the other. `place` is changed in place, and `changed` is told.
   */
  function placeFields(place, target, changed) {
    const box = el('div', 'dev-place');
    const families = familiesOf(target);
    if (!families.length) {
      box.appendChild(el('p', 'dev-help', [say('dev_no_devices')]));
      return box;
    }
    const left = el('div', 'dev-chips');
    const tested = el('div', 'dev-chips');
    box.appendChild(el('div', 'dev-field', [
      el('span', 'dev-label', [say('dev_leave_out')]), left, el('p', 'dev-help', [say('dev_everywhere_help')]),
    ]));
    box.appendChild(el('div', 'dev-field', [el('span', 'dev-label', [say('dev_tested')]), tested]));

    function toggle(list, other, id, on) {
      place[list] = place[list].filter(function (f) { return f !== id; });
      if (on) {
        place[list].push(id);
        place[other] = place[other].filter(function (f) { return f !== id; });
      }
      draw();
      changed();
    }
    function draw() {
      left.textContent = '';
      tested.textContent = '';
      families.forEach(function (family) {
        left.appendChild(chip(family.id, family.name, place.left.indexOf(family.id) >= 0, function (event) {
          toggle('left', 'tested', family.id, event.target.checked);
        }));
        tested.appendChild(chip(family.id, family.name, place.tested.indexOf(family.id) >= 0, function (event) {
          toggle('tested', 'left', family.id, event.target.checked);
        }));
      });
    }
    draw();
    return box;
  }

  /* ---------------------------------------------------------- the files */

  /**
   * The names in a tar file and where each file's bytes are. Only the
   * headers are read: a Tactility .app is a plain tar.
   */
  function readTar(bytes) {
    const entries = {};
    const text = function (from, to) {
      let out = '';
      for (let i = from; i < to && bytes[i]; i++) out += String.fromCharCode(bytes[i]);
      return out;
    };
    let at = 0;
    for (let n = 0; n < 4096 && at + 512 <= bytes.length && bytes[at] !== 0; n++) {
      let name = text(at, at + 100);
      if (text(at + 257, at + 262) === 'ustar') {
        const prefix = text(at + 345, at + 500);
        if (prefix) name = prefix + '/' + name;
      }
      const sizeText = text(at + 124, at + 136).trim() || '0';
      if (!/^[0-7]{1,11}$/.test(sizeText)) break;
      const size = parseInt(sizeText, 8);
      const type = bytes[at + 156];
      name = name.replace(/^(\.\/|\/)+/, '');
      // A plain file ('0', or NUL from old tars).
      if ((type === 48 || type === 0) && at + 512 + size <= bytes.length) {
        entries[name] = bytes.subarray(at + 512, at + 512 + size);
      }
      at += 512 + Math.ceil(size / 512) * 512;
    }
    return entries;
  }

  // The most a deki-app.json may be.
  const DESCRIPTION_BYTES = 16384;

  /**
   * Deflated `data` inflated, or null when it is broken or comes to more
   * than `limit` bytes: reading stops there, so a small file that inflates
   * to a great deal never takes the memory.
   */
  async function inflateAtMost(data, limit) {
    const reader = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
    const parts = [];
    let length = 0;
    try {
      for (;;) {
        const step = await reader.read();
        if (step.done) break;
        length += step.value.length;
        if (length > limit) {
          reader.cancel().catch(function () {});
          return null;
        }
        parts.push(step.value);
      }
    } catch (error) {
      return null;
    }
    const out = new Uint8Array(length);
    let at = 0;
    parts.forEach(function (part) {
      out.set(part, at);
      at += part.length;
    });
    return out;
  }

  /**
   * One file from a zip, by name, or null. Read through the zip's own list
   * at its end; a file stored as it is or deflated, nothing else.
   */
  async function readZipFile(bytes, wanted) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let end = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 22 - 65535); i--) {
      if (view.getUint32(i, true) === 0x06054b50) {
        end = i;
        break;
      }
    }
    if (end < 0) return null;
    const count = view.getUint16(end + 10, true);
    let at = view.getUint32(end + 16, true);
    for (let n = 0; n < count && at + 46 <= bytes.length; n++) {
      if (view.getUint32(at, true) !== 0x02014b50) return null;
      const method = view.getUint16(at + 10, true);
      const packed = view.getUint32(at + 20, true);
      const nameLength = view.getUint16(at + 28, true);
      const extra = view.getUint16(at + 30, true);
      const comment = view.getUint16(at + 32, true);
      const local = view.getUint32(at + 42, true);
      const name = new TextDecoder().decode(bytes.subarray(at + 46, at + 46 + nameLength));
      if (name === wanted && packed <= 65536 && local + 30 <= bytes.length) {
        const start = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
        const data = bytes.subarray(start, start + packed);
        if (method === 0) return data;
        if (method !== 8 || typeof DecompressionStream !== 'function') return null;
        return inflateAtMost(data, DESCRIPTION_BYTES);
      }
      at += 46 + nameLength + extra + comment;
    }
    return null;
  }

  /**
   * What the editor wrote about a build in deki-app.json: its app, version,
   * system, and what a device needs for it. Null when the file has none, or
   * one that is not what the editor writes. It only fills the form: the API
   * and the review check what is sent.
   */
  function readDescription(data) {
    if (!data || data.length > DESCRIPTION_BYTES) return null;
    let value;
    try {
      value = JSON.parse(new TextDecoder().decode(data));
    } catch (error) {
      return null;
    }
    const isText = function (text, pattern) { return typeof text === 'string' && pattern.test(text); };
    if (!value || typeof value !== 'object' || !isText(value.id, /^[a-z0-9][a-z0-9._-]{0,63}$/) ||
        !isText(value.target, /^[a-z0-9][a-z0-9-]{0,63}$/) || !isText(value.version, /^[0-9A-Za-z][0-9A-Za-z.+-]{0,31}$/) ||
        !Number.isSafeInteger(value.versionCode) || value.versionCode < 1) {
      return null;
    }
    const needs = value.needs === undefined ? [] : value.needs;
    if (!Array.isArray(needs) || needs.length > 16 ||
        !needs.every(function (n) { return isText(n, /^[a-z0-9-]{1,32}$/); })) {
      return null;
    }
    return {
      appId: value.id,
      name: typeof value.name === 'string' ? value.name.slice(0, 60) : '',
      version: value.version,
      versionCode: String(value.versionCode),
      target: value.target,
      needs: needs,
      minScreen: isText(value.minScreen, /^[1-9][0-9]{0,3}x[1-9][0-9]{0,3}$/) ? value.minScreen : '',
    };
  }

  /**
   * What a file says about itself. The editor's deki-app.json says it all,
   * in a Tactility .app or a handheld's .zip; a Tactility .app without one
   * still says its id, version and chip in its manifest.
   */
  async function inspect(bytes) {
    try {
      return await inspectFile(bytes);
    } catch (error) {
      return { kind: 'unknown' };
    }
  }

  async function inspectFile(bytes) {
    if (bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04) {
      const described = readDescription(await readZipFile(bytes, 'deki-app.json'));
      return described ? Object.assign({ kind: 'zip', described: true }, described) : { kind: 'zip' };
    }
    let entries;
    try {
      entries = readTar(bytes);
    } catch (error) {
      return { kind: 'unknown' };
    }
    const manifest = entries['manifest.properties'];
    if (!manifest || manifest.length > 16384) return { kind: 'unknown' };
    const values = {};
    new TextDecoder().decode(manifest).split(/\r?\n/).forEach(function (line) {
      const at = line.indexOf('=');
      if (at > 0) values[line.slice(0, at).trim()] = line.slice(at + 1).trim();
    });
    const platform = (values['target.platforms'] || '').split(',')[0].trim();
    const info = {
      kind: 'tactility',
      platform: platform,
      target: platform ? 'tactility-' + platform : '',
      appId: values.id || values['app.0.id'] || '',
      name: values['app.0.name'] || '',
      version: values['version.name'] || '',
      versionCode: values['version.code'] || '',
      needs: [],
      minScreen: '',
      described: false,
    };
    const described = readDescription(entries['assets/deki-app.json'] || entries['deki-app.json']);
    return described ? Object.assign(info, described, { described: true }) : info;
  }

  /** True when a file says its app id and version itself. */
  function saysWhatItIs(build) {
    const info = build.info;
    return Boolean(info && (info.kind === 'tactility' || info.described) && info.appId && info.version &&
      info.versionCode && info.target);
  }

  /** The id and version fields show only when a file cannot say them. */
  function updateForm() {
    document.getElementById('dev-ids').hidden = !builds.length || builds.every(saysWhatItIs);
    const drop = document.getElementById('dev-drop');
    drop.classList.toggle('dev-drop-small', builds.length > 0);
    document.getElementById('dev-drop-title').textContent = say(builds.length ? 'dev_drop_more' : 'dev_drop');
    summary();
  }

  async function addBuilds(files) {
    for (const file of Array.from(files)) {
      const build = { file: file, target: '', info: null, touched: false, place: { left: [], tested: [] } };
      build.card = el('div', 'dev-build');
      buildsBox.appendChild(build.card);
      builds.push(build);
      drawBuild(build);
      if (file.size > me.limits.fileBytes) {
        build.info = { kind: 'big' };
        drawBuild(build);
        continue;
      }
      build.bytes = await file.arrayBuffer();
      build.info = await inspect(new Uint8Array(build.bytes));
      const info = build.info;
      if (saysWhatItIs(build)) {
        if (me.targets.indexOf(info.target) >= 0) build.target = info.target;
        // The file says what it is: that is what is sent.
        form.elements.appId.value = info.appId;
        form.elements.version.value = info.version;
        form.elements.versionCode.value = info.versionCode;
        if (!form.elements.name.value && info.name) form.elements.name.value = info.name;
        fillFromApp(info.appId);
      } else if (info.kind === 'zip') {
        // A handheld's zip that says nothing: the one system that is not
        // Tactility, if there is one.
        const others = me.targets.filter(function (t) { return t.indexOf('tactility-') !== 0; });
        if (others.length === 1) build.target = others[0];
      }
      carryOver(build);
      drawBuild(build);
      updateForm();
    }
    updateForm();
  }

  function removeBuild(build) {
    builds = builds.filter(function (b) { return b !== build; });
    build.card.remove();
    updateForm();
  }

  /** What a build says a device needs, in words, or what it does not say. */
  function needsText(build) {
    const info = build.info;
    if (!info || !info.described) return info && info.kind === 'tactility' ? say('dev_says_nothing') : '';
    const parts = info.needs.map(function (name) { return TEXT['need_' + name] || name; });
    if (info.minScreen) parts.push(say('dev_screen_or_larger', { size: info.minScreen.replace('x', ' × ') }));
    return parts.length ? say('dev_build_needs', { needs: parts.join(', ') }) : say('dev_needs_nothing');
  }

  /**
   * One file: its system, what it is and its size on one line, what it needs
   * under it as the build says, and where to offer it folded away.
   */
  function drawBuild(build) {
    const card = build.card;
    const wasOpen = Boolean(card.querySelector('details[open]'));
    card.textContent = '';
    card.classList.remove('is-bad');
    const info = build.info;

    let system;
    if (saysWhatItIs(build) || (info && info.kind === 'big')) {
      system = el('span', 'dev-build-system', [build.target ? targetName(build.target) : '?']);
    } else {
      system = document.createElement('select');
      system.className = 'dev-build-pick';
      system.setAttribute('aria-label', say('dev_target'));
      const pick = el('option', '', [say('dev_pick_system')]);
      pick.value = '';
      system.appendChild(pick);
      me.targets.forEach(function (target) {
        const option = el('option', '', [targetName(target)]);
        option.value = target;
        system.appendChild(option);
      });
      system.value = build.target;
      system.addEventListener('change', function () {
        build.target = system.value;
        build.place = { left: [], tested: [] };
        carryOver(build);
        drawBuild(build);
        summary();
      });
    }
    const what = saysWhatItIs(build) ? (info.name || info.appId) + ' ' + info.version : build.file.name;
    const remove = button('dev-x', '×', function () { removeBuild(build); });
    remove.setAttribute('aria-label', say('dev_remove'));
    build.bar = el('span', 'dev-build-bar');
    card.appendChild(el('div', 'dev-build-line', [
      system,
      el('span', 'dev-build-what', [what]),
      el('span', 'dev-build-size', [mib(build.file.size)]),
      remove,
    ]));
    card.appendChild(el('span', 'dev-build-track', [build.bar]));

    if (info && info.kind === 'big') {
      card.classList.add('is-bad');
      card.appendChild(el('p', 'dev-build-note is-bad', [say('dev_err_big_file')]));
      return;
    }
    if (saysWhatItIs(build) && me.targets.indexOf(info.target) < 0) {
      card.classList.add('is-bad');
      card.appendChild(el('p', 'dev-build-note is-bad', [
        say('dev_err_unknown_system', { file: build.file.name, platform: info.platform || info.target || '?' }),
      ]));
      return;
    }
    const needs = needsText(build);
    if (needs) card.appendChild(el('p', 'dev-build-note', [needs]));
    if (!build.target) return;

    const more = document.createElement('details');
    more.className = 'dev-more';
    more.open = wasOpen;
    const label = el('span', 'dev-more-asks');
    const show = function () {
      build.touched = true;
      label.textContent = ': ' + placeText(build.place, build.target);
    };
    label.textContent = ': ' + placeText(build.place, build.target);
    more.appendChild(el('summary', '', [say('dev_where'), label]));
    more.appendChild(placeFields(build.place, build.target, show));
    card.appendChild(more);
  }

  /** Drop zones: a file dropped on one is added as if chosen. */
  function dropZone(zone, input, add) {
    input.addEventListener('change', function () {
      add(input.files);
      input.value = '';
    });
    ['dragenter', 'dragover'].forEach(function (type) {
      zone.addEventListener(type, function (event) {
        event.preventDefault();
        zone.classList.add('is-over');
      });
    });
    ['dragleave', 'drop'].forEach(function (type) {
      zone.addEventListener(type, function () { zone.classList.remove('is-over'); });
    });
    zone.addEventListener('drop', function (event) {
      event.preventDefault();
      if (event.dataTransfer && event.dataTransfer.files.length) add(event.dataTransfer.files);
    });
  }

  dropZone(document.getElementById('dev-drop'), document.getElementById('dev-file-input'), function (files) {
    if (busy) return;
    tell('');
    addBuilds(files);
  });

  /* ------------------------------------------------------- screenshots */

  async function addShots(files) {
    tell('');
    for (const file of Array.from(files)) {
      if (shots.length >= MAX_SHOTS) {
        tell(say('dev_err_shots_count'), true);
        break;
      }
      if (file.size > MAX_SHOT_BYTES) {
        tell(say('dev_err_shot_big', { name: file.name }), true);
        continue;
      }
      const bytes = await file.arrayBuffer();
      const head = new Uint8Array(bytes, 0, Math.min(8, bytes.byteLength));
      const png = [137, 80, 78, 71, 13, 10, 26, 10];
      if (head.length < 8 || png.some(function (byte, i) { return head[i] !== byte; })) {
        tell(say('dev_err_shot_png', { name: file.name }), true);
        continue;
      }
      shots.push({ file: file, bytes: bytes, url: URL.createObjectURL(file) });
    }
    drawShots();
    summary();
  }

  function drawShots() {
    shotsBox.textContent = '';
    shots.forEach(function (shot) {
      const img = document.createElement('img');
      img.alt = '';
      img.src = shot.url;
      const remove = button('dev-x', '×', function () {
        URL.revokeObjectURL(shot.url);
        shots = shots.filter(function (s) { return s !== shot; });
        drawShots();
        summary();
      });
      remove.setAttribute('aria-label', say('dev_remove'));
      shotsBox.appendChild(el('figure', 'dev-shot', [img, remove]));
    });
    document.getElementById('dev-shots-drop').hidden = shots.length >= MAX_SHOTS;
  }

  dropZone(document.getElementById('dev-shots-drop'), document.getElementById('dev-shots-input'), function (files) {
    if (!busy) addShots(files);
  });

  function summary() {
    progress.textContent = builds.length || shots.length
      ? say('dev_send_summary', { builds: builds.length, shots: shots.length })
      : '';
  }

  /* ---------------------------------------------------------- Turnstile */

  function loadTurnstile() {
    if (turnstileId !== null || document.getElementById('dev-turnstile-script')) return;
    const script = document.createElement('script');
    script.id = 'dev-turnstile-script';
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.addEventListener('load', function () {
      turnstileId = window.turnstile.render('#dev-turnstile', {
        sitekey: SITE_KEY,
        callback: function (token) { turnstileToken = token; },
        'expired-callback': function () { turnstileToken = ''; },
        'error-callback': function () { turnstileToken = ''; },
      });
    });
    document.head.appendChild(script);
  }

  /** A token is good for one submission; the widget makes a new one. */
  function resetTurnstile() {
    turnstileToken = '';
    if (turnstileId !== null && window.turnstile) window.turnstile.reset(turnstileId);
  }

  /* --------------------------------------------------------- sending */

  /** What stops the submission before anything is sent, or null. */
  function check() {
    if (!builds.length) return say('dev_err_no_builds');
    const appId = form.elements.appId.value.trim();
    const code = form.elements.versionCode.value.trim();
    const seen = {};
    for (const build of builds) {
      const info = build.info;
      if (!info) return say('dev_hashing');
      if (info.kind === 'big') return build.file.name + ': ' + say('dev_err_big_file');
      if (info.kind === 'tactility' && me.targets.indexOf(info.target) < 0) {
        return say('dev_err_unknown_system', { file: build.file.name, platform: info.platform || '?' });
      }
      if (!build.target) return say('dev_err_pick_system', { file: build.file.name });
      if (seen[build.target]) return say('dev_err_same_system', { system: targetName(build.target) });
      seen[build.target] = true;
      // The file and the form must be the same app and version, or the
      // review would turn it down.
      if (info.kind === 'tactility' && info.appId && appId && info.appId !== appId) {
        return say('dev_err_file_app', { file: build.file.name, fileId: info.appId, formId: appId });
      }
      if (info.kind === 'tactility' && info.versionCode && code && info.versionCode !== code) {
        return say('dev_err_file_code', { file: build.file.name, fileCode: info.versionCode, formCode: code });
      }
    }
    return null;
  }

  /** Sends one build's bytes, moving its card's bar; fetch cannot report an upload's progress. */
  function sendBuild(id, build) {
    return new Promise(function (resolve) {
      const request = new XMLHttpRequest();
      request.open('PUT', API + '/v1/uploads/' + id + '/file');
      request.withCredentials = true;
      request.setRequestHeader('Content-Type', 'application/octet-stream');
      request.setRequestHeader('X-Deki-Store', '1');
      request.upload.addEventListener('progress', function (event) {
        if (!event.lengthComputable) return;
        const percent = Math.floor((event.loaded / event.total) * 100);
        build.bar.style.width = percent + '%';
        progress.textContent = say('dev_sending_build', { system: targetName(build.target), percent: percent });
      });
      request.addEventListener('load', function () {
        let data = {};
        try { data = JSON.parse(request.responseText) || {}; } catch (error) { data = {}; }
        resolve({ status: request.status, data: data });
      });
      request.addEventListener('error', function () { resolve({ status: 0, data: {} }); });
      request.send(build.file);
    });
  }

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (busy) return;
    const stop = check();
    if (stop) {
      tell(stop, true);
      return;
    }
    if (!form.reportValidity()) return;
    if (!turnstileToken) {
      tell(say('dev_turnstile_wait'), true);
      return;
    }

    busy = true;
    submit.disabled = true;
    form.classList.add('is-busy');
    tell('');
    let made = [];
    try {
      progress.textContent = say('dev_hashing');
      const files = [];
      for (const build of builds) {
        files.push({
          target: build.target,
          // What a device needs is the build's word, not the form's.
          needs: build.info.described ? build.info.needs.join(' ') : '',
          minScreen: build.info.described ? build.info.minScreen : '',
          sizeBytes: build.file.size,
          sha256: await hex(build.bytes),
          testedOn: listsOf(build.place).testedOn,
          notOn: listsOf(build.place).notOn,
        });
      }
      const pictures = [];
      for (const shot of shots) {
        pictures.push({ sizeBytes: shot.file.size, sha256: await hex(shot.bytes) });
      }

      progress.textContent = say('dev_describing');
      const described = await call('POST', '/v1/uploads', {
        appId: form.elements.appId.value.trim(),
        name: form.elements.name.value.trim(),
        summary: form.elements.summary.value.trim(),
        category: form.elements.category.value,
        version: form.elements.version.value.trim(),
        versionCode: Number(form.elements.versionCode.value),
        screenshots: pictures,
        files: files,
        turnstileToken: turnstileToken,
      });
      resetTurnstile();
      if (described.status !== 201) throw new Error(problem(described));
      made = described.data.uploads;

      for (let n = 1; n <= shots.length; n++) {
        progress.textContent = say('dev_sending_shot', { n: n, total: shots.length });
        const sent = await call('PUT', '/v1/uploads/' + made[0].id + '/screenshots/' + n, shots[n - 1].file, { 'Content-Type': 'image/png' });
        if (sent.status !== 200) throw new Error(problem(sent));
      }
      for (let i = 0; i < made.length; i++) {
        const sent = await sendBuild(made[i].id, builds[i]);
        if (sent.status !== 200) {
          builds[i].card.classList.add('is-bad');
          throw new Error(targetName(builds[i].target) + ': ' + problem(sent));
        }
      }

      made = [];
      form.reset();
      builds.forEach(function (build) { build.card.remove(); });
      builds = [];
      shots.forEach(function (shot) { URL.revokeObjectURL(shot.url); });
      shots = [];
      drawShots();
      updateForm();
      tell(say('dev_sent'));
      await refresh();
    } catch (error) {
      tell(error.message, true);
      builds.forEach(function (build) { if (build.bar) build.bar.style.width = '0'; });
      // A described submission that did not finish would hold room for an hour.
      for (const upload of made) await call('DELETE', '/v1/uploads/' + upload.id);
      resetTurnstile();
      summary();
    } finally {
      busy = false;
      submit.disabled = false;
      form.classList.remove('is-busy');
    }
  });

  /* ------------------------------------------------------- the uploads */

  async function listUploads() {
    const result = await call('GET', '/v1/uploads');
    if (result.status !== 200) {
      tell(problem(result), true);
      return;
    }
    uploads = result.data.uploads || [];
    const list = document.getElementById('dev-uploads');
    list.textContent = '';
    document.getElementById('dev-none').hidden = uploads.length > 0;
    // The builds sent together are one entry, newest first as the API lists them.
    const groups = [];
    const byKey = {};
    uploads.forEach(function (upload) {
      const key = upload.submission || upload.id;
      if (!byKey[key]) {
        byKey[key] = [];
        groups.push(byKey[key]);
      }
      byKey[key].push(upload);
    });
    groups.forEach(function (group) { list.appendChild(entry(group)); });
  }

  function inStore(upload) {
    return upload.status === 'approved' && upload.publishedAt;
  }

  function statusKey(upload) {
    return inStore(upload) ? 'published' : upload.status;
  }

  /** One submission: the app and version, then a line for each build. */
  function entry(group) {
    const first = group[0];
    const date = new Date(first.createdAt * 1000).toLocaleDateString(LANG, { year: 'numeric', month: 'short', day: 'numeric' });
    const item = el('li', 'dev-upload', [
      el('div', 'dev-upload-head', [
        el('span', 'dev-upload-name', [first.name]),
        el('span', 'dev-upload-version', [first.version + ' · ' + first.versionCode]),
      ]),
      el('div', 'dev-upload-meta', [first.appId + ' · ' + say('dev_sent_on', { date: date })]),
    ]);
    const lines = el('ul', 'dev-upload-builds');
    group.slice().sort(function (x, y) { return targetName(x.target).localeCompare(targetName(y.target), LANG); })
      .forEach(function (upload) { lines.appendChild(buildLine(upload)); });
    item.appendChild(lines);

    const actions = el('div', 'dev-upload-actions');
    const live = group.filter(function (upload) { return LIVE.indexOf(upload.status) >= 0; });
    if (live.length) actions.appendChild(withdrawButton(live));
    actions.appendChild(button('dev-link', say('dev_new_version'), function () { newVersion(first.appId); }));
    item.appendChild(actions);
    return item;
  }

  /** One build of a submission: its system, status, size, review note and devices. */
  function buildLine(upload) {
    const key = statusKey(upload);
    const line = el('li', 'dev-upload-build', [
      el('div', 'dev-upload-build-head', [
        el('span', 'dev-upload-system', [targetName(upload.target)]),
        el('span', 'dev-upload-size', [mib(upload.sizeBytes)]),
        el('span', 'dev-status is-' + key, [say('dev_status_' + key)]),
      ]),
    ]);
    if (upload.note) {
      line.appendChild(el('p', 'dev-upload-note', [el('b', '', [say('dev_note') + ': ']), upload.note]));
    }
    if (inStore(upload)) {
      deviceLines(upload, line);
      const change = button('dev-link', say('dev_change_devices'));
      change.addEventListener('click', function () { changeDevices(upload, line, change); });
      line.appendChild(el('div', 'dev-upload-actions', [change]));
    }
    return line;
  }

  /** Two presses: the first asks, the second withdraws every build still waiting. */
  function withdrawButton(live) {
    const node = button('dev-link is-danger', say('dev_withdraw'));
    let armed = false;
    let timer = null;
    node.addEventListener('click', async function () {
      if (!armed) {
        armed = true;
        node.textContent = say('dev_withdraw_sure');
        timer = setTimeout(function () {
          armed = false;
          node.textContent = say('dev_withdraw');
        }, 4000);
        return;
      }
      clearTimeout(timer);
      node.disabled = true;
      for (const upload of live) {
        const result = await call('DELETE', '/v1/uploads/' + upload.id);
        if (result.status !== 200) {
          tell(problem(result), true);
          node.disabled = false;
          return;
        }
      }
      tell(say('dev_withdrawn'));
      await refresh();
    });
    return node;
  }

  /* ---------------------------------------- devices of a build in the store */

  /** Under a build in the store: how the last change to its devices went. */
  function deviceLines(upload, line) {
    const change = upload.deviceChange;
    if (change && change.status === 'pending') {
      const back = button('dev-link', say('dev_change_withdraw'));
      back.addEventListener('click', async function () {
        back.disabled = true;
        const result = await call('DELETE', '/v1/uploads/' + upload.id + '/devices');
        if (result.status !== 200) {
          tell(problem(result), true);
          back.disabled = false;
          return;
        }
        tell(say('dev_change_withdrawn'));
        await refresh();
      });
      line.appendChild(el('p', 'dev-upload-meta', [say('dev_change_pending') + ' ', back]));
    } else if (change && change.status === 'rejected') {
      line.appendChild(el('p', 'dev-upload-note', [el('b', '', [say('dev_change_rejected') + ' ']), change.note || '']));
    }
  }

  /** Opens the devices of a build in the store, to change them without a new upload. */
  function changeDevices(upload, line, opener) {
    opener.hidden = true;
    // A change still waiting is what the developer last asked for.
    const waiting = upload.deviceChange && upload.deviceChange.status === 'pending' ? upload.deviceChange : null;
    const place = placeOf(waiting || upload);
    const send = el('button', 'btn-primary', [say('dev_send_devices')]);
    send.type = 'button';
    const panel = el('div', 'dev-change', [placeFields(place, upload.target, function () {})]);
    const cancel = button('dev-link', say('dev_cancel'), function () {
      panel.remove();
      opener.hidden = false;
    });
    panel.appendChild(el('div', 'dev-send', [send, cancel]));
    send.addEventListener('click', async function () {
      send.disabled = true;
      const result = await call('POST', '/v1/uploads/' + upload.id + '/devices', listsOf(place));
      if (result.status !== 201) {
        tell(problem(result), true);
        send.disabled = false;
        return;
      }
      tell(say('dev_devices_sent'));
      await refresh();
    });
    line.appendChild(panel);
  }

  start();
})();
