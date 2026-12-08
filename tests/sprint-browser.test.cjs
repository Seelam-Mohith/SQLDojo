/* No package dependencies. Uses a locally installed Chrome/Edge via DevTools. */
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const {spawn} = require('node:child_process');
const assert = require('node:assert/strict');
const course = require('../sprint-data.js');
const root = path.resolve(__dirname, '..');
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const files = {js:process.argv[2], wasm:process.argv[3]};
if (!files.js || !files.wasm) throw new Error('Pass paths to sql-wasm.js and sql-wasm.wasm.');
const browserPath = process.env.BROWSER_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'codex-sprint-browser-'));
let browser, socket;
const errors = [], pending = new Map();
let serial = 0;
const server = http.createServer((request, response) => {
  let file = path.resolve(root, '.' + decodeURIComponent(request.url.split('?')[0]));
  if (!file.startsWith(root + path.sep) && file !== root) { response.writeHead(403).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    if (!request.url.split('?')[0].endsWith('/')) { response.writeHead(301,{Location:request.url+'/'}).end(); return; }
    file = path.join(file,'index.html');
  }
  if (!fs.existsSync(file)) { response.writeHead(404).end(); return; }
  const types = {'.js':'text/javascript','.html':'text/html','.css':'text/css','.svg':'image/svg+xml'};
  response.writeHead(200, {'Content-Type':types[path.extname(file)] || 'application/octet-stream'});
  fs.createReadStream(file).pipe(response);
});
function send(method, params = {}) {
  const id = ++serial;
  return new Promise((resolve,reject) => {
    const timeout = setTimeout(() => {pending.delete(id); reject(new Error('DevTools timeout: '+method));}, 20000);
    pending.set(id,{resolve:value=>{clearTimeout(timeout);resolve(value);},reject});
    socket.send(JSON.stringify({id,method,params}));
  });
}
async function evaluate(expression) {
  const result = await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text + ': ' + result.exceptionDetails.exception?.description);
  return result.result.value;
}
async function until(expression) {
  for (let i=0;i<100;i++) { if (await evaluate(expression)) return; await delay(100); }
  throw new Error('Timed out: '+expression);
}
async function click(selector) { await evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`); }
async function draft(id, sql) {
  await evaluate(`(() => {const editor=document.querySelector('[data-query="${id}"]');editor.value=${JSON.stringify(sql)};editor.dispatchEvent(new Event('input',{bubbles:true}));})()`);
}
async function main() {
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const port = server.address().port;
  browser = spawn(browserPath,['--headless=new','--remote-debugging-port=0','--remote-allow-origins=*','--no-first-run','--disable-gpu','--user-data-dir='+profile,'about:blank'],{windowsHide:true,stdio:'ignore'});
  const active = path.join(profile,'DevToolsActivePort');
  for(let i=0;i<100 && !fs.existsSync(active);i++) await delay(100);
  const debugPort = Number(fs.readFileSync(active,'utf8').split('\n')[0]);
  const targets = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
  socket = new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
  await new Promise(resolve=>socket.addEventListener('open',resolve,{once:true}));
  socket.addEventListener('message', async event => {
    const message = JSON.parse(event.data);
    if(message.id) {
      const request = pending.get(message.id); pending.delete(message.id);
      if(request) message.error ? request.reject(new Error(message.error.message)) : request.resolve(message.result);
    }
    if(message.method==='Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
    if(message.method==='Fetch.requestPaused') {
      const {requestId,request} = message.params;
      const wasm = request.url.endsWith('.wasm'), js = request.url.includes('/sql-wasm.js');
      // Serve the exact downloaded runtime locally. No live CDN needed for browser QA.
      const body = wasm ? fs.readFileSync(files.wasm) : js ? fs.readFileSync(files.js) : Buffer.from('');
      await send('Fetch.fulfillRequest',{requestId,responseCode:200,responseHeaders:[{name:'Content-Type',value:wasm?'application/wasm':'text/javascript'},{name:'Access-Control-Allow-Origin',value:'*'}],body:body.toString('base64')});
    }
  });
  await send('Runtime.enable'); await send('Page.enable');
  await send('Fetch.enable',{patterns:[{urlPattern:'https://cdn.jsdelivr.net/*'}]});
  await send('Emulation.setDeviceMetricsOverride',{width:1366,height:900,deviceScaleFactor:1,mobile:false});
  await send('Page.navigate',{url:`http://127.0.0.1:${port}/sql-sprint`});
  await until(`document.querySelector('[data-expected="1-1"] table') !== null`);
  assert.equal(await evaluate('document.querySelectorAll(".sprint-problem").length'),4);
  assert.equal(await evaluate('document.querySelectorAll("#sprint-topics button").length'),20);
  assert.equal(await evaluate('document.querySelectorAll(".sprint-problem details[open]").length'),0);
  assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'),true);
  await draft('1-1','SELECT id,name FROM Employees ORDER BY id DESC;');
  await click('[data-action="run"][data-id="1-1"]');
  await until(`document.querySelector('#result-1-1 table') !== null`);
  await click('[data-action="check"][data-id="1-1"]');
  await until(`document.querySelector('#result-1-1').textContent.includes('Correct Answer')`);
  assert.equal(await evaluate(`document.querySelector('[data-completed="1-1"]').checked`),true);
  await draft('1-2','SELECT no_such_field FROM Employees;');
  await click('[data-action="run"][data-id="1-2"]');
  await until(`document.querySelector('#result-1-2').textContent.includes('no such column')`);
  await click('[data-action="reset-query"][data-id="1-2"]');
  assert.ok((await evaluate(`document.querySelector('[data-query="1-2"]').value`)).startsWith('--'));
  await click('[data-action="topic"][data-topic="18"]');
  await until(`document.querySelector('[data-expected="18-1"] table') !== null`);
  assert.ok((await evaluate('location.pathname')).endsWith('/sql-sprint/'),'Hash navigation must preserve the route despite <base>');
  await send('Page.reload');
  await until(`document.querySelector('[data-expected="18-1"] table') !== null`);
  assert.ok((await evaluate('document.querySelector("#sprint-progress").textContent')).includes('1/80'));
  await click('[data-action="topic"][data-topic="1"]');
  await until(`document.querySelector('[data-query="1-1"]') !== null`);
  assert.equal(await evaluate(`document.querySelector('[data-query="1-1"]').value`),'SELECT id,name FROM Employees ORDER BY id DESC;');
  // Manual completion and uncompletion persist independently of query drafts.
  await click('[data-completed="1-2"]');
  assert.ok((await evaluate('document.querySelector("#sprint-progress").textContent')).includes('2/80'));
  await click('[data-completed="1-2"]');
  // Validate every topic renders in browser, including fixture/expected output tables.
  for (const topic of course.topics) {
    await click(`[data-action="topic"][data-topic="${topic.id}"]`);
    await until(`document.querySelector('[data-expected="${topic.id}-4"] table') !== null`);
    assert.equal(await evaluate('document.querySelectorAll(".sprint-problem").length'),4);
    assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'),true, 'Desktop overflow topic '+topic.id);
  }
  for(const width of [768,390]) {
    await send('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<600});
    for(const topic of [1,10,17,20]) {
      await click(`[data-action="topic"][data-topic="${topic}"]`);
      await until(`document.querySelector('[data-expected="${topic}-4"] table') !== null`);
      assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'),true,`Overflow at ${width}px topic ${topic}`);
    }
  }
  if (process.argv[4]) {
    for (const [label,width] of [['desktop',1366],['mobile',390]]) {
      await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<600});
      await click('[data-action="topic"][data-topic="18"]');
      await until(`document.querySelector('[data-expected="18-4"] table') !== null`);
      const screenshot = await send('Page.captureScreenshot',{format:'png'});
      fs.writeFileSync(process.argv[4]+'-'+label+'.png',Buffer.from(screenshot.data,'base64'));
    }
  }
  // Confirm cancellation and acceptance for the destructive Sprint-only reset.
  await evaluate('window.confirm=()=>false'); await click('[data-action="reset-progress"]');
  assert.ok((await evaluate('document.querySelector("#sprint-progress").textContent')).includes('1/80'));
  await evaluate('window.confirm=()=>true'); await click('[data-action="reset-progress"]');
  assert.ok((await evaluate('document.querySelector("#sprint-progress").textContent')).includes('0/80'));
  await send('Page.navigate',{url:`http://127.0.0.1:${port}/`});
  await until('document.querySelector("#nav a") !== null');
  assert.ok((await evaluate('document.querySelector("#app h1").textContent')).includes('Prepare'));
  for(const view of ['Study','Practice','Playground']) {
    await send('Page.navigate',{url:`http://127.0.0.1:${port}/?view=${view}`});
    await until(`document.querySelector('#nav .active')?.textContent===${JSON.stringify(view)}`);
    if(view!=='Study') await until('document.querySelector("#schema button") !== null');
  }
  assert.equal(errors.length,0,errors.join('\n'));
  console.log('Passed: browser navigation, all 20 topics, 4 cards per topic, execution/errors, answer checking, completion, drafts and resume after reload, reset confirmation, existing pages, and no overflow at desktop/tablet/mobile sizes.');
}
main().catch(error=>{console.error(error);process.exitCode=1;}).finally(async()=>{
  if(socket) socket.close();
  if(browser) browser.kill();
  server.close();
  await delay(500);
  const resolved=path.resolve(profile), temp=path.resolve(os.tmpdir());
  if(path.dirname(resolved)===temp && path.basename(resolved).startsWith('codex-sprint-browser-')) {
    try {fs.rmSync(resolved,{recursive:true,force:true,maxRetries:3,retryDelay:200});} catch {}
  }
});
