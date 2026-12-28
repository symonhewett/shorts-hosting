const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async()=>{
  const times=process.argv.slice(2).map(Number);
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']});
  const p=await b.newPage({viewport:{width:1080,height:1920}});
  p.on('console',m=>console.log('console:',m.text())); p.on('pageerror',e=>console.log('ERR',e.message));
  await p.goto('http://localhost:8765/index.html');
  await p.waitForFunction('window.READY===true',null,{timeout:60000});
  for(const t of times){ const s=Date.now(); await p.evaluate(t=>window.frame(t),t); await p.screenshot({path:`/root/work/still_${t}.png`}); console.log(t,Date.now()-s,'ms'); }
  await b.close();
})();
