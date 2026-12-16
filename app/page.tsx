/* eslint-disable @next/next/no-html-link-for-pages */
import ResearchIdeasPanel from './research/ResearchIdeasPanel';
import report from '../content/reports/2026-12-16.json';
import dec15 from '../content/reports/2026-12-15.json';
import dec14 from '../content/reports/2026-12-14.json';
import dec13 from '../content/reports/2026-12-13.json';
import HomePersonalDigest from './research/HomePersonalDigest';
import {renderIssueMilestone} from '../lib/issue-milestone.mjs';

const categories=[
 {name:'超导与低温材料',note:'常规超导合金、射频材料与低温制备调控',mark:'低'},
 {name:'晶体生长和物性调控',note:'Flux、CVT、浮区、外延、缺陷与工艺窗口',mark:'晶',featured:true},
 {name:'高温与非常规超导',note:'铜氧化物、铁基、镍酸盐和其他候选材料',mark:'超'},
 {name:'重费米子与量子临界',note:'Kondo尺度、强关联表面态与量子临界',mark:'重'},
 {name:'磁性、拓扑与自旋',note:'磁序、Berry曲率、异常Hall与自旋器件',mark:'磁'},
 {name:'二维材料与量子器件',note:'二维接触、异质界面与量子器件',mark:'器'}
];

export default function Home(){
 const full=report.papers.filter(p=>(p.access.includes('全文精读')||p.access.startsWith('早期公开稿'))).length;
 const milestone=renderIssueMilestone(report.date);
 return <main>
  <header className="site-header"><a className="brand" href="/"><span className="brand-mark">文</span><span>每日文献简报</span></a><nav aria-label="主导航"><a className="active" href="/reports/2026-12-16">今日简报</a><a href="/materials">材料时间线</a><a href="/search">智能检索</a><a href="/weekly">本周趋势</a><a href="/ideas">研究设想</a><a href="/workspace">我的研究</a><a href="/archive">归档</a></nav><div className="live-chip"><span/> 每日更新</div></header>
  {milestone&&<div dangerouslySetInnerHTML={{__html:milestone}}/>}
  <section className="editorial-cover editorial-shell" id="top">
   <div className="editorial-lead">
    <p className="editorial-strip">最新一期 · <time dateTime={report.date}>{report.date}</time> · 第 {report.issue} 期</p>
    <h1>每日文献简报</h1>
    <p className="editorial-headline">{report.hotspot}</p>
    <div className="editorial-actions"><a className="editorial-button" href={'/reports/'+report.date}>阅读最新简报 →</a><p className="editorial-count">{report.papers.length} 篇收录 · {full} 篇全文精读</p></div>
   </div>
   <div className="editorial-recent">
    <div className="editorial-recent-head"><h2>近期简报</h2><a href="/archive">全部归档 →</a></div>
    <ul>{[report,dec15,dec14,dec13].filter((edition,index,all)=>all.findIndex(item=>item.date===edition.date)===index).map(edition=>
     <li key={edition.date}><a href={'/reports/'+edition.date}><time dateTime={edition.date}>{edition.date}</time>
      <span className="editorial-recent-topic">{edition.papers[0]?.material||'当期检索记录'}<small>{'backfill' in edition?'补刊 · ':''}{edition.papers.length} 篇</small></span>
     </a></li>)}</ul>
   </div>
  </section>
  <form className="editorial-search editorial-shell" action="/search"><label htmlFor="home-query">查找文献</label><input name="query" id="home-query" placeholder="材料、作者、DOI 或生长方法"/><button type="submit">检索 →</button></form>
  <section className="papers home-interactive editorial-papers"><div className="section-heading"><div><h2>本期论文</h2></div><a href="/search">筛选全站文献 →</a></div><div className="paper-list">{report.papers.length?report.papers.map((p,i)=><details className="home-paper-card" key={p.title}><summary><span className="home-card-number">{String(i+1).padStart(2,'0')}</span><span><span className="home-card-meta">{p.category} · {p.material}</span><span className="home-card-title">{p.titleZh}<br/><small lang="en">{p.title}</small></span><span className="home-card-authors">{p.authors.split(';').slice(0,3).join(' · ')}{p.authors.split(';').length>3?' 等':''}<small>{p.institutions}</small></span></span><span className="home-card-toggle" aria-hidden="true">+</span></summary><div className="home-card-content"><h3>Conclusion｜这篇论文讲了什么故事</h3><p>{p.conclusion}</p><h3>本篇阅读路径</h3><p>{p.readingGuide.first}</p><p><b>关注：</b>{p.readingGuide.focus}</p><a href={`/reports/2026-12-16#paper-${i+1}`}>阅读完整证据链 →</a></div></details>):<div className="empty-state home-empty-state"><span>NO NEW RECORDS</span><h3>近三日没有未收录的高相关新增</h3><p>已完成正式期刊、arXiv与历史DOI去重检查。下一批新论文出现后会恢复论文卡片。</p><a href="/archive">查看往期简报 →</a></div>}</div></section>
  <section className="topic-hub" id="topics"><div className="section-heading"><div><h2>按研究方向阅读</h2></div><span className="status-pill">一篇只归一个主板块 · 标签支持交叉检索</span></div><div className="topic-grid">{categories.map(c=>{const papers=report.papers.filter(p=>p.category===c.name);return <article className={c.featured?'topic-card featured':'topic-card'} key={c.name}><div className="topic-mark">{c.mark}</div><div><span>{papers.length} 篇</span><h3>{c.name}</h3><p>{c.note}</p><details><summary>展开板块论文（{papers.length}）</summary>{papers.map(p=><a href={`/reports/2026-12-16#paper-${report.papers.indexOf(p)+1}`} key={p.title}>{p.titleZh}<br/><small lang="en">{p.title}</small> <b>→</b></a>)}{!papers.length&&<p>本期暂无新增，可在检索页查看历史文献。</p>}<a href={'/search?category='+encodeURIComponent(c.name)}>检索整个板块 →</a></details></div></article>})}</div></section>
  <section className="section"><ResearchIdeasPanel data={report.researchIdeas} date={report.date} compact/></section>
  <HomePersonalDigest/>
  <section className="research-entry-grid"><a href="/materials"><span>01 · MATERIAL STORYLINES</span><h2>跨期材料时间线</h2><p>追踪同一材料从生长、缺陷、基础物性到压力、应变、掺杂和争议。</p><b>查看材料档案 →</b></a><a href="/workspace"><span>02 · PERSONAL RESEARCH DESK</span><h2>我的研究工作台</h2><p>设置关注方向、整理论文项目，并记录每一炉晶体与每一次物性测量。</p><b>进入工作台 →</b></a><a href="/weekly"><span>03 · WEEKLY EVIDENCE</span><h2>本周趋势仪表盘</h2><p>根据站内真实记录统计热点材料、生长方法、测量技术和来源比例。</p><b>查看本周趋势 →</b></a></section>
  <section className="section editorial-section-head"><h2>专题补刊</h2><a href="/reports/2026-10-22-major-journals/">近两周大期刊补漏复核 →</a><a href="/audits/2026-10-09_22/">逐刊审计与补读队列 →</a></section>
  <footer><div className="brand"><span className="brand-mark">晶</span><span>每日文献简报</span></div><p>晶体生长和物性调控 · 超导 · 重费米子 · 磁性拓扑 · 二维材料</p><p>内容仅供科研交流 · 原文版权属于作者和出版社</p></footer>
 </main>;
}


