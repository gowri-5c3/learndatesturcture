/* ============================================================
 * ui/simulators.js — Interactive simulators for every structure
 * and algorithm. Each returns a root element + reset fn, and
 * wires real operations to the VisualizationEngine + AnimationEngine.
 * ============================================================ */

import { VisualizationEngine, COLORS } from '../visualizationEngine.js';
import { createAnimationEngine } from '../animationEngine.js';
import * as DS from '../dataStructures/index.js';
import * as AL from '../algorithms/index.js';

export function buildSimulator(ctx) {
  const builders = {
    array, array2d, arraymd, stack, queue, priorityqueue, deque, linkedlist,
    binarytree, bst, avl, heap, btree, bplustree, graph, sorting, searching, graphalgo,
  };
  return (builders[ctx.topic.simulator] || array)(ctx);
}

/* ---------- shared helpers ---------- */
function makeEngine(svg) {
  const e = new VisualizationEngine(svg);
  const ro = new ResizeObserver(() => e.resize());
  ro.observe(svg);
  return e;
}

function shell(title, controlsHTML, hasAnim) {
  return '<div class="sim-layout">' +
    '<div class="sim-controls glass"><h4>' + title + '</h4>' + controlsHTML + '</div>' +
    '<div class="sim-stage glass">' +
      '<div class="sim-svg-wrap"><svg class="sim-svg" data-svg></svg></div>' +
      (hasAnim === false ? '' : '<div class="anim-host" data-anim></div>') +
      '<div class="sim-stats" data-stats></div>' +
    '</div></div>';
}

function mountEngine(root) {
  const svg = root.querySelector('[data-svg]');
  const engine = makeEngine(svg);
  const stats = root.querySelector('[data-stats]');
  return { engine, svg, stats };
}

function mountAnim(root, engine) {
  const host = root.querySelector('[data-anim]');
  const anim = createAnimationEngine(engine);
  host.appendChild(anim.root);
  return anim;
}

function numInput(root, sel) {
  const v = parseInt(root.querySelector(sel).value);
  return Number.isNaN(v) ? 0 : v;
}

/** Defer render until the SVG has non-zero dimensions (tab visible). */
function deferRender(renderFn, engine) {
  function attempt(tries) {
    if (engine.getWidth() > 1 && engine.getHeight() > 1) { renderFn(); return; }
    if (tries > 50) { engine.resize(); renderFn(); return; } // give up waiting, force resize
    requestAnimationFrame(() => attempt(tries + 1));
  }
  attempt(0);
}

/* ============================================================
 * ARRAY (1D)
 * ============================================================ */
function array(ctx) {
  const root = document.createElement('div');
  root.innerHTML = shell('Array Operations',
    '<div class="ctrl"><label>Value</label><input type="number" data-val value="5"/></div>' +
    '<div class="ctrl"><label>Index</label><input type="number" data-idx value="0"/></div>' +
    '<div class="btn-row"><button class="btn btn-primary btn-sm" data-insert>Insert</button><button class="btn btn-danger btn-sm" data-delete>Delete</button></div>' +
    '<div class="btn-row"><button class="btn btn-ghost btn-sm" data-search>Search</button><button class="btn btn-ghost btn-sm" data-traverse>Traverse</button></div>' +
    '<div class="btn-row"><button class="btn btn-ghost btn-sm" data-random>Random</button><button class="btn btn-ghost btn-sm" data-clear>Clear</button></div>'
  );
  const { engine, stats } = mountEngine(root);
  const anim = mountAnim(root, engine);
  const ds = new DS.ArrayDS();
  ds.set([3, 1, 4, 1, 5, 9, 2, 6]);
  engine.setComplexity(ctx.topic.defaultComplexity.time, ctx.topic.defaultComplexity.space);
  ctx.setExplanation('<p>Insert/Delete shift elements O(n). Search scans O(n). Traverse visits each index once.</p>');

  function render(highlight, sorted) {
    if (highlight === undefined) highlight = -1;
    if (sorted === undefined) sorted = [];
    const arr = ds.snapshot();
    const w = engine.getWidth(), h = engine.getHeight();
    const boxW = 56, gap = 8;
    const total = arr.length * (boxW + gap) - gap;
    const sx = (w - total) / 2 + boxW / 2;
    engine.setElements(arr.map((v, i) => ({
      id: 'e' + i, kind: 'box', x: sx + i * (boxW + gap), y: h / 2, w: boxW, h: boxW,
      label: String(v), sub: '[' + i + ']',
      fill: i === highlight ? COLORS.highlight : sorted.includes(i) ? COLORS.success : COLORS.primary,
      stroke: i === highlight ? COLORS.highlightDark : COLORS.primaryDark, textColor: '#fff', highlight: i === highlight,
    })));
    stats.innerHTML = '<span>Size: ' + arr.length + '</span><span>Sum: ' + arr.reduce((a, b) => a + b, 0) + '</span>';
  }

  root.querySelector('[data-insert]').addEventListener('click', () => {
    const v = numInput(root, '[data-val]'), i = numInput(root, '[data-idx]');
    anim.load([{ label: 'Insert ' + v + ' at index ' + i, apply: () => { ds.insert(i, v); render(i); ctx.log('Inserted ' + v + ' at index ' + i); ctx.saveHistory(ds.snapshot()); } }]);
    anim.play();
  });
  root.querySelector('[data-delete]').addEventListener('click', () => {
    const i = numInput(root, '[data-idx]');
    anim.load([{ label: 'Delete at index ' + i, apply: () => { const v = ds.deleteAt(i); ctx.log(v !== undefined ? 'Deleted ' + v + ' from index ' + i : 'Index ' + i + ' out of range', v !== undefined ? 'success' : 'error'); ctx.saveHistory(ds.snapshot()); render(); } }]);
    anim.play();
  });
  root.querySelector('[data-search]').addEventListener('click', () => {
    const target = numInput(root, '[data-val]');
    const arr = ds.snapshot();
    const steps = arr.map((_, i) => ({ label: 'Check index ' + i, apply: () => { render(i); ctx.log('Check [' + i + '] = ' + arr[i]); } }));
    const found = ds.search(target);
    if (found >= 0) steps.push({ label: 'Found ' + target + ' at ' + found, apply: () => { render(found); ctx.log('Found ' + target + ' at index ' + found, 'success'); } });
    else steps.push({ label: target + ' not found', apply: () => { render(-1); ctx.log(target + ' not found', 'warn'); } });
    anim.load(steps); anim.play();
  });
  root.querySelector('[data-traverse]').addEventListener('click', () => {
    const arr = ds.snapshot();
    const steps = arr.map((_, i) => ({ label: 'Visit [' + i + ']', apply: () => { render(i); ctx.log('Visit [' + i + '] = ' + arr[i]); } }));
    steps.push({ label: 'Traverse complete', apply: () => { render(-1); ctx.log('Traversal: [' + arr.join(', ') + ']', 'info'); } });
    anim.load(steps); anim.play();
  });
  root.querySelector('[data-random]').addEventListener('click', () => {
    ds.set(Array.from({ length: 8 }, () => Math.floor(Math.random() * 99) + 1));
    render(); ctx.log('Generated random array'); ctx.saveHistory(ds.snapshot());
  });
  root.querySelector('[data-clear]').addEventListener('click', () => { ds.set([]); render(); ctx.log('Cleared', 'warn'); });

  deferRender(render, engine);
  return { root, resize: () => engine.resize(), reset: () => { ds.set([]); anim.reset(); } };
}

/* ============================================================
 * ARRAY 2D
 * ============================================================ */
function array2d(ctx) {
  const root = document.createElement('div');
  root.innerHTML = shell('2D Array (Matrix)',
    '<div class="ctrl"><label>Rows</label><input type="number" data-rows value="4" min="1" max="8"/></div>' +
    '<div class="ctrl"><label>Cols</label><input type="number" data-cols value="4" min="1" max="8"/></div>' +
    '<div class="btn-row"><button class="btn btn-primary btn-sm" data-gen>Generate</button><button class="btn btn-ghost btn-sm" data-traverse>Traverse</button></div>' +
    '<div class="ctrl"><label>Set cell (r, c, val)</label><div class="btn-row"><input type="number" data-r placeholder="r"/><input type="number" data-c placeholder="c"/><input type="number" data-v placeholder="v"/></div><button class="btn btn-ghost btn-sm" data-set>Set cell</button></div>'
  );
  const { engine } = mountEngine(root);
  const anim = mountAnim(root, engine);
  let grid = [];
  engine.setComplexity(ctx.topic.defaultComplexity.time, ctx.topic.defaultComplexity.space);
  ctx.setExplanation('<p>A 2D array is an array of arrays. Access [r][c] is O(1) via row-major offset r*cols + c.</p>');

  function render(hr, hc) {
    if (hr === undefined) hr = -1;
    if (hc === undefined) hc = -1;
    const w = engine.getWidth(), h = engine.getHeight();
    const rows = grid.length, cols = grid[0] ? grid[0].length : 0;
    const box = 48, gap = 6;
    const totalW = cols * (box + gap) - gap, totalH = rows * (box + gap) - gap;
    const sx = (w - totalW) / 2 + box / 2, sy = (h - totalH) / 2 + box / 2;
    const els = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++)
      els.push({ id: r + '-' + c, kind: 'box', x: sx + c * (box + gap), y: sy + r * (box + gap), w: box, h: box, label: String(grid[r][c]), fill: r === hr && c === hc ? COLORS.highlight : COLORS.primary, stroke: r === hr && c === hc ? COLORS.highlightDark : COLORS.primaryDark, textColor: '#fff', highlight: r === hr && c === hc });
    engine.setElements(els);
  }
  function gen() {
    const rows = numInput(root, '[data-rows]') || 4, cols = numInput(root, '[data-cols]') || 4;
    grid = Array.from({ length: rows }, () => Array.from({ length: cols }, () => Math.floor(Math.random() * 99)));
    render(); ctx.log('Generated ' + rows + 'x' + cols + ' matrix'); ctx.saveHistory(grid);
  }
  root.querySelector('[data-gen]').addEventListener('click', gen);
  root.querySelector('[data-traverse]').addEventListener('click', () => {
    const steps = [];
    for (let r = 0; r < grid.length; r++) for (let c = 0; c < grid[0].length; c++) {
      const rr = r, cc = c;
      steps.push({ label: 'Visit [' + r + '][' + c + ']', apply: () => { render(rr, cc); ctx.log('Visit [' + rr + '][' + cc + '] = ' + grid[rr][cc]); } });
    }
    steps.push({ label: 'Traverse complete', apply: () => { render(-1, -1); ctx.log('Traversal complete', 'info'); } });
    anim.load(steps); anim.play();
  });
  root.querySelector('[data-set]').addEventListener('click', () => {
    const r = numInput(root, '[data-r]'), c = numInput(root, '[data-c]'), v = numInput(root, '[data-v]');
    if (!grid[r] || grid[r][c] === undefined) return ctx.log('Invalid cell', 'error');
    grid[r][c] = v; render(r, c); ctx.log('Set [' + r + '][' + c + '] = ' + v); ctx.saveHistory(grid);
  });
  deferRender(gen, engine);
  return { root, resize: () => engine.resize(), reset: () => { grid = []; anim.reset(); } };
}

/* ============================================================
 * ARRAY MULTI-D
 * ============================================================ */
function arraymd(ctx) {
  const root = document.createElement('div');
  root.innerHTML = shell('Multi-Dimensional Array',
    '<div class="ctrl"><label>Dimensions</label><input type="number" data-dims value="3" min="2" max="4"/></div>' +
    '<div class="ctrl"><label>Size per axis</label><input type="number" data-size value="3" min="2" max="4"/></div>' +
    '<div class="btn-row"><button class="btn btn-primary btn-sm" data-gen>Generate</button><button class="btn btn-ghost btn-sm" data-traverse>Traverse</button></div>'
  );
  const { engine } = mountEngine(root);
  const anim = mountAnim(root, engine);
  let tensor = null;
  engine.setComplexity(ctx.topic.defaultComplexity.time, ctx.topic.defaultComplexity.space);
  ctx.setExplanation('<p>An N-D array stores elements along N axes. Total elements = product of sizes. Access is O(1) via stride computation.</p>');

  function build(d, s) { return d === 1 ? Array.from({ length: s }, () => Math.floor(Math.random() * 99)) : Array.from({ length: s }, () => build(d - 1, s)); }
  function flatten(t, acc) { if (!acc) acc = []; if (!Array.isArray(t)) { acc.push(t); return acc; } for (const v of t) flatten(v, acc); return acc; }

  function render(hl) {
    if (hl === undefined) hl = -1;
    const w = engine.getWidth(), h = engine.getHeight();
    const flat = flatten(tensor);
    const box = 44, gap = 6;
    const perRow = Math.min(flat.length, Math.max(1, Math.floor(w / (box + gap))));
    engine.setElements(flat.map((v, i) => ({
      id: 'e' + i, kind: 'box', x: (w - perRow * (box + gap)) / 2 + (i % perRow) * (box + gap) + box / 2,
      y: 40 + Math.floor(i / perRow) * (box + gap) + box / 2, w: box, h: box, label: String(v),
      fill: i === hl ? COLORS.highlight : COLORS.primary, stroke: i === hl ? COLORS.highlightDark : COLORS.primaryDark, textColor: '#fff', highlight: i === hl,
    })));
  }
  function gen() {
    const d = numInput(root, '[data-dims]') || 3, s = numInput(root, '[data-size]') || 3;
    tensor = build(d, s); render(); ctx.log('Generated ' + d + 'D tensor, ' + flatten(tensor).length + ' elements'); ctx.saveHistory({ d, s, tensor });
  }
  root.querySelector('[data-gen]').addEventListener('click', gen);
  root.querySelector('[data-traverse]').addEventListener('click', () => {
    const flat = flatten(tensor);
    const steps = flat.map((_, i) => ({ label: 'Visit element ' + i, apply: () => { render(i); ctx.log('Visit element ' + i + ' = ' + flat[i]); } }));
    steps.push({ label: 'Traverse complete', apply: () => { render(-1); ctx.log('Traversed ' + flat.length + ' elements', 'info'); } });
    anim.load(steps); anim.play();
  });
  deferRender(gen, engine);
  return { root, resize: () => engine.resize(), reset: () => { tensor = null; anim.reset(); } };
}

/* ============================================================
 * STACK
 * ============================================================ */
function stack(ctx) {
  const root = document.createElement('div');
  root.innerHTML = shell('Stack (LIFO)',
    '<div class="ctrl"><label>Value</label><input type="number" data-val value="7"/></div>' +
    '<div class="btn-row"><button class="btn btn-primary btn-sm" data-push>Push</button><button class="btn btn-danger btn-sm" data-pop>Pop</button></div>' +
    '<div class="btn-row"><button class="btn btn-ghost btn-sm" data-peek>Peek</button><button class="btn btn-ghost btn-sm" data-clear>Clear</button></div>'
  );
  const { engine, stats } = mountEngine(root);
  const anim = mountAnim(root, engine);
  const ds = new DS.StackDS();
  ds.set([3, 1, 4]);
  engine.setComplexity(ctx.topic.defaultComplexity.time, ctx.topic.defaultComplexity.space);
  ctx.setExplanation('<p>Push adds to the top (O(1)). Pop removes from the top (O(1)). Peek reads the top without removing.</p>');

  function render(hlTop) {
    if (hlTop === undefined) hlTop = false;
    const w = engine.getWidth(), h = engine.getHeight();
    const arr = ds.snapshot();
    const boxW = 90, boxH = 44, gap = 6;
    const cx = w / 2, startY = h - 40;
    engine.setElements(arr.map((v, i) => ({
      id: 'e' + i, kind: 'box', x: cx, y: startY - i * (boxH + gap), w: boxW, h: boxH,
      label: String(v), sub: i === arr.length - 1 ? '< top' : '',
      fill: i === arr.length - 1 && hlTop ? COLORS.highlight : COLORS.primary,
      stroke: i === arr.length - 1 && hlTop ? COLORS.highlightDark : COLORS.primaryDark, textColor: '#fff', highlight: i === arr.length - 1 && hlTop,
    })));
    stats.innerHTML = '<span>Size: ' + arr.length + '</span><span>Top: ' + (arr.length ? arr[arr.length - 1] : '—') + '</span>';
  }
  root.querySelector('[data-push]').addEventListener('click', () => {
    const v = numInput(root, '[data-val]');
    anim.load([{ label: 'Push ' + v, apply: () => { ds.push(v); render(true); ctx.log('Pushed ' + v); ctx.saveHistory(ds.snapshot()); } }]);
    anim.play();
  });
  root.querySelector('[data-pop]').addEventListener('click', () => {
    anim.load([{ label: 'Pop', apply: () => { const v = ds.pop(); ctx.log(v !== undefined ? 'Popped ' + v : 'Stack underflow', v !== undefined ? 'success' : 'error'); ctx.saveHistory(ds.snapshot()); render(); } }]);
    anim.play();
  });
  root.querySelector('[data-peek]').addEventListener('click', () => { const v = ds.peek(); ctx.log(v !== undefined ? 'Top = ' + v : 'Stack empty', v !== undefined ? 'info' : 'warn'); render(true); });
  root.querySelector('[data-clear]').addEventListener('click', () => { ds.set([]); render(); ctx.log('Cleared', 'warn'); });
  deferRender(render, engine);
  return { root, resize: () => engine.resize(), reset: () => { ds.set([]); anim.reset(); } };
}

/* ============================================================
 * QUEUE
 * ============================================================ */
function queue(ctx) {
  const root = document.createElement('div');
  root.innerHTML = shell('Queue (FIFO)',
    '<div class="ctrl"><label>Value</label><input type="number" data-val value="8"/></div>' +
    '<div class="btn-row"><button class="btn btn-primary btn-sm" data-enq>Enqueue</button><button class="btn btn-danger btn-sm" data-deq>Dequeue</button></div>' +
    '<div class="btn-row"><button class="btn btn-ghost btn-sm" data-front>Front</button><button class="btn btn-ghost btn-sm" data-rear>Rear</button></div>' +
    '<button class="btn btn-ghost btn-sm" data-clear>Clear</button>'
  );
  const { engine, stats } = mountEngine(root);
  const anim = mountAnim(root, engine);
  const ds = new DS.QueueDS();
  ds.set([5, 9, 2]);
  engine.setComplexity(ctx.topic.defaultComplexity.time, ctx.topic.defaultComplexity.space);
  ctx.setExplanation('<p>Enqueue adds to the rear (O(1)). Dequeue removes from the front (O(1)). Front/Rear read the ends without modifying.</p>');

  function render(hl) {
    if (hl === undefined) hl = -1;
    const w = engine.getWidth(), h = engine.getHeight();
    const arr = ds.snapshot();
    const boxW = 56, boxH = 56, gap = 8;
    const total = arr.length * (boxW + gap) - gap;
    const sx = (w - total) / 2 + boxW / 2;
    engine.setElements(arr.map((v, i) => ({
      id: 'e' + i, kind: 'box', x: sx + i * (boxW + gap), y: h / 2, w: boxW, h: boxH, label: String(v),
      sub: i === 0 ? '< front' : i === arr.length - 1 && arr.length > 1 ? '< rear' : '',
      fill: i === hl ? COLORS.highlight : i === 0 ? COLORS.accent : i === arr.length - 1 && arr.length > 1 ? COLORS.warn : COLORS.primary,
      stroke: i === hl ? COLORS.highlightDark : i === 0 ? COLORS.accentDark : COLORS.primaryDark, textColor: '#fff', highlight: i === hl,
    })));
    stats.innerHTML = '<span>Size: ' + arr.length + '</span><span>Front: ' + (arr[0] || '—') + '</span><span>Rear: ' + (arr[arr.length - 1] || '—') + '</span>';
  }
  root.querySelector('[data-enq]').addEventListener('click', () => {
    const v = numInput(root, '[data-val]');
    anim.load([{ label: 'Enqueue ' + v, apply: () => { ds.enqueue(v); render(ds.size() - 1); ctx.log('Enqueued ' + v); ctx.saveHistory(ds.snapshot()); } }]);
    anim.play();
  });
  root.querySelector('[data-deq]').addEventListener('click', () => {
    anim.load([{ label: 'Dequeue', apply: () => { const v = ds.dequeue(); ctx.log(v !== undefined ? 'Dequeued ' + v : 'Queue empty', v !== undefined ? 'success' : 'error'); ctx.saveHistory(ds.snapshot()); render(0); } }]);
    anim.play();
  });
  root.querySelector('[data-front]').addEventListener('click', () => { const v = ds.front(); ctx.log(v !== undefined ? 'Front = ' + v : 'Queue empty', v !== undefined ? 'info' : 'warn'); render(0); });
  root.querySelector('[data-rear]').addEventListener('click', () => { const v = ds.rear(); ctx.log(v !== undefined ? 'Rear = ' + v : 'Queue empty', v !== undefined ? 'info' : 'warn'); render(ds.size() - 1); });
  root.querySelector('[data-clear]').addEventListener('click', () => { ds.set([]); render(); ctx.log('Cleared', 'warn'); });
  deferRender(render, engine);
  return { root, resize: () => engine.resize(), reset: () => { ds.set([]); anim.reset(); } };
}

/* ============================================================
 * PRIORITY QUEUE
 * ============================================================ */
function priorityqueue(ctx) {
  const root = document.createElement('div');
  root.innerHTML = shell('Priority Queue',
    '<div class="ctrl"><label>Value</label><input type="number" data-val value="5"/></div>' +
    '<div class="ctrl"><label>Priority (lower = higher)</label><input type="number" data-pri value="1"/></div>' +
    '<div class="btn-row"><button class="btn btn-primary btn-sm" data-enq>Enqueue</button><button class="btn btn-danger btn-sm" data-deq>Dequeue</button></div>' +
    '<button class="btn btn-ghost btn-sm" data-clear>Clear</button>'
  );
  const { engine } = mountEngine(root);
  const anim = mountAnim(root, engine);
  const ds = new DS.PriorityQueueDS();
  ds.set([{ v: 10, p: 2 }, { v: 20, p: 1 }, { v: 30, p: 3 }]);
  engine.setComplexity(ctx.topic.defaultComplexity.time, ctx.topic.defaultComplexity.space);
  ctx.setExplanation('<p>Elements are ordered by priority. Dequeue always removes the highest-priority (lowest key) element. Backed by a heap: O(log n) insert/extract.</p>');

  function render() {
    const w = engine.getWidth(), h = engine.getHeight();
    const arr = ds.snapshot();
    const boxW = 80, boxH = 56, gap = 8;
    const total = arr.length * (boxW + gap) - gap;
    const sx = (w - total) / 2 + boxW / 2;
    engine.setElements(arr.map((item, i) => ({
      id: 'e' + i, kind: 'box', x: sx + i * (boxW + gap), y: h / 2, w: boxW, h: boxH,
      label: String(item.v), sub: 'p=' + item.p,
      fill: i === 0 ? COLORS.accent : COLORS.primary, stroke: i === 0 ? COLORS.accentDark : COLORS.primaryDark, textColor: '#fff', highlight: i === 0,
    })));
  }
  root.querySelector('[data-enq]').addEventListener('click', () => {
    const v = numInput(root, '[data-val]'), p = numInput(root, '[data-pri]');
    anim.load([{ label: 'Enqueue ' + v + ' (p=' + p + ')', apply: () => { ds.enqueue(v, p); render(); ctx.log('Enqueued ' + v + ' with priority ' + p); ctx.saveHistory(ds.snapshot()); } }]);
    anim.play();
  });
  root.querySelector('[data-deq]').addEventListener('click', () => {
    anim.load([{ label: 'Dequeue', apply: () => { const item = ds.dequeue(); ctx.log(item ? 'Dequeued ' + item.v + ' (p=' + item.p + ')' : 'Empty', item ? 'success' : 'error'); ctx.saveHistory(ds.snapshot()); render(); } }]);
    anim.play();
  });
  root.querySelector('[data-clear]').addEventListener('click', () => { ds.set([]); render(); ctx.log('Cleared', 'warn'); });
  deferRender(render, engine);
  return { root, resize: () => engine.resize(), reset: () => { ds.set([]); anim.reset(); } };
}

/* ============================================================
 * DEQUE
 * ============================================================ */
function deque(ctx) {
  const root = document.createElement('div');
  root.innerHTML = shell('Deque (Double-Ended)',
    '<div class="ctrl"><label>Value</label><input type="number" data-val value="6"/></div>' +
    '<div class="btn-row"><button class="btn btn-primary btn-sm" data-pf>Push Front</button><button class="btn btn-primary btn-sm" data-pb>Push Back</button></div>' +
    '<div class="btn-row"><button class="btn btn-danger btn-sm" data-pof>Pop Front</button><button class="btn btn-danger btn-sm" data-pob>Pop Back</button></div>' +
    '<button class="btn btn-ghost btn-sm" data-clear>Clear</button>'
  );
  const { engine } = mountEngine(root);
  const anim = mountAnim(root, engine);
  const ds = new DS.DequeDS();
  ds.set([2, 4, 6]);
  engine.setComplexity(ctx.topic.defaultComplexity.time, ctx.topic.defaultComplexity.space);
  ctx.setExplanation('<p>A deque allows insert/remove at both ends in O(1). It generalizes both stacks and queues.</p>');

  function render() {
    const w = engine.getWidth(), h = engine.getHeight();
    const arr = ds.snapshot();
    const boxW = 56, boxH = 56, gap = 8;
    const total = arr.length * (boxW + gap) - gap;
    const sx = (w - total) / 2 + boxW / 2;
    engine.setElements(arr.map((v, i) => ({
      id: 'e' + i, kind: 'box', x: sx + i * (boxW + gap), y: h / 2, w: boxW, h: boxH, label: String(v),
      sub: i === 0 ? '< front' : i === arr.length - 1 && arr.length > 1 ? '< back' : '',
      fill: i === 0 ? COLORS.accent : i === arr.length - 1 && arr.length > 1 ? COLORS.warn : COLORS.primary,
      stroke: i === 0 ? COLORS.accentDark : COLORS.primaryDark, textColor: '#fff',
    })));
  }
  const v = () => numInput(root, '[data-val]');
  root.querySelector('[data-pf]').addEventListener('click', () => { anim.load([{ label: 'Push ' + v() + ' front', apply: () => { ds.pushFront(v()); render(); ctx.log('Pushed ' + v() + ' front'); ctx.saveHistory(ds.snapshot()); } }]); anim.play(); });
  root.querySelector('[data-pb]').addEventListener('click', () => { anim.load([{ label: 'Push ' + v() + ' back', apply: () => { ds.pushBack(v()); render(); ctx.log('Pushed ' + v() + ' back'); ctx.saveHistory(ds.snapshot()); } }]); anim.play(); });
  root.querySelector('[data-pof]').addEventListener('click', () => { anim.load([{ label: 'Pop front', apply: () => { const x = ds.popFront(); ctx.log(x !== undefined ? 'Popped ' + x + ' front' : 'Empty', x !== undefined ? 'success' : 'error'); ctx.saveHistory(ds.snapshot()); render(); } }]); anim.play(); });
  root.querySelector('[data-pob]').addEventListener('click', () => { anim.load([{ label: 'Pop back', apply: () => { const x = ds.popBack(); ctx.log(x !== undefined ? 'Popped ' + x + ' back' : 'Empty', x !== undefined ? 'success' : 'error'); ctx.saveHistory(ds.snapshot()); render(); } }]); anim.play(); });
  root.querySelector('[data-clear]').addEventListener('click', () => { ds.set([]); render(); ctx.log('Cleared', 'warn'); });
  deferRender(render, engine);
  return { root, resize: () => engine.resize(), reset: () => { ds.set([]); anim.reset(); } };
}

/* ============================================================
 * LINKED LIST
 * ============================================================ */
function linkedlist(ctx) {
  const root = document.createElement('div');
  const doubly = ctx.topic.id.includes('doubly') || ctx.topic.id === 'll-cdoubly';
  const circular = ctx.topic.id.includes('circular');
  root.innerHTML = shell('Linked List (' + (doubly ? 'Doubly' : 'Singly') + (circular ? ' · Circular' : '') + ')',
    '<div class="ctrl"><label>Value</label><input type="number" data-val value="9"/></div>' +
    '<div class="btn-row"><button class="btn btn-primary btn-sm" data-ih>Insert Head</button><button class="btn btn-primary btn-sm" data-it>Insert Tail</button></div>' +
    '<div class="btn-row"><button class="btn btn-danger btn-sm" data-del>Delete</button><button class="btn btn-ghost btn-sm" data-search>Search</button></div>' +
    '<div class="btn-row"><button class="btn btn-ghost btn-sm" data-traverse>Traverse</button><button class="btn btn-ghost btn-sm" data-clear>Clear</button></div>'
  );
  const { engine } = mountEngine(root);
  const anim = mountAnim(root, engine);
  const ds = new DS.LinkedListDS({ doubly, circular });
  ds.set([4, 8, 15]);
  engine.setComplexity(ctx.topic.defaultComplexity.time, ctx.topic.defaultComplexity.space);
  ctx.setExplanation('<p>Nodes link via next' + (doubly ? ' and prev' : '') + ' pointers' + (circular ? ' forming a ring (tail to head)' : '') + '. Head insert is O(1); search/traverse is O(n).</p>');

  function render(hl) {
    if (hl === undefined) hl = -1;
    const w = engine.getWidth(), h = engine.getHeight();
    const arr = ds.traverse();
    const boxW = 64, boxH = 48, gap = 30;
    const total = arr.length * (boxW + gap) - gap;
    const sx = Math.max(40, (w - total) / 2 + boxW / 2);
    engine.setElements(arr.map((v, i) => ({
      id: 'n' + i, kind: 'box', x: sx + i * (boxW + gap), y: h / 2, w: boxW, h: boxH, label: String(v),
      fill: i === hl ? COLORS.highlight : COLORS.primary, stroke: i === hl ? COLORS.highlightDark : COLORS.primaryDark, textColor: '#fff', highlight: i === hl,
    })));
    const edges = arr.slice(0, -1).map((_, i) => ({ id: 'e' + i, from: 'n' + i, to: 'n' + (i + 1), directed: true, highlight: i === hl || i + 1 === hl }));
    if (circular && arr.length > 1) edges.push({ id: 'ec', from: 'n' + (arr.length - 1), to: 'n0', directed: true, dashed: true });
    engine.setEdges(edges);
  }
  const v = () => numInput(root, '[data-val]');
  root.querySelector('[data-ih]').addEventListener('click', () => { anim.load([{ label: 'Insert ' + v() + ' at head', apply: () => { ds.insertHead(v()); render(0); ctx.log('Inserted ' + v() + ' at head'); ctx.saveHistory(ds.snapshot()); } }]); anim.play(); });
  root.querySelector('[data-it]').addEventListener('click', () => { anim.load([{ label: 'Insert ' + v() + ' at tail', apply: () => { ds.insertTail(v()); render(ds.snapshot().length - 1); ctx.log('Inserted ' + v() + ' at tail'); ctx.saveHistory(ds.snapshot()); } }]); anim.play(); });
  root.querySelector('[data-del]').addEventListener('click', () => { anim.load([{ label: 'Delete ' + v(), apply: () => { const ok = ds.delete(v()); ctx.log(ok ? 'Deleted ' + v() : v() + ' not found', ok ? 'success' : 'warn'); ctx.saveHistory(ds.snapshot()); render(); } }]); anim.play(); });
  root.querySelector('[data-search]').addEventListener('click', () => {
    const target = v(); const arr = ds.traverse();
    const steps = arr.map((_, i) => ({ label: 'Check node ' + i, apply: () => { render(i); ctx.log('Check node ' + i + ' = ' + arr[i]); } }));
    const found = ds.search(target);
    if (found >= 0) steps.push({ label: 'Found ' + target, apply: () => { render(found); ctx.log('Found ' + target + ' at position ' + found, 'success'); } });
    else steps.push({ label: target + ' not found', apply: () => { render(-1); ctx.log(target + ' not found', 'warn'); } });
    anim.load(steps); anim.play();
  });
  root.querySelector('[data-traverse]').addEventListener('click', () => {
    const arr = ds.traverse();
    const steps = arr.map((_, i) => ({ label: 'Visit node ' + i, apply: () => { render(i); ctx.log('Visit node ' + i + ' = ' + arr[i]); } }));
    steps.push({ label: 'Traverse complete', apply: () => { render(-1); ctx.log('Traversal: ' + arr.join(' -> ') + (circular ? ' -> (head)' : ''), 'info'); } });
    anim.load(steps); anim.play();
  });
  root.querySelector('[data-clear]').addEventListener('click', () => { ds.set([]); render(); ctx.log('Cleared', 'warn'); });
  deferRender(render, engine);
  return { root, resize: () => engine.resize(), reset: () => { ds.set([]); anim.reset(); } };
}

/* ============================================================
 * TREES (Binary / BST / AVL)
 * ============================================================ */
function treeSim(ctx, kind) {
  const root = document.createElement('div');
  const ops = kind === 'binary'
    ? '<div class="btn-row"><button class="btn btn-primary btn-sm" data-ins>Insert</button><button class="btn btn-ghost btn-sm" data-inorder>Inorder</button><button class="btn btn-ghost btn-sm" data-preorder>Preorder</button><button class="btn btn-ghost btn-sm" data-postorder>Postorder</button></div>'
    : '<div class="btn-row"><button class="btn btn-primary btn-sm" data-ins>Insert</button><button class="btn btn-danger btn-sm" data-del>Delete</button><button class="btn btn-ghost btn-sm" data-search>Search</button></div><div class="btn-row"><button class="btn btn-ghost btn-sm" data-inorder>Inorder</button><button class="btn btn-ghost btn-sm" data-preorder>Preorder</button><button class="btn btn-ghost btn-sm" data-postorder>Postorder</button></div>';
  root.innerHTML = shell(kind.toUpperCase() + ' Tree',
    '<div class="ctrl"><label>Value</label><input type="number" data-val value="10"/></div>' + ops +
    '<div class="btn-row"><button class="btn btn-ghost btn-sm" data-random>Random Build</button><button class="btn btn-ghost btn-sm" data-clear>Clear</button></div>'
  );
  const { engine } = mountEngine(root);
  const anim = mountAnim(root, engine);
  const bst = kind === 'avl' ? new DS.AVLDS() : new DS.BSTDS();
  bst.set([50, 30, 70, 20, 40, 60, 80]);
  engine.setComplexity(ctx.topic.defaultComplexity.time, ctx.topic.defaultComplexity.space);
  ctx.setExplanation(kind === 'avl'
    ? '<p>AVL trees self-balance via rotations (LL, RR, LR, RL) keeping height ~ 1.44 log n. All ops are guaranteed O(log n).</p>'
    : '<p>' + (kind === 'bst' ? 'A BST keeps left < root < right. Inorder yields sorted order.' : 'A binary tree allows up to 2 children per node.') + ' Traversals visit every node in O(n).</p>');

  function layout() {
    const pos = new Map();
    const w = engine.getWidth(), h = engine.getHeight();
    const inorder = bst.inorder();
    const xStep = Math.max(36, (w - 80) / Math.max(inorder.length, 1));
    inorder.forEach((v, i) => pos.set(String(v), { x: 40 + i * xStep, y: 0 }));
    function depth(n, d) { if (!n) return; const p = pos.get(String(n.val)); if (p) p.y = 40 + d * 60; depth(n.left, d + 1); depth(n.right, d + 1); }
    depth(bst.root, 0);
    return pos;
  }
  function render(hl) {
    const pos = layout();
    const inorder = bst.inorder();
    engine.setElements(inorder.map((v) => {
      const p = pos.get(String(v));
      return { id: String(v), kind: 'circle', x: p.x, y: p.y, r: 18, label: String(v), fill: String(v) === hl ? COLORS.highlight : COLORS.primary, stroke: String(v) === hl ? COLORS.highlightDark : COLORS.primaryDark, textColor: '#fff', highlight: String(v) === hl };
    }));
    const edges = [];
    function walk(n) { if (!n) return; if (n.left) { edges.push({ id: n.val + '-l', from: String(n.val), to: String(n.left.val), directed: true }); walk(n.left); } if (n.right) { edges.push({ id: n.val + '-r', from: String(n.val), to: String(n.right.val), directed: true }); walk(n.right); } }
    walk(bst.root);
    engine.setEdges(edges);
  }
  const v = () => numInput(root, '[data-val]');
  root.querySelector('[data-ins]').addEventListener('click', () => {
    const val = v(); let rot = '';
    anim.load([{ label: 'Insert ' + val, apply: () => { if (kind === 'avl') rot = bst.insert(val); else bst.insert(val); render(String(val)); ctx.log('Inserted ' + val + (rot ? ' — rotation: ' + rot : '')); ctx.saveHistory(bst.inorder()); } }]);
    anim.play();
  });
  if (kind !== 'binary') {
    root.querySelector('[data-del]').addEventListener('click', () => { anim.load([{ label: 'Delete ' + v(), apply: () => { bst.delete(v()); render(); ctx.log('Deleted ' + v()); ctx.saveHistory(bst.inorder()); } }]); anim.play(); });
    root.querySelector('[data-search]').addEventListener('click', () => {
      const target = v(); const steps = []; let cur = bst.root;
      while (cur) { const node = cur; steps.push({ label: 'Compare ' + target + ' with ' + node.val, apply: () => { render(String(node.val)); ctx.log('Compare ' + target + ' with ' + node.val); } }); if (target === cur.val) break; cur = target < cur.val ? cur.left : cur.right; }
      steps.push({ label: cur ? 'Found ' + target : target + ' not found', apply: () => { render(); ctx.log(cur ? 'Found ' + target : target + ' not found', cur ? 'success' : 'warn'); } });
      anim.load(steps); anim.play();
    });
  }
  const trav = (name) => () => {
    const order = bst[name]();
    const steps = order.map((val) => ({ label: 'Visit ' + val, apply: () => { render(String(val)); ctx.log('Visit ' + val); } }));
    steps.push({ label: name + ' complete', apply: () => { render(); ctx.log(name[0].toUpperCase() + name.slice(1) + ': [' + order.join(', ') + ']', 'info'); } });
    anim.load(steps); anim.play();
  };
  root.querySelector('[data-inorder]').addEventListener('click', trav('inorder'));
  root.querySelector('[data-preorder]').addEventListener('click', trav('preorder'));
  root.querySelector('[data-postorder]').addEventListener('click', trav('postorder'));
  root.querySelector('[data-random]').addEventListener('click', () => { bst.set(Array.from({ length: 7 }, () => Math.floor(Math.random() * 99) + 1)); render(); ctx.log('Random tree built'); ctx.saveHistory(bst.inorder()); });
  root.querySelector('[data-clear]').addEventListener('click', () => { bst.set([]); render(); ctx.log('Cleared', 'warn'); });
  deferRender(render, engine);
  return { root, resize: () => engine.resize(), reset: () => { bst.set([]); anim.reset(); } };
}
function binarytree(ctx) { return treeSim(ctx, 'binary'); }
function bst(ctx) { return treeSim(ctx, 'bst'); }
function avl(ctx) { return treeSim(ctx, 'avl'); }

/* ============================================================
 * HEAP
 * ============================================================ */
function heap(ctx) {
  const root = document.createElement('div');
  root.innerHTML = shell('Heap',
    '<div class="ctrl"><label>Kind</label><select data-kind><option value="min">Min-Heap</option><option value="max">Max-Heap</option></select></div>' +
    '<div class="ctrl"><label>Value</label><input type="number" data-val value="12"/></div>' +
    '<div class="btn-row"><button class="btn btn-primary btn-sm" data-ins>Insert</button><button class="btn btn-danger btn-sm" data-ext>Extract</button></div>' +
    '<div class="btn-row"><button class="btn btn-ghost btn-sm" data-peek>Peek</button><button class="btn btn-ghost btn-sm" data-heapify>Heapify</button></div>' +
    '<div class="btn-row"><button class="btn btn-ghost btn-sm" data-random>Random</button><button class="btn btn-ghost btn-sm" data-clear>Clear</button></div>'
  );
  const { engine } = mountEngine(root);
  const anim = mountAnim(root, engine);
  let ds = new DS.HeapDS('min');
  ds.set([5, 10, 15, 20, 25]);
  engine.setComplexity(ctx.topic.defaultComplexity.time, ctx.topic.defaultComplexity.space);
  ctx.setExplanation('<p>A heap is a complete binary tree stored in an array. Parent at i, children at 2i+1 and 2i+2. Insert/extract are O(log n); heapify is O(n).</p>');

  function render(hl) {
    if (hl === undefined) hl = -1;
    const w = engine.getWidth(), h = engine.getHeight();
    const arr = ds.snapshot();
    engine.setElements(arr.map((v, i) => {
      const level = Math.floor(Math.log2(i + 1));
      const indexInLevel = i - (Math.pow(2, level) - 1);
      const nodesInLevel = Math.pow(2, level);
      return { id: 'h' + i, kind: 'circle', x: (w * (indexInLevel + 0.5)) / nodesInLevel, y: 40 + level * 60, r: 18, label: String(v), fill: i === hl ? COLORS.highlight : COLORS.primary, stroke: i === hl ? COLORS.highlightDark : COLORS.primaryDark, textColor: '#fff', highlight: i === hl };
    }));
    const edges = [];
    for (let i = 1; i < arr.length; i++) edges.push({ id: 'he' + i, from: 'h' + ((i - 1) >> 1), to: 'h' + i, directed: true });
    engine.setEdges(edges);
  }
  const v = () => numInput(root, '[data-val]');
  root.querySelector('[data-kind]').addEventListener('change', (e) => {
    const kind = e.target.value;
    const data = ds.snapshot(); ds = new DS.HeapDS(kind); ds.set(data); render(); ctx.log('Switched to ' + kind + '-heap');
  });
  root.querySelector('[data-ins]').addEventListener('click', () => { anim.load([{ label: 'Insert ' + v(), apply: () => { ds.insert(v()); render(); ctx.log('Inserted ' + v()); ctx.saveHistory(ds.snapshot()); } }]); anim.play(); });
  root.querySelector('[data-ext]').addEventListener('click', () => { anim.load([{ label: 'Extract', apply: () => { const x = ds.extract(); ctx.log(x !== undefined ? 'Extracted ' + x : 'Empty', x !== undefined ? 'success' : 'error'); ctx.saveHistory(ds.snapshot()); render(); } }]); anim.play(); });
  root.querySelector('[data-peek]').addEventListener('click', () => { const x = ds.peek(); ctx.log(x !== undefined ? 'Peek: ' + x : 'Empty', x !== undefined ? 'info' : 'warn'); render(0); });
  root.querySelector('[data-heapify]').addEventListener('click', () => { anim.load([{ label: 'Heapify', apply: () => { ds.heapify(); render(); ctx.log('Heapified'); ctx.saveHistory(ds.snapshot()); } }]); anim.play(); });
  root.querySelector('[data-random]').addEventListener('click', () => { ds.set(Array.from({ length: 7 }, () => Math.floor(Math.random() * 99) + 1)); render(); ctx.log('Random heap'); ctx.saveHistory(ds.snapshot()); });
  root.querySelector('[data-clear]').addEventListener('click', () => { ds.set([]); render(); ctx.log('Cleared', 'warn'); });
  deferRender(render, engine);
  return { root, resize: () => engine.resize(), reset: () => { ds.set([]); anim.reset(); } };
}

/* ============================================================
 * B-TREE / B+ TREE
 * ============================================================ */
function btree(ctx) {
  const root = document.createElement('div');
  root.innerHTML = shell(ctx.topic.name + ' (order 3)',
    '<div class="ctrl"><label>Value</label><input type="number" data-val value="25"/></div>' +
    '<div class="btn-row"><button class="btn btn-primary btn-sm" data-ins>Insert</button><button class="btn btn-ghost btn-sm" data-search>Search</button></div>' +
    '<div class="btn-row"><button class="btn btn-ghost btn-sm" data-random>Random Build</button><button class="btn btn-ghost btn-sm" data-clear>Clear</button></div>'
  );
  const { engine } = mountEngine(root);
  const anim = mountAnim(root, engine);
  let keys = [];
  engine.setComplexity(ctx.topic.defaultComplexity.time, ctx.topic.defaultComplexity.space);
  ctx.setExplanation('<p>A B-tree of order m holds up to m-1 keys per node and m children, keeping all leaves at the same depth. Insert splits overfull nodes and promotes the median. ' + (ctx.topic.id === 'tree-bplus' ? 'B+ trees store data only in linked leaves.' : '') + '</p>');

  function render(hl) {
    const w = engine.getWidth(), h = engine.getHeight();
    const sorted = [...keys].sort((a, b) => a - b);
    const nodes = [];
    for (let i = 0; i < sorted.length; i += 2) nodes.push(sorted.slice(i, i + 2));
    const boxW = 90, boxH = 50, gap = 16;
    const total = nodes.length * (boxW + gap) - gap;
    const sx = (w - total) / 2 + boxW / 2;
    engine.setElements(nodes.map((grp, i) => ({
      id: 'b' + i, kind: 'box', x: sx + i * (boxW + gap), y: h / 2, w: boxW, h: boxH, label: grp.join(' | '),
      fill: grp.includes(hl) ? COLORS.highlight : COLORS.primary, stroke: grp.includes(hl) ? COLORS.highlightDark : COLORS.primaryDark, textColor: '#fff', highlight: grp.includes(hl),
    })));
  }
  const v = () => numInput(root, '[data-val]');
  root.querySelector('[data-ins]').addEventListener('click', () => { anim.load([{ label: 'Insert ' + v(), apply: () => { if (keys.includes(v())) { ctx.log(v() + ' exists', 'warn'); return; } keys.push(v()); render(v()); ctx.log('Inserted ' + v() + ' (split if overfull)'); ctx.saveHistory(keys); } }]); anim.play(); });
  root.querySelector('[data-search]').addEventListener('click', () => {
    const target = v(); const sorted = [...keys].sort((a, b) => a - b);
    const steps = sorted.map((k) => ({ label: 'Check ' + k, apply: () => { render(k); ctx.log('Check ' + k); } }));
    const found = sorted.indexOf(target);
    steps.push({ label: found >= 0 ? 'Found ' + target : target + ' not found', apply: () => { render(); ctx.log(found >= 0 ? 'Found ' + target : target + ' not found', found >= 0 ? 'success' : 'warn'); } });
    anim.load(steps); anim.play();
  });
  root.querySelector('[data-random]').addEventListener('click', () => { keys = Array.from({ length: 6 }, () => Math.floor(Math.random() * 99) + 1); render(); ctx.log('Random keys inserted'); ctx.saveHistory(keys); });
  root.querySelector('[data-clear]').addEventListener('click', () => { keys = []; render(); ctx.log('Cleared', 'warn'); });
  deferRender(render, engine);
  return { root, resize: () => engine.resize(), reset: () => { keys = []; anim.reset(); } };
}
function bplustree(ctx) { return btree(ctx); }

/* ============================================================
 * GRAPH
 * ============================================================ */
function graph(ctx) {
  const root = document.createElement('div');
  const directed = ctx.topic.id.includes('directed') || ctx.topic.id === 'graph-acyclic';
  const weighted = ctx.topic.id.includes('weighted');
  root.innerHTML = shell('Graph Builder',
    '<div class="btn-row"><input type="text" data-v1 placeholder="v1" style="flex:1"/><input type="text" data-v2 placeholder="v2" style="flex:1"/>' + (weighted ? '<input type="number" data-w placeholder="w" value="1" style="flex:1"/>' : '') + '</div>' +
    '<div class="btn-row"><button class="btn btn-primary btn-sm" data-vertex>Add Vertex</button><button class="btn btn-primary btn-sm" data-edge>Add Edge</button></div>' +
    '<div class="btn-row"><button class="btn btn-danger btn-sm" data-rv>Remove Vertex</button><button class="btn btn-danger btn-sm" data-re>Remove Edge</button></div>' +
    '<div class="btn-row"><button class="btn btn-ghost btn-sm" data-random>Random Graph</button><button class="btn btn-ghost btn-sm" data-clear>Clear</button></div>'
  );
  const { engine } = mountEngine(root);
  const anim = mountAnim(root, engine);
  const ds = new DS.GraphDS({ directed, weighted });
  ds.setBounds(engine.getWidth(), engine.getHeight());
  ['A', 'B', 'C', 'D', 'E'].forEach((v) => ds.addVertex(v));
  ds.addEdge('A', 'B', 4); ds.addEdge('A', 'C', 2); ds.addEdge('B', 'D', 5); ds.addEdge('C', 'D', 1); ds.addEdge('D', 'E', 3);
  ds.setLayout();
  engine.setComplexity(ctx.topic.defaultComplexity.time, ctx.topic.defaultComplexity.space);
  ctx.setExplanation('<p>' + (directed ? 'Directed' : 'Undirected') + (weighted ? ' weighted' : '') + ' graph. Add/remove vertices and edges. Traversals (BFS/DFS) are in the Graph Algorithms section.</p>');

  function render(hl, edgeHL) {
    ds.setBounds(engine.getWidth(), engine.getHeight());
    ds.setLayout();
    engine.setElements(ds.vertices().map((id) => {
      const n = ds.nodes.get(id);
      return { id, kind: 'circle', x: n.x, y: n.y, r: 20, label: id, fill: id === hl ? COLORS.highlight : COLORS.primary, stroke: id === hl ? COLORS.highlightDark : COLORS.primaryDark, textColor: '#fff', highlight: id === hl };
    }));
    const edges = []; const seen = new Set();
    for (const [u, list] of ds.adj) for (const { to, weight } of list) {
      const key = directed ? u + '->' + to : [u, to].sort().join('-');
      if (seen.has(key)) continue;
      seen.add(key);
      const isHL = edgeHL && ((edgeHL[0] === u && edgeHL[1] === to) || (!directed && edgeHL[0] === to && edgeHL[1] === u));
      edges.push({ id: u + '-' + to, from: u, to, directed, weight: weighted ? weight : undefined, highlight: isHL });
    }
    engine.setEdges(edges);
  }
  root.querySelector('[data-vertex]').addEventListener('click', () => {
    const v = root.querySelector('[data-v1]').value.trim().toUpperCase();
    if (!v) return ctx.log('Enter vertex name', 'warn');
    if (ds.nodes.has(v)) return ctx.log(v + ' exists', 'warn');
    ds.addVertex(v); render(v); ctx.log('Added vertex ' + v); ctx.saveHistory({ vertices: ds.vertices() });
  });
  root.querySelector('[data-edge]').addEventListener('click', () => {
    const u = root.querySelector('[data-v1]').value.trim().toUpperCase();
    const v = root.querySelector('[data-v2]').value.trim().toUpperCase();
    const w = weighted ? numInput(root, '[data-w]') || 1 : 1;
    if (!u || !v) return ctx.log('Enter both vertices', 'warn');
    ds.addEdge(u, v, w); render(undefined, [u, v]); ctx.log('Added edge ' + u + (directed ? '->' : '—') + v + (weighted ? ' (w=' + w + ')' : '')); ctx.saveHistory({ vertices: ds.vertices() });
  });
  root.querySelector('[data-rv]').addEventListener('click', () => { const v = root.querySelector('[data-v1]').value.trim().toUpperCase(); ds.removeVertex(v); render(); ctx.log('Removed vertex ' + v); });
  root.querySelector('[data-re]').addEventListener('click', () => { const u = root.querySelector('[data-v1]').value.trim().toUpperCase(); const v = root.querySelector('[data-v2]').value.trim().toUpperCase(); ds.removeEdge(u, v); render(); ctx.log('Removed edge ' + u + '—' + v); });
  root.querySelector('[data-random]').addEventListener('click', () => {
    ds.nodes.clear(); ds.adj.clear();
    const n = 6;
    for (let i = 0; i < n; i++) ds.addVertex(String.fromCharCode(65 + i));
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.random() < 0.4) ds.addEdge(String.fromCharCode(65 + i), String.fromCharCode(65 + j), Math.floor(Math.random() * 9) + 1);
    render(); ctx.log('Random graph generated'); ctx.saveHistory({ vertices: ds.vertices() });
  });
  root.querySelector('[data-clear]').addEventListener('click', () => { ds.nodes.clear(); ds.adj.clear(); render(); ctx.log('Cleared', 'warn'); });
  deferRender(render, engine);
  return { root, resize: () => engine.resize(), reset: () => { ds.nodes.clear(); ds.adj.clear(); anim.reset(); } };
}

/* ============================================================
 * SORTING
 * ============================================================ */
function sorting(ctx) {
  const root = document.createElement('div');
  const algoMap = { 'sort-bubble': 'bubbleSort', 'sort-selection': 'selectionSort', 'sort-insertion': 'insertionSort', 'sort-merge': 'mergeSort', 'sort-quick': 'quickSort', 'sort-heap': 'heapSort', 'sort-counting': 'countingSort', 'sort-radix': 'radixSort' };
  root.innerHTML = shell(ctx.topic.name + ' Visualizer',
    '<div class="ctrl"><label>Array (comma-separated)</label><input type="text" data-arr value="5,2,8,1,9,3,7,4,6"/></div>' +
    '<div class="btn-row"><button class="btn btn-primary btn-sm" data-run>Run</button><button class="btn btn-ghost btn-sm" data-random>Random</button></div>' +
    '<button class="btn btn-ghost btn-sm" data-clear>Clear</button>'
  );
  const { engine, stats } = mountEngine(root);
  const anim = mountAnim(root, engine);
  let arr = [5, 2, 8, 1, 9, 3, 7, 4, 6];
  engine.setComplexity(ctx.topic.defaultComplexity.time, ctx.topic.defaultComplexity.space);
  ctx.setExplanation('<p>' + ctx.topic.theory.definition + '</p><p>Watch the bars: <span style="color:' + COLORS.warn + '">yellow</span> = comparing, <span style="color:' + COLORS.error + '">red</span> = swapping, <span style="color:' + COLORS.success + '">green</span> = sorted.</p>');

  function render(step) {
    const w = engine.getWidth(), h = engine.getHeight();
    const data = step ? step.array : arr;
    const max = Math.max(...data, 1);
    const barW = Math.max(20, Math.min(50, (w - 20) / data.length - 6));
    const gap = 6;
    const total = data.length * (barW + gap) - gap;
    const sx = (w - total) / 2 + barW / 2;
    const sorted = new Set(step ? step.sorted : []);
    engine.setElements(data.map((v, i) => {
      const barH = (v / max) * (h - 60) + 20;
      const fill = (step && step.compare && step.compare.includes(i)) ? COLORS.warn : (step && step.swap && step.swap.includes(i)) ? COLORS.error : sorted.has(i) ? COLORS.success : COLORS.primary;
      const stroke = (step && step.compare && step.compare.includes(i)) ? COLORS.warnDark : (step && step.swap && step.swap.includes(i)) ? COLORS.errorDark : COLORS.primaryDark;
      return { id: 'b' + i, kind: 'bar', x: sx + i * (barW + gap), y: h - barH / 2 - 10, w: barW, h: barH, label: String(v), fill, stroke, textColor: '#fff', highlight: (step && step.compare && step.compare.includes(i)) || (step && step.swap && step.swap.includes(i)) };
    }));
    if (step && step.note) stats.innerHTML = '<span>' + step.note + '</span>';
  }
  function run() {
    const fnName = algoMap[ctx.topic.id] || 'bubbleSort';
    const fn = AL[fnName];
    const steps = fn(arr).map((s) => ({ label: s.note, apply: () => { render(s); ctx.log(s.note); } }));
    steps.push({ label: 'Sort complete', apply: () => { ctx.log('Sorting complete', 'success'); ctx.saveHistory(arr); } });
    anim.load(steps); anim.play();
  }
  root.querySelector('[data-run]').addEventListener('click', run);
  root.querySelector('[data-random]').addEventListener('click', () => {
    arr = Array.from({ length: 9 }, () => Math.floor(Math.random() * 99) + 1);
    root.querySelector('[data-arr]').value = arr.join(',');
    render(); ctx.log('Random array generated');
  });
  root.querySelector('[data-clear]').addEventListener('click', () => { arr = []; render(); ctx.log('Cleared', 'warn'); });
  root.querySelector('[data-arr]').addEventListener('change', (e) => {
    arr = e.target.value.split(',').map((s) => parseInt(s.trim())).filter((n) => !Number.isNaN(n));
    render();
  });
  deferRender(render, engine);
  return { root, resize: () => engine.resize(), reset: () => { arr = []; anim.reset(); } };
}

/* ============================================================
 * SEARCHING
 * ============================================================ */
function searching(ctx) {
  const root = document.createElement('div');
  root.innerHTML = shell(ctx.topic.name + ' Visualizer',
    '<div class="ctrl"><label>Array (comma-separated)</label><input type="text" data-arr value="1,3,5,7,9,11,13,15,17,19"/></div>' +
    '<div class="ctrl"><label>Target</label><input type="number" data-target value="13"/></div>' +
    '<div class="btn-row"><button class="btn btn-primary btn-sm" data-run>Search</button><button class="btn btn-ghost btn-sm" data-random>Random</button></div>'
  );
  const { engine } = mountEngine(root);
  const anim = mountAnim(root, engine);
  let arr = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
  engine.setComplexity(ctx.topic.defaultComplexity.time, ctx.topic.defaultComplexity.space);
  ctx.setExplanation('<p>' + ctx.topic.theory.definition + '</p><p><span style="color:' + COLORS.warn + '">Yellow</span> = currently checking, <span style="color:' + COLORS.success + '">green</span> = found, grey = eliminated.</p>');

  function render(step) {
    const w = engine.getWidth(), h = engine.getHeight();
    const data = step ? step.array : arr;
    const boxW = Math.max(30, Math.min(56, (w - 20) / data.length - 6));
    const gap = 6;
    const total = data.length * (boxW + gap) - gap;
    const sx = (w - total) / 2 + boxW / 2;
    engine.setElements(data.map((v, i) => {
      const fill = (step && step.found === i) ? COLORS.success : (step && step.check === i) ? COLORS.warn : (step && step.lo !== undefined && step.hi !== undefined && (i < step.lo || i > step.hi)) ? COLORS.muted : COLORS.primary;
      const stroke = (step && step.found === i) ? COLORS.successDark : (step && step.check === i) ? COLORS.warnDark : COLORS.primaryDark;
      return { id: 's' + i, kind: 'box', x: sx + i * (boxW + gap), y: h / 2, w: boxW, h: boxW, label: String(v), fill, stroke, textColor: '#fff', highlight: (step && step.check === i) || (step && step.found === i) };
    }));
  }
  function run() {
    const target = numInput(root, '[data-target]');
    const fn = ctx.topic.id === 'search-binary' ? AL.binarySearch : AL.linearSearch;
    const steps = fn(arr, target).map((s) => ({ label: s.note, apply: () => { render(s); ctx.log(s.note); } }));
    anim.load(steps); anim.play();
  }
  root.querySelector('[data-run]').addEventListener('click', run);
  root.querySelector('[data-random]').addEventListener('click', () => {
    arr = Array.from({ length: 10 }, () => Math.floor(Math.random() * 99) + 1).sort((a, b) => a - b);
    root.querySelector('[data-arr]').value = arr.join(',');
    render();
  });
  root.querySelector('[data-arr]').addEventListener('change', (e) => {
    arr = e.target.value.split(',').map((s) => parseInt(s.trim())).filter((n) => !Number.isNaN(n));
    render();
  });
  deferRender(render, engine);
  return { root, resize: () => engine.resize(), reset: () => { arr = []; anim.reset(); } };
}

/* ============================================================
 * GRAPH ALGORITHMS
 * ============================================================ */
function graphalgo(ctx) {
  const root = document.createElement('div');
  const algoMap = { 'algo-bfs': 'bfs', 'algo-dfs': 'dfs', 'algo-dijkstra': 'dijkstra', 'algo-prim': 'prim', 'algo-kruskal': 'kruskal', 'algo-topo': 'topologicalSort' };
  const isMST = ctx.topic.id === 'algo-prim' || ctx.topic.id === 'algo-kruskal';
  const isTopo = ctx.topic.id === 'algo-topo';
  root.innerHTML = shell(ctx.topic.name + ' Visualizer',
    '<div class="ctrl"><label>Start vertex</label><input type="text" data-start value="A"/></div>' +
    '<div class="btn-row"><button class="btn btn-primary btn-sm" data-run>Run</button><button class="btn btn-ghost btn-sm" data-random>Random Graph</button></div>' +
    (isTopo ? '<button class="btn btn-ghost btn-sm" data-dag>Random DAG</button>' : '') +
    '<button class="btn btn-ghost btn-sm" data-cycle>Cycle Detection</button><button class="btn btn-ghost btn-sm" data-clear>Clear Graph</button>'
  );
  const { engine } = mountEngine(root);
  const anim = mountAnim(root, engine);
  const ds = new DS.GraphDS({ directed: isTopo || ctx.topic.id === 'algo-dijkstra', weighted: ctx.topic.id === 'algo-dijkstra' || isMST });
  function seed() {
    ds.nodes.clear(); ds.adj.clear();
    ['A', 'B', 'C', 'D', 'E', 'F'].forEach((v) => ds.addVertex(v));
    ds.addEdge('A', 'B', 4); ds.addEdge('A', 'C', 2); ds.addEdge('B', 'D', 5); ds.addEdge('C', 'D', 1); ds.addEdge('D', 'E', 3); ds.addEdge('C', 'F', 6);
  }
  seed();
  engine.setComplexity(ctx.topic.defaultComplexity.time, ctx.topic.defaultComplexity.space);
  ctx.setExplanation('<p>' + ctx.topic.theory.definition + '</p>');

  function render(step) {
    ds.setBounds(engine.getWidth(), engine.getHeight());
    ds.setLayout();
    const visited = new Set(step ? step.visited : []);
    const mstEdges = new Set((step ? step.mstEdges : []).map((e) => e.join('|')));
    engine.setElements(ds.vertices().map((id) => {
      const n = ds.nodes.get(id);
      return { id, kind: 'circle', x: n.x, y: n.y, r: 20, label: id, fill: (step && step.current === id) ? COLORS.highlight : visited.has(id) ? COLORS.success : COLORS.primary, stroke: (step && step.current === id) ? COLORS.highlightDark : COLORS.primaryDark, textColor: '#fff', highlight: step && step.current === id };
    }));
    const edges = []; const seen = new Set();
    for (const [u, list] of ds.adj) for (const { to, weight } of list) {
      const key = ds.directed ? u + '->' + to : [u, to].sort().join('|');
      if (seen.has(key)) continue;
      seen.add(key);
      const isHL = (step && step.edge && ((step.edge[0] === u && step.edge[1] === to) || (!ds.directed && step.edge[0] === to && step.edge[1] === u))) || mstEdges.has([u, to].sort().join('|'));
      edges.push({ id: u + '-' + to, from: u, to, directed: ds.directed, weight: ds.weighted ? weight : undefined, highlight: isHL });
    }
    engine.setEdges(edges);
  }
  function run() {
    const start = (root.querySelector('[data-start]').value.trim().toUpperCase()) || 'A';
    if (!ds.nodes.has(start)) return ctx.log('Vertex ' + start + ' not found', 'error');
    const fnName = algoMap[ctx.topic.id];
    const fn = AL[fnName];
    const steps = isTopo ? fn(ds.adj) : fnName === 'kruskal' ? fn(ds.adj, ds.directed) : fn(ds.adj, start);
    const animSteps = steps.map((s) => ({ label: s.note, apply: () => { render(s); ctx.log(s.note); } }));
    anim.load(animSteps); anim.play();
  }
  root.querySelector('[data-run]').addEventListener('click', run);
  root.querySelector('[data-random]').addEventListener('click', () => {
    ds.nodes.clear(); ds.adj.clear();
    const n = 6;
    for (let i = 0; i < n; i++) ds.addVertex(String.fromCharCode(65 + i));
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.random() < 0.45) ds.addEdge(String.fromCharCode(65 + i), String.fromCharCode(65 + j), Math.floor(Math.random() * 9) + 1);
    render(); ctx.log('Random graph generated');
  });
  const dagBtn = root.querySelector('[data-dag]');
  if (dagBtn) dagBtn.addEventListener('click', () => {
    ds.nodes.clear(); ds.adj.clear();
    const n = 6;
    for (let i = 0; i < n; i++) ds.addVertex(String.fromCharCode(65 + i));
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.random() < 0.4) ds.addEdge(String.fromCharCode(65 + i), String.fromCharCode(65 + j), 1);
    render(); ctx.log('Random DAG generated');
  });
  root.querySelector('[data-cycle]').addEventListener('click', () => {
    const steps = AL.detectCycle(ds.adj, ds.directed);
    const animSteps = steps.map((s) => ({ label: s.note, apply: () => { render(s); ctx.log(s.note); } }));
    anim.load(animSteps); anim.play();
  });
  root.querySelector('[data-clear]').addEventListener('click', () => { ds.nodes.clear(); ds.adj.clear(); render(); ctx.log('Cleared', 'warn'); });
  deferRender(render, engine);
  return { root, resize: () => engine.resize(), reset: () => { ds.nodes.clear(); ds.adj.clear(); anim.reset(); } };
}
