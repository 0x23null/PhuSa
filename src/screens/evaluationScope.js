// Imported first and only in the evaluation bundle. Paths on GitHub Pages share
// one origin. Scope this document's Storage bindings before any screen modules
// run, including the legacy workout scripts compiled with new Function().
const prefix = 'phusa_eval3d:';
const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
const staging = location.origin === 'https://0x23null.github.io' &&
  /^\/PhuSa\/evaluation\/(?:index\.html)?$/.test(location.pathname);
if (!loopback && !staging) {
  document.getElementById('app').textContent = 'Bản đánh giá chỉ mở tại địa chỉ thử nghiệm Phù Sa.';
  throw new Error('Outside the evaluation site');
}

function scoped(getStorage) {
  function keys() {
    const storage = getStorage();
    return Array.from({ length: storage.length }, (_, i) => storage.key(i))
      .filter(key => key?.startsWith(prefix));
  }
  return {
    get length() { return keys().length; },
    key: i => keys()[i]?.slice(prefix.length) ?? null,
    getItem: key => getStorage().getItem(prefix + key),
    setItem: (key, value) => getStorage().setItem(prefix + key, value),
    removeItem: key => getStorage().removeItem(prefix + key),
    clear() {
      for (const key of keys()) getStorage().removeItem(key);
    },
  };
}

for (const name of ['localStorage', 'sessionStorage']) {
  // Keep blocked storage lazy so the app's existing try/catch fallbacks work.
  const read = Object.getOwnPropertyDescriptor(window, name).get.bind(window);
  Object.defineProperty(window, name, { value: scoped(read) });
}

// Only propagate changes from other staging tabs to desk/staff subscribers.
window.addEventListener('storage', event => {
  if (!event.isTrusted || event.key === null) return;
  event.stopImmediatePropagation();
  if (event.key.startsWith(prefix)) {
    const { oldValue, newValue, url } = event;
    window.dispatchEvent(new StorageEvent('storage', {
      key: event.key.slice(prefix.length), oldValue, newValue, url,
    }));
  }
}, true);
