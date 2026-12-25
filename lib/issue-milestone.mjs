const anniversaryDate = '2026-12-03';
const christmasDate = '2026-12-25';

function renderChristmasIssue(view, basePath) {
  const link = view === 'home'
    ? `<a href="${basePath}/reports/${christmasDate}/">阅读第 119 期</a>`
    : '<a href="#paper-1">阅读本期第一篇</a>';

  return `<section class="christmas-issue" aria-labelledby="christmas-issue-title">
    <div class="christmas-copy">
      <p><time datetime="${christmasDate}">2026 年 12 月 25 日</time> · 第 119 期</p>
      <h2 id="christmas-issue-title">圣诞特刊</h2>
      <p>圣诞快乐。今天从薄膜生长读到低温物性。</p>
      ${link}
    </div>
    <div class="christmas-crystals" aria-hidden="true">
      <span class="christmas-crystal christmas-crystal-left"></span>
      <span class="christmas-crystal christmas-crystal-center"></span>
      <span class="christmas-crystal christmas-crystal-right"></span>
    </div>
  </section>`;
}

const milestones = [
  {
    date: '2026-08-28',
    label: '归档起点',
    note: '从 CrSb 交错磁性和晶体生长读起。',
  },
  {
    date: '2026-11-02',
    label: '从文献到实验',
    note: '把材料假设、查新和实验对照纳入简报。',
  },
  {
    date: anniversaryDate,
    label: '第 100 期',
    note: '从 α-Ta 外延取向读到 LaCoO₃ 的氧化调控。',
  },
];

const art = `<div class="issue-milestone-art" aria-hidden="true">
  <span class="issue-milestone-number">100</span>
  <span class="issue-milestone-ray issue-milestone-ray-a"></span>
  <span class="issue-milestone-ray issue-milestone-ray-b"></span>
  <span class="issue-milestone-ray issue-milestone-ray-c"></span>
</div>`;

export function renderIssueMilestone(date, { view = 'home', basePath = '' } = {}) {
  if (date === christmasDate) return renderChristmasIssue(view, basePath);
  if (date !== anniversaryDate) return '';

  const issueHref = `${basePath}/reports/${anniversaryDate}/`;
  if (view === 'home') {
    return `<section class="issue-milestone issue-milestone-home" aria-labelledby="issue-milestone-title">
      ${art}
      <div class="issue-milestone-copy">
        <p class="issue-milestone-kicker">里程碑 · 2026.12.03</p>
        <h2 id="issue-milestone-title">每日文献简报，第 100 期</h2>
        <p>谢谢一路读到这里。翻开百期回顾，再看本期的晶体生长与物性证据。</p>
        <a class="issue-milestone-link" href="${issueHref}#centenary">读第 100 期与回顾 <span aria-hidden="true">↗</span></a>
      </div>
    </section>`;
  }

  const timeline = milestones.map(({ date: milestoneDate, label, note }) => {
    const title = milestoneDate === anniversaryDate
      ? `<strong>${label}</strong>`
      : `<a href="${basePath}/reports/${milestoneDate}/"><strong>${label}</strong></a>`;
    return `<li><time datetime="${milestoneDate}">${milestoneDate}</time>${title}<p>${note}</p></li>`;
  }).join('');

  return `<section class="issue-milestone issue-milestone-report" id="centenary" aria-labelledby="issue-milestone-title">
    ${art}
    <div class="issue-milestone-copy">
      <p class="issue-milestone-kicker">2026.12.03</p>
      <h2 id="issue-milestone-title">第 100 期纪念</h2>
      <p>谢谢一路读到这里。回看归档中的三个节点。</p>
    </div>
    <details class="issue-milestone-recap">
      <summary><span class="issue-milestone-open">展开百期回顾</span><span class="issue-milestone-close">收起百期回顾</span></summary>
      <ol>${timeline}</ol>
    </details>
  </section>`;
}
