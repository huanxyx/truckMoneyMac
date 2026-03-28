import { appData } from "./data.js";

const iconMap = {
  overview: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 13h6V4H4zM14 20h6v-9h-6zM14 10h6V4h-6zM4 20h6v-3H4z" /></svg>',
  accounts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="5.5" width="17" height="13" rx="3" /><path d="M15 12h3" /></svg>',
  reports: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 19V9m7 10V5m7 14v-7" /><path d="M3 19h18" /></svg>'
};

const settingsIcon =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10.3 3.4h3.4l.5 2a7.3 7.3 0 0 1 1.8.8l1.8-1.1 2.4 2.4-1.1 1.8c.3.6.6 1.2.8 1.9l2 .4v3.4l-2 .5a7.3 7.3 0 0 1-.8 1.8l1.1 1.8-2.4 2.4-1.8-1.1a7.3 7.3 0 0 1-1.9.8l-.4 2h-3.4l-.5-2a7.3 7.3 0 0 1-1.8-.8l-1.8 1.1-2.4-2.4 1.1-1.8a7.3 7.3 0 0 1-.8-1.9l-2-.4v-3.4l2-.5a7.3 7.3 0 0 1 .8-1.8L3.9 7.5 6.3 5l1.8 1.1c.6-.3 1.2-.6 1.9-.8z" /><circle cx="12" cy="12" r="3.2" /></svg>';

function renderHeaderActions(config, mode, state) {
  if (mode === "overview") {
    return `
      <div class="header-actions">
        <span class="sync-badge">${config.sync}</span>
        <div class="chip-row" data-chip-group="overview-range">
          ${config.range
            .map(
              (item) =>
                `<button class="chip${item === state.overviewRange ? " active" : ""}" data-action="set-overview-range" data-value="${item}">${item}</button>`
            )
            .join("")}
        </div>
        <button class="ghost-button">${config.button}</button>
      </div>
    `;
  }

  if (mode === "accounts") {
    return `
      <div class="header-actions">
        <div class="pill-row">
          ${config.tabs
            .map(
              (item) =>
                `<button class="pill-tab${item === state.accountsTab ? " active" : ""}" data-action="set-accounts-tab" data-value="${item}">${item}</button>`
            )
            .join("")}
        </div>
        <button class="ghost-button" data-action="open-add-account">新增账户</button>
      </div>
    `;
  }

  return `
    <div class="header-actions">
      <div class="chip-row" data-chip-group="report-range">
        ${config.range
          .map(
            (item) =>
              `<button class="chip${item === state.reportsRange ? " active" : ""}" data-action="set-reports-range" data-value="${item}">${item}</button>`
          )
          .join("")}
      </div>
      <button class="ghost-button">${config.button}</button>
    </div>
  `;
}

function renderOverviewContext() {
  return `
    <section class="context-panel active" data-context="overview">
      <div class="mini-card">
        <span class="eyebrow">${appData.overviewContext.snapshot.eyebrow}</span>
        <strong>${appData.overviewContext.snapshot.value}</strong>
        <div class="context-copy">${appData.overviewContext.snapshot.copy}</div>
      </div>
      <div class="mini-grid">
        ${appData.overviewContext.miniCards
          .map(
            (item) => `
              <div class="mini-card">
                <span class="eyebrow">${item.eyebrow}</span>
                <strong class="${item.tone || ""}">${item.value}</strong>
                <div class="context-copy">${item.copy}</div>
              </div>
            `
          )
          .join("")}
      </div>
      <div class="filter-card">
        <div class="panel-topline">
          <span class="panel-label">重点关注</span>
          <span class="muted">3 项</span>
        </div>
        <div class="filter-list">
          ${appData.overviewContext.focus
            .map(
              (item) => `
                <div class="filter-item">
                  <div class="filter-row">
                    <strong>${item.title}</strong>
                    <span class="${item.sideClass || ""}">${item.side}</span>
                  </div>
                  <div class="account-meta">${item.meta}</div>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function groupAccounts(accounts) {
  const map = new Map();

  accounts.forEach((account) => {
    if (!map.has(account.group)) {
      map.set(account.group, []);
    }
    map.get(account.group).push(account);
  });

  return [...map.entries()];
}

function renderAccountsContext(state) {
  const query = state.accountSearch.trim().toLowerCase();
  const filteredAccounts = appData.accountDirectory.filter((account) => {
    if (!query) return true;

    return [account.name, account.meta, account.group, account.detailMeta]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(query));
  });

  const grouped = groupAccounts(filteredAccounts);

  return `
    <section class="context-panel${state.currentPage === "accounts" ? " active" : ""}" data-context="accounts">
      <input class="search" type="search" value="${state.accountSearch}" placeholder="搜索账户 / 交易 / 持仓" aria-label="搜索账户" data-action="search-accounts" />
      ${
        grouped.length
          ? grouped
              .map(
                ([group, accounts]) => `
                  <div class="account-group">
                    <div class="account-group-title">
                      <button class="group-toggle" data-action="toggle-group" data-value="${group}">
                        <strong>${group}</strong>
                        <span class="muted">${accounts.length}</span>
                      </button>
                    </div>
                    <div class="account-list${state.collapsedGroups[group] ? " hide" : ""}">
                      ${accounts
                        .map(
                          (account) => `
                            <button class="account-item${account.id === state.selectedAccountId ? " active" : ""}" data-action="select-account" data-account-id="${account.id}">
                              <div class="account-row">
                                <strong>${account.name}</strong>
                                <span class="${account.valueClass || ""}">${account.balance}</span>
                              </div>
                              <div class="account-meta">${account.meta}</div>
                            </button>
                          `
                        )
                        .join("")}
                    </div>
                  </div>
                `
              )
              .join("")
          : '<div class="empty-state">没有匹配的账户，试试更短的关键词。</div>'
      }
    </section>
  `;
}

function renderTransactionFilters(state) {
  const filters = ["全部", "收入", "支出", "转账", "买入", "卖出", "分红", "还款", "消费", "定投", "申购", "收益到账"];
  return `
    <div class="chip-row transaction-filters">
      ${filters
        .map(
          (item) =>
            `<button class="chip${item === state.transactionFilter ? " active" : ""}" data-action="set-transaction-filter" data-value="${item}">${item}</button>`
        )
        .join("")}
    </div>
  `;
}

function renderReportsContext(state) {
  return `
    <section class="context-panel${state.currentPage === "reports" ? " active" : ""}" data-context="reports">
      <div class="filter-card">
        <div class="panel-topline">
          <span class="panel-label">报表维度</span>
          <span class="muted">4 类</span>
        </div>
        <div class="filter-list">
          ${appData.reportDimensions
            .map(
              (item) => `
                <button class="filter-item report-dimension${item.id === state.reportDimension ? " is-active" : ""}" data-action="set-report-dimension" data-value="${item.id}">
                  <div class="filter-row">
                    <strong>${item.label}</strong>
                    <span>${item.note}</span>
                  </div>
                </button>
              `
            )
            .join("")}
        </div>
      </div>
      <div class="mini-card">
        <span class="eyebrow">观察窗口</span>
        <strong>${state.reportsRange}</strong>
        <div class="context-copy">重点看净资产走势、工资变化与投资收益贡献。</div>
      </div>
      <div class="mini-card">
        <span class="eyebrow">当前焦点</span>
        <div class="filters-grid">
          <div class="filter-item">
            <div class="filter-row">
              <strong>${appData.reportCards[state.reportDimension].label}</strong>
              <span>${appData.reportCards[state.reportDimension].sub}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderOverviewPage(state) {
  return `
    <section class="page${state.currentPage === "overview" ? " active" : ""}" data-page="overview">
      <header class="page-header">
        <div>
          <p class="eyebrow">${appData.pages.overview.eyebrow}</p>
          <h2 class="page-title">${appData.pages.overview.title}</h2>
          <p class="page-summary">${appData.pages.overview.summary}</p>
        </div>
        ${renderHeaderActions(appData.pages.overview.actions, "overview", state)}
      </header>
      <div class="overview-grid">
        <article class="net-worth-card">
          <div class="card-topline">
            <span class="card-label">净资产</span>
            <span class="trend-badge">+ 4.8% 较上月</span>
          </div>
          <div class="net-worth-value">¥ 2,486,320</div>
          <div class="net-meta">
            <div><div class="metric-subtext">统计范围</div><strong>${state.overviewRange}</strong></div>
            <div><div class="metric-subtext">投资收益贡献</div><strong class="positive">¥ 6,890</strong></div>
          </div>
          <div class="sparkline" aria-hidden="true">
            ${[38, 44, 42, 56, 61, 66, 69, 77, 73, 82, 88, 96].map((h) => `<span style="height:${h}%"></span>`).join("")}
          </div>
          <div class="trend-axis"><span>2025/04</span><span>2026/03</span></div>
        </article>
        <div class="metric-stack">
          ${[
            ["本月收入", "¥ 42,600", "工资 + 奖金 + 零星利息", "+ 3.2%", [18, 22, 28, 32], ""],
            ["本月支出", "¥ 24,180", "固定支出占比 48%，消费支出趋稳", "+ 1.1%", [20, 24, 18, 26], ""],
            ["本月结余", "¥ 18,420", "现金流状态健康，结余覆盖固定支出 1.56 倍", "现金流良好", [12, 18, 28, 34], " emphasis"],
            ["投资状态", "+ ¥ 12,760", "月度持仓盈亏，权益资产表现更强", "收益率 1.84%", [16, 18, 30, 38], ""]
          ]
            .map(
              ([label, value, text, foot, bars, extra]) => `
                <article class="metric-card${extra}">
                  <span class="card-label">${label}</span>
                  <strong>${value}</strong>
                  <div class="metric-subtext">${text}</div>
                  <div class="metric-foot">
                    <span class="${foot.includes("+") || foot.includes("良好") || foot.includes("收益率") ? "positive" : "negative"}">${foot}</span>
                    <div class="mini-bars">${bars.map((h) => `<span style="height:${h}px"></span>`).join("")}</div>
                  </div>
                </article>
              `
            )
            .join("")}
        </div>
      </div>
      <div class="analysis-grid">
        <article class="panel-card">
          <div class="panel-topline"><span class="panel-label">资产分布</span><span class="muted">按大类</span></div>
          <div class="donut" aria-hidden="true"></div>
          <div class="legend">
            ${[
              ["#234940", "现金与存款", "34%"],
              ["#caa06d", "股票与 ETF", "23%"],
              ["#99b7ae", "基金", "17%"],
              ["#e2c5a0", "理财与固收", "14%"],
              ["#d9d0c3", "其他", "12%"]
            ]
              .map(
                ([color, label, value]) =>
                  `<div class="legend-item"><span class="legend-dot" style="background:${color}"></span><small>${label}</small><strong>${value}</strong></div>`
              )
              .join("")}
          </div>
        </article>
        <article class="panel-card">
          <div class="panel-topline"><span class="panel-label">账户排行</span><span class="muted">余额 / 市值占比</span></div>
          <div class="ranking-list">
            ${[
              ["华泰证券", "¥ 824,620", 88],
              ["银行理财", "¥ 410,000", 54],
              ["支付宝基金", "¥ 238,940", 36],
              ["招商银行", "¥ 126,800", 22]
            ]
              .map(
                ([name, value, width]) => `
                  <div class="ranking-item">
                    <div class="panel-row"><strong>${name}</strong><span>${value}</span></div>
                    <div class="ranking-bar"><span style="width:${width}%"></span></div>
                  </div>
                `
              )
              .join("")}
          </div>
        </article>
        <article class="panel-card">
          <div class="panel-topline"><span class="panel-label">本月提醒</span><span class="muted">资金管理</span></div>
          <div class="reminder-list">
            ${[
              ["04/02 房租代扣", "固定支出 ¥ 7,500，建议保留足够活期余额。"],
              ["04/09 信用卡账单", "当前待还 ¥ 8,420，预计在消费预算范围内。"],
              ["权益类仓位抬升", "股票与 ETF 占比提升至 23%，高于近半年均值。"]
            ]
              .map((item) => `<div class="reminder-item"><strong>${item[0]}</strong><div class="panel-copy">${item[1]}</div></div>`)
              .join("")}
          </div>
        </article>
      </div>
      <div class="trend-grid">
        <article class="panel-card">
          <div class="panel-topline"><span class="panel-label">净资产走势</span><span class="muted">${state.overviewRange}</span></div>
          <div class="trend-chart"><svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="trendFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#2f6b4f" stop-opacity="0.28" /><stop offset="100%" stop-color="#2f6b4f" stop-opacity="0" /></linearGradient></defs><path d="M0,230 C80,208 130,214 190,198 C250,182 308,170 360,176 C430,184 470,116 540,124 C620,132 650,92 720,102 C780,111 842,50 1000,36 L1000,300 L0,300 Z" fill="url(#trendFill)" /><path d="M0,230 C80,208 130,214 190,198 C250,182 308,170 360,176 C430,184 470,116 540,124 C620,132 650,92 720,102 C780,111 842,50 1000,36" fill="none" stroke="#234940" stroke-width="4" stroke-linecap="round" /></svg></div>
          <div class="trend-axis"><span>2025/04</span><span>2025/08</span><span>2025/12</span><span>2026/03</span></div>
        </article>
        <article class="insight-card">
          <div class="panel-topline"><span class="panel-label">洞察摘要</span><span class="muted">自动聚焦</span></div>
          <div class="insight-list">
            ${[
              ["工资收入较去年同期上涨", "+ 6.3%", "positive"],
              ["固定支出占收入比例", "27.7%", ""],
              ["投资收益对净资产增长贡献", "38%", "positive"],
              ["本月最大支出对象", "房东 / 物业", ""]
            ]
              .map((item) => `<div class="insight-item"><div class="insight-copy">${item[0]}</div><div class="trend-value ${item[2]}">${item[1]}</div></div>`)
              .join("")}
          </div>
        </article>
      </div>
    </section>
  `;
}

function renderRankingItem(item) {
  return `
    <div class="ranking-item">
      <div class="panel-row"><strong>${item.name}</strong><span class="${item.className || ""}">${item.value}</span></div>
      <div class="ranking-bar"><span style="width:${item.width}%;${item.barStyle || ""}"></span></div>
    </div>
  `;
}

function renderTransactionsTable(detail) {
  const rows =
    detail.filter === "全部"
      ? detail.transactions
      : detail.transactions.filter((row) => row[2] === detail.filter);

  return `
    <article class="transactions-card tab-panel${detail.view === "交易记录" ? " active" : ""}">
      <div class="panel-topline"><span class="panel-label">交易记录</span><span class="muted">按账户明细</span></div>
      ${renderTransactionFilters(detail)}
      <table>
        <thead><tr><th>日期</th><th>标的 / 对象</th><th>类型</th><th>数量</th><th>成交价</th><th>金额</th><th>手续费</th></tr></thead>
        <tbody>
          ${rows.length
            ? rows
            .map(
              (row) => `
                <tr>
                  ${row.map((cell, index) => `<td class="${index === 5 ? row[7] : ""}">${cell}</td>`).join("")}
                </tr>
              `
            )
            .join("")
            : '<tr><td colspan="7" class="muted">当前筛选下没有匹配的交易记录</td></tr>'}
        </tbody>
      </table>
    </article>
  `;
}

function renderDetailChart(detail) {
  return `
    <div class="tab-panel${detail.view === "价格变化图" ? " active" : ""}">
      <div class="tab-strip">
        <div class="chip-row" data-chip-group="account-range">
          ${detail.chartRanges
            .map(
              (item) =>
                `<button class="chip${item === detail.range ? " active" : ""}" data-action="set-account-range" data-value="${item}">${item}</button>`
            )
            .join("")}
        </div>
      </div>
      <div class="chart-panel"><svg viewBox="0 0 1000 320" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="accountFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#bf8f52" stop-opacity="0.28" /><stop offset="100%" stop-color="#bf8f52" stop-opacity="0" /></linearGradient></defs><path d="M0,240 C80,210 140,224 220,204 C298,184 350,156 420,162 C500,168 540,130 612,140 C700,152 760,100 820,114 C888,130 930,88 1000,70 L1000,320 L0,320 Z" fill="url(#accountFill)" /><path d="M0,240 C80,210 140,224 220,204 C298,184 350,156 420,162 C500,168 540,130 612,140 C700,152 760,100 820,114 C888,130 930,88 1000,70" fill="none" stroke="#bf8f52" stroke-width="4" stroke-linecap="round" /><path d="M0,256 C80,252 142,242 220,234 C300,226 360,212 430,208 C510,204 560,192 630,194 C720,198 780,168 842,172 C914,176 950,148 1000,138" fill="none" stroke="#22473f" stroke-width="2.5" stroke-dasharray="8 8" stroke-linecap="round" /></svg></div>
      <div class="trend-axis"><span>03/01</span><span>03/08</span><span>03/15</span><span>03/22</span><span>03/29</span></div>
    </div>
  `;
}

function renderAccountsPage(state) {
  const detail = appData.accountDetails[state.selectedAccountId];
  const detailWithState = {
    ...detail,
    range: state.accountRange,
    view: state.accountsTab,
    filter: state.transactionFilter
  };

  return `
    <section class="page${state.currentPage === "accounts" ? " active" : ""}" data-page="accounts">
      <header class="page-header">
        <div>
          <p class="eyebrow">${appData.pages.accounts.eyebrow}</p>
          <h2 class="page-title">${appData.pages.accounts.title}</h2>
          <p class="page-summary">${appData.pages.accounts.summary}</p>
        </div>
        ${renderHeaderActions(appData.pages.accounts.actions, "accounts", state)}
      </header>
      <div class="holdings-layout">
        <article class="detail-card">
          <div class="holding-main">
            <div>
              <span class="card-label">${detail.label}</span>
              <strong class="${detail.type === "liability" ? "negative" : ""}">${detail.titleValue}</strong>
              <div class="account-meta">${detail.titleMeta}</div>
            </div>
            <div class="holding-meta">
              ${detail.badges
                .map((badge) => `<span class="sync-badge${badge.includes("+") ? " positive-text" : ""}">${badge}</span>`)
                .join("")}
            </div>
          </div>
          <div class="holding-stat-grid">
            ${detail.stats
              .map(
                (item) => `<div class="holding-stat"><span class="card-label">${item.label}</span><strong class="${item.className || ""}">${item.value}</strong></div>`
              )
              .join("")}
          </div>
          ${renderDetailChart(detailWithState)}
          ${renderTransactionsTable(detailWithState)}
        </article>
        <div class="holdings-card">
          <div class="panel-topline"><span class="panel-label">${detail.rankingLabel}</span><span class="muted">${detail.rankingMeta}</span></div>
          <div class="ranking-list">${detail.ranking.map(renderRankingItem).join("")}</div>
          <div class="panel-topline" style="margin-top: 24px;"><span class="panel-label">账户备注</span><span class="muted">策略画像</span></div>
          <div class="insight-list">${detail.notes.map((text) => `<div class="insight-item"><div class="insight-copy">${text}</div></div>`).join("")}</div>
        </div>
      </div>
    </section>
  `;
}

function renderAddAccountModal(state) {
  if (!state.isAddAccountOpen) return "";

  return `
    <div class="drawer-backdrop">
      <div class="drawer-scrim" data-action="close-add-account"></div>
      <aside class="account-drawer" role="dialog" aria-modal="true" aria-label="新增账户" data-drawer="panel">
        <div class="panel-topline">
          <div>
            <span class="panel-label">新增账户</span>
            <div class="drawer-title">建立新的账户入口</div>
          </div>
          <button class="ghost-button modal-close" data-action="close-add-account">关闭</button>
        </div>
        <form class="drawer-form" data-action="submit-add-account">
          <label class="field">
            <span>账户名称</span>
            <input name="name" value="${state.addAccountDraft.name}" required />
          </label>
          <div class="drawer-grid">
            <label class="field">
              <span>所属机构</span>
              <input name="institution" value="${state.addAccountDraft.institution}" placeholder="例如 招商银行 / 华泰证券" />
            </label>
            <label class="field">
              <span>币种</span>
              <select name="currency">
                ${["CNY", "USD", "HKD"].map((item) => `<option value="${item}"${item === state.addAccountDraft.currency ? " selected" : ""}>${item}</option>`).join("")}
              </select>
            </label>
          </div>
          <label class="field">
            <span>账户分组</span>
            <select name="group">
              ${["银行卡与现金", "投资账户", "信用卡与负债"].map((item) => `<option value="${item}"${item === state.addAccountDraft.group ? " selected" : ""}>${item}</option>`).join("")}
            </select>
          </label>
          <label class="field">
            <span>账户类型</span>
            <select name="type">
              ${[
                ["cash", "普通账户"],
                ["investment", "投资账户"],
                ["liability", "负债账户"]
              ].map(([value, label]) => `<option value="${value}"${value === state.addAccountDraft.type ? " selected" : ""}>${label}</option>`).join("")}
            </select>
          </label>
          <label class="field">
            <span>账户状态</span>
            <select name="status">
              ${["活跃", "观察中", "已停用"].map((item) => `<option value="${item}"${item === state.addAccountDraft.status ? " selected" : ""}>${item}</option>`).join("")}
            </select>
          </label>
          <label class="field">
            <span>余额 / 市值</span>
            <input name="balance" value="${state.addAccountDraft.balance}" placeholder="例如 68000" required />
          </label>
          <label class="field">
            <span>摘要标签</span>
            <input name="meta" value="${state.addAccountDraft.meta}" placeholder="例如 工资主账户 / 稳健组合" />
          </label>
          <label class="field">
            <span>账户说明</span>
            <textarea name="note" rows="4" placeholder="例如 用于承接工资、固定支出扣款，或记录该账户的投资策略">${state.addAccountDraft.note}</textarea>
          </label>
          <div class="drawer-actions">
            <button class="ghost-button" type="button" data-action="close-add-account">取消</button>
            <button class="primary-button" type="submit">创建账户</button>
          </div>
        </form>
      </aside>
    </div>
  `;
}

function renderReportCard(card) {
  const chart =
    card.chart === "mix"
      ? '<div class="report-viz mix"></div>'
      : card.chart === "bars"
        ? '<div class="report-viz bars"></div>'
        : card.chart === "line2"
          ? '<div class="report-viz"><svg viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true"><path d="M0,150 C80,142 130,116 202,120 C282,124 340,92 408,98 C482,104 536,94 600,104 C676,116 734,72 810,78 C884,84 930,56 1000,48" fill="none" stroke="#22473f" stroke-width="4" stroke-linecap="round" /><path d="M0,188 C78,186 132,182 210,176 C288,170 346,160 420,150 C496,140 546,136 618,142 C694,148 744,132 820,126 C890,120 936,98 1000,88" fill="none" stroke="#bf8f52" stroke-width="3" stroke-linecap="round" /></svg></div>'
          : '<div class="report-viz"><svg viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true"><path d="M0,188 C60,176 120,160 186,164 C262,168 306,126 378,132 C448,138 500,112 560,104 C642,92 692,78 758,80 C840,82 904,42 1000,32" fill="none" stroke="#22473f" stroke-width="4" stroke-linecap="round" /><path d="M0,200 C66,194 118,186 182,182 C260,176 316,164 382,162 C464,160 524,144 590,142 C678,140 740,126 802,126 C876,126 932,110 1000,104" fill="none" stroke="#bf8f52" stroke-width="3" stroke-dasharray="9 8" stroke-linecap="round" /></svg></div>';

  return `
    <article class="report-card">
      <div class="report-topline"><span class="report-label">${card.label}</span><span class="muted">${card.sub}</span></div>
      <strong>${card.title}</strong>
      ${chart}
      <div class="report-legend">${card.legend.map((item) => `<span>${item}</span>`).join("")}</div>
    </article>
  `;
}

function renderReportsPage(state) {
  const activeCard = appData.reportCards[state.reportDimension];

  return `
    <section class="page${state.currentPage === "reports" ? " active" : ""}" data-page="reports">
      <header class="page-header">
        <div>
          <p class="eyebrow">${appData.pages.reports.eyebrow}</p>
          <h2 class="page-title">${appData.pages.reports.title}</h2>
          <p class="page-summary">${appData.pages.reports.summary}</p>
        </div>
        ${renderHeaderActions(appData.pages.reports.actions, "reports", state)}
      </header>
      <article class="report-hero">
        <div>
          <span class="card-label">报表摘要</span>
          <strong>${activeCard.title}</strong>
          <p class="report-note">${activeCard.legend.join("，")}。当前时间范围为 ${state.reportsRange}。</p>
        </div>
        <div class="pill-row">
          ${appData.reportDimensions
            .map(
              (item) =>
                `<button class="pill-tab${item.id === state.reportDimension ? " active" : ""}" data-action="set-report-dimension" data-value="${item.id}">${item.label}</button>`
            )
            .join("")}
        </div>
      </article>
      <div class="report-grid">
        ${renderReportCard(activeCard)}
        ${appData.reportDimensions
          .filter((item) => item.id !== state.reportDimension)
          .map((item) => renderReportCard(appData.reportCards[item.id]))
          .join("")}
      </div>
    </section>
  `;
}

export function renderApp(state) {
  return `
    <div class="app-shell">
      <aside class="rail" aria-label="主导航">
        <div class="brand-mark">M</div>
        <nav class="rail-nav">
          ${appData.nav
            .map(
              (item) => `
                <button class="rail-button${item.id === state.currentPage ? " active" : ""}" data-action="set-page" data-value="${item.id}" aria-label="${item.label}">
                  ${iconMap[item.icon]}
                </button>
              `
            )
            .join("")}
        </nav>
        <div class="rail-spacer"></div>
        <button class="settings-button" aria-label="设置">${settingsIcon}</button>
      </aside>
      <aside class="context-pane">
        <div class="context-header">
          <p class="eyebrow">${appData.workspace.eyebrow}</p>
          <h1 class="context-title">${appData.workspace.title}</h1>
          <p class="context-copy">${appData.workspace.copy}</p>
        </div>
        ${renderOverviewContext()}
        ${renderAccountsContext(state)}
        ${renderReportsContext(state)}
      </aside>
      <main class="content">
        ${renderOverviewPage(state)}
        ${renderAccountsPage(state)}
        ${renderReportsPage(state)}
      </main>
    </div>
    ${renderAddAccountModal(state)}
  `;
}
