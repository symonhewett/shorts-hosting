const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const [,, from, to, step] = process.argv; const fs=require('fs'); fs.mkdirSync('/root/work/frames',{recursive:true});
(async()=>{
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']});
  const p=await b.newPage({viewport:{width:1080,height:1920}});
  p.on('pageerror',e=>console.log('ERR',e.message));
  await p.goto('http://localhost:8765/index.html'); await p.waitForFunction('window.READY===true',null,{timeout:60000});
  for(let f=+from; f<+to; f+=+step){ await p.evaluate(t=>window.frame(t),f/30); await p.screenshot({path:`/root/work/frames/f${String(f).padStart(4,'0')}.png`}); if(f%60<+step) console.log('frame',f); }
  console.log('DONE',from); await b.close();
})();
