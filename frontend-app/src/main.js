import { renderApp } from "./templates.js";
import { appData } from "./data.js";

const root = document.querySelector("#app");

const state = {
  currentPage: "overview",
  selectedAccountId: "ht-invest",
  accountSearch: "",
  accountsTab: "价格变化图",
  accountRange: "近 1 月",
  overviewRange: "近 3 月",
  reportsRange: "近 12 月",
  reportDimension: "accounts",
  transactionFilter: "全部",
  collapsedGroups: {},
  isAddAccountOpen: false,
  addAccountDraft: {
    name: "",
    group: "银行卡与现金",
    type: "cash",
    balance: "",
    institution: "",
    currency: "CNY",
    status: "活跃",
    meta: "",
    note: ""
  }
};

function render() {
  root.innerHTML = renderApp(state);
}

function bindEvents() {
  root.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-action]");
    if (!trigger) return;

    const { action, value, accountId } = trigger.dataset;

    if (action === "set-page") {
      state.currentPage = value;
    }

    if (action === "select-account") {
      state.selectedAccountId = accountId;
      state.currentPage = "accounts";
    }

    if (action === "set-accounts-tab") {
      state.accountsTab = value;
    }

    if (action === "set-account-range") {
      state.accountRange = value;
    }

    if (action === "set-overview-range") {
      state.overviewRange = value;
    }

    if (action === "set-reports-range") {
      state.reportsRange = value;
    }

    if (action === "set-report-dimension") {
      state.reportDimension = value;
      state.currentPage = "reports";
    }

    if (action === "set-transaction-filter") {
      state.transactionFilter = value;
    }

    if (action === "toggle-group") {
      state.collapsedGroups[value] = !state.collapsedGroups[value];
    }

    if (action === "open-add-account") {
      state.isAddAccountOpen = true;
      state.currentPage = "accounts";
    }

    if (action === "close-add-account") {
      state.isAddAccountOpen = false;
    }

    render();
  });

  root.addEventListener("input", (event) => {
    const search = event.target.closest('[data-action="search-accounts"]');
    if (!search) return;

    state.accountSearch = search.value;
    render();
  });

  root.addEventListener("change", (event) => {
    const form = event.target.closest(".drawer-form");
    if (!form) return;

    const formData = new FormData(form);
    state.addAccountDraft = {
      name: String(formData.get("name") || ""),
      group: String(formData.get("group") || "银行卡与现金"),
      type: String(formData.get("type") || "cash"),
      balance: String(formData.get("balance") || ""),
      institution: String(formData.get("institution") || ""),
      currency: String(formData.get("currency") || "CNY"),
      status: String(formData.get("status") || "活跃"),
      meta: String(formData.get("meta") || ""),
      note: String(formData.get("note") || "")
    };
  });

  root.addEventListener("submit", (event) => {
    const form = event.target.closest('.drawer-form[data-action="submit-add-account"]');
    if (!form) return;

    event.preventDefault();

    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const group = String(formData.get("group") || "银行卡与现金");
    const type = String(formData.get("type") || "cash");
    const balanceInput = String(formData.get("balance") || "0").trim();
    const institution = String(formData.get("institution") || "").trim();
    const currency = String(formData.get("currency") || "CNY").trim();
    const status = String(formData.get("status") || "活跃").trim();
    const meta = String(formData.get("meta") || "").trim() || "新建账户";
    const note = String(formData.get("note") || "").trim();

    if (!name) return;

    const numeric = Number(balanceInput.replace(/[^\d.-]/g, "")) || 0;
    const id = `${type}-${Date.now()}`;
    const balance = `¥ ${Math.abs(numeric).toLocaleString("zh-CN")}`;
    const valueClass = type === "liability" ? "negative" : "";

    appData.accountDirectory.unshift({
      id,
      group,
      type,
      name,
      balance,
      valueClass,
      meta,
      detailMeta: [institution, status, note].filter(Boolean).join(" · ") || meta
    });

    appData.accountDetails[id] = {
      type,
      label: name,
      titleValue: balance,
      titleMeta: [institution, meta, note].filter(Boolean).join(" · "),
      badges: type === "liability" ? [`${currency} 负债账户`, status] : [`${currency} 账户`, status],
      stats:
        type === "liability"
          ? [
              { label: "当前欠款", value: balance, className: "negative" },
              { label: "最低还款", value: "¥ 0" },
              { label: "账户状态", value: status }
            ]
          : [
              { label: type === "investment" ? "账户市值" : "可用余额", value: balance },
              { label: "所属机构", value: institution || "待补充" },
              { label: "账户状态", value: status }
            ],
      notes: [
        "这是一个刚创建的账户",
        institution ? `当前机构：${institution}` : "还未填写所属机构",
        note || "后续可继续补充说明、规则和交易记录"
      ],
      rankingLabel: type === "investment" ? "持仓收益排行" : "收支分类排行",
      rankingMeta: "暂无数据",
      ranking: [{ name: "等待导入数据", value: "¥ 0", width: 12 }],
      chartRanges: ["近 1 月", "近 3 月", "近 1 年", "全部"],
      transactions: []
    };

    state.selectedAccountId = id;
    state.currentPage = "accounts";
    state.accountsTab = "价格变化图";
    state.accountRange = "近 1 月";
    state.transactionFilter = "全部";
    state.isAddAccountOpen = false;
    state.addAccountDraft = {
      name: "",
      group: "银行卡与现金",
      type: "cash",
      balance: "",
      institution: "",
      currency: "CNY",
      status: "活跃",
      meta: "",
      note: ""
    };

    render();
  });
}

render();
bindEvents();
