/**
 * ============================================================================
 * WINSON 个人主页 & 内部系统案例配置 (v12)
 * ============================================================================
 */
window.SITE_CONFIG = {
  brandName: "WINSON",
  domainLabel: "winson.qd.je",
  pageTitle: "WINSON · 独立开发者与内部业务系统",

  navLinks: [
    { label: "关于我", href: "#story" },
    { label: "项目案例", href: "#apps" },
    { label: "技术栈", href: "#craft" },
    { label: "工具", href: "https://winson.qd.je/tools/", external: true }
  ],
  navCta: {
    label: "联系我",
    openContact: true
  },

  hero: {
    monogram: "WINSON · BUILDER",
    headline: "把繁杂的日常业务，<br><span>做成顺手好用的系统。</span>",
    subtitle:
      "服务近千人规模的医疗团队，从算薪、提成、经营看板到企微自动化，把原本靠人盯、靠表算的活，一个个做成稳定运行的内部工具。",
    primaryBtn: {
      label: "看项目案例 ↓",
      href: "#apps"
    },
    secondaryBtn: {
      label: "了解背景",
      href: "#story"
    }
  },

  story: {
    kicker: "ABOUT · 关于我",
    paragraphs: [
      "我平时做的，不是拿来凑数的新概念，而是团队每天都在用的内部系统。",
      "比起堆砌技术名词，我更在意一件事：上线之后，大家是不是真的少加班、少算错、少在群里翻记录。",
      "从理清业务规则、建表写后端到前端界面，基本都是自己一个人跑通——需求聊明白，很快就能上测试、能落地。"
    ],
    pillars: [
      {
        num: "01",
        title: "先懂业务，再写代码",
        desc: "算薪口径、提成归属、审批权限这些事，规则理不顺写再多代码也没用。我习惯先跟一线把流程抠清楚，再动手做成自动化。"
      },
      {
        num: "02",
        title: "一个人从头做到上线",
        desc: "需求沟通、数据库、后端定时任务到前端页面自己闭环，不用层层传话，改规则、调细节响应都很快。"
      },
      {
        num: "03",
        title: "用着顺手，数据对得上",
        desc: "后台算得准是底线，前台也要让人愿意点。筛选快、状态清、导出直接能用，同事用着不别扭才算做完。"
      }
    ]
  },

  appsSection: {
    kicker: "SELECTED WORKS · 落地项目",
    title: "实际跑在业务里的 4 套系统",
    subtitle: "下面都是真实上线运行过的内部系统（已做数据脱敏）。点任意卡片，可以直接看交互演示。",
    apps: [
      {
        id: "payroll-pro",
        badge: "01 · PAYROLL & HR SYNC · 薪酬核算与组织同步",
        name: "薪资核算系统",
        fullName: "多院区全员薪资核算与企微同步平台",
        tagline: "直连企业微信组织架构、考勤与审批：人事任职与院区权限每 60 分钟自动核对，考勤和审批每晚 23:00 同步。覆盖医生、护士、医助、洁牙师和行政全序列，把原本横跨 20 天的四级算薪压到随时出表。",
        accent: "#38bdf8",
        accentSecondary: "#34d399",
        iconType: "payroll",
        appUrl: "./apps/payroll.html",
        targetBlank: false,
        ctaText: "打开交互演示 ↗",
        metrics: [
          { val: "近千人", lbl: "多院区全员覆盖" },
          { val: "每 60 分钟", lbl: "企微架构与权限核对" },
          { val: "23:00", lbl: "每日自动同步考勤审批" }
        ],
        previewRows: [
          { left: "医生序列（种植/正畸/全科）", mid: "多院区业绩与规则自动核算", status: "已核算", ok: true },
          { left: "护士 / 医助 / 洁牙师", mid: "底薪 + 专项提成自动汇入", status: "已核算", ok: true },
          { left: "四级审批与发薪出表", mid: "统一口径出表，财务直接核对", status: "可发放", ok: false }
        ]
      },
      {
        id: "commission-hub",
        badge: "02 · COMMISSION LEDGER · 提成登记与查询",
        name: "提成手工系统",
        fullName: "医护好评激励与项目提成查询台",
        tagline: "给一线护士、医助和洁牙师用的日常提成工具。开发介绍提成、洁牙手工提成和患者好评激励统一在线提交与审核，支持按门店、品类、角色、日期筛选查询，一键导出 Excel 并自动汇总进月底薪资表。",
        accent: "#10b981",
        accentSecondary: "#34d399",
        iconType: "commission",
        appUrl: "./apps/commission.html",
        targetBlank: false,
        ctaText: "打开交互演示 ↗",
        metrics: [
          { val: "多维筛选", lbl: "门店 / 品类 / 角色 / 日期" },
          { val: "一键导出", lbl: "Excel 明细直接对账" },
          { val: "直连发薪", lbl: "审核通过月底自动汇总" }
        ],
        previewRows: [
          { left: "开发 / 介绍提成", mid: "护士 / 洁牙师 · 东区门诊", status: "已通过", ok: true },
          { left: "洁牙手工提成", mid: "护士 / 洁牙师 · 总院区", status: "已通过", ok: true },
          { left: "患者好评激励", mid: "自动去重核验 · 直连薪资表", status: "已汇总", ok: false }
        ]
      },
      {
        id: "clinic-bi",
        badge: "03 · CLINIC BI · 门店经营分析",
        name: "门店经营管理系统",
        fullName: "口腔全品类诊疗结构与门店看板",
        tagline: "把各院区的临床业务数据归拢到同一套口径下，按种植、正畸、美学修复、补牙、牙周洁牙、儿牙、口外 7 大类目拆开看。打开就能横向对比各门店的营收结构和主力项目走势，不用等月底人工拼表。",
        accent: "#a855f7",
        accentSecondary: "#c084fc",
        iconType: "clinic-bi",
        appUrl: "./apps/clinic-bi.html",
        targetBlank: false,
        ctaText: "打开交互演示 ↗",
        metrics: [
          { val: "7 大类目", lbl: "临床诊疗口径统一" },
          { val: "多院区对比", lbl: "横向看清门店差异" },
          { val: "免手工拼表", lbl: "经营数据随时可查" }
        ],
        previewRows: [
          { left: "种植 / 正畸 / 美学修复", mid: "高客单核心项目占比与走势", status: "实时更新", ok: true },
          { left: "补牙 / 洁牙 / 儿牙 / 口外", mid: "基础刚需与全周期诊疗分布", status: "实时更新", ok: true },
          { left: "多门店横向对比", mid: "统一类目口径，辅助经营复盘", status: "已同步", ok: false }
        ]
      },
      {
        id: "growth-hub",
        badge: "04 · WECOM AUTOMATION · 企微人事协同",
        name: "员工成长助手",
        fullName: "自动发 Offer、转正提醒与企微巡检助手",
        tagline: "跑在企业微信里的人事协同助手：入职登记审批一通过，自动抓取信息生成并发送 Offer；试用期满前 15 天提醒员工提交转正申请、前 3 天提醒对应人力专员跟进；同时负责每日 09:00 考核、晚间日报次日复核及名单权限变动巡检。",
        accent: "#f59e0b",
        accentSecondary: "#fde68a",
        iconType: "growth",
        appUrl: "./apps/growth.html",
        targetBlank: false,
        ctaText: "打开交互演示 ↗",
        metrics: [
          { val: "自动发 Offer", lbl: "入职审批通过即发" },
          { val: "15 天 / 3 天", lbl: "员工 & 人力专员分阶提醒" },
          { val: "全天候巡检", lbl: "考核 · 日报 · 权限变动" }
        ],
        previewRows: [
          { left: "入职审批 → 自动发 Offer", mid: "自动抓取登记信息，通过即发", status: "自动触发", ok: true },
          { left: "转正申请分阶提醒", mid: "前 15 天提醒员工 · 前 3 天提醒人力专员", status: "双向闭环", ok: true },
          { left: "日报复核与权限巡检", mid: "名单异动提醒 · 连续未交预警", status: "每日运行", ok: true }
        ]
      }
    ]
  },

  craftSection: {
    kicker: "STACK · 技术栈",
    title: "干活趁手的几样工具",
    items: [
      { title: "Python 数据与算薪引擎", sub: "多岗位薪资规则计算 · 提成汇总核对 · 经营类目聚合" },
      { title: "Node.js 定时调度服务", sub: "Offer 自动发送 · 转正节点提醒 · 日报次日复核任务" },
      { title: "企业微信深度对接", sub: "组织架构与权限每小时核对 · 审批回调触发 · 定向推送" },
      { title: "轻量 Web 前端界面", sub: "少冗余包袱 · 筛选导出响应快 · 电脑和手机都顺手" }
    ]
  },

  openToSection: {
    kicker: "OPEN TO · 合作与交流",
    title: "现在欢迎聊这些",
    subtitle: "不管是具体的内部工具需求、企微提效难题，还是长期机会与技术交流，都可以直接找我聊。",
    items: [
      {
        tag: "定制开发",
        accent: "#38bdf8",
        title: "内部系统与工具定制",
        desc: "算薪、提成、经营看板或内部管理后台，从理清业务规则到上线交付，适合中小团队或业务部门快速落地可用系统。"
      },
      {
        tag: "提效咨询",
        accent: "#10b981",
        title: "企微自动化与提效咨询",
        desc: "梳理现有手工表格与审批流，对接企业微信实现自动推送、考勤与架构同步及日常巡检，把靠人盯的活做成自动跑。"
      },
      {
        tag: "机会 & 交流",
        accent: "#a855f7",
        title: "长期机会 & 技术交流",
        desc: "对有意思的团队和岗位机会保持开放；也随时欢迎同行交流系统架构、业务落地与独立开发经验。"
      }
    ]
  },

  contact: {
    headline: "有想法，随时聊。",
    subline: "不管是聊内部系统定制、提效工具，还是单纯交流开发经验，直接扫码加微信或发邮件都可以。",
    wechatQrImage: "./assets/wechat-qr.jpg",
    wechatTip: "微信扫一扫 / 手机端长按识别",
    wechatSubTip: "备注一下来意就好（交流 / 合作）",
    email: "hello@winson.qd.je",
    github: "https://github.com/winsoncc/winson-homepage",
    copyright: "© 2026 WINSON · winson.qd.je"
  }
};
