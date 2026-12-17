// Demo storage (this browser only). Replace these two functions with Firebase.
const Store = {
  async add(list, item) {
    const all = await this.list(list);
    all.push(item);
    localStorage.setItem(list, JSON.stringify(all));
  },
  async list(list) {
    try { return JSON.parse(localStorage.getItem(list)) || []; }
    catch { return []; }
  }
};
