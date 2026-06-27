/* ============================================================
 * dataStructures/index.js — Pure data structure classes.
 * Each exposes operations + a snapshot for visualization.
 * ============================================================ */

export class ArrayDS {
  constructor() { this.data = []; }
  insert(index, value) { const i = Math.max(0, Math.min(index, this.data.length)); this.data.splice(i, 0, value); }
  deleteAt(index) { return this.data.splice(index, 1)[0]; }
  search(value) { return this.data.indexOf(value); }
  traverse() { return this.data.slice(); }
  set(values) { this.data = values.slice(); }
  snapshot() { return this.data.slice(); }
}

export class StackDS {
  constructor() { this.items = []; }
  push(v) { this.items.push(v); }
  pop() { return this.items.pop(); }
  peek() { return this.items[this.items.length - 1]; }
  size() { return this.items.length; }
  set(values) { this.items = values.slice(); }
  snapshot() { return this.items.slice(); }
}

export class QueueDS {
  constructor() { this.items = []; }
  enqueue(v) { this.items.push(v); }
  dequeue() { return this.items.shift(); }
  front() { return this.items[0]; }
  rear() { return this.items[this.items.length - 1]; }
  size() { return this.items.length; }
  set(values) { this.items = values.slice(); }
  snapshot() { return this.items.slice(); }
}

export class PriorityQueueDS {
  constructor() { this.items = []; }
  enqueue(v, p) { this.items.push({ v, p }); this.items.sort((a, b) => a.p - b.p); }
  dequeue() { return this.items.shift(); }
  set(items) { this.items = items.slice(); }
  snapshot() { return this.items.slice(); }
}

export class DequeDS {
  constructor() { this.items = []; }
  pushFront(v) { this.items.unshift(v); }
  pushBack(v) { this.items.push(v); }
  popFront() { return this.items.shift(); }
  popBack() { return this.items.pop(); }
  set(values) { this.items = values.slice(); }
  snapshot() { return this.items.slice(); }
}

export class LinkedListDS {
  constructor(opts = {}) {
    this.head = null;
    this.tail = null;
    this.doubly = opts.doubly ?? false;
    this.circular = opts.circular ?? false;
  }

  insertHead(v) {
    const n = { val: v, next: this.head, prev: null };
    if (this.head) {
      if (this.doubly) this.head.prev = n;
      this.head = n;
    } else {
      this.head = n;
      this.tail = n;
    }
    if (this.circular) this.fixCircular();
  }

  insertTail(v) {
    const n = { val: v, next: null, prev: null };
    if (!this.tail) {
      this.head = n;
      this.tail = n;
    } else {
      this.tail.next = n;
      if (this.doubly) n.prev = this.tail;
      this.tail = n;
    }
    if (this.circular) this.fixCircular();
  }

  fixCircular() {
    if (!this.head || !this.tail) return;
    this.tail.next = this.head;
    if (this.doubly) this.head.prev = this.tail;
  }

  delete(v) {
    let cur = this.head;
    let guard = 0;
    while (cur && guard < 1000) {
      if (cur.val === v) {
        if (cur.prev) cur.prev.next = cur.next;
        else this.head = cur.next;
        if (cur.next) {
          if (this.doubly) cur.next.prev = cur.prev;
        } else this.tail = cur.prev;
        if (this.circular && this.tail) this.tail.next = this.head;
        if (this.circular && this.doubly && this.head) this.head.prev = this.tail;
        return true;
      }
      cur = cur.next;
      guard++;
      if (this.circular && cur === this.head) break;
    }
    return false;
  }

  search(v) {
    let cur = this.head;
    let i = 0;
    let guard = 0;
    while (cur && guard < 1000) {
      if (cur.val === v) return i;
      cur = cur.next;
      i++;
      guard++;
      if (this.circular && cur === this.head) break;
    }
    return -1;
  }

  traverse() {
    const out = [];
    let cur = this.head;
    let guard = 0;
    while (cur && guard < 1000) {
      out.push(cur.val);
      cur = cur.next;
      guard++;
      if (this.circular && cur === this.head) break;
    }
    return out;
  }

  set(values) {
    this.head = null;
    this.tail = null;
    for (const v of values) this.insertTail(v);
  }

  snapshot() { return this.traverse(); }
}

export class BSTDS {
  constructor() { this.root = null; }

  insert(v) { this.root = this._insert(this.root, v); }
  _insert(node, v) {
    if (!node) return { val: v, left: null, right: null, height: 1 };
    if (v < node.val) node.left = this._insert(node.left, v);
    else if (v > node.val) node.right = this._insert(node.right, v);
    return node;
  }

  search(v) {
    let cur = this.root;
    while (cur) {
      if (v === cur.val) return true;
      cur = v < cur.val ? cur.left : cur.right;
    }
    return false;
  }

  delete(v) { this.root = this._delete(this.root, v); }
  _delete(node, v) {
    if (!node) return null;
    if (v < node.val) node.left = this._delete(node.left, v);
    else if (v > node.val) node.right = this._delete(node.right, v);
    else {
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      const succ = this._min(node.right);
      node.val = succ;
      node.right = this._delete(node.right, succ);
    }
    return node;
  }
  _min(node) { while (node.left) node = node.left; return node.val; }

  inorder() { const out = []; const walk = (n) => { if (!n) return; walk(n.left); out.push(n.val); walk(n.right); }; walk(this.root); return out; }
  preorder() { const out = []; const walk = (n) => { if (!n) return; out.push(n.val); walk(n.left); walk(n.right); }; walk(this.root); return out; }
  postorder() { const out = []; const walk = (n) => { if (!n) return; walk(n.left); walk(n.right); out.push(n.val); }; walk(this.root); return out; }

  set(values) { this.root = null; for (const v of values) this.insert(v); }
}

export class AVLDS {
  constructor() { this.root = null; this.lastRotation = ''; }

  h(n) { return n?.height ?? 0; }
  update(n) { n.height = 1 + Math.max(this.h(n.left), this.h(n.right)); }
  bf(n) { return n ? this.h(n.left) - this.h(n.right) : 0; }

  rotateRight(y) {
    const x = y.left;
    const T2 = x.right;
    x.right = y;
    y.left = T2;
    this.update(y);
    this.update(x);
    this.lastRotation = 'LL (Right Rotate)';
    return x;
  }

  rotateLeft(x) {
    const y = x.right;
    const T2 = y.left;
    y.left = x;
    x.right = T2;
    this.update(x);
    this.update(y);
    this.lastRotation = 'RR (Left Rotate)';
    return y;
  }

  insert(v) {
    this.lastRotation = '';
    this.root = this._insert(this.root, v);
    return this.lastRotation;
  }

  _insert(node, v) {
    if (!node) return { val: v, left: null, right: null, height: 1 };
    if (v < node.val) node.left = this._insert(node.left, v);
    else if (v > node.val) node.right = this._insert(node.right, v);
    else return node;
    this.update(node);
    const balance = this.bf(node);
    if (balance > 1 && v < node.left.val) return this.rotateRight(node);
    if (balance < -1 && v > node.right.val) return this.rotateLeft(node);
    if (balance > 1 && v > node.left.val) {
      this.lastRotation = 'LR (Left-Right Rotate)';
      node.left = this.rotateLeft(node.left);
      return this.rotateRight(node);
    }
    if (balance < -1 && v < node.right.val) {
      this.lastRotation = 'RL (Right-Left Rotate)';
      node.right = this.rotateRight(node.right);
      return this.rotateLeft(node);
    }
    return node;
  }

  inorder() { const out = []; const walk = (n) => { if (!n) return; walk(n.left); out.push(n.val); walk(n.right); }; walk(this.root); return out; }

  set(values) { this.root = null; for (const v of values) this.insert(v); }
}

export class HeapDS {
  constructor(kind = 'min') { this.kind = kind; this.data = []; }

  insert(v) { this.data.push(v); this.bubbleUp(this.data.length - 1); }
  extract() {
    if (!this.data.length) return undefined;
    const top = this.data[0];
    const last = this.data.pop();
    if (this.data.length) { this.data[0] = last; this.sinkDown(0); }
    return top;
  }
  peek() { return this.data[0]; }
  cmp(a, b) { return this.kind === 'min' ? a < b : a > b; }
  bubbleUp(i) {
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.cmp(this.data[i], this.data[p])) { [this.data[i], this.data[p]] = [this.data[p], this.data[i]]; i = p; } else break;
    }
  }
  sinkDown(i) {
    const n = this.data.length;
    while (true) {
      const l = i * 2 + 1, r = i * 2 + 2;
      let best = i;
      if (l < n && this.cmp(this.data[l], this.data[best])) best = l;
      if (r < n && this.cmp(this.data[r], this.data[best])) best = r;
      if (best === i) break;
      [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
      i = best;
    }
  }
  heapify() { for (let i = (this.data.length >> 1) - 1; i >= 0; i--) this.sinkDown(i); }
  set(values) { this.data = values.slice(); this.heapify(); }
  snapshot() { return this.data.slice(); }
}

export class GraphDS {
  constructor(opts = {}) {
    this.directed = opts.directed ?? false;
    this.weighted = opts.weighted ?? false;
    this.nodes = new Map();
    this.adj = new Map();
    this.width = 400;
    this.height = 300;
  }

  addVertex(id, x = 0, y = 0) {
    if (!this.nodes.has(id)) { this.nodes.set(id, { id, x, y }); this.adj.set(id, []); }
  }

  addEdge(from, to, weight = 1) {
    if (!this.nodes.has(from)) this.addVertex(from);
    if (!this.nodes.has(to)) this.addVertex(to);
    this.adj.get(from).push({ to, weight });
    if (!this.directed) this.adj.get(to).push({ to: from, weight });
  }

  removeVertex(id) {
    this.nodes.delete(id);
    this.adj.delete(id);
    for (const [k, list] of this.adj) this.adj.set(k, list.filter((e) => e.to !== id));
  }

  removeEdge(from, to) {
    this.adj.set(from, (this.adj.get(from) ?? []).filter((e) => e.to !== to));
    if (!this.directed) this.adj.set(to, (this.adj.get(to) ?? []).filter((e) => e.to !== from));
  }

  neighbors(id) { return this.adj.get(id) ?? []; }
  vertices() { return [...this.nodes.keys()]; }

  setBounds(w, h) { this.width = w; this.height = h; }

  setLayout() {
    const vs = this.vertices();
    const n = vs.length;
    if (n === 0) return;
    const cx = this.width / 2;
    const cy = this.height / 2;
    const r = Math.min(this.width, this.height) * 0.35;
    vs.forEach((id, i) => {
      const ang = (i / n) * Math.PI * 2 - Math.PI / 2;
      const node = this.nodes.get(id);
      node.x = cx + r * Math.cos(ang);
      node.y = cy + r * Math.sin(ang);
    });
  }
}
