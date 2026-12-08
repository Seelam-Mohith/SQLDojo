/* Shared loader: existing practice and Sprint use the same SQL.js runtime. */
const SQLRuntime = (() => {
  let pending;
  return {
    load() {
      return pending ||= (typeof initSqlJs === 'function'
        ? initSqlJs({ locateFile: file => 'https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/' + file })
        : Promise.reject(new Error('SQL engine unavailable. Check your connection and reload.')));
    },
    database(engine, seed) {
      const database = new engine.Database();
      try { database.run(seed); return database; }
      catch (error) { database.close(); throw error; }
    }
  };
})();
