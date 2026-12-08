/* SQL execution and output comparison, shared by the UI and verification script. */
const SprintCore = (() => {
  function execute(engine, seed, sql) {
    if (!/^\s*(?:(?:--[^\n]*(?:\n|$)|\/\*[\s\S]*?\*\/)\s*)*(SELECT|WITH)\b/i.test(sql)) {
      throw new Error('Use one SELECT or WITH query. The practice database is read-only.');
    }
    const db = SQLRuntime.database(engine, seed);
    try {
      db.run('PRAGMA query_only=ON');
      let result, statements = 0;
      for (const statement of db.iterateStatements(sql)) {
        if (++statements > 1) throw new Error('Run one query at a time.');
        const columns = statement.getColumnNames(), values = [];
        while (statement.step()) {
          if (values.length >= 5000) throw new Error('Result exceeds 5,000 rows. Narrow your query.');
          values.push(statement.get());
        }
        result = {columns, values};
      }
      if (!result?.columns.length) throw new Error('The query must return a result table.');
      return result;
    } finally { db.close(); }
  }
  const normalize = value => typeof value === 'number' ? Math.round(value * 1e8) / 1e8 : value;
  function compare(actual, expected, ordered) {
    if (actual.columns.length !== expected.columns.length) return 'The number of output columns differs. Select exactly the requested columns.';
    if (actual.columns.some((column, i) => column.toLowerCase() !== expected.columns[i].toLowerCase())) return 'Column names or their positions differ. Use the requested aliases and column order.';
    if (actual.values.length !== expected.values.length) return 'The row count differs. Check filters, join cardinality, ties and duplicate rows.';
    const rows = result => result.values.map(row => JSON.stringify(row.map(normalize)));
    const a = rows(actual), b = rows(expected);
    if (!ordered) { a.sort(); b.sort(); }
    if (JSON.stringify(a) !== JSON.stringify(b)) return ordered
      ? 'Values or row order differ. Check the requested ORDER BY and tie-breakers.'
      : 'Result values differ. Check NULL handling, arithmetic and the required grouping.';
    return '';
  }
  function check(engine, course, problem, sql) {
    const actual = execute(engine, course.seed, sql);
    const expected = execute(engine, course.seed, problem.sql);
    let feedback = compare(actual, expected, problem.ordered);
    if (!feedback) {
      for (const variant of course.variants) {
        const seed = course.seed + variant;
        try {
          feedback = compare(execute(engine, seed, sql), execute(engine, seed, problem.sql), problem.ordered);
        } catch (error) { feedback = error.message; }
        if (feedback) { feedback = 'The sample passes, but an additional dataset fails. ' + feedback; break; }
      }
    }
    return {actual, correct: !feedback, feedback};
  }
  return {execute, compare, check};
})();
if (typeof module !== 'undefined') module.exports = SprintCore;
