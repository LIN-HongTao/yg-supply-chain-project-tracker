// Generated from app-data.json for file:// preview fallback.
window.ITG_APP_DATA = {
  "schemaVersion": 1,
  "updatedAt": "2026-06-26T00:00:00+08:00",
  "assetVersion": "20260625",
  "ui": {
    "brand": {
      "mark": "ITG",
      "title": "国贸数智化虚拟办公室",
      "subtitle": "Digital Operations Office",
      "defaultSpaceName": "总部数智中枢",
      "valuePill": "链通产业 · 共创价值"
    },
    "aiAssistant": {
      "title": "智多星",
      "subtitle": "AI 问数助手",
      "messages": [
        {
          "role": "ai",
          "text": "可以问我项目进度、预算使用、平台日活和会议纪要。"
        },
        {
          "role": "user",
          "text": "本周有哪些风险需要优先处理？"
        },
        {
          "role": "ai",
          "text": "建议优先查看项目看板中的高优先级事项，并同步度支处预算阈值预警。"
        }
      ],
      "placeholder": "输入问题，例如：本月平台日活变化？"
    },
    "aiOffice": {
      "question": "本月预算使用率为什么上升？有没有异常项目？",
      "answer": "本月预算使用率为 62%，较上月上升 8 个百分点，主要由数字化工具续费和专项咨询付款驱动。系统识别 4 个接近阈值项目，建议优先复核“预算占用接近阈值”和“合同审批超期提醒”。",
      "chartTitle": "预算走势解释",
      "chartSubtitle": "AI 自动生成",
      "chart": [
        "36%",
        "45%",
        "52%",
        "48%",
        "57%",
        "62%",
        "59%",
        "66%"
      ],
      "placeholder": "输入问题，例如：哪些项目可能延期？",
      "prompts": [
        "本周有哪些项目风险需要我处理？",
        "哪个组别降本效果最好，原因是什么？",
        "帮我生成一段月度会议纪要摘要。",
        "预算接近阈值的项目按责任人排序。"
      ],
      "note": "后续可接入真实数据表、知识库和权限体系，让 AI 只回答当前用户可见范围内的数据。"
    }
  },
  "trackerDepartmentByGroup": {
    "air": "risk",
    "futures": "term",
    "property": "property",
    "trade": "trade",
    "info": "info",
    "insurance": "insurance"
  },
  "storageKeys": {
    "budgetRecords": "itg-budget-records",
    "budgetLedger": "itg-budget-ledger",
    "docs": "itg-documents"
  },
  "pagination": {
    "budget": 4,
    "docs": 6
  },
  "groups": [
    {
      "id": "air",
      "name": "风管组",
      "floor": "28F",
      "focus": "风险预警、流程穿透、履约协同",
      "accent": "#1bb7c8"
    },
    {
      "id": "property",
      "name": "物管组",
      "floor": "27F",
      "focus": "资产巡检、物业服务、空间运营",
      "accent": "#24866f"
    },
    {
      "id": "trade",
      "name": "贸管组",
      "floor": "26F",
      "focus": "贸易执行、客户协同、供应链节点",
      "accent": "#126d9b"
    },
    {
      "id": "futures",
      "name": "期现组",
      "floor": "25F",
      "focus": "期现联动、价格风险、套保复盘",
      "accent": "#ce6847"
    },
    {
      "id": "info",
      "name": "信管组",
      "floor": "24F",
      "focus": "数据治理、系统台账、智能运营",
      "accent": "#6e6bb7"
    },
    {
      "id": "insurance",
      "name": "保险组",
      "floor": "23F",
      "focus": "保单管理、理赔追踪、风险兜底",
      "accent": "#bd8c37"
    }
  ],
  "offices": [
    {
      "id": "dashboard",
      "name": "项目看板",
      "desc": "项目跟踪表与跨组协同状态",
      "color": "#126d9b",
      "short": "TRACK"
    },
    {
      "id": "budget",
      "name": "度支处",
      "desc": "预算使用、降本效果与资源效率",
      "color": "#24866f",
      "short": "COST"
    },
    {
      "id": "honor",
      "name": "荣誉室",
      "desc": "部门获奖、标杆案例与荣誉档案",
      "color": "#bd8c37",
      "short": "HONOR"
    },
    {
      "id": "docs",
      "name": "昭文馆",
      "desc": "报告、会议纪要、制度与复盘材料",
      "color": "#6e6bb7",
      "short": "DOC"
    },
    {
      "id": "academy",
      "name": "翰林院",
      "desc": "团队成员画像、专长与项目经历",
      "color": "#ce6847",
      "short": "TEAM"
    },
    {
      "id": "portal",
      "name": "传送门",
      "desc": "常用门户、运管网址与业务入口",
      "color": "#1bb7c8",
      "short": "LINK"
    },
    {
      "id": "ai",
      "name": "智多星",
      "desc": "AI 问数、数据解释与行动建议",
      "color": "#0b2239",
      "short": "AI"
    }
  ],
  "platforms": [
    {
      "id": "zhixin",
      "name": "智信行情",
      "icon": "./assets/home-campus/portal-zhixin.png",
      "url": "https://mqc.itg.com.cn",
      "color": "#f4a51c",
      "usage": 86,
      "dailyActive": 1286,
      "totalUsers": 1495
    },
    {
      "id": "zhiku",
      "name": "运管智库",
      "icon": "./assets/home-campus/portal-zhiku.png",
      "url": "http://rtv.itg.it.org.hwy/",
      "color": "#0f4e93",
      "usage": 74,
      "dailyActive": 962,
      "totalUsers": 1300
    },
    {
      "id": "shulaibao",
      "name": "数来宝",
      "icon": "./assets/home-campus/portal-shulaibao.png",
      "url": "http://itg-operating-report.itg.it.org.hwy/",
      "color": "#057947",
      "usage": 68,
      "dailyActive": 842,
      "totalUsers": 1240
    },
    {
      "id": "erp",
      "name": "ERP NEXT",
      "icon": "./assets/home-campus/portal-erp-next-new.png",
      "url": "http://erpnext.itg.cn/",
      "color": "#e10020",
      "usage": 81,
      "dailyActive": 1108,
      "totalUsers": 1368
    },
    {
      "id": "ops",
      "name": "运管平台",
      "icon": "./assets/home-campus/portal-ops.png",
      "url": "http://itg-uop.itg.it.org.hwy/",
      "color": "#7a38a4",
      "usage": 77,
      "dailyActive": 1032,
      "totalUsers": 1340
    },
    {
      "id": "collect",
      "name": "采集平台",
      "icon": "./assets/home-campus/portal-collect.png",
      "url": "https://dap.itg.com.cn/prd/#/login",
      "color": "#18bec7",
      "usage": 63,
      "dailyActive": 716,
      "totalUsers": 1136
    }
  ],
  "platformActivity": {
    "updatedAt": "2026-07-01T00:00:00+08:00",
    "sourceUrl": "http://bi.itg.it.org/#/de-link/tE5xGxv2",
    "syncStatus": "seed",
    "syncMessage": "Seeded from the BI share page during implementation.",
    "records": [
      {
        "id": "zhixin",
        "dailyActive": 13,
        "monthlyActive": 130,
        "usageCount": 10903,
        "totalUsers": 5052
      },
      {
        "id": "zhiku",
        "dailyActive": 7,
        "monthlyActive": 98,
        "usageCount": 254,
        "totalUsers": 351
      },
      {
        "id": "shulaibao",
        "dailyActive": 7,
        "monthlyActive": 52,
        "usageCount": 5187,
        "totalUsers": 2745
      },
      {
        "id": "ops",
        "dailyActive": 45,
        "monthlyActive": 231,
        "usageCount": 9126,
        "totalUsers": 2745
      }
    ]
  },
  "portalOfficeLinks": [
    {
      "id": "zhixin",
      "name": "智信行情",
      "desc": "常用系统快捷入口",
      "color": "#f4a51c",
      "url": "https://mqc.itg.com.cn"
    },
    {
      "id": "zhiku",
      "name": "运管智库",
      "desc": "常用系统快捷入口",
      "color": "#0f4e93",
      "url": "http://rtv.itg.it.org.hwy/"
    },
    {
      "id": "shulaibao",
      "name": "数来宝",
      "desc": "常用系统快捷入口",
      "color": "#057947",
      "url": "http://itg-operating-report.itg.it.org.hwy/"
    },
    {
      "id": "erp",
      "name": "ERP NEXT",
      "desc": "常用系统快捷入口",
      "color": "#e10020",
      "url": "http://erpnext.itg.cn/"
    },
    {
      "id": "ops",
      "name": "运管平台",
      "desc": "常用系统快捷入口",
      "color": "#7a38a4",
      "url": "http://itg-uop.itg.it.org.hwy/"
    },
    {
      "id": "collect",
      "name": "采集平台",
      "desc": "常用系统快捷入口",
      "color": "#18bec7",
      "url": "https://dap.itg.com.cn/prd/#/login"
    }
  ],
  "academyMembers": [
    {
      "name": "林澄",
      "role": "项目统筹",
      "desc": "擅长跨部门节点拆解、重点项目推进和复盘沉淀。",
      "phone": "13800000001",
      "color": "#126d9b",
      "avatar": ""
    },
    {
      "name": "陈知",
      "role": "预算分析",
      "desc": "关注预算执行、降本测算、经营指标解释。",
      "phone": "13800000002",
      "color": "#24866f",
      "avatar": ""
    },
    {
      "name": "许安",
      "role": "数据治理",
      "desc": "负责台账口径、指标标签、数据质量巡检。",
      "phone": "13800000003",
      "color": "#6e6bb7",
      "avatar": ""
    },
    {
      "name": "周远",
      "role": "风险合规",
      "desc": "跟踪风险预警、整改闭环和制度落地。",
      "phone": "13800000004",
      "color": "#ce6847",
      "avatar": ""
    },
    {
      "name": "黄序",
      "role": "文档管理",
      "desc": "维护报告、纪要、制度材料的归档秩序。",
      "phone": "13800000005",
      "color": "#bd8c37",
      "avatar": ""
    },
    {
      "name": "苏简",
      "role": "AI 场景",
      "desc": "推进问数模板、知识库和智能助手体验优化。",
      "phone": "13800000006",
      "color": "#1bb7c8",
      "avatar": ""
    },
    {
      "name": "叶衡",
      "role": "门户运营",
      "desc": "维护常用入口、权限指引和外部链接。",
      "phone": "13800000007",
      "color": "#0b2239",
      "avatar": ""
    },
    {
      "name": "吴嘉",
      "role": "荣誉文化",
      "desc": "负责标杆案例、团队荣誉和文化展陈。",
      "phone": "13800000008",
      "color": "#9b6c2f",
      "avatar": ""
    }
  ],
  "budget": {
    "scopes": [
      {
        "id": "total",
        "name": "总计",
        "departments": [
          "供应链运管部-运管",
          "供应链运管部-物管",
          "供应链运管部-信管"
        ]
      },
      {
        "id": "ops",
        "name": "运管",
        "departments": [
          "供应链运管部-运管"
        ]
      },
      {
        "id": "property",
        "name": "物管",
        "departments": [
          "供应链运管部-物管"
        ]
      },
      {
        "id": "info",
        "name": "信管",
        "departments": [
          "供应链运管部-信管"
        ]
      }
    ],
    "records": [
      {
        "id": "b-1595",
        "projectName": "期货金仕达",
        "budgetDept": "供应链运管部-运管",
        "totalBudget": 2000000,
        "usedBudget": 1368320,
        "remainingBudget": 631680
      },
      {
        "id": "b-1604",
        "projectName": "运管专属团队",
        "budgetDept": "供应链运管部-运管",
        "totalBudget": 800000,
        "usedBudget": 668632.79,
        "remainingBudget": 131367.21
      },
      {
        "id": "b-1565",
        "projectName": "物流中台、宁波振诚系统运维",
        "budgetDept": "供应链运管部-物管",
        "totalBudget": 1760000,
        "usedBudget": 497566.9,
        "remainingBudget": 1262433.1
      },
      {
        "id": "b-1588",
        "projectName": "采集平台优化迭代",
        "budgetDept": "供应链运管部-运管",
        "totalBudget": 1000000,
        "usedBudget": 388336.3,
        "remainingBudget": 611663.7
      },
      {
        "id": "b-1582",
        "projectName": "运管智库优化迭代",
        "budgetDept": "供应链运管部-运管",
        "totalBudget": 2000000,
        "usedBudget": 346832,
        "remainingBudget": 1653168
      },
      {
        "id": "b-1587",
        "projectName": "运管平台优化迭代",
        "budgetDept": "供应链运管部-信管",
        "totalBudget": 1200000,
        "usedBudget": 189761.2,
        "remainingBudget": 1010238.8
      },
      {
        "id": "b-1568",
        "projectName": "视频中心使用费",
        "budgetDept": "供应链运管部-物管",
        "totalBudget": 920000,
        "usedBudget": 100000,
        "remainingBudget": 820000
      },
      {
        "id": "b-1584",
        "projectName": "KYC客商资信项目优化迭代",
        "budgetDept": "供应链运管部-信管",
        "totalBudget": 2000000,
        "usedBudget": 0,
        "remainingBudget": 2000000
      }
    ],
    "ledger": [
      {
        "id": "l-1",
        "content": "流程自动化替代人工汇总",
        "amount": 426000
      },
      {
        "id": "l-2",
        "content": "供应商服务包整合",
        "amount": 314000
      },
      {
        "id": "l-3",
        "content": "重复报表口径合并",
        "amount": 189000
      },
      {
        "id": "l-4",
        "content": "会议与差旅规则优化",
        "amount": 127000
      },
      {
        "id": "l-5",
        "content": "数据口径复用减少重复开发",
        "amount": 86000
      }
    ]
  },
  "docs": {
    "categories": [
      {
        "id": "weekly",
        "name": "周报月报"
      },
      {
        "id": "policy",
        "name": "规章制度"
      },
      {
        "id": "meeting",
        "name": "会议纪要"
      }
    ],
    "records": [
      {
        "id": "doc-1",
        "title": "2026 年运管月度工作报告",
        "docType": "weekly",
        "editedAt": "2026-06-10 09:00",
        "fileType": "Word",
        "fileName": "2026年运管月度工作报告.docx"
      },
      {
        "id": "doc-2",
        "title": "风管组周度风险跟踪",
        "docType": "weekly",
        "editedAt": "2026-06-05 15:20",
        "fileType": "PDF",
        "fileName": "风管组周度风险跟踪.pdf"
      },
      {
        "id": "doc-3",
        "title": "重点项目推进会纪要",
        "docType": "meeting",
        "editedAt": "2026-06-08 11:30",
        "fileType": "Word",
        "fileName": "重点项目推进会纪要.docx"
      },
      {
        "id": "doc-4",
        "title": "预算复核口径说明",
        "docType": "policy",
        "editedAt": "2026-05-29 16:10",
        "fileType": "PDF",
        "fileName": "预算复核口径说明.pdf"
      },
      {
        "id": "doc-5",
        "title": "AI 问数试点复盘月报",
        "docType": "weekly",
        "editedAt": "2026-05-16 10:45",
        "fileType": "PPT",
        "fileName": "AI问数试点复盘月报.pptx"
      },
      {
        "id": "doc-6",
        "title": "风险预警处置清单",
        "docType": "policy",
        "editedAt": "2026-05-11 14:25",
        "fileType": "Excel",
        "fileName": "风险预警处置清单.xlsx"
      },
      {
        "id": "doc-7",
        "title": "运管平台评审会议纪要",
        "docType": "meeting",
        "editedAt": "2026-05-08 09:40",
        "fileType": "PDF",
        "fileName": "运管平台评审会议纪要.pdf"
      }
    ]
  }
};
