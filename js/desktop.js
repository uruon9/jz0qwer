/* 基准-0 / 观测站 · 本地工作机 — 桌面层（第 2 轮）
   同源单页浮层窗口；终端以 iframe 嵌入，共用 localStorage。
   桌面只给「看」和「取」，判定与结局只在终端。 */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };

  /* ---------- 内嵌兜底（file:// 或 json 加载失败时用） ---------- */
  var FALLBACK = {
    desktop:{
      station:'基准-0 / 观测站 · 本地工作机',
      wallpaper:'assets/img/wallpaper.svg',
      icons:[
        {id:'credential',label:'交接凭证.txt',kind:'note',mode:'ready',glyph:'TXT'},
        {id:'terminal',label:'校准终端',kind:'terminal',mode:'ready',glyph:'TRM',locked:true},
        {id:'filemgr',label:'文件管理器',kind:'filemgr',mode:'ready',glyph:'DIR'},
        {id:'image',label:'图像查看器',kind:'image',mode:'ready',glyph:'IMG'},
        {id:'editor',label:'文本编辑器',kind:'editor',mode:'ready',glyph:'EDT'},
        {id:'mail',label:'邮件客户端',kind:'mail',mode:'ready',glyph:'MSG'},
        {id:'clock',label:'时钟同步',kind:'clock',mode:'ready',glyph:'CLK'},
        {id:'oldver',label:'旧版本/',kind:'decoy',mode:'decoy',glyph:'DIR'},
        {id:'photo',label:'设备照片.png',kind:'decoy',mode:'decoy',glyph:'IMG'},
        {id:'trash',label:'回收站',kind:'decoy',mode:'decoy',glyph:'BIN'}
      ],
      credential:{
        title:'交接凭证.txt', sub:'未归档会话 / 文本编辑器 · 只读',
        lines:['未归档会话 / 交接便签','','  账号  visitor','  口令  b0-handover','',
               '权限：只读。','会话有效期：未设定。','','[本页无其他内容]'],
        user:'visitor', pass:'b0-handover'
      },
      decoy:{
        oldver:'[空目录] 旧版本/ 无当前会话可读取的文件。',
        photo:'[无预览] 设备照片.png 不包含可解析的采样元数据。',
        trash:'[空] 回收站没有可还原的对象。',
        placeholder:'模块未挂载于当前终端会话。'
      },
      taskbar:{brand:'基准-0 / 本地工作机',perm:'PERM: —',frame:'FRAME: 基准-0'}
    },
    files: {
      "title": "文件管理器 / 本地工作机",
      "sub": "只读视图 · 目录与元数据",
      "hint": "双击 .txt 用文本编辑器打开。加密附件不在此展开。",
      "dirs": [
        {
          "name": "diary/",
          "ts": "基准年 03-21 09:40",
          "state": "锁定",
          "locked": true,
          "note": "交接遗留记录 · 10 篇"
        },
        {
          "name": "reports/",
          "ts": "基准年 03-22 09:41",
          "state": "可读",
          "note": "归档索引按采样窗口编号，无人工排序"
        },
        {
          "name": "samples/",
          "ts": "基准年 03-17 09:41",
          "state": "可读",
          "note": "探头原始采样"
        },
        {
          "name": "export/",
          "ts": "基准年 03-22 09:41",
          "state": "可读",
          "note": "导出物落点"
        },
        {
          "name": "旧版本/",
          "ts": "基准年 01-08 08:12",
          "state": "空目录",
          "note": "01-08 08:12 整目录替换，未留变更说明"
        }
      ],
      "files": [
        {
          "name": "交接凭证.txt",
          "ts": "基准年 03-21 09:40",
          "size": "0.3 KB",
          "state": "可读",
          "open": "note",
          "note": "未归档会话 / 交接便签"
        },
        {
          "name": "临时笔记.txt",
          "ts": "基准年 03-19 14:02",
          "size": "0.5 KB",
          "state": "可读",
          "open": "memo",
          "note": "随手记下的推导"
        },
        {
          "name": "config.old",
          "ts": "基准年 01-08 08:12",
          "size": "0.7 KB",
          "state": "可读",
          "open": "config",
          "note": "旧版本参数，被注释掉"
        },
        {
          "name": "report-0208.pdf",
          "ts": "基准年 03-21 --:--:--",
          "size": "42 KB",
          "state": "未生成",
          "note": "报告编号连续，0208 未生成"
        },
        {
          "name": "sample-04.raw",
          "ts": "基准年 03-17 09:41",
          "size": "6 KB",
          "state": "可读",
          "note": "03-17 09:41 采样，与光学采样同时间戳"
        },
        {
          "name": "raw-01.png",
          "ts": "基准年 03-17 09:41",
          "size": "30 KB",
          "state": "可读",
          "open": "image",
          "note": "光学传感器灰度采样图"
        },
        {
          "name": "offline.bak",
          "ts": "基准年 03-21 09:40",
          "size": "11 KB",
          "state": "需要口令",
          "note": "离线备份记录（不在此展开）"
        },
        {
          "name": "log-0208.export",
          "ts": "基准年 03-22 09:41",
          "size": "1 KB",
          "state": "可读",
          "export": true,
          "event": "export:0208",
          "note": "本次会话导出 · 隐藏注释：采样窗口 04 / 峰值 0.041"
        },
        {
          "name": "raw-01.export",
          "ts": "基准年 03-22 09:41",
          "size": "1 KB",
          "state": "可读",
          "export": true,
          "event": "export:raw",
          "note": "本次会话导出 · 隐藏注释：错位条纹序号 = 偏移量字段的校验位"
        }
      ],
      "lockedText": "目录受权限校验保护。操作员权限通过后可读取。",
      "exportText": "[本次会话新对象]",
      "noOpen": "该对象只提供元数据，不在此展开。"
    },
    diary:{
      title:'diary/', sub:'交接遗留记录 · 10 篇 · 只读',
      locked:true,
      entries:[
        {file:'diary/02-03.txt',ts:'基准年 02-03',size:'0.4 KB',lines:[' 1 例行校准完成。偏差增量 +0.037。',' 2 偏移特征稳定，无异常告警。',' 3 备注：偏移方向持续一致，来源无法定位。','',' 5 今天没有别的事。']},
        {file:'diary/02-19.txt',ts:'基准年 02-19',size:'0.5 KB',lines:[' 1 值班表换了一次，交接很简短。',' 2 新来的操作员问，偏差增量为什么一直是正的。',' 3 我说设备都这样。他说哦。',' 4 他也没有再问。','',' 6 一直都是这样，嗯，一直都是。']},
        {file:'diary/03-02.txt',ts:'基准年 03-02',size:'0.6 KB',lines:[' 1 六组探头读数照例贴在内网。',' 2 node 04 比别的组高一点。那时收敛阈值还压得住。',' 3 按流程这属于正常波动，不需要上报。','',' 5 我按了确认键。偏差归零。',' 6 日志里只会多一行制式记录。']},
        {file:'diary/03-08.txt',ts:'基准年 03-08',size:'0.5 KB',lines:[' 1 重新看了一遍这些年的曲线。',' 2 误差不会只朝一个方向。误差会来回摆。',' 3 但偏差增量从记录开始的那一页起，就没有负过。','',' 5 如果不是误差，那它是什么。']},
        {file:'diary/03-11.txt',ts:'基准年 03-11',size:'0.6 KB',lines:[' 1 查了三台不同厂家的传感器，又查了时间基准。',' 2 它们彼此不共享任何部件，却承认同一条线。',' 3 基准-0 不是它们测出来的结果。',' 4 是它们被要求对齐的东西。','',' 6 我第一次觉得，我们不是在量世界，是在按住它。']},
        {file:'diary/03-14.txt',ts:'基准年 03-14',size:'0.6 KB',lines:[' 1 node-11 首次校准完成。',' 2 按手册，校准需要操作员按下确认键。',' 3 手册说这是为了防止误校准。','',' 5 防误校准的意思，是系统自己不能决定该不该校准。',' 6 决定权一直留在人手里。',' 7 没人把这句写进日志。']},
        {file:'diary/03-17.txt',ts:'基准年 03-17',size:'0.5 KB',lines:[' 1 今天没有校准。读数偏移了 0.041。我看了很久。它没有伤害任何人。',' 2 系统没有报警。没有人操作，系统就只是等待。','',' 4 原来等待是这么安静的一件事。']},
        {file:'diary/03-19.txt',ts:'基准年 03-19',size:'0.4 KB',lines:[' 1 我们一直在修正"错误"，但错误也许只是另一种真实。',' 2 校准不是测量，是投票。',' 3 基准本身，没有真理。','',' 5 是吗？']},
        {file:'diary/03-20.txt',ts:'基准年 03-20',size:'0.7 KB',lines:[' 1 如果基准只是默认选择的那条线，那"默认"是谁定的？',' 2 没有会议记录，没有表决，没有署名人。',' 3 它只是从第一页起就在那里，后面所有人都照着它写。','',' 5 每一次按下确认键，都是在替那些没有机会说话的分支投一票。',' 6 我知道得太多，我的选择会有偏向。']},
        {file:'diary/03-21.txt',ts:'基准年 03-21',size:'0.9 KB',lines:[' 1 我不能再操作了。','',' 3 我没有上报结论，也没有破坏系统。',' 4 我停下了自己的校准，把权限留在终端上，写了一份交接说明——',' 5 不是给继任者，是给任何一个打开这个终端的人。','',' 7 我需要一个不知道这些的人来做选择。',' 8 一个还没有被这套逻辑说服的人。',' 9 所以我把入口留在这里，接下来的一切，由你决定。','','11 ［此后无新条目］']}
      ],
      footer:'目录在操作员权限校验通过后可见。'
    },
    texts:{
      memo:{title:'临时笔记.txt',sub:'随手记录 / 文本编辑器 · 只读',
        lines:['1. 收敛阈值与偏移增量的差，比手册上写的更窄。','2. 时间同步日志里那一栏，从来没有人复核过。','3. 导出文件时记得看一眼注释栏。','4. 旧公式还在 config.old 里，被注释掉了，别删。','','（以下被划掉）','5. 如果两条线同时存在，观测者会变成什么？']},
      config:{title:'config.old',sub:'旧版本参数 / 文本编辑器 · 只读',
        lines:['# 基准-0 / 原始参数（旧版本，已停用）','BASE_ID        = 基准-0','OFFSET_INC     = +0.037','CONVERGE_LIMIT = 0.040','CALIB_MODE     = manual-confirm','# AUTO_SYNC    = enabled        # 旧版曾考虑自动校准，未采用','# VOTE_LOG     = disabled       # 不记录操作员身份','# NOTE: 保留注释以便日后复核，勿删。']}
    },
    imageview:{
      title:'图像查看器 / raw-01.png', sub:'光学传感器原始灰度采样 · 非照片',
      image:'assets/img/raw-01.png', caption:'干涉图样（条纹序列）',
      meta:[['SamplingWindow','04'],['Peak','0.041'],['Note','count stripes, not brightness'],
            ['Source','optical sensor / raw grayscale sample'],['Timestamp','基准年 03-17 09:41'],
            ['Format','PNG / 8-bit grayscale'],['Dimensions','288 × 180']],
      footer:'属性面板只列元数据。图像不以亮度计数。',
      note:'干涉图样以条纹计数，不以亮度计数。'
    },
    mail: {
      "title": "邮件客户端 / 系统消息队列",
      "sub": "只读镜像 · 无生活化对话",
      "footer": "本客户端不接收外部邮件，也不产生新线索。",
      "messages": [
        {
          "id": "M-00A",
          "from": "归档",
          "subject": "值班表变更归档",
          "ts": "基准年 02-19 --:--:--",
          "event": "session",
          "lines": [
            "值班表变更已归档。交接记录 1 条，无附件。",
            "当日校准由值班操作员确认，分支收敛。无异常告警。"
          ]
        },
        {
          "id": "M-00B",
          "from": "归档",
          "subject": "曲线复核工单",
          "ts": "基准年 03-08 --:--:--",
          "event": "session",
          "lines": [
            "曲线复核请求已登记。复核范围：历史偏差增量。",
            "结论栏为空。复核人未署名。"
          ]
        },
        {
          "id": "M-001",
          "from": "系统",
          "subject": "未归档终端会话",
          "ts": "基准年 03-21 09:40",
          "event": "session",
          "lines": [
            "检测到未归档终端会话。",
            "交接凭证仍在有效期内。"
          ]
        },
        {
          "id": "M-002",
          "from": "系统",
          "subject": "采样窗口未生成报告",
          "ts": "基准年 03-21 09:41",
          "event": "session",
          "lines": [
            "0208 采样窗口未生成报告。",
            "状态：等待操作员确认。"
          ]
        },
        {
          "id": "M-003",
          "from": "归档",
          "subject": "无主题",
          "ts": "基准年 03-20 --:--:--",
          "event": "session",
          "lines": [
            "校准不是测量，是投票。"
          ]
        },
        {
          "id": "M-004",
          "from": "系统",
          "subject": "权限变更通知",
          "ts": "本次会话",
          "event": "operator",
          "lines": [
            "操作员权限已校验。",
            "基准参数模块偏移量字段可写。"
          ]
        },
        {
          "id": "M-005",
          "from": "系统",
          "subject": "手册注记",
          "ts": "本次会话",
          "event": "hint",
          "lines": [
            "手册不解释任何东西。",
            "若必须，可用 hint 1 / 2 / 3。"
          ]
        },
        {
          "id": "M-006",
          "from": "系统",
          "subject": "远端分片已拼合",
          "ts": "本次会话",
          "event": "shards",
          "lines": [
            "三个节点分片已按序拼合。",
            "交接说明完整。"
          ]
        },
        {
          "id": "M-007",
          "from": "系统",
          "subject": "会话已归档",
          "ts": "本次会话",
          "event": "converge",
          "lines": [
            "操作员已确认。分支收敛。无异常。",
            "系统稳定了，没有人需要再打开后台。"
          ]
        },
        {
          "id": "M-008",
          "from": "系统",
          "subject": "自动校准程序已关闭",
          "ts": "本次会话",
          "event": "pause",
          "lines": [
            "偏移不再被修正。",
            "观测基准将随现实同步漂移。"
          ]
        },
        {
          "id": "M-009",
          "from": "系统",
          "subject": "观测框架未定义",
          "ts": "本次会话",
          "event": "diverge",
          "lines": [
            "分支分离中。观测者状态：未定义。",
            "原观测框架不再成立。"
          ]
        },
        {
          "id": "M-010",
          "from": "系统",
          "subject": "注入量已记录",
          "ts": "本次会话",
          "event": "inject",
          "lines": [
            "注入量已记录，无参照物。",
            "本条不参与完整性校验。"
          ]
        }
      ]
    },
    clocksync: {
      "title": "时钟同步 / 全局时间基准",
      "sub": "只读面板 · 站点同步状态",
      "nodes": [
        {
          "id": "node-11",
          "first": "基准年 03-14",
          "offset": "+0.002",
          "event": "shards"
        },
        {
          "id": "node-07",
          "first": "基准年 07-02",
          "offset": "-0.001",
          "event": "shards"
        },
        {
          "id": "node-13",
          "first": "基准年 11-26",
          "offset": "+0.003",
          "event": "shards"
        }
      ],
      "timeline": "时间轴顺序：03-14 < 07-02 < 11-26",
      "local": "本地  与日志时间轴相差 1 个采样周期",
      "rows": [
        "时间同步校验：完成。偏差在容差内。",
        "各站点时间差未构成异常告警。",
        "同步日志按基准-0 时间轴归档。",
        "站点差值未构成异常告警。同步日志按基准-0 时间轴复核。"
      ],
      "footer": "本面板不含自动校准开关，也不提供同步令牌。",
      "untouched": "站点节点未点亮。交接说明分散在三个节点，按首次校准时间顺序读取。",
      "lit": "三个节点已按首次校准时间顺序点亮。",
      "states": {
        "drift": {
          "label": "DRIFT / 漂移",
          "note": "观测基准将随现实同步漂移。没有人知道下一秒的“一秒”有多长。"
        },
        "halt": {
          "label": "HALT / 停摆",
          "note": "原观测框架不再成立。观测者状态：未定义。"
        },
        "stable": {
          "label": "STABLE / 稳定",
          "note": "偏差已收敛。基准保持稳定。观测持续。"
        }
      }
    },
    decoy: {
      "title": "桌面遗留对象",
      "sub": "只读物证 · 不构成判定入口",
      "oldver": {
        "title": "旧版本/ · 目录",
        "sub": "基准年 01-08 归档 · 只读",
        "unlock": "operator",
        "lockedText": "[锁定] 旧版本/ 目录受权限校验保护。操作员权限通过后可读取。",
        "hint": "双击 .txt 用文本编辑器打开。目录内无当前会话的答案。",
        "entries": [
          {
            "name": "config.old",
            "ts": "基准年 01-08 08:12",
            "size": "0.7 KB",
            "open": "text:config",
            "note": "旧版本参数，被注释掉"
          },
          {
            "name": "值班表-旧.txt",
            "ts": "基准年 01-08 08:12",
            "size": "0.4 KB",
            "open": "old:roster",
            "note": "替换前的值班安排"
          },
          {
            "name": "曲线-归档.dat",
            "ts": "基准年 01-08 08:12",
            "size": "2 KB",
            "open": null,
            "note": "二进制归档，不在此展开"
          },
          {
            "name": "基准说明-草稿.txt",
            "ts": "基准年 01-08 08:12",
            "size": "0.5 KB",
            "open": "old:draft",
            "note": "未采用的开篇"
          }
        ],
        "footer": "目录内对象时间戳均早于现行基准。现行参数未引入新项。"
      },
      "trash": {
        "title": "回收站 · 可还原对象",
        "sub": "只读 · 不产生新线索",
        "emptyText": "[空] 回收站没有可还原的对象。",
        "hint": "双击可阅读被删除对象。还原操作不在此提供。",
        "entries": [
          {
            "id": "del-01",
            "name": "未提交-报告草稿.txt",
            "ts": "基准年 03-21 09:40",
            "unlock": "handover",
            "open": "trash:draft",
            "note": "交接备注被读取后浮出",
            "lines": [
              "校准报告 / 草稿（未提交）",
              "",
              "偏差增量：+0.037",
              "本次校准完成，分支已收敛",
              "备注：偏移方向持续一致，来源无法定位",
              "",
              "这份不该由我来写。",
              "[已删除]"
            ]
          },
          {
            "id": "del-02",
            "name": "备注-已删除.txt",
            "ts": "基准年 03-21 09:40",
            "unlock": "operator",
            "open": "trash:note",
            "note": "操作员权限校验后浮出",
            "lines": [
              "（以下记录已从日志流中移除）",
              "编号 0208 / 校验表备注：handover",
              "",
              "交接说明里那一页，我没有写落款。",
              "",
              "[已删除 · 不作上报]"
            ]
          }
        ],
        "states": {
          "converge": "[已归档，不可还原] 系统稳定了，没有人需要再打开后台。",
          "pause": "[保留] 观测基准将随现实同步漂移。对象仍在。",
          "diverge": "[参照物不存在] 原观测框架不再成立。"
        },
        "footer": "回收站对象为叙事遗留，不含提交入口。"
      },
      "photo": {
        "title": "图像查看器 / 设备照片.png",
        "sub": "设备留档 · 非采样图",
        "image": "assets/img/equipment-photo.png",
        "caption": "观测机架 / 设备留档照片",
        "meta": [
          [
            "Type",
            "equipment photo / NOT A SAMPLE"
          ],
          [
            "Metadata",
            "none"
          ],
          [
            "SamplingWindow",
            "—"
          ],
          [
            "Peak",
            "—"
          ],
          [
            "EXIF",
            "无"
          ],
          [
            "Note",
            "本对象不包含可解析的采样元数据"
          ]
        ],
        "footer": "属性面板明确排除本对象。请回到 raw-01.png 读取采样元数据。"
      },
      "texts": {
        "text:config": {
          "title": "config.old",
          "sub": "旧版本参数 / 文本编辑器 · 只读",
          "lines": [
            "# 基准-0 / 原始参数（旧版本，已停用）",
            "BASE_ID        = 基准-0",
            "OFFSET_INC     = +0.037",
            "CONVERGE_LIMIT = 0.040",
            "CALIB_MODE     = manual-confirm",
            "# AUTO_SYNC    = enabled        # 旧版曾考虑自动校准，未采用",
            "# VOTE_LOG     = disabled       # 不记录操作员身份",
            "# NOTE: 保留注释以便日后复核，勿删。"
          ]
        },
        "old:roster": {
          "title": "值班表-旧.txt",
          "sub": "替换前的值班安排 / 只读",
          "lines": [
            "值班表 / 旧版本（已被替换）",
            "",
            "  03-02  操作员 A",
            "  03-08  操作员 A",
            "  03-14  操作员 A",
            "  03-17  未排班",
            "",
            "  备注：交接很简短。新来的操作员问过一次偏差增量。",
            "  他没有再问。"
          ]
        },
        "old:draft": {
          "title": "基准说明-草稿.txt",
          "sub": "未采用的开篇 / 只读",
          "lines": [
            "基准-0 操作说明（草稿，未采用）",
            "",
            "  本系统用于保证一切测量结果稳定统一。",
            "  工作人员的职责是消除偏差。",
            "",
            "  （以下被划掉）",
            "  偏差从何而来，不在本说明的范围内。",
            "参数沿用旧版，未重新标定。"
          ]
        },
        "trash:draft": {
          "title": "未提交-报告草稿.txt",
          "sub": "回收站 / 已删除对象 · 只读",
          "lines": [
            "校准报告 / 草稿（未提交）",
            "",
            "偏差增量：+0.037",
            "本次校准完成，分支已收敛",
            "备注：偏移方向持续一致，来源无法定位",
            "",
            "这份不该由我来写。",
            "[已删除]"
          ]
        },
        "trash:note": {
          "title": "备注-已删除.txt",
          "sub": "回收站 / 已删除对象 · 只读",
          "lines": [
            "（以下记录已从日志流中移除）",
            "编号 0208 / 校验表备注：handover",
            "",
            "交接说明里那一页，我没有写落款。",
            "",
            "[已删除 · 不作上报]"
          ]
        }
      }
    }
  };

  var D = FALLBACK;
  var wins = {};       // id -> {el, title, minimized, kind, refresh}
  var zTop = 10;
  var selected = null;
  var STATE = { perm:null, ending:null, autoOff:false, exported:[], events:[], clockMode:'normal',
                injectVal:null, injectTier:null };
  var isTouch = window.matchMedia && window.matchMedia('(hover: none)').matches;
  var noticeTimer = null;

  /* ---------- 制式反馈 ---------- */
  function notice(text, warn) {
    var n = $('notice');
    n.textContent = text;
    n.className = 'notice' + (warn ? ' warn' : '');
    if (noticeTimer) clearTimeout(noticeTimer);
    noticeTimer = setTimeout(function () { n.classList.add('gone'); }, 4200);
  }
  function toast(text) {
    var el = document.createElement('div');
    el.className = 'notice'; el.textContent = text;
    el.style.right = 'auto'; el.style.left = '16px'; el.style.bottom = '16px';
    $('desktop').appendChild(el);
    setTimeout(function () { el.remove(); }, 2600);
  }
  function copy(text) {
    var done = function () { toast('已复制：' + text); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      ta.remove();
    }
  }

  /* ---------- 图标 ---------- */
  function renderIcons() {
    var box = $('icons'); box.innerHTML = '';
    D.desktop.icons.forEach(function (ic) {
      var d = document.createElement('div');
      d.className = 'ico ' + ic.mode + (ic.kind === 'terminal' ? ' trm' : '');
      d.dataset.id = ic.id;
      var sub = (ic.mode === 'off') ? '需桌面视图' : '';
      d.innerHTML =
        '<div class="glyph">' + ic.glyph +
          (ic.locked ? '<span class="lock">锁</span>' : '') + '</div>' +
        '<div class="label">' + ic.label + '</div>' +
        (sub ? '<div class="sub">' + sub + '</div>' : '');
      d.addEventListener('click', function (e) {
        e.stopPropagation(); select(d);
        if (isTouch) openIcon(ic);
      });
      d.addEventListener('dblclick', function (e) {
        e.stopPropagation();
        if (!isTouch) openIcon(ic);
      });
      box.appendChild(d);
    });
    syncIconStates();
  }
  // 图标状态跟随终端事件，不重绘（保留选中态与监听器）
  function syncIconStates() {
    var unlockedOld = STATE.events.indexOf('operator') >= 0;
    var hasTrash = STATE.events.indexOf('handover') >= 0 || unlockedOld;
    ['oldver','trash'].forEach(function (id) {
      var el = document.querySelector('.ico[data-id="' + id + '"]');
      if (!el) return;
      var on = id === 'oldver' ? unlockedOld : hasTrash;
      el.classList.toggle('ready', on);
      el.classList.toggle('decoy', !on);
      el.classList.toggle('lv2', on);
    });
  }
  function trashVisible() {
    if (!D.decoy || !D.decoy.trash) return [];
    return D.decoy.trash.entries.filter(function (e) {
      return e.unlock === 'handover'
        ? STATE.events.indexOf('handover') >= 0
        : STATE.events.indexOf('operator') >= 0;
    });
  }
  function select(d) {
    if (selected) selected.classList.remove('sel');
    selected = d; if (d) d.classList.add('sel');
  }
  function openIcon(ic) {
    if (ic.kind === 'note') return openText('note', '交接凭证.txt · 文本编辑器', D.desktop.credential, ['credential']);
    if (ic.kind === 'terminal') return openWin('terminal', '校准终端 / Calibration Terminal', 'terminal');
    if (ic.kind === 'filemgr') return openWin('filemgr', '文件管理器 / 本地工作机', 'filemgr');
    if (ic.kind === 'image') return openWin('image', '图像查看器 / raw-01.png', 'image');
    if (ic.kind === 'editor') return openWin('editor', '文本编辑器 / 本地文件', 'editor');
    if (ic.kind === 'mail') return openWin('mail', '邮件客户端 / 系统消息队列', 'mail');
    if (ic.kind === 'clock') return openWin('clock', '时钟同步 / 全局时间基准', 'clock');
    if (ic.kind === 'oldver') {
      if (STATE.events.indexOf('operator') < 0) {
        notice(D.decoy.oldver.lockedText); return;
      }
      return openWin('oldver', '旧版本/ · 目录', 'oldver');
    }
    if (ic.kind === 'photo') return openWin('photo', '图像查看器 / 设备照片.png', 'photo');
    if (ic.kind === 'trash') {
      if (!trashVisible().length) { notice(D.decoy.trash.emptyText); return; }
      return openWin('trash', '回收站 · 可还原对象', 'trash');
    }
    if (ic.kind === 'placeholder') {
      notice(isTouch ? '需桌面视图：' + ic.label : D.desktop.decoy.placeholder);
      return;
    }
    notice(D.desktop.decoy[ic.id] || '[空对象]');
  }

  /* ---------- 窗口 ---------- */
  function focusWin(w) {
    w.el.style.zIndex = ++zTop;
    Object.keys(wins).forEach(function (k) {
      wins[k].el.classList.toggle('focus', wins[k] === w);
    });
    renderTaskbar();
  }
  function renderTaskbar() {
    var box = $('tb-items'); box.innerHTML = '';
    Object.keys(wins).forEach(function (k) {
      var w = wins[k];
      var b = document.createElement('button');
      b.className = 'tb-item' + (w.el.classList.contains('focus') && !w.minimized ? ' active' : '');
      b.textContent = w.title;
      b.addEventListener('click', function () {
        w.el.classList.remove('min'); w.minimized = false; focusWin(w);
      });
      box.appendChild(b);
    });
  }
  function makeDraggable(w, bar) {
    var on = false, sx = 0, sy = 0, ox = 0, oy = 0;
    bar.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.win-actions') || isTouch) return;
      if (w.el.classList.contains('max')) return;
      focusWin(w); on = true; sx = e.clientX; sy = e.clientY;
      ox = parseFloat(w.el.style.left) || 0; oy = parseFloat(w.el.style.top) || 0;
      try { bar.setPointerCapture(e.pointerId); } catch (er) {}
    });
    bar.addEventListener('pointermove', function (e) {
      if (!on) return;
      var de = $('desktop');
      var nx = ox + e.clientX - sx, ny = oy + e.clientY - sy;
      nx = Math.max(0, Math.min(de.clientWidth - 140, nx));
      ny = Math.max(0, Math.min(de.clientHeight - 40, ny));
      w.el.style.left = nx + 'px'; w.el.style.top = ny + 'px';
    });
    bar.addEventListener('pointerup', function () { on = false; });
    bar.addEventListener('pointercancel', function () { on = false; });
  }
  function refreshWin(id) {
    var w = wins[id];
    if (w && w.refresh) w.refresh();
  }

  function openWin(id, title, kind, data) {
    // 触屏下窗口全屏：先收起其他窗口，避免互相遮挡、点不到桌面
    if (isTouch) {
      Object.keys(wins).forEach(function (k) {
        if (k !== id) { wins[k].el.classList.add('min'); wins[k].minimized = true; }
      });
    }
    if (wins[id]) {
      wins[id].el.classList.remove('min'); wins[id].minimized = false;
      if (wins[id].refresh) wins[id].refresh();
      focusWin(wins[id]);
      return wins[id];
    }
    var de = $('desktop');
    var el = document.createElement('div');
    el.className = 'win';
    var defaultW = kind === 'terminal' ? 940 : 720;
    var defaultH = kind === 'terminal' ? 620 : 500;
    var count = Object.keys(wins).length;
    var left = Math.max(12, Math.min(de.clientWidth - defaultW - 20, 150 + count * 30));
    var top = Math.max(12, Math.min(de.clientHeight - defaultH - 20, 60 + count * 28));
    el.style.left = left + 'px'; el.style.top = top + 'px';
    el.style.width = Math.min(defaultW, de.clientWidth - 24) + 'px';
    el.style.height = Math.min(defaultH, de.clientHeight - 24) + 'px';

    var tag = {terminal:'SESSION / LOCAL',filemgr:'READ ONLY',image:'READ ONLY',
               editor:'READ ONLY',text:'READ ONLY',mail:'READ ONLY',clock:'READ ONLY',
               oldver:'READ ONLY',trash:'READ ONLY',photo:'READ ONLY'}[kind] || 'READ ONLY';
    el.innerHTML =
      '<div class="win-bar">' +
        '<span class="win-dot"></span>' +
        '<span class="win-title">' + title + '</span>' +
        '<span class="win-tag">' + tag + '</span>' +
        '<span class="win-actions">' +
          '<button data-act="home" title="返回桌面">⌂</button>' +
          '<button data-act="min" title="最小化">_</button>' +
          '<button data-act="max" title="最大化">□</button>' +
          '<button data-act="close" title="关闭">×</button>' +
        '</span>' +
      '</div>' +
      '<div class="win-body"></div>';

    var body = el.querySelector('.win-body');
    var w = { el:el, title:title, minimized:false, kind:kind, refresh:null };

    if (kind === 'terminal') {
      var fr = document.createElement('iframe');
      fr.src = 'terminal.html'; fr.title = '校准终端';
      fr.setAttribute('allow', 'clipboard-write');
      body.appendChild(fr);
    } else if (kind === 'filemgr') {
      w.refresh = function () { body.innerHTML = ''; body.appendChild(buildFileMgr()); };
      w.refresh();
    } else if (kind === 'image') {
      body.appendChild(buildImageView());
    } else if (kind === 'editor') {
      w.refresh = function () { body.innerHTML = ''; body.appendChild(buildEditorHome()); };
      w.refresh();
    } else if (kind === 'text') {
      body.appendChild(buildTextDoc(data.doc, data.buttons));
    } else if (kind === 'mail') {
      w.refresh = function () { body.innerHTML = ''; body.appendChild(buildMail()); };
      w.refresh();
    } else if (kind === 'clock') {
      w.refresh = function () { body.innerHTML = ''; body.appendChild(buildClock()); };
      w.refresh();
    } else if (kind === 'oldver') {
      w.refresh = function () { body.innerHTML = ''; body.appendChild(buildOldver()); };
      w.refresh();
    } else if (kind === 'trash') {
      w.refresh = function () { body.innerHTML = ''; body.appendChild(buildTrash()); };
      w.refresh();
    } else if (kind === 'photo') {
      body.appendChild(buildDecoyPhoto());
    }

    $('windows').appendChild(el);
    wins[id] = w;

    el.querySelector('.win-actions').addEventListener('click', function (e) {
      var act = e.target.dataset && e.target.dataset.act;
      if (!act) return;
      if (act === 'home') {
        Object.keys(wins).forEach(function (k) {
          wins[k].el.classList.add('min'); wins[k].minimized = true;
        });
        renderTaskbar();
      } else if (act === 'close') {
        el.remove(); delete wins[id]; renderTaskbar();
        if (kind === 'terminal') applyState({ perm:null, ending:STATE.ending, autoOff:STATE.autoOff }, true);
      } else if (act === 'min') {
        el.classList.add('min'); w.minimized = true; renderTaskbar();
      } else if (act === 'max') {
        el.classList.toggle('max'); focusWin(w);
      }
    });
    makeDraggable(w, el.querySelector('.win-bar'));
    el.addEventListener('pointerdown', function () { focusWin(w); });
    focusWin(w);
    return w;
  }

  /* ---------- 文本编辑器（通用） ---------- */
  function openText(id, title, doc, buttons) {
    return openWin(id, title, 'text', { doc:doc, buttons:buttons || [] });
  }
  function buildTextDoc(doc, buttons) {
    var box = document.createElement('div');
    box.className = 'editor';
    var head = document.createElement('div');
    head.className = 'ed-head';
    head.innerHTML = '<span>' + doc.title + '</span><span>' + (doc.sub || '文本编辑器 · 只读') + '</span>';
    box.appendChild(head);

    var pre = document.createElement('pre');
    (doc.lines || []).forEach(function (line) {
      var s = document.createElement('span');
      if (line.indexOf('账号') >= 0 || line.indexOf('口令') >= 0) s.className = 'cred-line';
      s.textContent = line + '\n';
      pre.appendChild(s);
    });
    box.appendChild(pre);

    var foot = document.createElement('div');
    foot.className = 'ed-foot';
    if (buttons.indexOf('credential') >= 0) {
      var b1 = document.createElement('button');
      b1.textContent = '[ 复制账号 ]';
      b1.addEventListener('click', function () { copy(D.desktop.credential.user); });
      var b2 = document.createElement('button');
      b2.textContent = '[ 复制口令 ]';
      b2.addEventListener('click', function () { copy(D.desktop.credential.pass); });
      var b3 = document.createElement('button');
      b3.textContent = '[ 打开校准终端 ]';
      b3.addEventListener('click', function () {
        // 只打开窗口，不代填凭证：不解释、不引导、不替你做决定
        openWin('terminal', '校准终端 / Calibration Terminal', 'terminal');
      });
      foot.appendChild(b1); foot.appendChild(b2); foot.appendChild(b3);
    }
    var back = buttons.filter(function (b) { return b.indexOf('back') === 0; })[0];
    if (back) {
      var bb = document.createElement('button');
      var label = back === 'back-oldver' ? '[ 返回旧版本/ ]'
                : back === 'back-trash' ? '[ 返回回收站 ]' : '[ 返回文件列表 ]';
      bb.textContent = label;
      bb.addEventListener('click', function () {
        if (back === 'back-oldver') openWin('oldver', '旧版本/ · 目录', 'oldver');
        else if (back === 'back-trash') openWin('trash', '回收站 · 可还原对象', 'trash');
        else openWin('editor', '文本编辑器 / 本地文件', 'editor');
      });
      foot.appendChild(bb);
    }
    box.appendChild(foot);
    return box;
  }
  function buildEditorHome() {
    var box = document.createElement('div');
    box.className = 'editor fh';
    var head = document.createElement('div');
    head.className = 'ed-head';
    head.innerHTML = '<span>文本编辑器 / 本地文件</span><span>只读 · 双击打开</span>';
    box.appendChild(head);

    function row(name, meta, handler, cls) {
      var d = document.createElement('div');
      d.className = 'fh-row' + (cls ? ' ' + cls : '');
      d.innerHTML = '<span class="fh-name">' + name + '</span><span class="fh-meta">' + meta + '</span>';
      if (handler) {
        d.addEventListener('dblclick', function (e) { e.stopPropagation(); handler(); });
        d.addEventListener('click', function (e) { e.stopPropagation(); if (isTouch) handler(); });
      }
      box.appendChild(d);
      return d;
    }
    var c = D.desktop.credential;
    row('交接凭证.txt', '基准年 03-21 · 未归档便签', function () {
      openText('text:note', '交接凭证.txt · 文本编辑器', c, ['credential']);
    });
    row('临时笔记.txt', '基准年 03-19 · 随手记录', function () {
      openText('text:memo', '临时笔记.txt · 文本编辑器', D.texts.memo, ['back']);
    });
    row('config.old', '基准年 01-08 · 旧版本参数', function () {
      openText('text:config', 'config.old · 文本编辑器', D.texts.config, ['back']);
    });
    var diary = D.diary;
    box.appendChild(Object.assign(document.createElement('div'), { className:'fh-sec', textContent:'diary/  交接遗留记录' }));
    if (STATE.perm === 'operator') {
      diary.entries.forEach(function (en) {
        row('  ' + en.file, en.ts + ' · ' + en.size, function () {
          openText('text:' + en.file, en.file + ' · 文本编辑器',
                   {title:en.file, sub:'交接遗留记录 / 文本编辑器 · 只读', lines:en.lines}, ['back']);
        });
      });
    } else {
      row('  [权限校验未通过]', diary.footer, null, 'fh-locked');
    }
    var f = document.createElement('div');
    f.className = 'ed-foot'; f.textContent = '只读视图。打开文件后不产生任何提交操作。';
    box.appendChild(f);
    return box;
  }

  /* ---------- 文件管理器（只列目录与元数据） ---------- */
  function buildFileMgr() {
    var F = D.files;
    var box = document.createElement('div');
    box.className = 'fm';
    var head = document.createElement('div');
    head.className = 'fm-head';
    head.innerHTML =
      '<span>' + F.title + '</span><span>' + F.sub + '</span>';
    box.appendChild(head);

    var hint = document.createElement('div');
    hint.className = 'fm-hint'; hint.textContent = F.hint;
    box.appendChild(hint);

    var sec = document.createElement('div');
    sec.className = 'fm-sec'; sec.textContent = '目录';
    box.appendChild(sec);
    F.dirs.forEach(function (d) {
      var locked = d.locked && STATE.perm !== 'operator';
      var r = document.createElement('div');
      r.className = 'fm-row' + (locked ? ' fm-locked' : '');
      r.innerHTML =
        '<span class="fm-ico">' + (locked ? '▣' : '▤') + '</span>' +
        '<span class="fm-name">' + d.name + '</span>' +
        '<span class="fm-ts">' + d.ts + '</span>' +
        '<span class="fm-state">' + (locked ? '锁定' : d.state) + '</span>' +
        '<span class="fm-note">' + d.note + '</span>';
      if (d.locked) {
        r.addEventListener('dblclick', function () {
          if (locked) notice(F.lockedText);
          else openWin('editor', '文本编辑器 / 本地文件', 'editor');
        });
        r.addEventListener('click', function () { if (isTouch) r.dispatchEvent(new MouseEvent('dblclick')); });
        r.title = locked ? F.lockedText : '双击查看交接遗留记录';
      }
      box.appendChild(r);
    });

    var sec2 = document.createElement('div');
    sec2.className = 'fm-sec'; sec2.textContent = '文件 / 对象';
    box.appendChild(sec2);
    F.files.forEach(function (f) {
      var isExport = !!f.export;
      var visible = !isExport || STATE.exported.indexOf(f.event) >= 0;
      if (!visible) return;
      var r = document.createElement('div');
      r.className = 'fm-row' + (isExport ? ' fm-new' : '');
      r.innerHTML =
        '<span class="fm-ico">' + (isExport ? '＋' : '·') + '</span>' +
        '<span class="fm-name">' + f.name + '</span>' +
        '<span class="fm-ts">' + f.ts + '</span>' +
        '<span class="fm-state">' + (isExport ? F.exportText : f.state) + '</span>' +
        '<span class="fm-note">' + f.note + '</span>';
      r.addEventListener('dblclick', function () { openFile(f); });
      r.addEventListener('click', function () {
        if (isTouch) openFile(f);
      });
      box.appendChild(r);
    });

    if (STATE.injectVal) {
      var ir = document.createElement('div');
      ir.className = 'fm-row fm-new';
      ir.innerHTML = '<span class="fm-ico">＋</span>' +
        '<span class="fm-name">inject-' + STATE.injectVal + '.log</span>' +
        '<span class="fm-ts">本次会话</span>' +
        '<span class="fm-state">' + F.exportText + '</span>' +
        '<span class="fm-note">量程未标定</span>';
      ir.addEventListener('dblclick', function () { notice(D.files.noOpen); });
      ir.addEventListener('click', function () { if (isTouch) notice(D.files.noOpen); });
      box.appendChild(ir);
    }

    var foot = document.createElement('div');
    foot.className = 'fm-foot';
    foot.textContent = '只读视图。加密附件与报告全文不在此展开，请在终端查询。';
    box.appendChild(foot);
    return box;
  }
  function openFile(f) {
    if (f.open === 'note') {
      return openText('text:note', '交接凭证.txt · 文本编辑器', D.desktop.credential, ['credential']);
    }
    if (f.open === 'memo') return openText('text:memo', '临时笔记.txt · 文本编辑器', D.texts.memo, ['back']);
    if (f.open === 'config') return openText('text:config', 'config.old · 文本编辑器', D.texts.config, ['back']);
    if (f.open === 'image') return openWin('image', '图像查看器 / raw-01.png', 'image');
    notice(D.files.noOpen);
  }

  /* ---------- 图像查看器（图像 + 属性面板） ---------- */
  function buildImageView() {
    var V = D.imageview;
    var box = document.createElement('div');
    box.className = 'iv';
    var left = document.createElement('div');
    left.className = 'iv-left';
    var h = document.createElement('div');
    h.className = 'iv-head'; h.innerHTML = '<span>' + V.title + '</span><span>' + V.sub + '</span>';
    left.appendChild(h);
    var img = document.createElement('img');
    img.src = V.image; img.alt = V.caption;
    left.appendChild(img);
    var cap = document.createElement('div');
    cap.className = 'iv-cap'; cap.textContent = V.caption;
    left.appendChild(cap);
    var note = document.createElement('div');
    note.className = 'iv-note'; note.textContent = V.note;
    left.appendChild(note);
    box.appendChild(left);

    var right = document.createElement('div');
    right.className = 'iv-right';
    var ph = document.createElement('div');
    ph.className = 'iv-phead'; ph.textContent = '属性 / METADATA';
    right.appendChild(ph);
    V.meta.forEach(function (m) {
      var r = document.createElement('div');
      r.className = 'iv-mrow';
      r.innerHTML = '<span class="iv-k">' + m[0] + '</span><span class="iv-v">' + m[1] + '</span>';
      right.appendChild(r);
    });
    var f = document.createElement('div');
    f.className = 'iv-pfoot'; f.textContent = V.footer;
    right.appendChild(f);
    box.appendChild(right);
    return box;
  }

  /* ---------- 邮件客户端（只读镜像，事件驱动） ---------- */
  function buildMail() {
    var M = D.mail;
    var box = document.createElement('div');
    box.className = 'ml';
    var head = document.createElement('div');
    head.className = 'ml-head';
    head.innerHTML = '<span>' + M.title + '</span><span>' + M.sub + '</span>';
    box.appendChild(head);

    var bodyWrap = document.createElement('div');
    bodyWrap.className = 'ml-body';

    var list = document.createElement('div');
    list.className = 'ml-list';
    var visible = M.messages.filter(function (m) {
      // session 是工作机遗留的基础队列，其余消息由终端事件追加
      return m.event === 'session' || STATE.events.indexOf(m.event) >= 0;
    });

    var pane = document.createElement('div');
    pane.className = 'ml-pane';
    function show(m) {
      pane.innerHTML = '';
      var ph = document.createElement('div');
      ph.className = 'ml-ph';
      ph.innerHTML = '<span>' + m.subject + '</span><span>' + m.id + ' · ' + m.ts + '</span>';
      pane.appendChild(ph);
      var meta = document.createElement('div');
      meta.className = 'ml-meta';
      meta.textContent = '发件：' + m.from;
      pane.appendChild(meta);
      var lines = document.createElement('div');
      lines.className = 'ml-lines';
      m.lines.forEach(function (x) {
        var d = document.createElement('div'); d.textContent = x; lines.appendChild(d);
      });
      pane.appendChild(lines);
    }
    if (visible.length) {
      visible.forEach(function (m, i) {
        var r = document.createElement('div');
        r.className = 'ml-row' + (i === visible.length - 1 ? ' ml-new' : '');
        r.innerHTML = '<span class="ml-from">' + m.from + '</span>' +
                      '<span class="ml-subj">' + m.subject + '</span>' +
                      '<span class="ml-ts">' + m.ts + '</span>';
        r.addEventListener('click', function (e) {
          e.stopPropagation();
          list.querySelectorAll('.ml-row').forEach(function (x) { x.classList.remove('sel'); });
          r.classList.add('sel'); show(m);
        });
        list.appendChild(r);
      });
      show(visible[visible.length - 1]);
      list.lastChild.classList.add('sel');
    } else {
      var empty = document.createElement('div');
      empty.className = 'ml-empty'; empty.textContent = '队列为空。';
      pane.appendChild(empty);
    }
    bodyWrap.appendChild(list); bodyWrap.appendChild(pane);
    box.appendChild(bodyWrap);

    var foot = document.createElement('div');
    foot.className = 'ml-foot'; foot.textContent = M.footer;
    box.appendChild(foot);
    return box;
  }

  /* ---------- 时钟同步面板（只读，结局后改变状态） ---------- */
  function buildClock() {
    var C = D.clocksync;
    var lit = STATE.events.indexOf('shards') >= 0;
    var box = document.createElement('div');
    box.className = 'ck';
    var head = document.createElement('div');
    head.className = 'ck-head';
    head.innerHTML = '<span>' + C.title + '</span><span>' + C.sub + '</span>';
    box.appendChild(head);

    var live = document.createElement('div');
    live.className = 'ck-live';
    live.innerHTML = '<span id="ck-live-time">' + ($('tb-clock').textContent || '--:--:--') + '</span>' +
                     '<span id="ck-live-label">' + (D.clocksync.states[STATE.clockMode] ?
                       D.clocksync.states[STATE.clockMode].label : 'NOMINAL / 常规') + '</span>';
    box.appendChild(live);

    var sec = document.createElement('div');
    sec.className = 'ck-sec'; sec.textContent = '站点 / NODE SYNC';
    box.appendChild(sec);
    C.nodes.forEach(function (n) {
      var r = document.createElement('div');
      r.className = 'ck-row' + (lit ? ' ck-lit' : '');
      r.innerHTML = '<span class="ck-dot">' + (lit ? '●' : '○') + '</span>' +
                    '<span class="ck-id">' + n.id + '</span>' +
                    '<span class="ck-first">' + n.first + '</span>' +
                    '<span class="ck-off">' + n.offset + '</span>';
      box.appendChild(r);
    });

    var tl = document.createElement('div');
    tl.className = 'ck-tl'; tl.textContent = C.timeline;
    box.appendChild(tl);
    var local = document.createElement('div');
    local.className = 'ck-local'; local.textContent = C.local;
    box.appendChild(local);

    var sec2 = document.createElement('div');
    sec2.className = 'ck-sec'; sec2.textContent = '同步日志';
    box.appendChild(sec2);
    C.rows.forEach(function (x) {
      var r = document.createElement('div');
      r.className = 'ck-log'; r.textContent = '  ' + x;
      box.appendChild(r);
    });

    var state = document.createElement('div');
    state.className = 'ck-state' + (STATE.clockMode === 'normal' ? '' : ' ck-alert');
    var sd = C.states[STATE.clockMode];
    state.textContent = lit ? C.lit : C.untouched;
    if (sd) state.textContent = sd.label + '  —  ' + sd.note;
    box.appendChild(state);
    if (STATE.injectVal) {
      var il = document.createElement('div');
      il.className = 'ck-log';
      il.textContent = '  站点差值按倍率放大后定格。';
      box.appendChild(il);
    }

    var foot = document.createElement('div');
    foot.className = 'ck-foot'; foot.textContent = C.footer;
    box.appendChild(foot);
    return box;
  }

  /* ---------- 旧版本/ 目录（提权后解锁） ---------- */
  function buildOldver() {
    var C = D.decoy.oldver;
    var box = document.createElement('div');
    box.className = 'fm';
    var head = document.createElement('div');
    head.className = 'fm-head';
    head.innerHTML = '<span>' + C.title + '</span><span>' + C.sub + '</span>';
    box.appendChild(head);
    var hint = document.createElement('div');
    hint.className = 'fm-hint'; hint.textContent = C.hint;
    box.appendChild(hint);
    var sec = document.createElement('div');
    sec.className = 'fm-sec'; sec.textContent = '目录内对象';
    box.appendChild(sec);
    C.entries.forEach(function (e) {
      var r = document.createElement('div');
      r.className = 'fm-row';
      r.innerHTML =
        '<span class="fm-ico">' + (e.open ? '·' : '▣') + '</span>' +
        '<span class="fm-name">' + e.name + '</span>' +
        '<span class="fm-ts">' + e.ts + '</span>' +
        '<span class="fm-state">' + e.size + '</span>' +
        '<span class="fm-note">' + e.note + '</span>';
      var go = function () {
        var doc = e.open && D.decoy.texts[e.open];
        if (!doc) { notice(D.files.noOpen); return; }
        openText('text:' + e.open, doc.title + ' · 文本编辑器', doc, ['back-oldver']);
      };
      r.addEventListener('dblclick', go);
      r.addEventListener('click', function () { if (isTouch) go(); });
      box.appendChild(r);
    });
    var foot = document.createElement('div');
    foot.className = 'fm-foot'; foot.textContent = C.footer;
    box.appendChild(foot);
    return box;
  }

  /* ---------- 回收站（事件浮出 + 结局态覆盖） ---------- */
  function buildTrash() {
    var T = D.decoy.trash;
    var box = document.createElement('div');
    box.className = 'fm';
    var head = document.createElement('div');
    head.className = 'fm-head';
    head.innerHTML = '<span>' + T.title + '</span><span>' + T.sub + '</span>';
    box.appendChild(head);
    var hint = document.createElement('div');
    hint.className = 'fm-hint'; hint.textContent = T.hint;
    box.appendChild(hint);

    var state = T.states[STATE.ending];
    if (state) {
      var sr = document.createElement('div');
      sr.className = 'fm-state-row' + (STATE.ending === 'diverge' ? ' fm-alert' : '');
      sr.textContent = state;
      box.appendChild(sr);
    }

    var sec = document.createElement('div');
    sec.className = 'fm-sec'; sec.textContent = '可还原对象';
    box.appendChild(sec);
    var list = trashVisible();
    if (!list.length) {
      var empty = document.createElement('div');
      empty.className = 'fm-empty'; empty.textContent = T.emptyText;
      box.appendChild(empty);
    } else {
      list.forEach(function (e) {
        var archived = STATE.ending === 'converge';
        var r = document.createElement('div');
        r.className = 'fm-row fm-new' + (archived ? ' fm-archived' : '');
        r.innerHTML =
          '<span class="fm-ico">＋</span>' +
          '<span class="fm-name">' + e.name + '</span>' +
          '<span class="fm-ts">' + e.ts + '</span>' +
          '<span class="fm-state">' + (archived ? '已归档' : '可阅读') + '</span>' +
          '<span class="fm-note">' + e.note + '</span>';
        var go = function () {
          if (archived) { notice('[已归档，不可还原]'); return; }
          var doc = D.decoy.texts[e.open];
          if (!doc) { notice(D.files.noOpen); return; }
          openText('text:' + e.open, doc.title + ' · 文本编辑器', doc, ['back-trash']);
        };
        r.addEventListener('dblclick', go);
        r.addEventListener('click', function () { if (isTouch) go(); });
        box.appendChild(r);
      });
    }
    var foot = document.createElement('div');
    foot.className = 'fm-foot'; foot.textContent = T.footer;
    box.appendChild(foot);
    return box;
  }

  /* ---------- 设备照片（图像查看器内明确排除） ---------- */
  function buildDecoyPhoto() {
    var P = D.decoy.photo;
    var box = document.createElement('div');
    box.className = 'iv iv-decoy';
    var left = document.createElement('div');
    left.className = 'iv-left';
    var h = document.createElement('div');
    h.className = 'iv-head';
    h.innerHTML = '<span>' + P.title + '</span><span>' + P.sub + '</span>';
    left.appendChild(h);
    var img = document.createElement('img');
    img.src = P.image; img.alt = P.caption;
    left.appendChild(img);
    var cap = document.createElement('div');
    cap.className = 'iv-cap'; cap.textContent = P.caption;
    left.appendChild(cap);
    if (P.note) {
      var note = document.createElement('div');
      note.className = 'iv-note'; note.textContent = P.note;
      left.appendChild(note);
    }
    box.appendChild(left);

    var right = document.createElement('div');
    right.className = 'iv-right';
    var ph = document.createElement('div');
    ph.className = 'iv-phead'; ph.textContent = '属性 / METADATA';
    right.appendChild(ph);
    P.meta.forEach(function (m) {
      var r = document.createElement('div');
      r.className = 'iv-mrow';
      r.innerHTML = '<span class="iv-k">' + m[0] + '</span><span class="iv-v">' + m[1] + '</span>';
      right.appendChild(r);
    });
    var f = document.createElement('div');
    f.className = 'iv-pfoot'; f.textContent = P.footer;
    right.appendChild(f);
    box.appendChild(right);
    return box;
  }

  /* ---------- 桌面状态同步（终端 → 桌面） ---------- */
  function applyState(st, silent) {
    var wasOp = STATE.perm === 'operator';
    STATE.perm = st.perm || null;
    STATE.ending = st.ending || null;
    STATE.autoOff = !!st.autoOff;
    STATE.injectVal = st.injectVal || null;
    STATE.injectTier = st.injectTier || null;
    if (STATE.injectVal) {
      ['inject', 'inject:' + String(STATE.injectTier || '').replace('diverge_','')]
        .forEach(function (x) { if (x && STATE.events.indexOf(x) < 0) STATE.events.push(x); });
    }
    // 终端是存档权威：广播带 events 时覆盖桌面状态，刷新/重开终端都能恢复
    if (Array.isArray(st.events)) {
      STATE.events = st.events.slice();
      STATE.exported = st.events.filter(function (x) { return x.indexOf('export:') === 0; });
    }
    STATE.clockMode = STATE.ending === 'pause' ? 'drift'
                    : STATE.ending === 'diverge' ? 'halt'
                    : STATE.ending === 'converge' ? 'stable' : 'normal';
    if (STATE.clockMode === 'halt') {
      // 停摆：读数定格，去掉漂移状态留下的后缀
      var ce = $('tb-clock');
      ce.textContent = ce.textContent.split('  Δ')[0];
    }

    var permEl = $('tb-perm'), frameEl = $('tb-frame');
    permEl.textContent = 'PERM: ' + (STATE.perm || '—');
    permEl.className = 'tb-chip' + (STATE.perm ? ' on' : '');
    var undef = STATE.ending === 'diverge';
    frameEl.textContent = undef
      ? 'FRAME: 未定义' + (STATE.injectVal ? '　INJECT: ' + STATE.injectVal : '')
      : 'FRAME: 基准-0';
    frameEl.className = 'tb-chip' + (undef ? ' undef' : '');
    $('corner-session').textContent = 'SESSION : ' +
      (STATE.perm === 'operator' ? 'OPERATOR' : (STATE.perm ? 'VISITOR' : 'UNASSIGNED'));

    var trm = document.querySelector('.ico.trm');
    if (trm) {
      trm.classList.toggle('lv2', STATE.perm === 'operator');
      trm.classList.toggle('dim', STATE.ending === 'converge');
      var lock = trm.querySelector('.lock');
      if (lock) lock.style.display = STATE.perm ? 'none' : '';
    }
    syncIconStates();
    refreshWin('filemgr'); refreshWin('editor'); refreshWin('mail'); refreshWin('clock');
    refreshWin('oldver'); refreshWin('trash');
    if (silent) return;

    if (STATE.perm === 'operator' && !wasOp) {
      notice('权限变更通知：操作员权限已校验。diary/ 与 旧版本/ 已解锁。');
    } else if (STATE.perm === 'operator' && !STATE.ending) {
      notice('权限变更通知：操作员权限已校验。终端图标已解锁。');
    } else if (STATE.ending === 'converge') {
      notice('系统稳定。没有人需要再打开后台。');
    } else if (STATE.ending === 'pause') {
      notice('自动校准程序已关闭。观测基准将随现实同步漂移。');
    } else if (STATE.ending === 'diverge') {
      notice(STATE.injectVal
        ? '注入量已记录，无参照物。原观测框架不再成立。'
        : '观测框架：未定义。原观测框架不再成立。', true);
    }
  }

  /* ---------- 终端事件（导出物落桌面） ---------- */
  function onTerminalEvent(name) {
    if (!name || STATE.events.indexOf(name) >= 0) return;
    STATE.events.push(name);
    if (name.indexOf('export:') === 0) STATE.exported.push(name);
    syncIconStates();
    refreshWin('filemgr'); refreshWin('mail'); refreshWin('clock');
    refreshWin('oldver'); refreshWin('trash');
    var msg = {
      'session':'邮件客户端：未归档终端会话通知已送达。',
      'hint':'邮件客户端：手册注记已送达。',
      'handover':'回收站：一件被删除的草稿已浮出。',
      'shards':'时钟同步：三个站点节点已按首次校准时间顺序点亮。',
      'export:0208':'[本次会话新对象] log-0208.export 已写入文件管理器 / export/。',
      'export:raw':'[本次会话新对象] raw-01.export 已写入文件管理器 / export/。',
      'inject':'注入量已记录，无参照物。文件管理器 / export/ 已追加记录。'
    }[name];
    // operator 与三个结局由状态广播给通知，避免重复
    if (msg) notice(msg);
  }

  /* ---------- 桌面 → 终端（预留：把字符串送进输入行，玩家自己按回车） ---------- */
  function sendToTerminal(value) {
    var w = wins.terminal;
    if (!w) w = openWin('terminal', '校准终端 / Calibration Terminal', 'terminal');
    var fr = w.el.querySelector('iframe');
    if (fr && fr.contentWindow) {
      fr.contentWindow.postMessage({ type:'b0-desktop', kind:'fill', value:value }, '*');
    }
  }
  window.b0SendToTerminal = sendToTerminal;

  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || d.type !== 'b0') return;
    if (d.kind === 'state') applyState(d);
    else if (d.kind === 'event') onTerminalEvent(d.name);
  });

  /* ---------- 其他 ---------- */
  function tick() {
    if (STATE.clockMode === 'halt') return;   // 发散结局：桌面时钟停摆
    var t = new Date(), z = function (n) { return n < 10 ? '0' + n : '' + n; };
    var txt = z(t.getHours()) + ':' + z(t.getMinutes()) + ':' + z(t.getSeconds());
    if (STATE.clockMode === 'drift') {
      // 放任结局：时间读数缓慢漂移，但克制、不夸张
      var d = Math.sin(Date.now() / 2600) * 0.041;
      txt += '  Δ' + (d >= 0 ? '+' : '') + d.toFixed(3);
    }
    $('tb-clock').textContent = txt;
    var live = document.getElementById('ck-live-time');
    if (live) live.textContent = txt;
    var lbl = document.getElementById('ck-live-label');
    if (lbl && D.clocksync.states[STATE.clockMode]) {
      lbl.textContent = D.clocksync.states[STATE.clockMode].label;
    }
  }
  function init() {
    $('tb-brand-text').textContent = D.desktop.taskbar.brand;
    renderIcons();
    tick(); setInterval(tick, 1000);

    // 入口兜底：三级轻推，不弹窗、不直接给答案
    var hintStep = 0;
    var HINTS = [
      '这台工作机上有一份未归档的文件。',
      '是基准年 03-21 留下的一张便签。',
      '交接凭证.txt —— 双击桌面图标打开它。'
    ];
    $('tb-help').addEventListener('click', function () {
      notice(HINTS[Math.min(hintStep, HINTS.length - 1)]);
      hintStep = Math.min(hintStep + 1, HINTS.length - 1);
    });
    $('desktop').addEventListener('click', function () { select(null); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && selected) select(null);
      if (e.key === 'Enter' && selected) openIcon(D.desktop.icons.filter(function (i) { return i.id === selected.dataset.id; })[0]);
    });
    if (D.desktop.wallpaper) $('wallpaper').style.backgroundImage = 'url("' + D.desktop.wallpaper + '")';

    if (window.fetch && location.protocol !== 'file:') {
      var names = ['desktop','files','diary','texts','imageview','mail','clocksync','decoy'];
      names.forEach(function (n) {
        fetch('assets/data/' + n + '.json', { cache:'no-store' })
          .then(function (r) { if (!r.ok) throw new Error('bad'); return r.json(); })
          .then(function (j) {
            D[n] = j;
            if (n === 'desktop') {
              $('tb-brand-text').textContent = D.desktop.taskbar.brand;
              renderIcons();
              $('wallpaper').style.backgroundImage = 'url("' + D.desktop.wallpaper + '")';
            }
            refreshWin('filemgr'); refreshWin('editor');
            refreshWin('mail'); refreshWin('clock');
            refreshWin('oldver'); refreshWin('trash');
          })
          .catch(function () {});
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
