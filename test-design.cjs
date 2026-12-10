const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {createServer}=require('./server.cjs');

async function main(){
 fs.mkdirSync('artifacts',{recursive:true});fs.mkdirSync('docs/images',{recursive:true});
 const server=createServer({port:4176});await new Promise(r=>server.listen(4176,'127.0.0.1',r));
 const browser=await chromium.launch({headless:true});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:1100}});const errors=[];let requests=0;
  page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(new URL(r.url()).pathname.startsWith('/api/'))requests++;});
  await page.goto('http://127.0.0.1:4176/?demo=1#home');await page.locator('.focus-hero').waitFor();
  assert.equal(await page.locator('.stat strong').first().textContent(),'6 篇');
  await page.screenshot({path:'artifacts/design-home.png',fullPage:true});
  await page.locator('a[href="#library"]').first().click();await page.waitForFunction(()=>document.querySelectorAll('.note-card').length===6);
  await page.screenshot({path:'artifacts/design-library.png',fullPage:true});
  await page.locator('#search').fill('feedback');assert.equal(await page.locator('.note-card').count(),1);await page.locator('#search').fill('');
  await page.locator('a[href="#review"]').click();await page.locator('[data-action="start-review"]').click();await page.locator('[data-action="reveal"]').click();
  await page.screenshot({path:'artifacts/design-review.png',fullPage:true});await page.locator('[data-rate="good"]').click();
  await page.locator('a[href="#tasks"]').click();await page.waitForFunction(()=>document.querySelectorAll('.task-card').length===4);
  await page.locator('a[href="#connect"]').first().click();await page.locator('.demo-integration').waitFor();
  await page.screenshot({path:'artifacts/design-connect.png',fullPage:true});await page.locator('[data-demo-save]').click();
  assert.equal(requests,0,'Demo must never call Canvas, AI, or config APIs');
  assert.equal(await page.evaluate(()=>localStorage.getItem('shizhi-public-workspace-v1')),null,'Demo must not write personal storage');
  await page.setViewportSize({width:390,height:844});
  for(const route of ['home','library','review','tasks','connect','about']){await page.goto('http://127.0.0.1:4176/?demo=1#'+route);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Mobile overflow on '+route);await page.screenshot({path:'artifacts/mobile-'+route+'.png',fullPage:true});}
  await page.goto('http://127.0.0.1:4176/#home');assert.equal(await page.locator('.stat strong').first().textContent(),'0 篇');
  await page.setViewportSize({width:1440,height:1100});await page.screenshot({path:'artifacts/design-empty.png',fullPage:true});
  assert.deepEqual(errors,[]);
  console.log('PASS: demo isolation, no API calls, search/review/save flow, mobile layouts, blank workspace, no JS errors.');
 }finally{await browser.close();await new Promise(r=>server.close(r));}
}
main().catch(e=>{console.error(e);process.exit(1)});
