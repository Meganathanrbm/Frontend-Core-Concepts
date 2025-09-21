class LRUcache {
  constructor(limit = 5) {
    this.limit = limit;
    this.map = new Map();
  }
  get(key) {
    if (!this.map.get(key)) return "no key found";
    const value = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, value);
    return this.map.get(key);
  }

  set(key, value) {
    if (this.map.get(key)) {
      this.map.delete(key);
    }
    if (this.map.size >= this.limit) {
      const oldestOne = this.map.keys().next();
      this.map.delete(oldestOne);
    }
    this.map.set(key, value);
  }
}
