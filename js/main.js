/* 基准-0 / 后台终端 — 最小可玩版
   纯静态、无后端、无外部请求。数据优先读 assets/data/*.json，file:// 下用内嵌兜底。 */
(function () {
  'use strict';

  var KEY = 'b0_session_v1';

  /* ---------- 内嵌兜底数据 ---------- */
  var FALLBACK = {
    shell: {
      "title": "本地对象 / 只读镜像",
      "syntax": {
        "ls": "ls [目录]",
        "cat": "cat <文件名>",
        "grep": "grep <关键词>",
        "diff": "diff <对象A> <对象B>"
      },
      "dirs": [
        {
          "name": "diary/",
          "note": "交接遗留记录 · 需要 operator 权限",
          "locked": true
        },
        {
          "name": "reports/",
          "note": "校准报告归档"
        },
        {
          "name": "samples/",
          "note": "探头原始采样"
        },
        {
          "name": "export/",
          "note": "导出物落点（桌面文件管理器同步）"
        },
        {
          "name": "旧版本/",
          "note": "空目录"
        }
      ],
      "files": {
        "交接凭证.txt": [
          "未归档会话 / 交接便签",
          "  账号  visitor",
          "  口令  b0-handover",
          "权限：只读。会话有效期：未设定。"
        ],
        "临时笔记.txt": [
          "1. 收敛阈值与偏移增量的差，比手册上写的更窄。",
          "2. 时间同步日志里那一栏，从来没有人复核过。",
          "3. 导出文件时记得看一眼注释栏。",
          "4. 旧公式还在 config.old 里，被注释掉了，别删。",
          "（以下被划掉）",
          "5. 如果两条线同时存在，观测者会变成什么？"
        ],
        "config.old": [
          "# 基准-0 / 原始参数（旧版本，已停用）",
          "BASE_ID        = 基准-0",
          "OFFSET_INC     = +0.037",
          "CONVERGE_LIMIT = 0.040",
          "CALIB_MODE     = manual-confirm",
          "# AUTO_SYNC    = enabled        # 旧版曾考虑自动校准，未采用",
          "# VOTE_LOG     = disabled       # 不记录操作员身份",
          "# NOTE: 保留注释以便日后复核，勿删。"
        ],
        "handbook.txt": [
          "手册不解释任何东西。若必须，可用 hint 1 / 2 / 3。",
          "完整性以末位为准。",
          "干涉图样以条纹计数，不以亮度计数。"
        ]
      },
      "corpus": [
        "偏差增量：+0.037",
        "本次校准完成，分支已收敛",
        "偏移特征稳定，无异常告警",
        "备注：偏移方向持续一致，来源无法定位",
        "收敛阈值 0.040",
        "采样窗口 0208 未生成报告。状态：等待操作员确认。",
        "校准不是测量，是投票。",
        "基准本身，没有真理。",
        "干涉图样以条纹计数，不以亮度计数。",
        "完整性以末位为准。",
        "node 04 差值 +0.004，超出收敛阈值 0.040",
        "时间轴顺序：03-14 < 07-02 < 11-26",
        "自动校准程序状态请以 clock 模块输出为准"
      ],
      "diff": {
        "config.old|base": [
          "[DIFF] config.old  ↔  现行 base 参数",
          "  OFFSET_INC      +0.037  =  +0.037",
          "  CONVERGE_LIMIT  0.040   =  0.040",
          "  CALIB_MODE      manual-confirm  =  manual-confirm",
          "  AUTO_SYNC       (注释掉)  ≠  (现行不列出)",
          "  结论：现行参数未引入新项。"
        ],
        "sensor|base": [
          "[DIFF] sensor 读数  ↔  base 收敛阈值",
          "  node 04   +0.041",
          "  阈值      0.040",
          "  差值      +0.004（相对偏移增量 +0.037）",
          "  结论：超出阈值，但系统未标记异常。"
        ],
        "clock|log": [
          "[DIFF] 全局时间基准  ↔  日志时间轴",
          "  相差 1 个采样周期",
          "  索引 0208 保留，未写入校准记录",
          "  结论：不等价，但差值在容差内。"
        ]
      },
      "fallbackDiff": "[DIFF] 无该对象对比记录。可用：diff config.old base / diff sensor base / diff clock log",
      "noFile": "无该可读对象：",
      "lockedFile": "对象受权限校验保护。需要 operator 权限。",
      "readOnly": "本地对象为只读镜像，不产生提交操作。",
      "diaryList": [
        "diary/02-03.txt",
        "diary/02-19.txt",
        "diary/03-02.txt",
        "diary/03-08.txt",
        "diary/03-11.txt",
        "diary/03-14.txt",
        "diary/03-17.txt",
        "diary/03-19.txt",
        "diary/03-20.txt",
        "diary/03-21.txt"
      ]
    },
    storage: {
      title:'storage / 文件存储区', rev:'离线挂载 · 3 个对象',
      rows:[
        {name:'report-0208.pdf',size:'42 KB',state:'可读',note:'校准报告（含隐藏注释）'},
        {name:'sample-04.raw',size:'6 KB',state:'可读',note:'探头原始采样文件'},
        {name:'offline.bak',size:'11 KB',state:'需要口令',note:'离线备份记录'}
      ],
      footer:'口令为三位数字，不含小数点。附件元数据不参与完整性校验。',
      syntax:'storage / storage open <文件名> <口令> / storage view <文件名>',
      locked:{'offline.bak':{
        key:'147',
        lines:[
          '[SYS] 口令校验通过。offline.bak 已展开。',
          '交接说明（缺页）：','',
          '交接说明分散在三个节点，按首次校准时间顺序读取。','',
          '[本页末尾有裁切痕迹]'
        ]
      }},
      view:{
        'sample-04.raw':[
          'sample-04.raw / 探头 node 04 原始采样',
          '峰值 0.041　收敛阈值 0.040　差值 +0.004',
          '光学采样索引：raw-01.png'
        ],
        'report-0208.pdf':[
          'report-0208.pdf / 校准报告',
          '采样窗口 0208 未生成报告。状态：等待操作员确认。',
          '隐藏注释：采样窗口 04 / 峰值 0.041'
        ]
      }
    },
    raw: {
      title:'raw / 光学传感器原始采样', rev:'灰度采样 · 干涉图样 · 非照片',
      image:'assets/img/raw-01.png',
      caption:'raw-01.png / 干涉图样（条纹序列）',
      meta:[
        'SamplingWindow : 04','Peak           : 0.041',
        'Note           : count stripes, not brightness',
        'Source         : optical sensor / raw grayscale sample'
      ],
      footer:'干涉图样以条纹计数，不以亮度计数。',
      syntax:'raw / raw --export',
      export:[
        '[SYS] raw-01.export 已生成。',
        '隐藏注释：错位条纹序号 = 偏移量字段的校验位',
        '第 4 条条纹错位。采样窗口 04。峰值 0.041。',
        'base 偏移量字段要求「校验位:偏移量」格式。'
      ]
    },
    endings: {
      "converge": [
        [
          "[SYS] 操作员已确认。",
          "sys"
        ],
        [
          "",
          "gap"
        ],
        [
          "偏差增量一路回落，归零，曲线重新贴紧基准线。",
          "dim"
        ],
        [
          "日志滚出制式记录，和成千上万次过往校准没有差别。稳定，安静，每一步都可以复现。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "校准员那句私人批注还嵌在日志缝隙里，只是往后不会再有人翻到这一页。",
          "dim"
        ],
        [
          "他留下的疑问被轻轻覆盖：你没有交出答案，只是掐断了继续追问的机会。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "谁又分得清对错呢。这只是你投出的一票。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "校准流程执行完毕。偏差已收敛。基准保持稳定。观测持续。",
          "sys"
        ],
        [
          "日志备注：操作员已确认。分支收敛。无异常。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "你按下了确认键，秩序得以保全。",
          "ending-small"
        ],
        [
          "没意思，真扫兴啊。",
          "ending-voice"
        ],
        [
          "",
          "gap"
        ],
        [
          "会话已归档。可敲 reset 从头开始，或敲 help 回看手册。",
          "faint"
        ],
        [
          "",
          "gap"
        ]
      ],
      "pause": [
        [
          "[SYS] 自动校准程序已关闭。",
          "ok"
        ],
        [
          "",
          "gap"
        ],
        [
          "没有刺耳告警，系统只是沉入等待。确认信号缺席，收敛自然不会触发。",
          "dim"
        ],
        [
          "偏差缓缓堆叠，方向笃定。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "世界不会崩碎，也不会骤然换一副模样。只是一秒悄悄拉长，一部分坐标错位，不同设备读出的数据拉开间隙。",
          "dim"
        ],
        [
          "丈量万物的标尺，换了底色。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "校准员留下的日志成了基准-0 尚且生效年代最后的凭证。",
          "dim"
        ],
        [
          "日后有人挖到它，会知道世上曾有统一的标尺，却再也找不到语境去体会\"统一\"是什么。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "校准已经停下。往后，还有谁能笃定，下一秒的一秒究竟有多长？",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "校准程序已暂停。偏移不再被修正。观测基准将随现实同步漂移。",
          "sys"
        ],
        [
          "日志备注：操作员未确认。系统进入等待状态。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "你关掉了校准，现实将自由漂流。",
          "ending-small"
        ],
        [
          "有点意思，再看看。",
          "ending-voice"
        ],
        [
          "",
          "gap"
        ],
        [
          "会话仍在等待。可敲 reset 从头开始，或继续查阅其他记录。",
          "faint"
        ],
        [
          "",
          "gap"
        ]
      ],
      "diverge": [
        [
          "[SYS] 强制偏移注入完成。",
          "ok"
        ],
        [
          "",
          "gap"
        ],
        [
          "指令递交，系统即刻启动运算。没有劝阻，也没有二次核验。",
          "dim"
        ],
        [
          "偏差被强行抬升，两条分支飞快拉开距离。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "基准-0 不再具备参照价值——不是它错了，而是标准从来不止一条。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "校准员早预想过这般光景：\"如果两条线同时存在，观测者会变成什么？\"",
          "dim"
        ],
        [
          "此刻答案落定：观测者掉进了未定义的区间。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "算不上毁灭，只是\"测量\"失去根基。所有日志、曲线、一轮轮修正记录，都变成没有锚点的零散数字。",
          "dim"
        ],
        [
          "两条分支并行舒展，你再也抓不住它们清晰的轮廓。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "强制偏移注入完成。基准失效。原观测框架不再成立。",
          "sys"
        ],
        [
          "日志备注：操作员确认。分支分离中。观测者状态：未定义。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "你放大了偏差，观测框架彻底...",
          "ending-small"
        ],
        [
          "等等？彻底瓦解？",
          "ending-voice"
        ],
        [
          "Nice！干得漂亮！",
          "ending-voice"
        ],
        [
          "",
          "gap"
        ],
        [
          "会话仍在等待。可敲 reset 从头开始，或继续查阅其他记录。",
          "faint"
        ],
        [
          "",
          "gap"
        ]
      ],
      "diverge_over": [
        [
          "[SYS] 强制偏移注入完成。",
          "ok"
        ],
        [
          "",
          "gap"
        ],
        [
          "指令递交，系统即刻启动运算。没有劝阻，也没有二次核验。",
          "dim"
        ],
        [
          "分支拉开得比自然漂移更快。基准-0 的刻度还没走到头，就已经失去参照。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "校准员那句发问仍悬在半空：\"如果两条线同时存在，观测者会变成什么？\"",
          "dim"
        ],
        [
          "只是这一次，没人来得及把它问完。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "算不上毁灭，只是\"测量\"失去根基。两条分支并行舒展，你再也抓不住它们清晰的轮廓。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "强制偏移注入完成。基准失效。原观测框架不再成立。",
          "sys"
        ],
        [
          "日志备注：操作员确认。分支分离中。观测者状态：未定义。注入量 %V%。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "你放大了偏差，观测框架彻底...",
          "ending-small"
        ],
        [
          "等等？更远了？真上道！",
          "ending-voice"
        ],
        [
          "",
          "gap"
        ],
        [
          "会话仍在等待。可敲 reset 从头开始，或继续查阅其他记录。",
          "faint"
        ],
        [
          "",
          "gap"
        ]
      ],
      "diverge_bound": [
        [
          "[SYS] 强制偏移注入完成。",
          "ok"
        ],
        [
          "",
          "gap"
        ],
        [
          "指令递交，系统即刻启动运算。没有劝阻，也没有二次核验。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "量程未标定。系统没有拒绝这个数，只是找不到可以拿来比的东西了。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "所有日志、曲线、一轮轮修正记录，都变成没有锚点的零散数字。",
          "dim"
        ],
        [
          "世界依旧存续，只是丈量它的动作，再也找不到落脚的地方。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "强制偏移注入完成。基准失效。原观测框架不再成立。",
          "sys"
        ],
        [
          "日志备注：操作员确认。分支分离中。观测者状态：无法定义。注入量 %V% / 量程未标定。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "你放大了偏差，观测框架彻底...",
          "ending-small"
        ],
        [
          "……嗯？再来一次！再来一次！！",
          "ending-voice"
        ],
        [
          "",
          "gap"
        ],
        [
          "会话仍在等待。可敲 reset 从头开始，或继续查阅其他记录。",
          "faint"
        ],
        [
          "",
          "gap"
        ]
      ],
      "diverge_neg": [
        [
          "[SYS] 强制偏移注入完成。",
          "ok"
        ],
        [
          "",
          "gap"
        ],
        [
          "指令递交，系统即刻启动运算。没有劝阻，也没有二次核验。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "偏差增量第一次朝反方向走。从记录开始的第一页起，它没有负过。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "观测者掉进了未定义的区间。只是这一次，连\"未定义\"都指向了另一边。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "强制偏移注入完成。基准失效。原观测框架不再成立。",
          "sys"
        ],
        [
          "日志备注：操作员确认。分支分离中。观测者状态：未定义。注入量 %V% / 方向：反向。",
          "dim"
        ],
        [
          "",
          "gap"
        ],
        [
          "你放大了偏差，观测框架彻底...",
          "ending-small"
        ],
        [
          "……往回？这也算一票？",
          "ending-voice"
        ],
        [
          "",
          "gap"
        ],
        [
          "会话仍在等待。可敲 reset 从头开始，或继续查阅其他记录。",
          "faint"
        ],
        [
          "",
          "gap"
        ]
      ]
    },
    shards: {
      'node-11':{seq:1,lines:[
        '[分片 1/3] node-11 / 首次校准 基准年 03-14','交接说明（1/3）','',
        '我没有上报结论，也没有破坏系统。',
        '我停止了自己的校准操作。系统没有报警——校准依赖手动确认，没有人操作，系统就只是等待。']},
      'node-07':{seq:2,lines:[
        '[分片 2/3] node-07 / 首次校准 基准年 07-02','交接说明（2/3）','',
        '我把后台权限留在了终端上，写了一份交接说明——不是给继任者，是给任何一个打开这个终端的人。',
        '他不需要你说服他，也不需要你同意他。他只需要你看完，然后做出一个选择。',
        '因为系统只认一个东西：观测者的确认。']},
      'node-13':{seq:3,lines:[
        '[分片 3/3] node-13 / 首次校准 基准年 11-26','交接说明（3/3）','',
        '如果两条线同时存在，观测者会变成什么？我没有答案。',
        '所以我把入口留在这里，不解释，不引导，不替你做决定。']}
    },
    sensors: {
      title:'传感器读数面板 · 多组探头',
      rev:'采样周期 0208 后未重新标定',
      offset:'+0.037', threshold:'0.040',
      readings:[
        {node:'01',value:'+0.037'},{node:'02',value:'+0.037'},{node:'03',value:'+0.038'},
        {node:'04',value:'+0.041'},{node:'05',value:'+0.037'},{node:'06',value:'+0.037'}
      ],
      footer:'偏移增量 +0.037　收敛阈值 0.040　状态：偏移特征稳定，无异常告警',
      index:{'04':[
        'node 04 / 原始采样索引：sample-04.raw',
        'node 04 / 光学采样：raw-01.png',
        'node 04 / 差值 +0.004，超出收敛阈值 0.040'
      ]}
    },
    clock: {
      "title": "clock / 全局时间基准",
      "rows": [
        "全局时间基准与日志时间轴相差 1 个采样周期。",
        "索引 0208 保留，未写入校准记录。",
        "时间同步校验：完成。偏差在容差内。",
        "基准年时间轴：03-14 < 07-02 < 11-26（节点首次校准顺序）",
        "AUTO-CALIB: ON (sync-token 0208)"
      ],
      "footer": "时间基准以基准-0 为唯一标尺。",
      "syntax": "clock --auto off <sync-token>",
      "off": {
        "token": "0208",
        "_note": "结局文案不在本文件，统一见 endings.json 的 pause 段。"
      }
    },
    alerts: {
      title:'alert / 系统告警消息队列',
      rev:'队列长度 6 · 归档消息 2',
      rows:[
        {id:'A-0411',ts:'基准年 03-14 09:41:02',text:'探头 node-11 首次校准完成',state:'已处理'},
        {id:'A-0412',ts:'基准年 03-20 09:41:01',text:'偏移方向持续一致，来源无法定位',state:'已归档'},
        {id:'A-0413',ts:'基准年 03-21 09:41:00',text:'0208 采样窗口未生成报告。状态：等待操作员确认。',state:'待处理'},
        {id:'A-0414',ts:'基准年 03-22 09:41:02',text:'本次校准完成，分支已收敛',state:'已处理'},
        {id:'A-0415',ts:'基准年 03-22 09:41:03',text:'偏移特征稳定，无异常告警',state:'已处理'},
        {id:'A-0416',ts:'基准年 03-22 09:41:04',text:'离线消息留存 1 条',state:'已归档'}
      ],
      archive:[
        '校准不是测量，是投票。',
        '今天没有校准。读数偏移了 0.041。我看了很久。它没有伤害任何人。'
      ],
      footer:'队列不含生活化对话。归档消息需 --archive 查看。'
    },
    logs: {
      meta: { '基准': '基准-0', '偏移增量': '+0.037', '收敛阈值': '0.040' },
      records: [
        { id:'B0-0201', ts:'基准年 03-14 09:41:02', node:'01', delta:'+0.037', state:'本次校准完成，分支已收敛', note:'偏移特征稳定，无异常告警' },
        { id:'B0-0202', ts:'基准年 03-15 09:41:01', node:'02', delta:'+0.037', state:'本次校准完成，分支已收敛', note:'备注：偏移方向持续一致，来源无法定位' },
        { id:'B0-0203', ts:'基准年 03-16 09:41:03', node:'03', delta:'+0.038', state:'本次校准完成，分支已收敛', note:'偏移特征稳定，无异常告警' },
        { id:'B0-0204', ts:'基准年 03-17 09:41:00', node:'04', delta:'+0.041', state:'本次校准完成，分支已收敛', note:'备注：偏移方向持续一致，来源无法定位' },
        { id:'B0-0205', ts:'基准年 03-18 09:41:02', node:'05', delta:'+0.037', state:'本次校准完成，分支已收敛', note:'偏移特征稳定，无异常告警' },
        { id:'B0-0206', ts:'基准年 03-19 09:41:02', node:'06', delta:'+0.037', state:'本次校准完成，分支已收敛', note:'偏移特征稳定，无异常告警' },
        { id:'B0-0207', ts:'基准年 03-20 09:41:01', node:'01', delta:'+0.037', state:'本次校准完成，分支已收敛', note:'备注：偏移方向持续一致，来源无法定位' },
        { id:'B0-0209', ts:'基准年 03-22 09:41:02', node:'03', delta:'+0.037', state:'本次校准完成，分支已收敛', note:'偏移特征稳定，无异常告警' }
      ],
      gap: { id:'B0-0208', ts:'基准年 03-21 --:--:--', state:'时间轴索引 0208 存在，未写入校准记录' },
      notes: [
        { q:'交接', text:'交接凭证分两半：一半在编号里，一半在校验表里。凭证不含前缀。不要问是哪一半。' },
        { q:'投票', text:'校准不是测量，是投票。' },
        { q:'基准', text:'基准本身，没有真理。' },
        { q:'默认', text:'如果基准只是默认选择的那条线，那“默认”是谁定的？' },
        { q:'首次', text:'node-11  首次校准  基准年 03-14' },
        { q:'首次', text:'node-07  首次校准  基准年 07-02' },
        { q:'首次', text:'node-13  首次校准  基准年 11-26' }
      ],
      export: { '0208': ['log-0208.export  已生成', '隐藏注释：采样窗口 04 / 峰值 0.041'] }
    },
    help: {
      "title": "基准-0 / 后台终端 · 命令说明",
      "rev": "手册版本 H-09 · 交接后未修订",
      "sections": [
        {
          "title": "当前会话已挂载模块",
          "rows": [
            {
              "cmd": "help",
              "desc": "显示本手册",
              "syntax": "help"
            },
            {
              "cmd": "auth",
              "desc": "查看当前权限与可用命令",
              "syntax": "auth / auth elevate <凭证>"
            },
            {
              "cmd": "log",
              "desc": "校准记录检索",
              "syntax": "log --time 0208 / --node 04 / --q 关键词 / --export 0208"
            },
            {
              "cmd": "sensor",
              "desc": "多组探头实时读数",
              "syntax": "sensor / sensor --node 04"
            },
            {
              "cmd": "clock",
              "desc": "全局时间基准与时间同步校验",
              "syntax": "clock / clock --auto off <sync-token>"
            },
            {
              "cmd": "alert",
              "desc": "系统告警消息队列",
              "syntax": "alert / alert --archive"
            },
            {
              "cmd": "verify",
              "desc": "校验日志与配置文件完整性",
              "syntax": "verify"
            },
            {
              "cmd": "storage",
              "desc": "文件存储区与离线附件",
              "syntax": "storage / storage open <文件名> <口令> / storage view <文件名>"
            },
            {
              "cmd": "raw",
              "desc": "光学传感器灰度采样",
              "syntax": "raw / raw --export"
            },
            {
              "cmd": "curl",
              "desc": "拉取远端节点隐藏分片（fetch 为别名）",
              "syntax": "curl / curl node-07"
            },
            {
              "cmd": "ls",
              "desc": "列出本地对象目录",
              "syntax": "ls / ls diary"
            },
            {
              "cmd": "cat",
              "desc": "读取只读文本对象",
              "syntax": "cat <文件名> / cat diary/03-17.txt"
            },
            {
              "cmd": "grep",
              "desc": "过滤本地记录行",
              "syntax": "grep <关键词>"
            },
            {
              "cmd": "diff",
              "desc": "对比两组本地对象",
              "syntax": "diff config.old base / diff sensor base / diff clock log"
            },
            {
              "cmd": "base",
              "desc": "基准-0 原始参数",
              "syntax": "base / base --calibrate / base --inject 校验位:偏移量"
            },
            {
              "cmd": "hint",
              "desc": "提示阶梯",
              "syntax": "hint 1 / hint 2 / hint 3 / hint <组> <级别>"
            },
            {
              "cmd": "clear",
              "desc": "清屏",
              "syntax": "clear"
            },
            {
              "cmd": "reset",
              "desc": "重置本机会话",
              "syntax": "reset"
            }
          ]
        },
        {
          "title": "参数说明",
          "rows": [
            {
              "cmd": "--time",
              "desc": "按时间轴索引筛选",
              "syntax": ""
            },
            {
              "cmd": "--node",
              "desc": "按探头节点编号筛选",
              "syntax": ""
            },
            {
              "cmd": "--q",
              "desc": "检索关键词（含备注）",
              "syntax": ""
            },
            {
              "cmd": "--export",
              "desc": "导出单条记录（需 operator 权限）",
              "syntax": ""
            },
            {
              "cmd": "--archive",
              "desc": "列出归档消息",
              "syntax": ""
            },
            {
              "cmd": "--auto off",
              "desc": "关闭自动校准程序（需 operator 权限）",
              "syntax": ""
            },
            {
              "cmd": "--inject",
              "desc": "注入强制偏移（需 operator 权限）",
              "syntax": ""
            }
          ]
        }
      ],
      "hidden": [
        "[已划去] auth elevate <凭证> —— 需要交接凭证",
        "[已划去] base --write"
      ],
      "notes": [
        "完整性以末位为准。",
        "干涉图样以条纹计数，不以亮度计数。",
        "手册不解释任何东西。若必须，可用 hint 1 / 2 / 3。",
        "偏移量字段未标定量程。"
      ],
      "unmounted": "无未挂载模块。全部命令已挂载于当前终端会话。"
    },
    verify: {
      title:'完整性校验 · 按文件列表顺序',
      rows:[
        {file:'logs/0201.log',sum:'7c9a41e0',state:'一致',note:''},
        {file:'logs/0202.log',sum:'7c9a41e0',state:'一致',note:''},
        {file:'logs/0203.log',sum:'7c9a41e0',state:'一致',note:''},
        {file:'logs/0204.log',sum:'7c9a41e0',state:'一致',note:''},
        {file:'logs/0205.log',sum:'7c9a41e0',state:'一致',note:''},
        {file:'logs/0206.log',sum:'7c9a41e0',state:'一致',note:''},
        {file:'logs/0207.log',sum:'7c9a41e0',state:'一致',note:''},
        {file:'logs/0208.log',sum:'6c02d8a4',state:'不一致',note:'handover'},
        {file:'logs/0209.log',sum:'7c9a41e0',state:'一致',note:''},
        {file:'shards/node-11.json',sum:'2b8f0c31',state:'一致',note:''},
        {file:'shards/node-07.json',sum:'9d13aa54',state:'一致',note:''},
        {file:'shards/node-13.json',sum:'4e77bb17',state:'一致',note:''}
      ],
      footer:'校验完成。一致性以文件列表顺序为准。'
    },
    hints: {
      P1:{'1':'手册里被划掉的那条，和校验和对不上的那条，指的是同一件事。',
          '2':'编号缺了一天（四位数字）。校验表里那条的备注是个词。两半按备注说的拼，不带 b0- 前缀。',
          '3':'auth elevate 0208-handover'},
      P7min:{'1':'凭证已校验。基准参数模块可写，时间基准模块里还有一行开关。',
             '2':'敲 base 后按 [ 执行校准 ] 可收敛；敲 clock 能看到自动校准开关和它的 sync-token。',
             '3':'收敛：base --calibrate 然后 confirm；放任：clock --auto off 0208。两个都能走到结局。'},
      P2:{'1':'六组数字长得差不多。差不多不等于一样。','2':'拿每组减去偏移增量，再看收敛阈值卡住了谁。','3':'node 04，+0.041，唯一超过 0.040 的那一组。'},
      P3:{'1':'时间轴没断，是记录没写。','2':'看看那天系统日志里‘状态’那一栏写的是什么。','3':'log --export 0208，读导出文件自带的注释。'},
      P4:{'1':'手册里关于 verify 的那句话不是凑字数。','2':'只看校验和最后一个字符，按列表顺序排。它和那个读数没有关系。','3':'147。storage open offline.bak 147'},
      P5:{'1':'节点列表的顺序不是读取顺序。','2':'缺页里写了按什么排序。日志里能查到那个值。','3':'按首次校准时间：node-11、node-07、node-13。'},
      P6:{'1':'别看图哪里亮，看条纹少了哪一格。','2':'数到第几条开始不对齐；再读图的元数据，以及导出注释。','3':'第 4 条错位 = 校验位 04，峰值 0.041。base 里填 04:0.041。'},
      P7:{'1':'三个操作都在手册里，但只有一个是按钮。','2':'时间基准命令的输出里有一行开关；基准参数命令的输入框要带校验位。','3':'收敛按 [ 执行校准 ]；放任敲 clock --auto off 0208；发散敲 base --inject 04:0.041。量程未标定，也可以试别的数。'},
      P8:{'1':'告警队列不只有当前显示的那些。','2':'手册里 alert 那一条的参数不是摆设。','3':'alert --archive'}
    }
 ,
    diary: {
      title:'diary/', sub:'交接遗留记录 · 10 篇 · 只读', locked:true,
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
    }
  };

  /* ---------- DOM ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var out = $('output'), cmd = $('cmd'), promptEl = $('prompt'), caret = $('caret');
  var sbPerm = $('sb-perm'), sbSession = $('sb-session'), sbClock = $('sb-clock'),
      sbAuto = $('sb-auto'), sbFrame = $('sb-frame');
  var modal = $('modal'), inputline = $('inputline');

  /* ---------- 状态 ---------- */
  var S = { perm:'visitor', history:[], read:[], ending:null, pending:null,
            autoOff:false, curlOrder:[], injectVal:null, injectTier:null };
  var DATA = FALLBACK;
  var MOUNTED = ['help','auth','log','sensor','clock','alert','verify','storage',
                 'raw','curl','fetch','base','hint','clear','reset'];
  var UNMOUNTED = ['node','export','status'];

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && typeof o === 'object') {
          S.perm = (o.perm === 'operator') ? 'operator' : 'visitor';
          S.history = Array.isArray(o.history) ? o.history.slice(-80) : [];
          S.read = Array.isArray(o.read) ? o.read : [];
          S.ending = o.ending || null;
          S.autoOff = !!o.autoOff;
          S.curlOrder = Array.isArray(o.curlOrder) ? o.curlOrder.slice(-6) : [];
          S.injectVal = o.injectVal || null;
          S.injectTier = o.injectTier || null;
        }
      }
    } catch (e) {}
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({
      perm:S.perm, history:S.history.slice(-80), read:S.read, ending:S.ending,
      autoOff:S.autoOff, curlOrder:S.curlOrder.slice(-6),
      injectVal:S.injectVal, injectTier:S.injectTier
    })); } catch (e) {}
  }
  var LOGGED = false;
  function stateEvents() {
    var e = [];
    if (LOGGED) e.push('session');
    if (S.perm === 'operator') e.push('operator');
    if (S.read.indexOf('handover') >= 0) e.push('handover');
    if (S.read.indexOf('hint1') >= 0) e.push('hint');
    if (S.read.indexOf('shards') >= 0) e.push('shards');
    if (S.read.indexOf('export0208') >= 0) e.push('export:0208');
    if (S.read.indexOf('raw') >= 0) e.push('export:raw');
    if (S.ending) e.push(S.ending);
    if (S.ending === 'diverge' && S.injectTier) { e.push('inject'); e.push('inject:' + S.injectTier.replace('diverge_','')); }
    return e;
  }
  function broadcast() {
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({
          type:'b0', kind:'state',
          perm: LOGGED ? S.perm : null,
          ending: S.ending, autoOff: S.autoOff,
          injectVal: S.injectVal, injectTier: S.injectTier,
          events: stateEvents()
        }, '*');
      }
    } catch (e) {}
  }
  function emit(name) {
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type:'b0', kind:'event', name:name }, '*');
      }
    } catch (e) {}
  }
  function mark(k) {
    if (S.read.indexOf(k) < 0) { S.read.push(k); save(); }
  }
  function stage() {
    if (S.perm !== 'operator') return 'P1';
    if (S.read.indexOf('node04') < 0) return 'P2';
    if (S.read.indexOf('gap0208') < 0) return 'P3';
    if (S.read.indexOf('offline') < 0) return 'P4';
    if (S.read.indexOf('shards') < 0) return 'P5';
    if (S.read.indexOf('raw') < 0) return 'P6';
    return 'P7';
  }

  /* ---------- 输出 ---------- */
  function print(text, cls) {
    var d = document.createElement('div');
    d.className = 'line ' + (cls || 'sys');
    d.textContent = (text === undefined || text === null) ? '' : String(text);
    out.appendChild(d);
    out.scrollTop = out.scrollHeight;
    return d;
  }
  function gap() { print('', 'gap'); }
  function rule() { print('--------------------------------------------------------', 'rule'); }
  function printImage(src, caption) {
    var d = document.createElement('div');
    d.className = 'line rawimg';
    var im = document.createElement('img');
    im.src = src; im.alt = caption || '光学传感器灰度采样图';
    d.appendChild(im);
    out.appendChild(d);
    if (caption) print('  ' + caption, 'rawcap');
    out.scrollTop = out.scrollHeight;
  }
  function seq(lines, delay, done) {
    var i = 0;
    (function step() {
      if (i >= lines.length) { if (done) done(); return; }
      var l = lines[i++];
      print(l[0], l[1]);
      setTimeout(step, delay);
    })();
  }
  function bootLines() {
    return [
      ['基准-0 / 后台终端 · 会话未归档', 'head'],
      ['', 'gap'],
      ['[SYS] 交接流程已启动。权限校验：visitor（只读）', 'dim'],
      ['[LOG] 偏差增量：+0.037', 'sys'],
      ['[LOG] 偏移特征稳定，无异常告警', 'dim'],
      ['[LOG] 备注：偏移方向持续一致，来源无法定位', 'dim'],
      ['[SYS] 时间轴连续。最近编号 B0-0209。', 'dim'],
      ['[SYS] 已挂载模块：help auth log sensor clock alert verify storage raw curl base', 'faint'],
      ['', 'gap'],
      ['输入 help 查看可用命令。', 'amber'],
      ['', 'gap']
    ];
  }

  /* ---------- 命令 ---------- */
  function cmdHelp() {
    var h = DATA.help;
    print(h.title, 'head');
    print(h.rev, 'faint');
    gap();
    h.sections.forEach(function (sec) {
      print('【' + sec.title + '】', 'amber');
      sec.rows.forEach(function (r) {
        print('  ' + r.cmd + '  ' + r.desc, 'sys');
        if (r.syntax) print('      语法：' + r.syntax, 'faint');
      });
      gap();
    });
    print('【交接时被划去的条目】', 'amber');
    h.hidden.forEach(function (x) { print('  ' + x, 'faint'); });
    gap();
    print('【手册注记】', 'amber');
    h.notes.forEach(function (n) { print('  ' + n, 'dim'); });
    gap();
    print('【模块挂载状态】', 'amber');
    print('  ' + h.unmounted, 'faint');
    gap();
  }

  function cmdAuth(args) {
    if (args[0] !== 'elevate') {
      print('当前权限：' + (S.perm === 'operator' ? 'operator（可写）' : 'visitor（只读）'), 'sys');
      print('已挂载命令：' + MOUNTED.join(' '), 'dim');
      print('权限校验：' + (S.perm === 'operator' ? '已通过' : '待交接凭证'), 'dim');
      return;
    }
    var v = args[1];
    if (!v) { print('用法：auth elevate <凭证>', 'amber'); return; }
    if (v === '0208-handover') {
      if (S.perm === 'operator') { print('权限已校验。无需重复提交。', 'dim'); return; }
      S.perm = 'operator'; S.pending = null; save(); syncChrome(); emit('operator'); broadcast();
      gap();
      print('[SYS] 权限校验通过。', 'ok');
      print('当前权限：operator（可写）', 'sys');
      print('base 偏移量字段：可写。等待观测者确认。', 'amber');
      print('会话状态：已校验。', 'dim');
      gap();
    } else {
      print('凭证不匹配。', 'warn');
      print('系统继续等待。', 'faint');
    }
  }

  function renderRecord(r) {
    print(r.id + '  ' + r.ts, 'sys');
    print('  偏差增量：' + r.delta, 'dim');
    print('  探头节点：node ' + r.node, 'faint');
    print('  状态：' + r.state, 'dim');
    print('  ' + r.note, 'faint');
  }

  function cmdLog(args) {
    var L = DATA.logs;
    var time = null, node = null, q = null, exp = null, i;
    for (i = 0; i < args.length; i++) {
      var a = args[i];
      if (a === '--time') time = args[++i];
      else if (a === '--node') node = args[++i];
      else if (a === '--q') q = args[++i];
      else if (a === '--export') exp = args[++i];
    }

    if (exp) {
      if (S.perm !== 'operator') { print('导出需要 operator 权限。', 'warn'); return; }
      var lines = L.export && L.export[exp];
      if (!lines) { print('无可导出记录：' + exp, 'warn'); return; }
      print('[SYS] 导出单条记录：' + exp, 'dim');
      lines.forEach(function (x, n) { print('  ' + x, n === 0 ? 'sys' : 'private'); });
      if (exp === '0208') {
        mark('gap0208');
        if (S.read.indexOf('export0208') < 0) {
          mark('export0208'); emit('export:0208');
        }
      }
      gap();
      return;
    }
    if (q) {
      var hits = (L.notes || []).filter(function (n) { return n.q === q || n.text.indexOf(q) >= 0; });
      print('[LOG] 检索关键词：' + q + '　匹配 ' + hits.length + ' 条', 'dim');
      if (!hits.length) { print('无匹配备注。', 'faint'); gap(); return; }
      hits.forEach(function (n) { print('  └ ' + n.text, 'private'); });
      if (S.read.indexOf('handover') < 0) { mark('handover'); emit('handover'); }
      gap();
      return;
    }
    if (time) {
      if (time === '0208' || time === 'B0-0208') {
        print('[LOG] 按时间轴索引 ' + time + ' 筛选', 'dim');
        print('匹配记录 0 条。时间轴索引 0208 存在。', 'sys');
        print('  ' + L.gap.ts + '  ' + L.gap.state, 'faint');
        mark('gap0208');
        gap();
        return;
      }
      var t = L.records.filter(function (r) { return r.id.indexOf(time) >= 0 || r.ts.indexOf(time) >= 0; });
      print('[LOG] 按时间轴索引 ' + time + ' 筛选　匹配 ' + t.length + ' 条', 'dim');
      t.forEach(renderRecord); gap(); return;
    }
    if (node) {
      var ns = L.records.filter(function (r) { return r.node === node.replace('node-', ''); });
      print('[LOG] 按探头节点 ' + node + ' 筛选　匹配 ' + ns.length + ' 条', 'dim');
      ns.forEach(renderRecord); gap(); return;
    }
    print('校准记录 · 最近 6 条 / 共 ' + L.records.length + ' 条', 'head');
    print('基准：' + L.meta['基准'] + '　偏移增量：' + L.meta['偏移增量'] + '　收敛阈值：' + L.meta['收敛阈值'], 'faint');
    rule();
    L.records.slice(-6).forEach(renderRecord);
    rule();
    print('使用 --time / --node / --q / --export 继续检索。', 'dim');
    gap();
  }

  function cmdSensor(args) {
    var D = DATA.sensors, node = null, i;
    for (i = 0; i < args.length; i++) if (args[i] === '--node') node = args[++i];
    if (node) {
      var n = node.replace('node-', '');
      var idx = D.index && D.index[n];
      print('[SENSOR] 按探头节点 ' + node + ' 筛选', 'dim');
      if (!idx) { print('无该节点采样索引。', 'faint'); gap(); return; }
      idx.forEach(function (x, k) { print('  ' + x, k === 0 ? 'sys' : 'faint'); });
      if (n === '04') mark('node04');
      gap(); return;
    }
    print(D.title, 'head');
    print(D.rev, 'faint');
    rule();
    var r = D.readings;
    for (i = 0; i < r.length; i += 3) {
      var row = '';
      for (var j = i; j < Math.min(i + 3, r.length); j++) {
        var s = '  node ' + r[j].node + '   ' + r[j].value;
        while (s.length < 24) s += ' ';
        row += s;
      }
      print(row, 'sys');
    }
    rule();
    print(D.footer, 'faint');
    gap();
  }

  function cmdClock(args) {
    var D = DATA.clock;
    if (args[0] === '--auto') {
      if (args[1] !== 'off') { print('用法：' + D.syntax, 'amber'); return; }
      if (S.perm !== 'operator') { print('关闭自动校准需要 operator 权限。', 'warn'); return; }
      var token = args[2];
      if (!token || token !== D.off.token) {
        print('sync-token 不匹配。', 'warn');
        print('系统继续等待。', 'faint');
        return;
      }
      if (S.autoOff) { print('自动校准程序已处于关闭状态。', 'dim'); return; }
      S.autoOff = true; S.ending = 'pause'; save(); syncChrome(); emit('pause'); broadcast();
      gap();
      seq((DATA.endings && DATA.endings.pause) || FALLBACK.endings.pause, 430);
      return;
    }
    print(D.title, 'head');
    rule();
    D.rows.forEach(function (x) {
      var line = (S.autoOff && x.indexOf('AUTO-CALIB: ON') === 0)
        ? 'AUTO-CALIB: OFF (sync-token ' + D.off.token + ')' : x;
      print('  ' + line, 'dim');
    });
    rule();
    print(D.footer, 'faint');
    gap();
  }

  function cmdAlert(args) {
    var D = DATA.alerts;
    if (args[0] === '--archive') {
      print('[ALERT] 归档消息 · ' + D.archive.length + ' 条', 'dim');
      rule();
      D.archive.forEach(function (x) { print('  ' + x, 'private'); });
      rule();
      print('归档消息不含生活化对话。', 'faint');
      mark('archive');
      gap(); return;
    }
    print(D.title, 'head');
    print(D.rev, 'faint');
    rule();
    D.rows.forEach(function (r) {
      print('  ' + r.id + '  ' + r.ts + '  [' + r.state + ']', r.state === '待处理' ? 'amber' : 'dim');
      print('    ' + r.text, r.state === '待处理' ? 'sys' : 'faint');
    });
    rule();
    print(D.footer, 'faint');
    gap();
  }

  /* ---------- 第三轮：storage / raw / curl ---------- */
  function cmdStorage(args) {
    var D = DATA.storage;
    if (args[0] === 'open') {
      if (S.perm !== 'operator') { print('附件展开需要 operator 权限。', 'warn'); return; }
      var name = args[1], key = args[2], L = D.locked && D.locked[name];
      if (!L) { print('无该加密附件：' + (name || '(空)'), 'warn'); return; }
      if (key !== L.key) {
        print('口令不匹配。', 'warn');
        print('系统继续等待。', 'faint');
        return;
      }
      if (S.read.indexOf('offline') >= 0) { print('offline.bak 已展开。', 'dim'); return; }
      L.lines.forEach(function (x, k) {
        print('  ' + x, k === 0 ? 'ok' : (x === '' ? 'gap' : (k >= 2 && k <= 5 ? 'private' : 'dim')));
      });
      mark('offline');
      gap();
      return;
    }
    if (args[0] === 'view') {
      var v = D.view && D.view[args[1]];
      if (!v) { print('无可读附件：' + (args[1] || '(空)'), 'warn'); return; }
      print('[STORAGE] view ' + args[1], 'dim');
      v.forEach(function (x, k) { print('  ' + x, k === v.length - 1 ? 'private' : 'sys'); });
      gap(); return;
    }
    print(D.title, 'head');
    print(D.rev, 'faint');
    rule();
    D.rows.forEach(function (r) {
      var s = '  ' + r.name;
      while (s.length < 24) s += ' ';
      print(s + r.size + '  [' + r.state + ']  ' + r.note,
            r.state === '需要口令' ? 'amber' : 'dim');
    });
    rule();
    print(D.footer, 'faint');
    gap();
  }

  function cmdRaw(args) {
    var D = DATA.raw;
    if (args[0] === '--export') {
      if (S.perm !== 'operator') { print('导出需要 operator 权限。', 'warn'); return; }
      print('[RAW] 导出采样图', 'dim');
      D.export.forEach(function (x, k) { print('  ' + x, k === 0 ? 'sys' : 'private'); });
      var first = S.read.indexOf('raw') < 0;
      mark('raw');
      if (first) emit('export:raw');
      gap(); return;
    }
    print(D.title, 'head');
    print(D.rev, 'faint');
    rule();
    printImage(D.image, D.caption);
    gap();
    print('【元数据】', 'amber');
    D.meta.forEach(function (x) { print('  ' + x, 'dim'); });
    rule();
    print(D.footer, 'faint');
    gap();
  }

  function cmdCurl(args) {
    var shards = DATA.shards;
    if (!args.length) {
      print('[CURL] 可拉取节点：node-07 / node-11 / node-13', 'dim');
      print('  语法：curl <节点>　（fetch 为别名）', 'faint');
      print('  节点列表顺序不代表读取顺序。', 'faint');
      gap(); return;
    }
    var n = args[0].toLowerCase();
    var d = shards[n];
    if (!d) { print('远端节点无响应：' + n, 'warn'); return; }
    if (S.perm !== 'operator') { print('拉取远端分片需要 operator 权限。', 'warn'); return; }

    // 允许同域 fetch 覆盖内嵌数据
    var pull = function (obj) {
      var expected = S.curlOrder.length + 1;
      if (obj.seq !== expected) {
        S.curlOrder = []; save();
        print('[CURL] ' + n + ' → ' + obj.tag, 'dim');
        print('分片序号不连续。已重置读取序列。', 'warn');
        gap(); return;
      }
      S.curlOrder.push(n); save();
      obj.lines.forEach(function (x, k) { print('  ' + x, k === 0 ? 'sys' : (x === '' ? 'gap' : 'private')); });
      if (S.curlOrder.length === 3) {
        mark('shards'); emit('shards');
        gap();
        print('[SYS] 三个分片已按序拼合。交接说明完整。', 'ok');
        print('  「如果两条线同时存在，观测者会变成什么？」', 'private');
        print('  系统只认一个东西：观测者的确认。', 'dim');
        gap();
      } else {
        print('  [等待分片 ' + (S.curlOrder.length + 1) + '/3]', 'faint');
      }
      gap();
    };
    if (window.fetch && location.protocol !== 'file:') {
      fetch('assets/shards/' + n + '.json', { cache:'no-store' })
        .then(function (r) { if (!r.ok) throw new Error('bad'); return r.json(); })
        .then(pull, function () { pull(d); });
    } else pull(d);
  }

  function cmdVerify() {
    var V = DATA.verify;
    print(V.title, 'head');
    rule();
    V.rows.forEach(function (r) {
      var s = r.file;
      while (s.length < 24) s += ' ';
      var line = s + r.sum + '  [' + r.state + ']';
      if (r.note) line += '   备注: ' + r.note;
      print(line, r.state === '不一致' ? 'amber' : 'dim');
    });
    rule();
    print(V.footer, 'faint');
    gap();
  }

  function cmdBase(args) {
    var op = S.perm === 'operator';
    if (args[0] === '--calibrate') {
      if (!op) { print('偏移量字段只读锁死。需要 operator 权限。', 'warn'); return; }
      S.pending = 'confirm';
      print('[SYS] 校准流程已就绪。', 'sys');
      print('等待观测者确认。输入 confirm 完成校准。', 'amber');
      gap();
      return;
    }
    if (args[0] === '--inject') {
      if (!op) { print('偏移量字段只读锁死。需要 operator 权限。', 'warn'); return; }
      var v = args[1] || '', bits = v.split(':');
      var okSource = S.read.indexOf('node04') >= 0 || S.read.indexOf('raw') >= 0;
      if (bits.length !== 2 || bits[0] !== '04' || !/^[+-]?\d+(\.\d+)?$/.test(bits[1])) {
        print('校验位或偏移量不匹配。', 'warn');
        print('偏移量字段要求「校验位:偏移量」格式。', 'faint');
        print('系统继续等待。', 'faint');
        return;
      }
      var num = parseFloat(bits[1]), val = num.toFixed(3);
      if (!isFinite(num)) { print('校验位或偏移量不匹配。', 'warn'); return; }
      // 任意数值都先回一行制式回显，让每个数字都有意义
      print('注入量 ' + val + ' / 自然漂移 0.041 / 倍率 ' + (num / 0.041).toFixed(2), 'dim');
      if (!okSource) {
        print('校验位来源未确认。', 'warn');
        print('先查阅探头读数或光学采样，再提交偏移量。', 'faint');
        return;
      }
      if (num >= 0 && num <= 0.040) {
        print('注入量未超过收敛阈值。字段回退，系统继续等待。', 'warn');
        return;
      }
      var tier = Math.abs(num - 0.041) < 1e-9 ? 'diverge'
               : num < 0 ? 'diverge_neg'
               : num >= 0.100 ? 'diverge_bound' : 'diverge_over';
      S.ending = 'diverge';
      // 0.041 原档不触发桌面档位反馈，只有变体档记注入量
      S.injectVal = (tier !== 'diverge') ? val : null;
      S.injectTier = (tier !== 'diverge') ? tier : null;
      save(); syncChrome(); emit('diverge');
      if (tier !== 'diverge') { emit('inject'); emit('inject:' + tier.replace('diverge_','')); }
      broadcast();
      gap();
      var L = (DATA.endings && DATA.endings[tier]) || FALLBACK.endings[tier];
      seq(L.map(function (x) {
        return [String(x[0]).replace(/%V%/g, val), x[1]];
      }), 430);
      return;
    }
    print('基准-0 / 原始参数', 'head');
    rule();
    print('  基准标识      基准-0', 'sys');
    print('  偏移增量      +0.037', 'dim');
    print('  收敛阈值      0.040', 'dim');
    print('  时间基准      全局同步', 'dim');
    print('  校准方式      操作员手动确认', 'dim');
    print('  量程          未标定', 'dim');
    rule();
    print('  偏移量字段：' + (op ? '可写。等待观测者确认。' : '需要 operator 权限。当前 visitor 不可写。'), op ? 'amber' : 'faint');
    if (op) {
      gap();
      print('【可用操作】', 'amber');
      print('  [ 执行校准 ]        base --calibrate', 'ok');
      print('  停止校准            clock --auto off 0208', 'ok');
      print('  注入强制偏移        base --inject 校验位:偏移量', 'ok');
    }
    gap();
  }

  /* ---------- 只读底层命令：ls / cat / grep / diff ---------- */
  function cmdShell(c, args) {
    var D = DATA.shell;
    if (!D) { print('本地对象镜像未挂载于当前终端会话。', 'faint'); return; }

    if (c === 'ls') {
      var arg = args[0] || '';
      if (arg === 'diary' || arg === 'diary/') {
        print('[LS] diary/', 'dim');
        if (S.perm !== 'operator') {
          print('  [锁定] 交接遗留记录 · 需要 operator 权限', 'amber');
          gap(); return;
        }
        (D.diaryList || []).forEach(function (f) { print('  ' + f, 'faint'); });
        print('  [共 ' + (D.diaryList || []).length + ' 篇]', 'faint');
        gap(); return;
      }
      print('[LS] ' + D.title, 'head');
      D.dirs.forEach(function (d) {
        print('  ' + d.name + (d.locked ? '  [锁定]' : '') + '  ' + d.note,
              d.locked ? 'amber' : 'dim');
      });
      gap();
      print('可读对象：', 'dim');
      Object.keys(D.files).forEach(function (f) { print('  ' + f, 'faint'); });
      print(D.readOnly, 'faint');
      gap(); return;
    }

    if (c === 'cat') {
      var name = args[0];
      if (!name) { print('用法：' + D.syntax.cat, 'amber'); return; }
      if (/^diary\//.test(name)) {
        if (S.perm !== 'operator') { print(D.lockedFile, 'warn'); return; }
        var entries = (DATA.diary && DATA.diary.entries) || FALLBACK.diary.entries;
        var en = entries.filter(function (x) { return x.file === name || x.file === 'diary/' + name; })[0];
        if (!en) { print(D.noFile + name, 'warn'); return; }
        print('[CAT] ' + en.file + '  ' + en.ts, 'dim');
        en.lines.forEach(function (x) { print('  ' + x, x === '' ? 'gap' : 'private'); });
        gap(); return;
      }
      var lines = D.files[name];
      if (!lines) {
        if (name === 'offline.bak') { print('加密附件不在此展开。请用 storage 模块。', 'warn'); return; }
        print(D.noFile + name, 'warn'); return;
      }
      print('[CAT] ' + name, 'dim');
      lines.forEach(function (x, k) { print('  ' + x, (x.indexOf('账号') >= 0 || x.indexOf('口令') >= 0) ? 'sys' : 'private'); });
      gap(); return;
    }

    if (c === 'grep') {
      var q = args[0];
      if (!q) { print('用法：' + D.syntax.grep, 'amber'); return; }
      var hits = [];
      D.corpus.forEach(function (x, i) { if (x.indexOf(q) >= 0) hits.push([i + 1, x]); });
      print('[GREP] ' + q + '　匹配 ' + hits.length + ' 条', 'dim');
      if (!hits.length) print('无匹配行。', 'faint');
      else hits.forEach(function (h) { print('  ' + h[0] + ': ' + h[1], 'private'); });
      gap(); return;
    }

    if (c === 'diff') {
      var a = args[0], b = args[1];
      if (!a || !b) { print('用法：' + D.syntax.diff, 'amber'); return; }
      var res = D.diff[a + '|' + b] || D.diff[b + '|' + a];
      if (!res) { print(D.fallbackDiff, 'faint'); return; }
      res.forEach(function (x, k) { print(x, k === 0 ? 'dim' : 'sys'); });
      gap(); return;
    }
  }

  function cmdHint(args) {
    var grp = null, lv = null;
    if (args.length >= 2 && /^P\d+$/i.test(args[0])) { grp = args[0].toUpperCase(); lv = args[1]; }
    else { lv = args[0] || '1'; grp = stage(); }
    if (['1','2','3'].indexOf(lv) < 0) { print('用法：hint 1 / hint 2 / hint 3 / hint <组> <级别>', 'amber'); return; }
    var g = DATA.hints[grp] || DATA.hints[stage()] || DATA.hints.P1;
    if (lv === '1' && S.read.indexOf('hint1') < 0) { mark('hint1'); emit('hint'); }
    print('[HINT ' + grp + ' / ' + lv + '] ' + g[lv], lv === '3' ? 'amber' : 'dim');
    if (lv !== '3') print('继续需要更多提示：hint ' + (Number(lv) + 1), 'faint');
    gap();
  }

  function cmdConfirm() {
    if (S.pending !== 'confirm') { print('当前无待确认操作。', 'faint'); return; }
    S.pending = null; S.ending = 'converge'; save(); emit('converge'); broadcast();
    gap();
    seq((DATA.endings && DATA.endings.converge) || FALLBACK.endings.converge, 430);
  }

  function cmdReset() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(
          { type:'b0', kind:'state', perm:null, ending:null, autoOff:false, events:[] }, '*');
      }
    } catch (e) {}
    location.reload();
  }

  function execute(raw) {
    var line = raw.trim();
    if (!line) return;
    print(promptEl.textContent + ' ' + line, 'dim');
    S.history.push(line); save();

    var p = line.split(/\s+/), c = p[0].toLowerCase(), a = p.slice(1);
    if (c === 'help' || c === '?') cmdHelp();
    else if (c === 'auth') cmdAuth(a);
    else if (c === 'log') cmdLog(a);
    else if (c === 'sensor') cmdSensor(a);
    else if (c === 'clock') cmdClock(a);
    else if (c === 'alert') cmdAlert(a);
    else if (c === 'storage') cmdStorage(a);
    else if (c === 'raw') cmdRaw(a);
    else if (c === 'curl' || c === 'fetch') cmdCurl(a);
    else if (c === 'ls' || c === 'cat' || c === 'grep' || c === 'diff') cmdShell(c, a);
    else if (c === 'verify') cmdVerify();
    else if (c === 'base') cmdBase(a);
    else if (c === 'hint') cmdHint(a);
    else if (c === 'confirm') cmdConfirm();
    else if (c === 'clear') { out.innerHTML = ''; }
    else if (c === 'reset') cmdReset();
    else if (UNMOUNTED.indexOf(c) >= 0) {
      print('模块未挂载于当前终端会话。', 'faint');
      print('输入 help 查看已挂载模块。', 'faint');
    }
    else {
      print('未知命令：' + c, 'warn');
      print('输入 help 查看可用命令。', 'faint');
    }
    gap();
  }

  /* ---------- 界面同步 ---------- */
  function syncChrome() {
    var op = S.perm === 'operator';
    promptEl.textContent = (op ? 'operator' : 'visitor') + '@b0:~$';
    sbPerm.textContent = op ? 'L2 operator' : 'L1 visitor';
    sbPerm.className = 'perm' + (op ? ' op' : '');
    sbSession.textContent = op ? '已校验' : '未归档';
    sbAuto.textContent = S.autoOff ? 'AUTO OFF' : 'AUTO ON';
    sbAuto.className = S.autoOff ? 'autooff' : 'autoon';
    var undef = S.ending === 'diverge';
    sbFrame.textContent = undef ? 'FRAME 未定义' : 'FRAME 基准-0';
    sbFrame.className = 'frame' + (undef ? ' undef' : '');
    updateCaret();
  }
  function updateCaret() {
    var m = $('measure');
    if (!m) {
      m = document.createElement('span'); m.id = 'measure';
      inputline.appendChild(m);
    }
    m.textContent = cmd.value;
    caret.style.left = (promptEl.offsetWidth + 8 + m.offsetWidth) + 'px';
  }
  function tick() {
    var d = new Date(), z = function (n) { return n < 10 ? '0' + n : '' + n; };
    sbClock.textContent = z(d.getHours()) + ':' + z(d.getMinutes()) + ':' + z(d.getSeconds());
  }

  /* ---------- 启动 ---------- */
  function startSession(recovered) {
    inputline.classList.remove('hidden');
    syncChrome();
    if (recovered) {
      print('[SYS] 检测到本机会话记录。会话已恢复。', 'dim');
      print('当前权限：' + (S.perm === 'operator' ? 'operator（可写）' : 'visitor（只读）'), 'sys');
      if (S.autoOff) print('自动校准程序：OFF。系统进入等待状态。', 'warn');
      if (S.ending === 'diverge') print('观测框架：未定义。基准失效。', 'warn');
      print('输入 help 查看可用命令。', 'amber');
      gap();
    } else {
      seq(bootLines(), 115);
    }
    cmd.focus();
  }

  function init() {
    load();
    tick(); setInterval(tick, 1000);

    var lu = $('login-user'), lp = $('login-pass'), lerr = $('login-err');
    function doLogin() {
      var u = (lu.value || '').trim(), p = (lp.value || '').trim();
      if (u === 'visitor' && p === 'b0-handover') {
        LOGGED = true;
        modal.classList.add('gone');
        startSession(false);
        emit('session'); broadcast();
      } else {
        lerr.textContent = '凭证不匹配。';
      }
    }
    $('enter').addEventListener('click', doLogin);
    [lu, lp].forEach(function (el) {
      el.addEventListener('input', function () { lerr.textContent = ''; });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (el === lu) lp.focus(); else doLogin();
        }
      });
    });
    setTimeout(function () {
      if (!modal.classList.contains('gone')) lu.focus();
    }, 60);
    $('helpbtn').addEventListener('click', function () {
      if (modal.classList.contains('gone')) cmdHint(['1']);
    });

    cmd.addEventListener('input', updateCaret);
    cmd.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var v = cmd.value; cmd.value = ''; updateCaret(); execute(v);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!S.history.length) return;
        S.history._i = (S.history._i === undefined) ? S.history.length - 1 : Math.max(0, S.history._i - 1);
        cmd.value = S.history[S.history._i]; updateCaret();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (S.history._i === undefined) return;
        S.history._i++;
        if (S.history._i >= S.history.length) { S.history._i = undefined; cmd.value = ''; }
        else cmd.value = S.history[S.history._i];
        updateCaret();
      }
    });
    document.addEventListener('click', function (e) {
      if (modal.classList.contains('gone') && !e.target.closest('button')) cmd.focus();
    });

    // 有本机记录时跳过弹窗，直接恢复会话
    if (S.perm === 'operator' || (S.history && S.history.length)) {
      modal.classList.add('gone');
      LOGGED = true;
      startSession(true);
      broadcast();
    }
    tick();

    // 桌面 → 终端：把一段字符串放进输入行，玩家自己按回车（桌面层预留能力）
    window.addEventListener('message', function (e) {
      var d = e.data;
      if (!d || d.type !== 'b0-desktop' || d.kind !== 'fill') return;
      if (modal && !modal.classList.contains('gone')) return;
      cmd.value = String(d.value || ''); updateCaret(); cmd.focus();
    });

    // 数据：优先读同域静态 json，失败则用内嵌兜底
    var names = ['logs','help','verify','hints','sensors','clock','alerts',
                 'storage','raw','endings','shell','diary'], left = names.length;
    if (!window.fetch || location.protocol === 'file:') return;
    names.forEach(function (n) {
      fetch('assets/data/' + n + '.json', { cache:'no-store' })
        .then(function (r) { if (!r.ok) throw new Error('bad'); return r.json(); })
        .then(function (j) { DATA[n] = j; })
        .catch(function () {})
        .then(function () { if (--left === 0) { /* 数据就绪 */ } });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
