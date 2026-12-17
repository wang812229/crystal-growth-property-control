import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access,readdir} from 'node:fs/promises';
const dir=new URL('../github-dist/',import.meta.url);
test('static search entry points to existing prefixed data, CSS and JS',async()=>{const html=await readFile(new URL('search/index.html',dir),'utf8');const base=html.match(/data-base="([^"]*)"/)?.[1]??'';const resources=[...html.matchAll(/(?:src|data-index|href)="([^"]+)"/g)].map(m=>m[1]).filter(v=>v.includes('/assets/'));assert(resources.length>=4);for(const url of resources){assert(url.startsWith(base+'/assets/'));await access(new URL(url.slice(base.length+1),dir))}assert(html.includes('noscript'));assert(html.includes('role="status"'));const js=await readFile(new URL('assets/search-ui/search.js',dir),'utf8');assert(!js.includes('react.development.js'))});
test('static index preserves all metadata and report anchors exist',async()=>{const catalog=JSON.parse(await readFile(new URL('assets/search-index.json',dir),'utf8'));assert(catalog.length>50);for(const p of catalog){const [path,anchor]=p.reportUrl.split('#');const html=await readFile(new URL(path.slice(1)+'index.html',dir),'utf8');assert(html.includes(`id="${anchor}"`));assert('abstract' in p);assert('citations' in p)}const latest=await readFile(new URL('reports/2026-10-16/index.html',dir),'utf8');assert(latest.includes('今日公告 3 / 前日补读 7'));assert(latest.includes('主文可访问 9 / 主文实读 9'));assert(latest.includes('audit.json'));assert(latest.includes('ruo2-thickness.svg'));});
test('homepage offers native expandable cards and quick search',async()=>{const html=await readFile(new URL('index.html',dir),'utf8');assert(html.includes('<details class="home-paper-card">')||html.includes('home-empty-state'));assert(html.includes('editorial-search'));assert(html.includes('name="query"'));const css=await readFile(new URL('assets/library.css',dir),'utf8');assert(css.includes('prefers-reduced-motion'));assert(css.includes(':focus-visible'))});
test('reports ship the mobile reader and structured search index',async()=>{const html=await readFile(new URL('reports/2026-09-13/index.html',dir),'utf8');assert.match(html,/assets\/report-reader\.js/);const reader=await readFile(new URL('assets/report-reader.js',dir),'utf8');assert.match(reader,/30-SECOND STORY/);assert.match(reader,/下一炉建议/);const index=JSON.parse(await readFile(new URL('assets/search-index.json',dir),'utf8'));assert(index.every(p=>p.growthRecipe&&Array.isArray(p.evidenceSegments)&&p.evidenceProfile));});

test('research ideas have a hub, daily section, uncertainty and a complete export',async()=>{
 const hub=await readFile(new URL('ideas/index.html',dir),'utf8');const today=await readFile(new URL('reports/2026-10-15/index.html',dir),'utf8');const home=await readFile(new URL('index.html',dir),'utf8');
 assert(hub.includes('ptse2-isotope-cap-transport'));assert(hub.includes('不能再称为新方向'));assert(today.includes('id="research-ideas"'));assert(home.includes('新材料与下一步实验'));assert(hub.includes('同位素源切换滞后'));
 const data=JSON.parse(await readFile(new URL('research-ideas/2026-10-15.json',dir),'utf8'));assert.equal(data.ideas.length,2);assert(data.ideas.every(i=>i.falsifiers.length&&i.priorArt.length&&i.remainingChecks.length));
 const css=await readFile(new URL('assets/research-ideas.css',dir),'utf8');assert(css.includes(':focus-visible'));assert(css.includes('@media'));
});

test('three-day selections retain their date, reading levels, audit and quantitative figures',async()=>{
 const html=await readFile(new URL('reports/2026-10-17/index.html',dir),'utf8');
 assert(html.includes('三日回溯 6'));assert(!html.includes('今日公告 0 / 前日补读 0'));
 assert(html.includes('主文可访问 4 / 主文实读 4'));assert(html.includes('仅摘要 2'));
 for(const name of ['audit.json','crn-afm.svg','fev-domain.svg','ceru-gaps.svg'])await access(new URL('reports/2026-10-17/'+name,dir));
 const audit=JSON.parse(await readFile(new URL('reports/2026-10-17/audit.json',dir),'utf8'));
 assert.equal(audit.coverageComplete,false);assert.equal(audit.reading.length,6);
 assert(audit.reading.filter(p=>p.access.startsWith('全文精读')).every(p=>p.bodyChineseCharacters>=1500));
 const index=JSON.parse(await readFile(new URL('assets/search-index.json',dir),'utf8'));
 // EuPd2Si2 is retained in the historical six-paper report, while its current
 // catalog record points to the November 3 formal-publication/full-read update.
 assert.equal(index.filter(p=>p.reportUrl.includes('/reports/2026-10-17/')).length,5);
 assert.equal(index.filter(p=>p.doi==='10.1103/xmz9-1mb4').length,1);
});

test('October 18 separates measured refinements from the abstract-only growth simulation',async()=>{
 const page=await readFile(new URL('reports/2026-10-18/index.html',dir),'utf8');
 assert(page.includes('三日回溯 4'));assert(page.includes('主文可访问 3 / 主文实读 3'));assert(page.includes('仅摘要 1'));
 assert(page.includes('GaN'));assert(page.includes('数值'));assert(page.includes('尚未核实'));
 const audit=JSON.parse(await readFile(new URL('reports/2026-10-18/audit.json',dir),'utf8'));
 assert.equal(audit.reading.length,4);assert.equal(audit.coverageComplete,false);
 const reads=audit.reading.filter(p=>p.access.startsWith('全文精读'));assert.equal(reads.length,3);assert(reads.every(p=>p.bodyChineseCharacters>=1500));
 for(const file of ['fecr-compensation.svg','cscr-linewidth.svg','tb-moments.svg'])await access(new URL('reports/2026-10-18/'+file,dir));
 const index=JSON.parse(await readFile(new URL('assets/search-index.json',dir),'utf8'));
 assert.equal(index.filter(p=>p.reportUrl.includes('/reports/2026-10-18/')).length,4);
});

test('October 19 records the new arXiv batch and six actual full reads without relabeling older uploads',async()=>{
 const page=await readFile(new URL('reports/2026-10-19/index.html',dir),'utf8');
 assert(page.includes('今日公告 6'));assert(page.includes('主文可访问 6 / 主文实读 6'));assert(page.includes('仅摘要 0'));
 assert(page.includes('14或16日'));assert(page.includes('CC BY-NC-ND'));assert(page.includes('独立SI'));
 const audit=JSON.parse(await readFile(new URL('reports/2026-10-19/audit.json',dir),'utf8'));
 assert.equal(audit.reading.length,6);assert(audit.reading.every(p=>p.bodyChineseCharacters>=1500));
 const arxiv=audit.sources.find(s=>s.source==='arXiv cond-mat/new');assert.equal(arxiv.new,86);assert.equal(arxiv.cross,22);assert.equal(arxiv.pendingVersionDiff,80);
 assert.equal(audit.decisions.filter(d=>d.source==='arXiv'&&d.screenedLevel==='title-and-abstract').length,108);
 for(const f of ['xrd-mae.svg','inbi-gaps.svg','conb-xps.svg'])await access(new URL('reports/2026-10-19/'+f,dir));
 const index=JSON.parse(await readFile(new URL('assets/search-index.json',dir),'utf8'));
 assert.equal(index.filter(p=>p.reportUrl.includes('/reports/2026-10-19/')).length,6);
});

test('October 20 preserves a stale arXiv batch as unknown and two genuine journal full reads',async()=>{
 const page=await readFile(new URL('reports/2026-10-20/index.html',dir),'utf8');
 assert(page.includes('今日公告 2'));assert(page.includes('主文可访问 2 / 主文实读 2'));assert(page.includes('仅摘要 0'));
 assert(page.includes('批次'));assert(page.includes('待'));assert(page.includes('1.45 TW/cm²'));assert(page.includes('MOESM1'));
 const audit=JSON.parse(await readFile(new URL('reports/2026-10-20/audit.json',dir),'utf8'));
 assert.equal(audit.reading.length,2);assert(audit.reading.every(p=>p.bodyChineseCharacters>=1500));
 const arxiv=audit.sources.find(s=>s.source==='arXiv cond-mat/new');assert.equal(arxiv.date,'2026-10-19');assert.equal(arxiv.targetDate,'2026-10-20');assert.equal(arxiv.officialTodayHits,null);
 assert.equal(audit.coverageComplete,false);assert(audit.decisions.some(d=>d.decision==='related-backlog'));
 for(const f of ['rixs-energy-ranges.svg','hhg-exponents.svg'])await access(new URL('reports/2026-10-20/'+f,dir));
 const index=JSON.parse(await readFile(new URL('assets/search-index.json',dir),'utf8'));
 assert.equal(index.filter(p=>p.reportUrl.includes('/reports/2026-10-20/')).length,2);
});

test('October 21 distinguishes announcement, previous formal publication, and actual full-read versions',async()=>{
 const page=await readFile(new URL('reports/2026-10-21/index.html',dir),'utf8');
 assert(page.includes('今日公告 5'));assert(page.includes('主文可访问 5 / 主文实读 5'));assert(page.includes('仅摘要 0'));
 assert(page.includes('9月12日'));assert(page.includes('1200'));assert(page.includes('正式版本待核')||page.includes('正式版'));
 const audit=JSON.parse(await readFile(new URL('reports/2026-10-21/audit.json',dir),'utf8'));
 assert.equal(audit.reading.length,5);assert(audit.reading.every(p=>p.bodyChineseCharacters>=1500));
 const arxiv=audit.sources.find(s=>s.source==='arXiv cond-mat/new');assert.equal(arxiv.date,'2026-10-21');assert.equal(arxiv.new,96);assert.equal(arxiv.cross,29);assert.equal(arxiv.replacement,78);
 assert.equal(audit.decisions.filter(d=>d.source==='arXiv'&&d.readScope==='title-and-abstract').length,125);
 assert(audit.decisions.some(d=>d.decision==='earlier-formal-publication'));assert.equal(audit.coverageComplete,false);
 for(const f of ['bas-orientation.svg','nacso-le-bail.svg','diffpxrd-variability.svg'])await access(new URL('reports/2026-10-21/'+f,dir));
 const index=JSON.parse(await readFile(new URL('assets/search-index.json',dir),'utf8'));
 assert.equal(index.filter(p=>p.reportUrl.includes('/reports/2026-10-21/')).length,5);
});

test('October 23 journal-first issue has nine distinct anchors and eight genuine body reads',async()=>{
 const page=await readFile(new URL('reports/2026-10-23/index.html',dir),'utf8');
 assert(page.includes('今日公告 9'));assert(page.includes('主文可访问 8 / 主文实读 8'));assert(page.includes('仅摘要 1'));assert(page.includes('已知候选全文可访问 10'));
 assert(page.includes('10.1038/s41467-026-78016-8'));assert(page.includes('10.1002/adfm.79130'));assert(page.includes('不列正文实读'));
 const audit=JSON.parse(await readFile(new URL('reports/2026-10-23/audit.json',dir),'utf8'));
 assert.equal(audit.reading.length,9);assert.equal(audit.reading.filter(p=>p.status==='full-body-read').length,8);assert(audit.reading.filter(p=>p.status==='full-body-read').every(p=>p.bodyChineseCharacters>=1500));
 assert.equal(audit.sources.length,59);assert.equal(audit.decisions.filter(d=>d.source==='arXiv').length,157);assert.equal(audit.counts.formal,4);assert.equal(audit.counts.arxiv,5);assert.equal(audit.coverageComplete,false);
 const a=audit.sources.find(s=>s.source==='arXiv cond-mat/new');assert.equal(a.date,'2026-10-23');assert.equal(a.new,77);assert.equal(a.cross,22);assert.equal(a.replacement,58);
 const index=JSON.parse(await readFile(new URL('assets/search-index.json',dir),'utf8'));const daily=index.filter(p=>p.reportUrl.includes('/reports/2026-10-23/'));assert.equal(daily.length,9);assert(index.length>=648);
 for(const f of ['fgt-slopes.svg','nimnga-transition.svg','pt-drude.svg'])await access(new URL('reports/2026-10-23/'+f,dir));
 const home=await readFile(new URL('index.html',dir),'utf8');assert((await readFile(new URL('archive/index.html',dir),'utf8')).includes('reports/2026-10-23'));assert(home.includes('2026-10-22-major-journals'));
});

test('October 24 and 25 remain distinct journal-first reports and indexed anchors',async()=>{
 const index=JSON.parse(await readFile(new URL('assets/search-index.json',dir),'utf8'));
 assert(index.length>=657);
 for(const [date,n,full] of [['2026-10-24',7,5],['2026-10-25',2,2]]){
  const page=await readFile(new URL(`reports/${date}/index.html`,dir),'utf8');
  const audit=JSON.parse(await readFile(new URL(`reports/${date}/audit.json`,dir),'utf8'));
  assert.equal(index.filter(p=>p.reportSlug===date).length,n);assert.equal(audit.counts.formal,n);assert.equal(audit.counts.arxiv,0);
  assert.equal(audit.reading.filter(p=>p.status==='full-body-read').length,full);
  assert(audit.reading.filter(p=>p.status==='full-body-read').every(p=>p.bodyChineseCharacters>=1500));
  assert(page.includes(`主文可访问 ${full} / 主文实读 ${full}`));assert(page.includes('audit.json'));
  assert.equal(audit.sources.find(s=>s.source==='arXiv cond-mat/new').date,'2026-10-23');assert.equal(audit.coverageComplete,false);
 }
 const archive=await readFile(new URL('archive/index.html',dir),'utf8');assert(archive.includes('reports/2026-10-24/'));assert(archive.includes('reports/2026-10-25/'));
});

test('October 26 public experimental brief preserves evidence and indexing',async()=>{
 const index=JSON.parse(await readFile(new URL('assets/search-index.json',dir),'utf8'));
 const day=index.filter(p=>p.reportSlug==='2026-10-26');assert.equal(day.length,9);
 const audit=JSON.parse(await readFile(new URL('reports/2026-10-26/audit.json',dir),'utf8'));
 assert.equal(audit.counts.formal,0);assert.equal(audit.counts.fullReads,9);
 assert.equal(audit.sources.find(s=>s.source==='arXiv cond-mat/new').total,159);
 assert(audit.reading.every(p=>p.bodyChineseCharacters>=1500));
 const page=await readFile(new URL('reports/2026-10-26/index.html',dir),'utf8');
 for(let i=1;i<=9;i++)assert(page.includes(`id="paper-${i}"`));
 assert(page.includes('sto-kinetic-gate.svg'));assert(page.includes('nbn-switching-current.svg'));
});

test('October 27 journal-first brief keeps body/abstract levels and historical deduplication',async()=>{
 const index=JSON.parse(await readFile(new URL('assets/search-index.json',dir),'utf8'));
 assert(index.length>=677);assert.equal(index.filter(p=>p.reportSlug==='2026-10-27').length,11);
 const audit=JSON.parse(await readFile(new URL('reports/2026-10-27/audit.json',dir),'utf8'));
 assert.equal(audit.counts.formal,2);assert.equal(audit.counts.fullReads,10);assert.equal(audit.counts.abstractOnly,1);
 assert.equal(audit.sources.find(s=>s.source==='arXiv cond-mat/new').total,278);
 assert(audit.reading.slice(0,10).every(p=>p.bodyChineseCharacters>=1500));
 assert(audit.decisions.find(p=>p.id==='2610.34168').decision==='exclude-duplicate-or-old');
 const page=await readFile(new URL('reports/2026-10-27/index.html',dir),'utf8');
 for(let i=1;i<=11;i++)assert(page.includes(`id="paper-${i}"`));
 assert(page.includes('fpi-coercive-field.svg'));assert(page.includes('mn3ge-roughness.svg'));assert(page.includes('今日公告 11'));
});

test('October 28 evidence-reviewed daily brief is independently indexed',async()=>{
 const index=JSON.parse(await readFile(new URL('assets/search-index.json',dir),'utf8'));
 assert(index.length>=687);assert.equal(index.filter(p=>p.reportSlug==='2026-10-28').length,10);
 const audit=JSON.parse(await readFile(new URL('reports/2026-10-28/audit.json',dir),'utf8'));
 assert.equal(audit.counts.formal,1);assert.equal(audit.counts.fullReads,9);assert.equal(audit.counts.abstractOnly,1);
 assert(audit.reading.slice(0,9).every(p=>p.bodyChineseCharacters>=1500));
 assert.equal(audit.sources.find(s=>s.source==='arXiv cond-mat/new').total,198);
 const page=await readFile(new URL('reports/2026-10-28/index.html',dir),'utf8');
 for(let i=1;i<=10;i++)assert(page.includes(`id="paper-${i}"`));
 assert(page.includes('今日公告 10'));assert(page.includes('cosn-torque.svg'));assert(page.includes('bi2212-raman.svg'));
});

test('October 29 retrospective keeps formal main reads and SI-only separate',async()=>{
 const index=JSON.parse(await readFile(new URL('assets/search-index.json',dir),'utf8'));
 assert(index.length>=697);assert.equal(index.filter(p=>p.reportSlug==='2026-10-29').length,10);
 const audit=JSON.parse(await readFile(new URL('reports/2026-10-29/audit.json',dir),'utf8'));
 assert.equal(audit.coverageComplete,false);assert.equal(audit.counts.formal,8);assert.equal(audit.counts.fullReads,5);assert.equal(audit.counts.siOnly,5);
 const page=await readFile(new URL('reports/2026-10-29/index.html',dir),'utf8');
 for(let i=1;i<=10;i++)assert(page.includes(`id="paper-${i}"`));
 assert(page.includes('三日回溯 10'));assert(page.includes('mn5si3-sidewall.svg'));assert(!page.includes('今日公告 10'));
 assert.equal(audit.sources.find(s=>s.source==='arXiv cond-mat/new').displayedDate,'2026-10-28');
});

test('October 30 distinguishes API submission and journal backreading',async()=>{
 const index=JSON.parse(await readFile(new URL('assets/search-index.json',dir),'utf8'));
 assert(index.length>=710);
 // CrSBr's published DOI supersedes its preprint in the index. All October 30 report sections remain below.
 assert.equal(index.filter(p=>p.reportSlug==='2026-10-30').length,12);
 const crsbr=index.filter(p=>p.title==='Electric field control of anisotropic spin traffic between spin-filtering and magnon-scattering in a layered antiferromagnet');
 assert.equal(crsbr.length,1);
 assert.equal(crsbr[0].doi,'10.1038/s41467-026-80134-2');
 assert.equal(crsbr[0].reportSlug,'2026-12-17');
 const audit=JSON.parse(await readFile(new URL('reports/2026-10-30/audit.json',dir),'utf8'));
 assert.equal(audit.counts.formal,8);assert.equal(audit.counts.fullReads,12);assert.equal(audit.arxivDecisions.length,29);assert.equal(audit.officialBatchDecisions.length,357);
 assert.equal(audit.arxivOfficialCounts.displayedDate,'2026-10-30');assert(audit.arxivDecisions.some(p=>p.id==='2610.40423v1'&&p.decision==='include'));
 const page=await readFile(new URL('reports/2026-10-30/index.html',dir),'utf8');
 for(let i=1;i<=13;i++)assert(page.includes(`id="paper-${i}"`));
 assert(page.includes('crsbr-anisotropy.svg'));assert(!page.includes('今日公告 9'));
});

test('October 31 and November 1 remain separate searchable evidence reviews',async()=>{
 const index=JSON.parse(await readFile(new URL('assets/search-index.json',dir),'utf8'));
 const ids=new Set();
 for(const [date,figure] of [['2026-10-31','hc-ratios.svg'],['2026-11-01','nb-tc.svg']]){
  const day=index.filter(p=>p.reportSlug===date);assert.equal(day.length,4);
  const audit=JSON.parse(await readFile(new URL(`reports/${date}/audit.json`,dir),'utf8'));
  assert.equal(audit.counts.formal,3);assert.equal(audit.counts.fullReads,3);assert.equal(audit.counts.siOnly,1);assert.equal(audit.counts.abstractOnly,0);
  assert.equal(audit.coverageComplete,false);assert.equal(audit.officialBatchDecisions.length,357);
  assert(audit.reading.filter(p=>p.scope.includes('全文精读')).every(p=>p.bodyChineseCharacters>=1500));
  for(const p of audit.reading){assert(!ids.has(p.doi));ids.add(p.doi);}
  const page=await readFile(new URL(`reports/${date}/index.html`,dir),'utf8');
  for(let i=1;i<=4;i++)assert(page.includes(`id="paper-${i}"`));
  assert(page.includes(figure));assert(page.includes('仅SI'));assert(page.includes('近三日')||page.includes('三日回溯'));
 }
 const archive=await readFile(new URL('archive/index.html',dir),'utf8');
 assert(archive.includes('2026-10-31'));assert(archive.includes('2026-11-01'));
 // Canonical search merges the previously indexed RuO2 preprint with its VoR.
 assert(index.length>=717);
});

test('November 2 announcement batch is screened independently from submission API',async()=>{
 const index=JSON.parse(await readFile(new URL('assets/search-index.json',dir),'utf8'));
 assert.equal(index.filter(p=>p.reportSlug==='2026-11-02').length,6);
 const a=JSON.parse(await readFile(new URL('reports/2026-11-02/audit.json',dir),'utf8'));
 assert.equal(a.arxivOfficialCounts.total,164);assert.equal(a.arxivOfficialCounts.new,81);assert.equal(a.officialBatchDecisions.length,164);
 assert.equal(a.counts.fullReads,6);assert.equal(a.counts.formal,0);assert.equal(a.coverageComplete,false);
 assert(a.reading.every(p=>p.bodyChineseCharacters>=1500));
 const page=await readFile(new URL('reports/2026-11-02/index.html',dir),'utf8');
 for(let i=1;i<=6;i++)assert(page.includes(`id="paper-${i}"`));
 assert(page.includes('lu-growth.svg'));assert(page.includes('164'));assert(page.includes('13T')||page.includes('13 T')||page.includes('13 T'));
});

test('November 2 material hypotheses retain four distinct designs and six paper entries',async()=>{
 const bundle=JSON.parse(await readFile(new URL('research-ideas/2026-11-02.json',dir),'utf8'));
 assert.equal(bundle.ideas.length,4);assert(bundle.ideas.every(i=>i.status==='needs-review'&&i.controls.length&&i.falsifiers.length&&i.priorArt.length));
 const page=await readFile(new URL('reports/2026-11-02/index.html',dir),'utf8');
 const archive=await readFile(new URL('ideas/index.html',dir),'utf8');
 for(const i of bundle.ideas){assert(page.includes(`id="2026-11-02-${i.id}"`));assert(archive.includes(`id="2026-11-02-${i.id}"`));}
 assert(page.includes('未合成')&&page.includes('同位素'));assert.equal((page.match(/id="paper-\d+"/g)||[]).length,6);
});

test('November3 bilingual titles, honest reading scopes, material hypotheses and historical upgrade survive static export',async()=>{
 const r=JSON.parse(await readFile(new URL('../content/reports/2026-11-03.json',import.meta.url),'utf8'));
 const page=await readFile(new URL('reports/2026-11-03/index.html',dir),'utf8');
 const home=await readFile(new URL('index.html',dir),'utf8');
 for(const p of r.papers)assert(page.includes(p.titleZh));
 assert(home.includes('每日文献简报'));
 assert.equal(r.papers.length,25);assert.equal(r.readingAudit.fullReads,18);assert.equal(r.readingAudit.earlyManuscriptReads,1);assert.equal(r.readingAudit.siOnly,1);assert.equal(r.readingAudit.abstractOnly,5);
 assert(page.includes('历史重复说明'));assert(page.includes('2026-11-02'));assert(page.includes('不能据API空结果'));
 const ideas=JSON.parse(await readFile(new URL('research-ideas/2026-11-03.json',dir),'utf8'));assert.equal(ideas.ideas.length,3);assert(ideas.ideas.every(i=>i.status==='needs-review'));
 const index=JSON.parse(await readFile(new URL('assets/search-index.json',dir),'utf8'));const today=index.filter(p=>p.date==='2026-11-03');assert.equal(today.length,25);assert(today.every(p=>p.titleZh));assert.equal(index.filter(p=>p.doi==='10.1103/xmz9-1mb4').length,1);
});

test('current brief preserves bilingual titles, reading counts and screened source audit',async()=>{
 const root=new URL('../content/reports/',import.meta.url);
 const latest=(await readdir(root)).filter(f=>/^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort().at(-1);
 const r=JSON.parse(await readFile(new URL(latest,root),'utf8'));
 const page=await readFile(new URL(`reports/${r.date}/index.html`,dir),'utf8');
 const home=await readFile(new URL('index.html',dir),'utf8');
 const audit=JSON.parse(await readFile(new URL(`reports/${r.date}/audit.json`,dir),'utf8'));
 for(const p of r.papers){assert(page.includes(p.titleZh));assert(home.includes(p.titleZh));assert.match(p.doi,/^https:\/\//);}
 assert.equal((page.match(/id="paper-\d+"/g)||[]).length,r.papers.length);
 assert.equal(r.readingAudit.fullReads,r.papers.filter(p=>p.access.startsWith('全文精读')||p.access.startsWith('早期公开稿')).length);
 if(r.papers.every(p=>p.readingStatus)) {
  assert.equal(r.papers.filter(p=>p.readingStatus==='full').length,r.readingAudit.fullReads);
  assert.equal(r.papers.filter(p=>p.readingStatus==='abstract').length,r.readingAudit.abstractOnly);
 }
 const archive=await readFile(new URL('archive/index.html',dir),'utf8');
 assert(archive.includes(`/reports/${r.date}`));
 if(audit.counts.arxivDailyConfirmed) {
  assert.equal(audit.officialBatchDecisions.length,audit.arxivOfficialCounts.total);
 } else {
  assert.equal(audit.arxivOfficialCounts.date,r.date);
  assert.equal(audit.arxivOfficialCounts.new,null);
  assert.equal(audit.arxivOfficialCounts.cross,null);
  assert.equal(audit.arxivOfficialCounts.status,'待核');
 }
 assert(r.researchIdeas.ideas.length>=1&&r.researchIdeas.ideas.length<=3);
 assert(r.researchIdeas.ideas.every(i=>['needs-review','not-found-in-scope'].includes(i.status)));
});

test('weekend backfills have separate archive, bilingual and idea entries',async()=>{
 const [home,archive,index]=await Promise.all(['index.html','archive/index.html','assets/search-index.json'].map(path=>readFile(new URL(path,dir),'utf8')));
 assert.match(home,/editorial-button[^>]*reports\/\d{4}-\d{2}-\d{2}\//);
 assert.match(archive,/id="month-2026-12"/);
 const papers=JSON.parse(index);
 for (const [date,count] of [['2026-12-05',4],['2026-12-06',1]]){
  const url='reports/'+date+'/';
  assert.ok(archive.includes(url));
  const [report,ideas]=await Promise.all([url+'index.html','research-ideas/'+date+'.json'].map(path=>readFile(new URL(path,dir),'utf8')));
  const selected=papers.filter(p=>p.date===date);
  assert.equal(selected.length,count);
  for (const p of selected){
   assert.ok(p.titleZh);
   assert.ok(report.includes(p.titleZh));
   assert.ok(report.includes(p.title));
  }
  assert.match(ideas,/needs-review/);
 }
});
