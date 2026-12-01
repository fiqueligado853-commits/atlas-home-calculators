const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const tools=require('../data/tools.json');
const inventory=require('../data/inventory.json');
const policies=require('../data/policies.json');
const origin='https://atlas-home-calculators.pages.dev';
const active=new Set(tools.map(t=>t.slug));
const paths=['/',...tools.map(t=>'/'+t.slug+'/'),...Object.keys(inventory).map(c=>'/category/'+c.toLowerCase().replaceAll(' ','-')+'/'),...Object.keys(policies).map(p=>'/'+p+'/')];
async function audit(){
 const browser=await chromium.launch({channel:'chrome',args:['--no-sandbox']});
 try{for(const width of [375,1280]){
  const page=await browser.newPage({viewport:{width,height:850}});const errors=[];const links=new Set();const external=new Set();
  page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{const u=new URL(r.url());if(u.protocol==='https:'&&u.origin!==origin)external.add(u.origin)});
  for(const path of paths){const response=await page.goto(origin+path);assert.equal(response.status(),200,path);assert.equal(new URL(page.url()).origin,origin);assert.equal(await page.locator('h1').count(),1);assert.ok(await page.title());assert.ok(await page.locator('meta[name=description]').getAttribute('content'));assert.match(await page.locator('meta[name=robots]').getAttribute('content'),/noindex/i);assert.equal(await page.locator('link[rel=canonical]').count(),0);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path);for(const href of await page.locator('a[href]').evaluateAll(as=>as.map(a=>a.href)))if(new URL(href).origin===origin)links.add(new URL(href).pathname);
   const tool=tools.find(t=>path==='/'+t.slug+'/');if(!tool)continue;const result=page.locator('[aria-live=polite]');const format=n=>new Intl.NumberFormat('en-US',{maximumFractionDigits:3}).format(n)+' '+tool.unit;assert.equal(await result.innerText(),format(tool.expected));const first=page.getByRole('spinbutton').first();for(const value of ['', '-1']){await first.fill(value);await page.getByText(/Check the dimensions/).waitFor()};await page.getByRole('button',{name:'Reset measurements'}).click();await page.getByText(format(tool.expected),{exact:true}).waitFor();if(tool.slug==='countertop-square-footage-calculator'){await first.fill('12');await page.getByRole('spinbutton').nth(1).fill('12');await page.getByText('1 sq ft',{exact:true}).waitFor()}if(['hallway-runner-rug-size-calculator','picture-spacing-calculator','bar-stool-spacing-calculator','pendant-light-spacing-over-kitchen-island','will-a-queen-bed-fit-calculator'].includes(tool.slug))assert.equal(await page.getByRole('img').count(),1);
  }
  for(const link of links)assert.ok(paths.includes(link),link);assert.deepEqual(errors,[]);assert.deepEqual([...external],[]);console.log(width+' px: '+paths.length+' pages, '+tools.length+' calculators, links, diagrams, inputs and metadata passed');
  if(width===375){for(const slug of [...Object.values(inventory).flat().filter(s=>!active.has(s)),'atlas-qa-missing-route']){const r=await page.request.get(origin+'/'+slug+'/');assert.equal(r.status(),404,slug)}const missing=await page.goto(origin+'/atlas-qa-missing-route/');assert.equal(missing.status(),404);assert.match(await page.locator('body').innerText(),/404|not found/i);const robots=await page.request.get(origin+'/robots.txt');assert.equal(robots.status(),200);assert.match(await robots.text(),/Disallow: \//);const xml=await page.request.get(origin+'/sitemap.xml');assert.equal(xml.status(),200);assert.ok(!(await xml.text()).includes('<loc>'));console.log('Pending routes and unknown URL returned 404. Robots and sitemap passed.')}await page.close();
 }}finally{await browser.close()}
}
audit().catch(e=>{console.error(e);process.exitCode=1});
