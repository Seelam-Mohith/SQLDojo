const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const assert = require('node:assert/strict');
const course = require('../sprint-data.js');
const root = path.join(__dirname, '..');
const scope = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(root, 'sql-engine.js'), 'utf8') + '\nglobalThis.runtime = SQLRuntime;', scope);
vm.runInContext(fs.readFileSync(path.join(root, 'sprint-core.js'), 'utf8') + '\nglobalThis.core = SprintCore;', scope);

async function main() {
  // Pass the existing SQL.js JS/WASM files, or use a locally installed sql.js.
  const init = require(process.argv[2] ? path.resolve(process.argv[2]) : 'sql.js');
  const engine = await init(process.argv[3] ? {wasmBinary:fs.readFileSync(process.argv[3])} : {});
  const {execute, check, compare} = scope.core;
  assert.equal(course.topics.length, 20);
  assert.equal(new Set(course.topics.flatMap(t => t.problems.map(p => p.id))).size, 80);
  let queries = 0;
  for (const topic of course.topics) {
    assert.equal(topic.problems.length, 4);
    for (const field of ['definition','explanation','syntax','differences','mistakes']) assert.ok(topic[field].length > 30);
    assert.ok(topic.qa.length >= 2);
    // Verify every executable syntax snippet too, not only reference answers.
    for (const extra of ['', ...course.variants]) {
      const d = scope.runtime.database(engine, course.seed + extra);
      try { d.exec(topic.syntax); } finally { d.close(); }
    }
    for (const p of topic.problems) {
      for (const extra of ['', ...course.variants]) {
        const output = execute(engine, course.seed + extra, p.sql);
        assert.ok(output.columns.length, p.id);
        queries++;
      }
      assert.equal(check(engine, course, p, p.sql).correct, true, p.id);
      assert.equal(check(engine, course, p, p.sql.replace(/;\s*$/, '') + '\n-- equivalent formatting').correct, true, p.id);
    }
  }
  assert.equal(check(engine, course, course.topics[3].problems[0], 'SELECT 8 AS headcount').correct, false, 'Hardcoded sample count must fail another fixture');
  assert.equal(check(engine, course, course.topics[0].problems[0], 'SELECT id AS other,name FROM Employees').correct, false, 'Columns validated');
  assert.equal(check(engine, course, course.topics[0].problems[1], 'SELECT department_id FROM Employees').correct, false, 'Duplicates validated');
  assert.equal(check(engine, course, course.topics[2].problems[0], 'SELECT id,name,salary FROM Employees ORDER BY salary ASC,id LIMIT 3').correct, false, 'Ordered output validated');
  assert.equal(check(engine, course, course.topics[0].problems[0], 'SELECT id,name FROM Employees ORDER BY id DESC').correct, true, 'Unordered problems accept alternate order');
  assert.throws(() => execute(engine, course.seed, 'SELECT id FROM Employees; DELETE FROM Employees;'), /one query/);
  assert.throws(() => execute(engine, course.seed, 'DELETE FROM Employees'), /SELECT or WITH/);
  assert.throws(() => execute(engine, course.seed, 'SELECT no_such_column FROM Employees'), /no such column/);
  const empty = execute(engine, course.seed, 'SELECT id,name FROM Employees WHERE 1=0');
  assert.equal(empty.columns.join(','), 'id,name', 'Empty result retains schema');
  assert.equal(empty.values.length, 0);
  assert.ok(compare({columns:['n'],values:[[null]]},{columns:['n'],values:[[0]]},false), 'NULL differs from zero');
  assert.ok(compare({columns:['n'],values:[[1],[1]]},{columns:['n'],values:[[1],[2]]},false), 'Multiset comparison retains duplicates');
  // Existing practice still executes with the shared database factory.
  const oldScope = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(root,'data.js'),'utf8') + '\nglobalThis.data=DATA;', oldScope);
  for (const q of oldScope.data.questions) {
    const d = scope.runtime.database(engine, oldScope.data.seed);
    try { d.exec(q.sql); } finally { d.close(); }
  }
  for (const chapter of oldScope.data.chapters) {
    for (const example of chapter.examples || []) {
      const d = scope.runtime.database(engine, oldScope.data.seed);
      try { d.exec(example.sql); } finally { d.close(); }
    }
  }
  console.log(`Passed: 20 topics, 80 solutions on 3 datasets (${queries} queries), all syntax snippets, equivalent answers, validation edge cases, and all existing practice solutions/worked examples.`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
