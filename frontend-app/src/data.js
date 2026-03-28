export const appData = {
  nav: [
    { id: "overview", label: "总览", icon: "overview" },
    { id: "accounts", label: "账户", icon: "accounts" },
    { id: "reports", label: "报表", icon: "reports" }
  ],
  workspace: {
    eyebrow: "Workspace",
    title: "我的资产中枢",
    copy: "一个偏桌面端的个人财务工作台，既能快速看结论，也能继续钻到明细和报表。"
  },
  overviewContext: {
    snapshot: { eyebrow: "本月快照", value: "¥ 18,420", copy: "净现金结余，较上月提升 12.6%" },
    miniCards: [
      { eyebrow: "理财收益", value: "¥ 2,180", tone: "positive", copy: "基金与固收共同贡献" },
      { eyebrow: "固定支出", value: "¥ 11,800", copy: "房租、保险、订阅与代扣" }
    ],
    focus: [
      { title: "工资变化趋势", meta: "近 12 个月薪资均值 ¥ 39,200", side: "稳定", sideClass: "positive" },
      { title: "资产配置偏移", meta: "权益类资产较上月增加 3.2%", side: "股票 34%", sideClass: "muted" },
      { title: "下次大额支出", meta: "房租自动扣款 ¥ 7,500", side: "04/02" }
    ]
  },
  accountDirectory: [
    {
      id: "cmb-cash",
      group: "银行卡与现金",
      type: "cash",
      name: "招商银行",
      balance: "¥ 126,800",
      meta: "活期主账户",
      detailMeta: "银行卡 · 最近记录 03/26 · 工资入账"
    },
    {
      id: "boc-payroll",
      group: "银行卡与现金",
      type: "cash",
      name: "中国银行",
      balance: "¥ 42,360",
      meta: "工资流入账户",
      detailMeta: "银行卡 · 最近记录 03/22 · 生活支出"
    },
    {
      id: "ht-invest",
      group: "投资账户",
      type: "investment",
      name: "华泰证券",
      balance: "¥ 824,620",
      meta: "股票与 ETF，年内 +8.4%",
      detailMeta: "股票与 ETF 账户，近 30 天收益表现领先其他投资账户"
    },
    {
      id: "alipay-fund",
      group: "投资账户",
      type: "investment",
      name: "支付宝基金",
      balance: "¥ 238,940",
      meta: "偏稳健组合",
      detailMeta: "基金账户 · 分红再投资为主"
    },
    {
      id: "bank-wealth",
      group: "投资账户",
      type: "investment",
      name: "银行理财",
      balance: "¥ 410,000",
      meta: "中低波动，月收益稳定",
      detailMeta: "固收类理财 · 追求稳定现金流"
    },
    {
      id: "cmb-credit",
      group: "信用卡与负债",
      type: "liability",
      name: "招行信用卡",
      balance: "¥ 8,420",
      valueClass: "negative",
      meta: "04/09 账单日，04/28 还款",
      detailMeta: "信用卡账户 · 最近记录 03/20 · 信用卡还款"
    }
  ],
  accountDetails: {
    "ht-invest": {
      type: "investment",
      label: "华泰证券",
      titleValue: "¥ 824,620",
      titleMeta: "股票与 ETF 账户，近 30 天收益表现领先其他投资账户",
      badges: ["年内 +8.4%", "持仓 11 只"],
      stats: [
        { label: "持仓收益", value: "+ ¥ 56,420", className: "positive" },
        { label: "累计收益", value: "+ ¥ 108,730", className: "positive" },
        { label: "仓位占比", value: "34%" }
      ],
      notes: ["以宽基 ETF 与红利资产为核心", "换手率适中，月均 4 到 6 笔交易", "收益目标偏稳健，波动承受中等"],
      rankingLabel: "持仓收益排行",
      rankingMeta: "当月贡献",
      ranking: [
        { name: "沪深 300 ETF", value: "+ ¥ 8,320", width: 86, className: "positive" },
        { name: "中证红利 ETF", value: "+ ¥ 5,640", width: 62, className: "positive" },
        { name: "贵州茅台", value: "+ ¥ 4,210", width: 50, className: "positive" },
        {
          name: "医疗 ETF",
          value: "- ¥ 1,140",
          width: 22,
          className: "negative",
          barStyle: "background:linear-gradient(90deg,#b8837a,#a44f42);"
        }
      ],
      chartRanges: ["近 1 月", "近 3 月", "近 1 年", "全部"],
      transactions: [
        ["2026-03-24", "中证红利 ETF", "买入", "2,000", "3.72", "¥ 7,440", "¥ 2.23", ""],
        ["2026-03-18", "沪深 300 ETF", "买入", "1,200", "4.88", "¥ 5,856", "¥ 1.76", ""],
        ["2026-03-09", "贵州茅台", "卖出", "20", "1,684.00", "¥ 33,680", "¥ 10.10", "positive"],
        ["2026-03-03", "沪深 300 ETF", "分红", "-", "-", "¥ 428", "¥ 0", "positive"]
      ]
    },
    "alipay-fund": {
      type: "investment",
      label: "支付宝基金",
      titleValue: "¥ 238,940",
      titleMeta: "基金账户 · 以宽基和债券基金搭配为主，波动低于权益账户",
      badges: ["近 1 年 +5.7%", "持仓 7 只"],
      stats: [
        { label: "持仓收益", value: "+ ¥ 14,860", className: "positive" },
        { label: "累计收益", value: "+ ¥ 32,410", className: "positive" },
        { label: "仓位占比", value: "9.6%" }
      ],
      notes: ["偏稳健配置，定投节奏固定", "收益来源以债券增强和红利基金为主", "适合作为流动性之外的缓冲仓位"],
      rankingLabel: "基金收益排行",
      rankingMeta: "近 30 天",
      ranking: [
        { name: "中证红利指数基金", value: "+ ¥ 2,480", width: 72, className: "positive" },
        { name: "中短债增强", value: "+ ¥ 1,640", width: 54, className: "positive" },
        { name: "全市场宽基", value: "+ ¥ 1,220", width: 46, className: "positive" },
        { name: "医疗主题基金", value: "- ¥ 320", width: 16, className: "negative", barStyle: "background:linear-gradient(90deg,#b8837a,#a44f42);" }
      ],
      chartRanges: ["近 1 月", "近 3 月", "近 1 年", "全部"],
      transactions: [
        ["2026-03-20", "中短债增强", "买入", "-", "-", "¥ 5,000", "¥ 0", ""],
        ["2026-03-15", "红利指数基金", "定投", "-", "-", "¥ 3,000", "¥ 0", ""],
        ["2026-03-07", "全市场宽基", "买入", "-", "-", "¥ 2,000", "¥ 0", ""]
      ]
    },
    "bank-wealth": {
      type: "investment",
      label: "银行理财",
      titleValue: "¥ 410,000",
      titleMeta: "固收类理财 · 收益稳定，主要承担低波动资金仓位",
      badges: ["月度 +0.42%", "产品 4 个"],
      stats: [
        { label: "本月收益", value: "+ ¥ 1,720", className: "positive" },
        { label: "累计收益", value: "+ ¥ 18,340", className: "positive" },
        { label: "仓位占比", value: "16.5%" }
      ],
      notes: ["收益曲线平稳，回撤极低", "适合固定支出备用资金的增值", "建议继续作为组合低波动底仓"],
      rankingLabel: "产品收益排行",
      rankingMeta: "近 30 天",
      ranking: [
        { name: "稳健精选 3 号", value: "+ ¥ 760", width: 66, className: "positive" },
        { name: "月月盈", value: "+ ¥ 420", width: 42, className: "positive" },
        { name: "现金增强", value: "+ ¥ 310", width: 31, className: "positive" }
      ],
      chartRanges: ["近 1 月", "近 3 月", "近 1 年", "全部"],
      transactions: [
        ["2026-03-25", "稳健精选 3 号", "申购", "-", "-", "¥ 80,000", "¥ 0", ""],
        ["2026-03-18", "月月盈", "收益到账", "-", "-", "¥ 420", "¥ 0", "positive"]
      ]
    },
    "cmb-cash": {
      type: "cash",
      label: "招商银行",
      titleValue: "¥ 126,800",
      titleMeta: "活期主账户，承担日常消费、转账和大额支出扣款",
      badges: ["本月 + ¥ 24,180", "流水 18 笔"],
      stats: [
        { label: "可用余额", value: "¥ 126,800" },
        { label: "本月收入", value: "+ ¥ 38,500", className: "positive" },
        { label: "本月支出", value: "- ¥ 14,320", className: "negative" }
      ],
      notes: ["建议继续作为固定支出的主扣款账户", "本月工资到账后余额回升明显", "近 30 天消费支出稳定"],
      rankingLabel: "支出分类排行",
      rankingMeta: "近 30 天",
      ranking: [
        { name: "房租与物业", value: "¥ 7,500", width: 78 },
        { name: "日常消费", value: "¥ 3,420", width: 46 },
        { name: "通勤与出行", value: "¥ 1,840", width: 28 }
      ],
      chartRanges: ["近 1 月", "近 3 月", "近 1 年", "全部"],
      transactions: [
        ["2026-03-26", "工资入账", "收入", "-", "-", "¥ 32,000", "¥ 0", "positive"],
        ["2026-03-20", "房租代扣", "支出", "-", "-", "¥ 7,500", "¥ 0", "negative"],
        ["2026-03-18", "信用卡还款", "转账", "-", "-", "¥ 4,500", "¥ 0", ""],
        ["2026-03-11", "商超消费", "支出", "-", "-", "¥ 328", "¥ 0", "negative"]
      ]
    },
    "boc-payroll": {
      type: "cash",
      label: "中国银行",
      titleValue: "¥ 42,360",
      titleMeta: "工资流入账户，资金通常在到账后分配到消费和投资账户",
      badges: ["本月 + ¥ 32,000", "流水 6 笔"],
      stats: [
        { label: "可用余额", value: "¥ 42,360" },
        { label: "本月收入", value: "+ ¥ 32,000", className: "positive" },
        { label: "转出金额", value: "- ¥ 12,800", className: "negative" }
      ],
      notes: ["该账户主要承担工资承接作用", "资金会在 1 到 3 天内分配到其他账户", "适合在报表中独立观察工资变化"],
      rankingLabel: "资金去向",
      rankingMeta: "本月",
      ranking: [
        { name: "招商银行", value: "¥ 8,000", width: 64 },
        { name: "支付宝基金", value: "¥ 3,000", width: 28 },
        { name: "现金预留", value: "¥ 1,800", width: 18 }
      ],
      chartRanges: ["近 1 月", "近 3 月", "近 1 年", "全部"],
      transactions: [
        ["2026-03-26", "工资入账", "收入", "-", "-", "¥ 32,000", "¥ 0", "positive"],
        ["2026-03-27", "转入招商银行", "转账", "-", "-", "¥ 8,000", "¥ 0", ""],
        ["2026-03-27", "买入基金", "转账", "-", "-", "¥ 3,000", "¥ 0", ""]
      ]
    },
    "cmb-credit": {
      type: "liability",
      label: "招行信用卡",
      titleValue: "¥ 8,420",
      titleMeta: "信用卡账户，当前处于待还款周期内",
      badges: ["04/09 账单日", "04/28 还款日"],
      stats: [
        { label: "当前欠款", value: "¥ 8,420", className: "negative" },
        { label: "最低还款", value: "¥ 842" },
        { label: "可用额度", value: "¥ 31,580" }
      ],
      notes: ["本月消费仍在预算内", "建议账单日后一次性还清", "近期主要消费集中在交通与订阅"],
      rankingLabel: "消费分类排行",
      rankingMeta: "本月",
      ranking: [
        { name: "出行", value: "¥ 2,440", width: 58 },
        { name: "电子订阅", value: "¥ 1,520", width: 34 },
        { name: "餐饮", value: "¥ 1,180", width: 22 }
      ],
      chartRanges: ["近 1 月", "近 3 月", "近 1 年", "全部"],
      transactions: [
        ["2026-03-20", "信用卡还款", "还款", "-", "-", "¥ 4,500", "¥ 0", "positive"],
        ["2026-03-17", "出行平台", "消费", "-", "-", "¥ 280", "¥ 0", "negative"],
        ["2026-03-11", "视频会员", "消费", "-", "-", "¥ 88", "¥ 0", "negative"]
      ]
    }
  },
  pages: {
    overview: {
      eyebrow: "Overview",
      title: "把分散的资产，收束成一个清楚的画面",
      summary: "今天的重点是净资产继续上行，本月工资已经到账，投资收益对结余的贡献高于上月，固定支出仍然保持在可控区间内。",
      actions: {
        sync: "已同步 9 个账户 · 09:42",
        range: ["本月", "近 3 月", "近 1 年"],
        button: "导出月报"
      }
    },
    accounts: {
      eyebrow: "Accounts",
      title: "用账户视角钻到每一笔资产和交易",
      summary: "现在支持按账户搜索、切换详情，并在价格变化图与交易记录之间切换。",
      actions: {
        tabs: ["价格变化图", "交易记录"],
        button: "新增交易"
      }
    },
    reports: {
      eyebrow: "Reports",
      title: "把工资、支出、净资产和投资收益放进同一套分析语言里",
      summary: "报表页承担长期复盘任务，重点解决“历史资产如何变化”“工资是否稳定”“固定支出是否挤压结余”“投资收益由谁贡献”。",
      actions: {
        range: ["本月", "近 12 月", "近 3 年"],
        button: "导出分析"
      }
    }
  },
  reportDimensions: [
    { id: "accounts", label: "账户", note: "净资产走势与结余变化" },
    { id: "categories", label: "分类", note: "固定支出与消费支出拆解" },
    { id: "payees", label: "收款人", note: "交易对象分布与趋势" },
    { id: "investments", label: "投资", note: "不同资产类型收益贡献" }
  ],
  reportCards: {
    accounts: {
      label: "账户维度",
      sub: "净资产 / 结余",
      title: "净资产走势 + 月结余变化",
      legend: ["深绿：净资产", "金色：月结余"],
      chart: "line"
    },
    categories: {
      label: "分类维度",
      sub: "支出结构",
      title: "固定支出与消费支出拆解",
      legend: ["房租与代扣占大头", "消费波动趋缓"],
      chart: "mix"
    },
    payees: {
      label: "收款人维度",
      sub: "交易对象",
      title: "支出对象分布与趋势",
      legend: ["房东 / 物业", "信用卡 / 平台消费", "出行与餐饮"],
      chart: "bars"
    },
    investments: {
      label: "投资维度",
      sub: "收益拆解",
      title: "不同资产类型收益贡献",
      legend: ["深绿：权益资产", "金色：固收与理财"],
      chart: "line2"
    }
  }
};
