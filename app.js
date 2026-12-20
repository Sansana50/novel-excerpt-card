(() => {
  'use strict';

  // =========================================================================
  // 1. 常量配置：纸张主题、字体栈、多字数示例书摘
  // =========================================================================

  const LOGICAL_WIDTH = 800;
  const EXPORT_SCALE = 2; // 1600px 物理宽度，发微信/朋友圈超清锐利

  const THEMES = {
    ivory: {
      name: '素笺米白',
      deskTop: '#E7E0D4',
      deskBottom: '#D9D0C1',
      sheetEdge1: '#ECE5D7',
      sheetEdge2: '#E3DAC9',
      sheetEdge3: '#D9CEBA',
      sheetLine: 'rgba(84, 68, 52, 0.18)',
      bg: '#F8F4EC',
      bgEdge: '#EDE5D5',
      ink: '#2A241E',
      subInk: '#665B50',
      muted: '#94887B',
      accent: '#A64B38',
      marker: 'rgba(227, 184, 96, 0.36)',
      underline: 'rgba(166, 75, 56, 0.78)',
      border: 'rgba(84, 68, 52, 0.22)',
      borderSoft: 'rgba(84, 68, 52, 0.12)',
      contextBg: 'rgba(84, 68, 52, 0.045)',
      spineDark: 'rgba(48, 36, 24, 0.17)',
      spineMid: 'rgba(48, 36, 24, 0.045)',
      spineLight: 'rgba(255, 253, 248, 0.62)',
      dropShadow: 'rgba(42, 33, 22, 0.19)',
      grainMode: 'light',
      sealFill: '#A64B38',
      sealText: '#FAF5EC',
    },
    vintage: {
      name: '宣纸泛黄',
      deskTop: '#DFD2BC',
      deskBottom: '#CEBE9F',
      sheetEdge1: '#E7DAC2',
      sheetEdge2: '#DDD0B5',
      sheetEdge3: '#D1C0A1',
      sheetLine: 'rgba(96, 68, 40, 0.22)',
      bg: '#EFE5D1',
      bgEdge: '#E0CFAF',
      ink: '#32261B',
      subInk: '#66523F',
      muted: '#89745E',
      accent: '#9A3828',
      marker: 'rgba(208, 146, 66, 0.34)',
      underline: 'rgba(154, 56, 40, 0.80)',
      border: 'rgba(98, 70, 42, 0.28)',
      borderSoft: 'rgba(98, 70, 42, 0.15)',
      contextBg: 'rgba(98, 70, 42, 0.055)',
      spineDark: 'rgba(62, 42, 20, 0.20)',
      spineMid: 'rgba(62, 42, 20, 0.055)',
      spineLight: 'rgba(255, 248, 232, 0.45)',
      dropShadow: 'rgba(52, 36, 18, 0.22)',
      grainMode: 'vintage',
      sealFill: '#9A3828',
      sealText: '#F5ECDC',
    },
    celadon: {
      name: '月白青瓷',
      deskTop: '#DFE7E5',
      deskBottom: '#CFDAD7',
      sheetEdge1: '#E7EFEF',
      sheetEdge2: '#DCE7E6',
      sheetEdge3: '#D0DFDD',
      sheetLine: 'rgba(46, 86, 90, 0.18)',
      bg: '#F2F6F5',
      bgEdge: '#E3ECEA',
      ink: '#212B2E',
      subInk: '#54666A',
      muted: '#7D8E92',
      accent: '#34666B',
      marker: 'rgba(112, 176, 172, 0.28)',
      underline: 'rgba(52, 102, 107, 0.76)',
      border: 'rgba(46, 86, 90, 0.22)',
      borderSoft: 'rgba(46, 86, 90, 0.12)',
      contextBg: 'rgba(46, 86, 90, 0.05)',
      spineDark: 'rgba(28, 52, 56, 0.15)',
      spineMid: 'rgba(28, 52, 56, 0.04)',
      spineLight: 'rgba(255, 255, 255, 0.65)',
      dropShadow: 'rgba(24, 44, 48, 0.17)',
      grainMode: 'light',
      sealFill: '#34666B',
      sealText: '#F2F7F6',
    },
    night: {
      name: '夜读暖墨',
      deskTop: '#151311',
      deskBottom: '#0E0D0C',
      sheetEdge1: '#262320',
      sheetEdge2: '#2D2925',
      sheetEdge3: '#342F2B',
      sheetLine: 'rgba(234, 224, 211, 0.12)',
      bg: '#1F1D1A',
      bgEdge: '#151311',
      ink: '#EAE0D3',
      subInk: '#C2B5A5',
      muted: '#9D9081',
      accent: '#D4A268',
      marker: 'rgba(212, 162, 104, 0.26)',
      underline: 'rgba(212, 162, 104, 0.84)',
      border: 'rgba(234, 224, 211, 0.22)',
      borderSoft: 'rgba(234, 224, 211, 0.11)',
      contextBg: 'rgba(234, 224, 211, 0.065)',
      spineDark: 'rgba(0, 0, 0, 0.48)',
      spineMid: 'rgba(0, 0, 0, 0.16)',
      spineLight: 'rgba(255, 244, 228, 0.07)',
      dropShadow: 'rgba(0, 0, 0, 0.55)',
      grainMode: 'dark',
      sealFill: '#B84E3B',
      sealText: '#F7EFE5',
    },
  };

  const FONT_FAMILIES = {
    song: '"Noto Serif SC", "STZhongsong", "STSong", "Songti SC", "SimSun", Georgia, serif',
    kai: '"STKaiti", "KaiTi", "Kaiti SC", "Noto Serif SC", Georgia, serif',
    fangsong: '"STFangsong", "FangSong", "FangSong_GB2312", "Noto Serif SC", Georgia, serif',
  };

  // 中文排版避头尾规则字符集
  const NO_LINE_START = new Set(
    '，。、；：！？）》】」』”’…—·.,;:!?)]}％‰℃°'.split('')
  );
  const NO_LINE_END = new Set('（《【「『“‘([{￥$'.split(''));
  const SKIP_DOT_CHARS = new Set(
    '，。、；：！？（）《》【】「」『』“”‘’…—· ,.;:!?()[]{}'.split('')
  );

  // 5 组示例：已收录两段《龙族Ⅲ · 黑月之潮》书摘 + 其余不同字数跨度示例
  const SAMPLES = [
    {
      excerpt:
        '~~他伸手在口袋里摸索那枚钥匙。~~\n　　“是，我是耶梦加得，龙王耶梦加得！”\n　　“好像我吃了你的女孩似的……去那里找夏弥吧，我把她的一切都留在那里了。”\n　　那个至死都倔强的声音又回荡在耳边。她否认自己是夏弥，如此便连同一切隐约的感情都否认了，甚至不给楚子航丝毫去验证的机会，做得真漂亮，做得真绝。\n　　楚子航可以用剑一万次地击打任何敌人的腿，却无法改变那个结局，如同《上海堡垒》那个故事一样，==世界上有些悲剧没有解，是个死结。==\n　　面对死结你无能为力，谈何希望？\n　　他希望路明非牛逼起来去打爆车轴，这样他就可以跟他一起去，略微弥补自己那时候没有做到的事。',
      book: '龙族Ⅲ · 黑月之潮',
      author: '江南',
      chapter: '',
      pageNo: '287',
      context: '',
    },
    {
      excerpt:
        '~~存在了。”~~恺撒直视楚子航的眼睛，低声说，==“如果换成我的话，我不会把刀刺进那个女孩的胸口，无论她是不是龙王。”==\n　　有那么一瞬间，恺撒几乎以为楚子航要暴起杀了自己，因为黄金瞳中的光简直凶毒如镰刀，他从未见过这么暴戾的楚子航。但最终那刺眼的光暗淡下去，恺撒又见到了自己从未见过的、虚弱的楚子航。',
      book: '龙族Ⅲ · 黑月之潮',
      author: '江南',
      chapter: '',
      pageNo: '286',
      context: '',
    },
    {
      excerpt:
        '　　~~窗外的雨丝在路灯下斜斜地织成一片银雾。他把那封折了又折的旧信放回衣袋，忽然明白过来——~~\n　　==人们总以为重逢会像潮水一样汹涌，其实真正的久别重逢，安静得只听得见茶水变凉的声音。==\n　　~~站台尽头的列车缓缓滑出，车厢灯火把月台切成一格一格流动的橘黄，像一卷终于舍得放完的旧电影。~~',
      book: '秋夜过客',
      author: '林砚',
      chapter: '第七章 · 站台与旧信',
      pageNo: '127',
      context: '阔别十年的两人偶然在晚点的小站相遇，却谁也没有提当年为什么失联',
    },
    {
      excerpt:
        '　　==世间的万事万物大多如此：喧闹的很快散场，反倒是那些不声不响熬过冬天的，悄悄替春天留了门。==',
      book: '山居杂记',
      author: '沈清和',
      chapter: '冬至篇',
      pageNo: '42',
      context: '',
    },
    {
      excerpt:
        '　　海风从礁石缝里灌进来，带着咸涩的铁锈味。码头的煤油灯在雾气里缩成一粒粒橘红色的星火，随潮水一起一伏，像是随时会被暗涌吞没。甲板上的绳索发出沉闷的吱呀声，水手们沉默地往底舱搬运最后几箱淡水与干粮，没有人抬头去看灯塔的方向。\n　　少年站在船舷边，手心攥着那张已经磨毛了边角的旧海图。海图最东侧的洋面上用淡墨勾勒着模糊的浪纹，旁边写着几行早已被海水晕开的拉丁文注脚。他听说过太多关于这片海域的传说，那些去过又回来的人，总是绝口不提风暴本身，只说在无风的夜里，整片大海会静得让人听见自己的心跳。\n　　老船长没有回头，只是用烟斗轻轻敲了敲罗盘的玻璃罩。\n　　“年轻人，地图上画着怪兽的地方，往往并没有怪兽。”他停顿了片刻，望向那片漆黑得近乎凝固的海平面，==“真正让人不敢起航的，从来不是未知的深海，而是身后亮着灯的港口。”==\n　　汽笛就在这时低沉地拉响了第一声。岸边的屋檐一盏接一盏向后退去，海面被船首劈开两道泛白的碎浪。少年把海图小心地折好，贴胸收进外套内袋，第一次觉得迎面吹来的夜风并不那么冷了。',
      book: '群星与灯塔',
      author: '陈屿',
      chapter: '卷二 · 远航前夜',
      pageNo: '214',
      context: '少年第一次跟随商船出海，在起锚前夜向老船长请教航路的秘密',
    },
  ];

  const STORAGE_KEY_STATE = 'jianye_novel_card_state_v4';
  const STORAGE_KEY_HISTORY = 'jianye_novel_card_history_v2';

  // =========================================================================
  // 2. 应用状态
  // =========================================================================

  let sampleIdx = 0;
  let state = {
    excerpt: SAMPLES[0].excerpt,
    book: SAMPLES[0].book,
    author: SAMPLES[0].author,
    chapter: SAMPLES[0].chapter,
    pageNo: SAMPLES[0].pageNo,
    context: SAMPLES[0].context,
    theme: 'ivory',
    layout: 'book',
    ratio: 'book-fit',
    font: 'song',
    mark: 'marker',
    fontSize: 28,
    lineHeight: 1.9,
    bookFrame: true,
    justify: true,
    fadeGradient: true,
    indent: true,
    quoteMark: false,
    seal: true,
    sealText: '拾句',
  };

  let historyItems = [];
  const grainCache = new Map();
  let renderPending = false;
  let toastTimer = null;

  // =========================================================================
  // 3. DOM 引用
  // =========================================================================

  const els = {
    inputExcerpt: document.getElementById('inputExcerpt'),
    inputBook: document.getElementById('inputBook'),
    inputAuthor: document.getElementById('inputAuthor'),
    inputChapter: document.getElementById('inputChapter'),
    inputPageNo: document.getElementById('inputPageNo'),
    inputContext: document.getElementById('inputContext'),
    charCount: document.getElementById('charCount'),

    btnHighlight: document.getElementById('btnHighlight'),
    btnFade: document.getElementById('btnFade'),
    btnCleanText: document.getElementById('btnCleanText'),
    btnClearText: document.getElementById('btnClearText'),
    btnSample: document.getElementById('btnSample'),
    btnCopyImg: document.getElementById('btnCopyImg'),
    btnDownload: document.getElementById('btnDownload'),
    btnSaveDraft: document.getElementById('btnSaveDraft'),

    themeSelector: document.getElementById('themeSelector'),
    layoutSelector: document.getElementById('layoutSelector'),
    ratioSelector: document.getElementById('ratioSelector'),
    fontSelector: document.getElementById('fontSelector'),
    markSelector: document.getElementById('markSelector'),

    rangeFontSize: document.getElementById('rangeFontSize'),
    fontSizeVal: document.getElementById('fontSizeVal'),
    rangeLineHeight: document.getElementById('rangeLineHeight'),
    lineHeightVal: document.getElementById('lineHeightVal'),

    chkBookFrame: document.getElementById('chkBookFrame'),
    chkJustify: document.getElementById('chkJustify'),
    chkFadeGradient: document.getElementById('chkFadeGradient'),
    chkIndent: document.getElementById('chkIndent'),
    chkQuoteMark: document.getElementById('chkQuoteMark'),
    chkSeal: document.getElementById('chkSeal'),
    sealTextRow: document.getElementById('sealTextRow'),
    inputSealText: document.getElementById('inputSealText'),

    historyList: document.getElementById('historyList'),
    previewCanvas: document.getElementById('previewCanvas'),
    exportDimensions: document.getElementById('exportDimensions'),
    fitStatusHint: document.getElementById('fitStatusHint'),
    toast: document.getElementById('toast'),
  };

  // =========================================================================
  // 4. 基础工具函数
  // =========================================================================

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove('show');
    }, 2400);
  }

  function formatBookTitle(raw) {
    const trimmed = (raw || '').trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('《') && trimmed.endsWith('》')) return trimmed;
    return `《${trimmed}》`;
  }

  function countPlainChars(text) {
    return (text || '').replace(/==|~~/g, '').replace(/\s/g, '').length;
  }

  function saveStateToLocal() {
    try {
      localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(state));
    } catch (_) {
      // ignore
    }
  }

  function loadStateFromLocal() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_STATE);
      if (saved) {
        const parsed = JSON.parse(saved);
        state = { ...state, ...parsed };
      }
      const savedHistory = localStorage.getItem(STORAGE_KEY_HISTORY);
      if (savedHistory) {
        historyItems = JSON.parse(savedHistory) || [];
      } else {
        // 首次载入时预置已识别的两段《龙族》书摘，方便在左侧书摘记录里一键切换
        const today = new Date().toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' });
        historyItems = [
          {
            id: 1,
            excerpt: SAMPLES[0].excerpt,
            book: SAMPLES[0].book,
            author: SAMPLES[0].author,
            chapter: SAMPLES[0].chapter,
            pageNo: SAMPLES[0].pageNo,
            context: SAMPLES[0].context,
            theme: 'ivory',
            layout: 'book',
            savedAt: today,
          },
          {
            id: 2,
            excerpt: SAMPLES[1].excerpt,
            book: SAMPLES[1].book,
            author: SAMPLES[1].author,
            chapter: SAMPLES[1].chapter,
            pageNo: SAMPLES[1].pageNo,
            context: SAMPLES[1].context,
            theme: 'ivory',
            layout: 'book',
            savedAt: today,
          },
        ];
        saveHistoryToLocal();
      }
    } catch (_) {
      // ignore
    }
  }

  function saveHistoryToLocal() {
    try {
      localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(historyItems));
    } catch (_) {
      // ignore
    }
  }

  // =========================================================================
  // 5. 程序化纸张纹理生成器（纯本地 Canvas 2D，零跨域风险）
  // =========================================================================

  function getPaperGrainPattern(ctx, mode) {
    if (grainCache.has(mode)) {
      return ctx.createPattern(grainCache.get(mode), 'repeat');
    }

    const size = 240;
    const tile = document.createElement('canvas');
    tile.width = size;
    tile.height = size;
    const tctx = tile.getContext('2d');
    const imgData = tctx.createImageData(size, size);
    const data = imgData.data;

    let seed = mode === 'dark' ? 9187 : mode === 'vintage' ? 4219 : 1337;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    for (let i = 0; i < data.length; i += 4) {
      const n = rand();
      if (mode === 'dark') {
        const v = n > 0.5 ? 255 : 0;
        data[i] = v;
        data[i + 1] = v;
        data[i + 2] = v;
        data[i + 3] = Math.floor(rand() * 9);
      } else if (mode === 'vintage') {
        const isDarkSpeck = n < 0.35;
        data[i] = isDarkSpeck ? 110 : 255;
        data[i + 1] = isDarkSpeck ? 82 : 248;
        data[i + 2] = isDarkSpeck ? 50 : 230;
        data[i + 3] = isDarkSpeck ? Math.floor(rand() * 14) : Math.floor(rand() * 10);
      } else {
        const isWarmDot = n < 0.5;
        data[i] = isWarmDot ? 130 : 255;
        data[i + 1] = isWarmDot ? 115 : 252;
        data[i + 2] = isWarmDot ? 95 : 245;
        data[i + 3] = Math.floor(rand() * 10);
      }
    }
    tctx.putImageData(imgData, 0, 0);

    // 植物纤维丝（模拟轻型道林书纸）
    const fiberCount = mode === 'vintage' ? 42 : 26;
    tctx.lineCap = 'round';
    for (let f = 0; f < fiberCount; f++) {
      const x = rand() * size;
      const y = rand() * size;
      const len = 4 + rand() * 14;
      const angle = rand() * Math.PI * 2;
      tctx.beginPath();
      tctx.moveTo(x, y);
      tctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
      tctx.lineWidth = 0.5 + rand() * 0.6;
      if (mode === 'dark') {
        tctx.strokeStyle = `rgba(255, 240, 220, ${(0.015 + rand() * 0.025).toFixed(3)})`;
      } else if (mode === 'vintage') {
        tctx.strokeStyle = `rgba(120, 88, 52, ${(0.03 + rand() * 0.045).toFixed(3)})`;
      } else {
        tctx.strokeStyle = `rgba(110, 96, 78, ${(0.02 + rand() * 0.03).toFixed(3)})`;
      }
      tctx.stroke();
    }

    grainCache.set(mode, tile);
    return ctx.createPattern(tile, 'repeat');
  }

  // =========================================================================
  // 6. 中文富文本解析、手动 Tab 缩进识别与避头尾自动换行引擎
  // =========================================================================

  /**
   * 忠实解析每一段行首缩进（\u3000 计 1 格，\t 计 2 格，2 个半角空格计 1 格）
   */
  function extractParagraphBlocks(rawText) {
    const normalized = (rawText || '').replace(/\r\n/g, '\n');
    if (!normalized.trim()) {
      return [
        {
          type: 'para',
          hasManualIndent: false,
          indentUnits: 0,
          text: '在左侧输入或粘贴你喜欢的小说段落，这里将实时呈现如实体书一页般的排版效果。',
        },
      ];
    }

    const rawLines = normalized.split('\n');
    // 去掉首尾纯空行
    let startIdx = 0;
    let endIdx = rawLines.length - 1;
    while (startIdx <= endIdx && !rawLines[startIdx].trim()) startIdx++;
    while (endIdx >= startIdx && !rawLines[endIdx].trim()) endIdx--;

    const blocks = [];
    let lastWasSpacer = false;

    for (let i = startIdx; i <= endIdx; i++) {
      const line = rawLines[i];
      if (!line.trim()) {
        // 保留用户有意敲出的空行（场景切换停顿），连续多个空行合并为 1 个
        if (!lastWasSpacer && blocks.length > 0) {
          blocks.push({ type: 'spacer' });
          lastWasSpacer = true;
        }
        continue;
      }

      lastWasSpacer = false;
      let idx = 0;
      let units = 0;
      while (idx < line.length) {
        const ch = line[idx];
        if (ch === '\u3000') {
          units += 1;
          idx++;
        } else if (ch === '\t') {
          units += 2;
          idx++;
        } else if (ch === ' ') {
          units += 0.5;
          idx++;
        } else {
          break;
        }
      }

      const trimmedBody = line.slice(idx).trimEnd();
      blocks.push({
        type: 'para',
        hasManualIndent: idx > 0,
        // 未手动缩进且直接以 ~~ 开头时，视为承接上一页的残句续接，默认顶格排布
        startsWithFade: idx === 0 && trimmedBody.startsWith('~~'),
        indentUnits: Math.min(units, 8), // 最多保留 8 格缩进防溢出
        text: trimmedBody,
      });
    }

    return blocks;
  }

  /**
   * 将单段文本解析为带样式标记的字符数组：
   * - ==文字== -> highlight: true（重点金句高亮）
   * - ~~文字~~ -> fade: true（上下文残文淡化）
   */
  function parseRichTokens(paragraph) {
    const tokens = [];
    const parts = paragraph.split(/(==[^=\n]+?==|~~[^~\n]+?~~)/g);
    for (const part of parts) {
      if (!part) continue;
      const isHighlight = part.startsWith('==') && part.endsWith('==') && part.length > 4;
      const isFade = part.startsWith('~~') && part.endsWith('~~') && part.length > 4;
      const inner = isHighlight || isFade ? part.slice(2, -2) : part;
      for (const ch of Array.from(inner)) {
        if (ch === '\t') {
          tokens.push({ char: '\u3000', highlight: isHighlight, fade: isFade });
          tokens.push({ char: '\u3000', highlight: isHighlight, fade: isFade });
        } else {
          tokens.push({ char: ch, highlight: isHighlight, fade: isFade });
        }
      }
    }
    return tokens;
  }

  /**
   * 按版心宽度对单段文字做中文排版换行（支持手动/自动首行缩进、英文单词不断裂、避头尾标点）
   */
  function layoutParagraphLines(ctx, tokens, maxWidth, firstLineIndent, letterSpacing) {
    if (!tokens.length) return [];

    const units = [];
    let i = 0;
    while (i < tokens.length) {
      const t = tokens[i];
      if (/[A-Za-z0-9]/.test(t.char)) {
        const group = [t];
        let j = i + 1;
        while (
          j < tokens.length &&
          /[A-Za-z0-9'’-]/.test(tokens[j].char) &&
          tokens[j].highlight === t.highlight &&
          tokens[j].fade === t.fade
        ) {
          group.push(tokens[j]);
          j++;
        }
        units.push(group);
        i = j;
      } else {
        units.push([t]);
        i++;
      }
    }

    const measureChar = (ch) => ctx.measureText(ch).width;
    const measureTokenAdvance = (tok) => measureChar(tok.char) + letterSpacing;
    const measureUnit = (unit) => unit.reduce((sum, tok) => sum + measureTokenAdvance(tok), 0);

    const lines = [];
    let currentLine = [];
    let currentWidth = firstLineIndent;
    let isFirstLine = true;

    const pushLine = (isLast) => {
      // 去掉行末多余半角空格以保证两端对齐精准
      while (
        currentLine.length > 0 &&
        currentLine[currentLine.length - 1].char === ' '
      ) {
        currentLine.pop();
      }
      lines.push({
        tokens: currentLine,
        indent: isFirstLine ? firstLineIndent : 0,
        isLastLine: isLast,
      });
      currentLine = [];
      currentWidth = 0;
      isFirstLine = false;
    };

    for (let uIdx = 0; uIdx < units.length; uIdx++) {
      const unit = units[uIdx];
      const uWidth = measureUnit(unit);
      const firstChar = unit[0].char;

      // 超长英文词降级按字符折行
      if (unit.length > 1 && uWidth > maxWidth) {
        for (const tok of unit) {
          const cw = measureTokenAdvance(tok);
          if (currentLine.length > 0 && currentWidth + cw > maxWidth) {
            pushLine(false);
          }
          currentLine.push(tok);
          currentWidth += cw;
        }
        continue;
      }

      if (currentLine.length > 0 && currentWidth + uWidth > maxWidth) {
        // 避头标点（含连续组合标点，如 。” ！” ？” ）。 等）：绝不拆开也不放行首
        if (unit.length === 1 && NO_LINE_START.has(firstChar)) {
          // 向后合并所有紧邻的行首禁则标点（最多合并 3 个，如 ……”）
          const punctRun = [unit[0]];
          let punctWidth = uWidth;
          let peek = uIdx + 1;
          while (
            peek < units.length &&
            punctRun.length < 3 &&
            units[peek].length === 1 &&
            NO_LINE_START.has(units[peek][0].char)
          ) {
            punctRun.push(units[peek][0]);
            punctWidth += measureUnit(units[peek]);
            peek++;
          }

          const maxOverhang = measureChar('，') * 1.18;
          if (currentWidth + punctWidth <= maxWidth + maxOverhang) {
            // 轻微超宽可挤入当前行尾（绘制两端对齐时自动微压吸收）
            for (const pt of punctRun) currentLine.push(pt);
            uIdx = peek - 1;
            pushLine(false);
            continue;
          } else if (currentLine.length > 1) {
            // 推尾拉字：把当前行尾最后一个普通字拉到下行，与组合标点同行（如 “口。”）
            const pulled = [currentLine.pop()];
            while (
              currentLine.length > 1 &&
              NO_LINE_END.has(currentLine[currentLine.length - 1].char)
            ) {
              pulled.unshift(currentLine.pop());
            }
            pushLine(false);
            for (const tk of pulled) {
              currentLine.push(tk);
              currentWidth += measureTokenAdvance(tk);
            }
            for (const pt of punctRun) {
              currentLine.push(pt);
              currentWidth += measureTokenAdvance(pt);
            }
            uIdx = peek - 1;
            continue;
          }
        }

        // 避尾标点：左引号/左括号顺延至下行行首
        const lastTok = currentLine[currentLine.length - 1];
        if (currentLine.length > 1 && lastTok && NO_LINE_END.has(lastTok.char)) {
          const moved = currentLine.pop();
          pushLine(false);
          currentLine.push(moved);
          currentWidth += measureTokenAdvance(moved);
        } else {
          pushLine(false);
        }
      }

      if (currentLine.length === 0 && unit.length === 1 && firstChar === ' ') {
        continue;
      }

      for (const tok of unit) {
        currentLine.push(tok);
      }
      currentWidth += uWidth;
    }

    if (currentLine.length > 0) {
      pushLine(true);
    }

    return lines;
  }

  function wrapPlainText(ctx, text, maxWidth, letterSpacing = 0) {
    const clean = (text || '').trim();
    if (!clean) return [];
    const tokens = Array.from(clean).map((ch) => ({ char: ch, highlight: false, fade: false }));
    return layoutParagraphLines(ctx, tokens, maxWidth, 0, letterSpacing).map((line) =>
      line.tokens.map((t) => t.char).join('')
    );
  }

  // =========================================================================
  // 7. 单页智能排版计算器（保证无论字数多寡，都像一页真正的实体书）
  // =========================================================================

  /**
   * 给定具体字号、行距、留白比例与页内可用宽度，计算完整正文+语境+出处的排版结果
   */
  function computePageContentLayout(ctx, params) {
    const {
      pageW,
      bodyFont,
      layoutMode,
      fontSize,
      lineHeight,
      padScale,
      metaScale,
      blocks,
      contextClean,
      hasAttribution,
      showSeal,
      quoteMark,
      autoIndent,
    } = params;

    const isBook = layoutMode === 'book';
    const isFolio = layoutMode === 'folio';

    // 页内左右留白：实体书左侧装订侧（订口）略宽于右侧翻口
    const baseLeft = isBook ? 78 : isFolio ? 74 : 68;
    const baseRight = isBook ? 58 : isFolio ? 74 : 68;
    const padLeft = Math.round(baseLeft * padScale);
    const padRight = Math.round(baseRight * padScale);
    const contentWidth = Math.max(240, pageW - padLeft - padRight);

    const lineHeightPx = fontSize * lineHeight;
    const paraGap = fontSize * (0.48 + (lineHeight - 1.5) * 0.28);
    const spacerGap = fontSize * 0.85;
    const letterSpacing = fontSize * 0.04;

    // 1) 语境小注测量
    const contextFontSize = Math.max(12.5, Math.round(16.5 * metaScale * 10) / 10);
    const contextLineH = contextFontSize * 1.62;
    ctx.font = `400 ${contextFontSize}px ${bodyFont}`;
    const contextLines = contextClean
      ? wrapPlainText(ctx, contextClean, contentWidth - 32, 0.4)
      : [];
    const contextPadV = Math.round(11 * metaScale);
    const contextBoxHeight =
      contextLines.length > 0 ? contextLines.length * contextLineH + contextPadV * 2 : 0;
    const contextGapAfter = contextLines.length > 0 ? Math.round(24 * metaScale) : 0;

    // 2) 可选装饰引号
    const quoteSize = Math.round(54 * metaScale);
    const quoteBlockHeight = quoteMark ? Math.round(38 * metaScale) : 0;

    // 3) 正文段落排版
    ctx.font = `400 ${fontSize}px ${bodyFont}`;
    const emWidth = ctx.measureText('汉').width + letterSpacing;

    const laidOutBlocks = blocks.map((blk) => {
      if (blk.type === 'spacer') {
        return { type: 'spacer' };
      }
      const indentUnits = blk.hasManualIndent
        ? blk.indentUnits
        : blk.startsWithFade
        ? 0
        : autoIndent
        ? 2
        : 0;
      const indentPx = indentUnits * emWidth;
      const tokens = parseRichTokens(blk.text);
      const lines = layoutParagraphLines(ctx, tokens, contentWidth, indentPx, letterSpacing);
      return { type: 'para', lines };
    });

    let bodyHeight = 0;
    for (let i = 0; i < laidOutBlocks.length; i++) {
      const blk = laidOutBlocks[i];
      if (blk.type === 'spacer') {
        bodyHeight += spacerGap;
      } else {
        bodyHeight += blk.lines.length * lineHeightPx;
        const next = laidOutBlocks[i + 1];
        if (next && next.type === 'para') {
          bodyHeight += paraGap;
        }
      }
    }

    // 4) 底部出处与闲章区（紧随正文下方，不与书页最底端页码冲突）
    const hasColophon = hasAttribution || showSeal;
    const colophonGapTop = hasColophon ? Math.round(26 * metaScale) : 0;
    const colophonHeight = hasColophon ? Math.round(62 * metaScale) : 0;

    const totalHeight =
      contextBoxHeight +
      contextGapAfter +
      quoteBlockHeight +
      bodyHeight +
      colophonGapTop +
      colophonHeight;

    return {
      padLeft,
      padRight,
      contentWidth,
      fontSize,
      lineHeight,
      lineHeightPx,
      paraGap,
      spacerGap,
      letterSpacing,
      metaScale,
      contextFontSize,
      contextLineH,
      contextPadV,
      contextLines,
      contextBoxHeight,
      contextGapAfter,
      quoteSize,
      quoteBlockHeight,
      laidOutBlocks,
      bodyHeight,
      hasColophon,
      colophonGapTop,
      colophonHeight,
      totalHeight,
    };
  }

  /**
   * 针对单页模式（book-fit / 3:4）进行智能适配，把任意字数舒展或优雅收束在一页版心内
   */
  function solveSinglePageLayout(ctx, baseParams, availH) {
    const baseFs = baseParams.fontSize;
    const baseLh = baseParams.lineHeight;

    // 先以用户的基准字号与行距测量
    const initial = computePageContentLayout(ctx, {
      ...baseParams,
      padScale: 1,
      metaScale: 1,
    });

    if (initial.totalHeight <= availH) {
      return {
        layout: initial,
        autoFitted: false,
        overflowed: false,
      };
    }

    // 超出单页高度：分 48 档平滑收敛（优先微调字号，辅以行距和边距微收，始终保持书卷比例美感）
    const minFs = Math.min(baseFs, 13.5);
    const minLh = Math.min(baseLh, 1.48);
    const steps = 48;
    let bestLayout = initial;

    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      const fs = Math.round((baseFs - (baseFs - minFs) * t) * 2) / 2;
      const lh = Math.round((baseLh - (baseLh - minLh) * Math.pow(t, 0.9)) * 100) / 100;
      const padScale = 1 - 0.24 * Math.pow(t, 0.85);
      const metaScale = 1 - 0.22 * t;

      const attempt = computePageContentLayout(ctx, {
        ...baseParams,
        fontSize: fs,
        lineHeight: lh,
        padScale,
        metaScale,
      });

      bestLayout = attempt;
      if (attempt.totalHeight <= availH) {
        return {
          layout: attempt,
          autoFitted: true,
          overflowed: false,
        };
      }
    }

    // 极端长文（如超过 1800 字）：在保证 13.5px 可读底线的前提下允许页面向下延展，绝不截断丢字
    return {
      layout: bestLayout,
      autoFitted: true,
      overflowed: true,
    };
  }

  // =========================================================================
  // 8. 主渲染引擎：实体书页外框 + 纸纹 + 书眉页码 + 两端对齐正文
  // =========================================================================

  function renderCard() {
    const canvas = els.previewCanvas;
    const ctx = canvas.getContext('2d');
    const theme = THEMES[state.theme] || THEMES.ivory;
    const bodyFont = FONT_FAMILIES[state.font] || FONT_FAMILIES.song;

    if (canvas.width < 10) {
      canvas.width = 100;
      canvas.height = 100;
    }

    const W = LOGICAL_WIDTH;
    const useFrame = Boolean(state.bookFrame);
    const frameX = useFrame ? 36 : 0;
    const frameTop = useFrame ? 34 : 0;
    const frameRightExtra = useFrame ? 42 : 0; // 右侧留 6px 给书页叠边与阴影
    const frameBottomExtra = useFrame ? 42 : 0;
    const pageW = W - frameX - frameRightExtra;

    const bookFormatted = formatBookTitle(state.book);
    const authorClean = (state.author || '').trim();
    const chapterClean = (state.chapter || '').trim();
    const pageNoClean = (state.pageNo || '').trim();
    const contextClean = (state.context || '').trim();

    const blocks = extractParagraphBlocks(state.excerpt);
    const hasAttribution = Boolean(bookFormatted || authorClean);
    const showSeal = Boolean(state.seal && (state.sealText || '').trim());

    const isFolio = state.layout === 'folio';
    // 天头书眉区与地脚页码区高度（固定在书页顶部与底部，确立“实体书一页”的骨架）
    const headerZoneH = isFolio ? 92 : 84;
    const footerZoneH = pageNoClean ? (isFolio ? 76 : 68) : isFolio ? 54 : 46;

    const baseParams = {
      pageW,
      bodyFont,
      layoutMode: state.layout,
      fontSize: Number(state.fontSize) || 28,
      lineHeight: Number(state.lineHeight) || 1.9,
      blocks,
      contextClean,
      hasAttribution,
      showSeal,
      quoteMark: Boolean(state.quoteMark),
      autoIndent: Boolean(state.indent),
    };

    let pageH;
    let layout;
    let autoFitted = false;
    let overflowed = false;

    if (state.ratio === 'book-fit' || state.ratio === '3:4') {
      // 固定实体书页比例：大 32 开 (1 : 1.46) 或 3:4 书页 (1 : 1.333)
      const targetCanvasH =
        state.ratio === 'book-fit' ? 1144 : Math.round((W * 4) / 3);
      const basePageH = targetCanvasH - frameTop - frameBottomExtra;
      const availH = basePageH - headerZoneH - footerZoneH;

      const solved = solveSinglePageLayout(ctx, baseParams, availH);
      layout = solved.layout;
      autoFitted = solved.autoFitted;
      overflowed = solved.overflowed;

      if (overflowed) {
        pageH = Math.ceil(headerZoneH + layout.totalHeight + footerZoneH + 16);
      } else {
        pageH = basePageH;
      }
    } else {
      // 长图延展模式：但依然维持至少一整页书的最小高度（避免短句显得扁平像便签条）
      layout = computePageContentLayout(ctx, {
        ...baseParams,
        padScale: 1,
        metaScale: 1,
      });
      const minPageH = useFrame ? 960 : 1020;
      pageH = Math.max(minPageH, Math.ceil(headerZoneH + layout.totalHeight + footerZoneH + 36));
    }

    const H = Math.ceil(frameTop + pageH + frameBottomExtra);
    const pageX = frameX;
    const pageY = frameTop;

    // --- 调整 2x 超清物理分辨率 ---
    canvas.width = W * EXPORT_SCALE;
    canvas.height = H * EXPORT_SCALE;

    ctx.save();
    ctx.scale(EXPORT_SCALE, EXPORT_SCALE);
    ctx.textBaseline = 'alphabetic';

    // 1) 桌面底景与实体书页叠边立体轮廓
    if (useFrame) {
      drawDeskAndBookStack(ctx, W, H, pageX, pageY, pageW, pageH, theme);
    }

    // 2) 裁剪到书页内部，绘制纸张肌理、光影晕染与装帧骨架
    ctx.save();
    roundRect(ctx, pageX, pageY, pageW, pageH, useFrame ? 2 : 0);
    ctx.clip();

    // 纸张底色
    ctx.fillStyle = theme.bg;
    ctx.fillRect(pageX, pageY, pageW, pageH);

    // 纸页边缘温润晕影
    const vignette = ctx.createRadialGradient(
      pageX + pageW * 0.52,
      pageY + pageH * 0.46,
      Math.min(pageW, pageH) * 0.24,
      pageX + pageW * 0.5,
      pageY + pageH * 0.5,
      Math.max(pageW, pageH) * 0.82
    );
    vignette.addColorStop(0, 'rgba(255,255,255,0)');
    vignette.addColorStop(1, theme.bgEdge);
    ctx.globalAlpha = 0.72;
    ctx.fillStyle = vignette;
    ctx.fillRect(pageX, pageY, pageW, pageH);
    ctx.globalAlpha = 1;

    // 纸纤维颗粒纹理
    const grain = getPaperGrainPattern(ctx, theme.grainMode);
    if (grain) {
      ctx.fillStyle = grain;
      ctx.fillRect(pageX, pageY, pageW, pageH);
    }

    // 装帧版式装饰（书脊折痕、双线框、天头书眉、地脚页码）
    drawBookPageArchitecture(ctx, {
      pageX,
      pageY,
      pageW,
      pageH,
      padLeft: layout.padLeft,
      padRight: layout.padRight,
      theme,
      layoutMode: state.layout,
      bookFormatted,
      chapterClean,
      pageNoClean,
      bodyFont,
    });

    // 3) 计算正文垂直落位：文字少时位于黄金视觉中心偏上，文字饱满时自然贴近天头基线
    const availH = pageH - headerZoneH - footerZoneH;
    const slackH = Math.max(0, availH - layout.totalHeight);
    const fillRatio = availH > 0 ? layout.totalHeight / availH : 1;
    // 越空越趋近黄金分割上偏心 (0.36)，越满越贴近常规书页起行位 (0.14)
    const verticalBias = fillRatio < 0.35 ? 0.36 : fillRatio < 0.7 ? 0.28 : 0.14;
    let cursorY = pageY + headerZoneH + Math.round(slackH * verticalBias);

    const contentX = pageX + layout.padLeft;

    // 4) 可选：一句话语境小注
    if (layout.contextLines.length > 0) {
      const boxTop = cursorY;
      const boxH = layout.contextBoxHeight;

      ctx.fillStyle = theme.contextBg;
      roundRect(ctx, contentX, boxTop, layout.contentWidth, boxH, 4);
      ctx.fill();

      ctx.fillStyle = theme.accent;
      ctx.globalAlpha = 0.72;
      roundRect(ctx, contentX, boxTop + 4, 3, boxH - 8, 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.font = `400 ${layout.contextFontSize}px ${bodyFont}`;
      ctx.fillStyle = theme.subInk;
      let cy = boxTop + layout.contextPadV + layout.contextFontSize * 0.92;
      for (const line of layout.contextLines) {
        drawSpacedText(ctx, line, contentX + 16, cy, 0.4);
        cy += layout.contextLineH;
      }

      cursorY += boxH + layout.contextGapAfter;
    }

    // 5) 可选：顶部装饰开引号
    if (state.quoteMark) {
      ctx.save();
      ctx.font = `700 ${layout.quoteSize}px Georgia, "Times New Roman", serif`;
      ctx.fillStyle = theme.accent;
      ctx.globalAlpha = 0.32;
      ctx.fillText('“', contentX - 5, cursorY + Math.round(layout.quoteSize * 0.66));
      ctx.restore();
      cursorY += layout.quoteBlockHeight;
    }

    // 6) 正文段落逐行绘制（含印刷级两端对齐 + 重点句高亮 + 上下残文首尾渐隐）
    ctx.font = `400 ${layout.fontSize}px ${bodyFont}`;
    const baselineOffset = Math.round(layout.fontSize * 0.88);

    // 预扫描全页正文行，确定核心正文起止行号，用于首尾残文自然渐现/渐隐
    let totalBodyLines = 0;
    let firstNormalLineIdx = -1;
    let lastNormalLineIdx = -1;
    for (const blk of layout.laidOutBlocks) {
      if (blk.type !== 'para') continue;
      for (const line of blk.lines) {
        if (line.tokens.some((t) => !t.fade)) {
          if (firstNormalLineIdx === -1) firstNormalLineIdx = totalBodyLines;
          lastNormalLineIdx = totalBodyLines;
        }
        totalBodyLines++;
      }
    }

    let lineGlobalIdx = 0;
    for (let bIdx = 0; bIdx < layout.laidOutBlocks.length; bIdx++) {
      const blk = layout.laidOutBlocks[bIdx];
      if (blk.type === 'spacer') {
        cursorY += layout.spacerGap;
        continue;
      }

      for (const line of blk.lines) {
        const lineBaselineY = cursorY + baselineOffset;
        drawRichLine(ctx, {
          tokens: line.tokens,
          startX: contentX + line.indent,
          maxLineWidth: layout.contentWidth - line.indent,
          baselineY: lineBaselineY,
          fontSize: layout.fontSize,
          letterSpacing: layout.letterSpacing,
          theme,
          markStyle: state.mark,
          justify: Boolean(state.justify) && !line.isLastLine,
          fadeGradient: Boolean(state.fadeGradient),
          lineGlobalIdx,
          totalBodyLines,
          firstNormalLineIdx,
          lastNormalLineIdx,
        });
        cursorY += layout.lineHeightPx;
        lineGlobalIdx++;
      }

      const nextBlk = layout.laidOutBlocks[bIdx + 1];
      if (nextBlk && nextBlk.type === 'para') {
        cursorY += layout.paraGap;
      }
    }

    // 7) 正文末出处落款与朱砂闲章
    if (layout.hasColophon) {
      cursorY += layout.colophonGapTop;

      // 细短分隔线（右偏克制短线，更有书卷落款感）
      const rightEdge = contentX + layout.contentWidth;
      ctx.save();
      ctx.strokeStyle = theme.borderSoft;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(contentX, cursorY);
      ctx.lineTo(rightEdge, cursorY);
      ctx.stroke();
      ctx.restore();

      const colophonCenterY = cursorY + Math.round(34 * layout.metaScale);
      const sealSize = Math.round(34 * layout.metaScale);

      if (showSeal) {
        drawSealStamp(
          ctx,
          rightEdge - sealSize,
          colophonCenterY - sealSize / 2,
          sealSize,
          (state.sealText || '拾句').trim(),
          theme,
          bodyFont
        );
      }

      if (hasAttribution) {
        const textRightX = showSeal ? rightEdge - sealSize - 14 : rightEdge;
        const titleFs = Math.max(15, Math.round(20 * layout.metaScale));
        const authorFs = Math.max(12.5, Math.round(15 * layout.metaScale));

        ctx.save();
        ctx.textAlign = 'right';
        if (bookFormatted && authorClean) {
          ctx.font = `500 ${titleFs}px ${bodyFont}`;
          ctx.fillStyle = theme.ink;
          ctx.fillText(`—— ${bookFormatted}`, textRightX, colophonCenterY - 3);

          ctx.font = `400 ${authorFs}px ${bodyFont}`;
          ctx.fillStyle = theme.subInk;
          ctx.fillText(authorClean, textRightX, colophonCenterY + Math.round(18 * layout.metaScale));
        } else {
          const singleAttr = bookFormatted ? `—— ${bookFormatted}` : `—— ${authorClean}`;
          ctx.font = `500 ${titleFs}px ${bodyFont}`;
          ctx.fillStyle = theme.ink;
          ctx.fillText(singleAttr, textRightX, colophonCenterY + 6);
        }
        ctx.restore();
      }
    }

    // 结束书页裁剪
    ctx.restore();

    // 若开启实体书页外框，在书页最外圈描一条极细纸张切口亮暗边，增强纸张质感
    if (useFrame) {
      ctx.save();
      ctx.strokeStyle = theme.sheetLine;
      ctx.lineWidth = 1;
      roundRect(ctx, pageX + 0.5, pageY + 0.5, pageW - 1, pageH - 1, 2);
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();

    // --- 更新预览栏状态反馈 ---
    const physW = W * EXPORT_SCALE;
    const physH = H * EXPORT_SCALE;
    els.exportDimensions.textContent = `导出尺寸：${physW} × ${physH} px（2x 超清）`;

    if (overflowed) {
      els.fitStatusHint.textContent = `当前字数已超单页承载上限，已自动延伸高度防裁切（当前字号 ${layout.fontSize}px）`;
    } else if (autoFitted) {
      els.fitStatusHint.textContent = `单页智排生效：字号自动调至 ${layout.fontSize}px、行距 ${layout.lineHeight.toFixed(
        2
      )}，稳稳装入一页书`;
    } else {
      els.fitStatusHint.textContent =
        '提示：右键图片可直接「复制图像」，或按 Ctrl+S 一键保存高清 PNG';
    }
  }

  /**
   * 绘制书桌柔和底景与实体书多层纸页切口叠边
   */
  function drawDeskAndBookStack(ctx, W, H, pageX, pageY, pageW, pageH, theme) {
    // 1) 柔和桌面渐变底景
    const deskGrad = ctx.createLinearGradient(0, 0, W * 0.25, H);
    deskGrad.addColorStop(0, theme.deskTop);
    deskGrad.addColorStop(1, theme.deskBottom);
    ctx.fillStyle = deskGrad;
    ctx.fillRect(0, 0, W, H);

    // 2) 书本底层柔和投射阴影
    ctx.save();
    ctx.shadowColor = theme.dropShadow;
    ctx.shadowBlur = 28;
    ctx.shadowOffsetX = 6;
    ctx.shadowOffsetY = 12;
    ctx.fillStyle = theme.sheetEdge3;
    roundRect(ctx, pageX + 5, pageY + 5, pageW + 2, pageH + 2, 2);
    ctx.fill();
    ctx.restore();

    // 3) 3 层真实纸页厚度切口叠边（右下错位各 2px，呈现翻开纸书的厚度感）
    const stackLayers = [
      { dx: 6, dy: 6, fill: theme.sheetEdge3 },
      { dx: 4, dy: 4, fill: theme.sheetEdge2 },
      { dx: 2, dy: 2, fill: theme.sheetEdge1 },
    ];
    for (const layer of stackLayers) {
      ctx.save();
      ctx.fillStyle = layer.fill;
      ctx.strokeStyle = theme.sheetLine;
      ctx.lineWidth = 0.8;
      roundRect(ctx, pageX + layer.dx, pageY + layer.dy, pageW, pageH, 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  /**
   * 绘制书页内部装帧结构：左侧书脊折痕光影、天头页眉、地脚页码、线框饰纹
   */
  function drawBookPageArchitecture(ctx, opts) {
    const {
      pageX,
      pageY,
      pageW,
      pageH,
      padLeft,
      padRight,
      theme,
      layoutMode,
      bookFormatted,
      chapterClean,
      pageNoClean,
      bodyFont,
    } = opts;

    const isBook = layoutMode === 'book';
    const isFolio = layoutMode === 'folio';

    // 1) 左侧书脊折痕与纸页自然拱起高光
    if (isBook) {
      ctx.save();
      const spineGrad = ctx.createLinearGradient(pageX, 0, pageX + 68, 0);
      spineGrad.addColorStop(0, theme.spineDark);
      spineGrad.addColorStop(0.24, theme.spineMid);
      spineGrad.addColorStop(0.56, theme.spineLight);
      spineGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = spineGrad;
      ctx.fillRect(pageX, pageY, 68, pageH);

      // 装订压痕微细线
      ctx.strokeStyle = theme.borderSoft;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(pageX + 20, pageY);
      ctx.lineTo(pageX + 20, pageY + pageH);
      ctx.stroke();
      ctx.restore();
    } else if (isFolio) {
      // 古典双层书页线框
      const m1 = 22;
      const m2 = 29;
      ctx.save();
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 1.1;
      ctx.strokeRect(pageX + m1, pageY + m1, pageW - m1 * 2, pageH - m1 * 2);

      ctx.strokeStyle = theme.borderSoft;
      ctx.lineWidth = 0.9;
      ctx.strokeRect(pageX + m2, pageY + m2, pageW - m2 * 2, pageH - m2 * 2);

      // 四角微饰纹
      const cornerLen = 11;
      ctx.strokeStyle = theme.accent;
      ctx.globalAlpha = 0.52;
      ctx.lineWidth = 1.4;
      const corners = [
        [pageX + m1, pageY + m1, 1, 1],
        [pageX + pageW - m1, pageY + m1, -1, 1],
        [pageX + m1, pageY + pageH - m1, 1, -1],
        [pageX + pageW - m1, pageY + pageH - m1, -1, -1],
      ];
      for (const [cx, cy, dx, dy] of corners) {
        ctx.beginPath();
        ctx.moveTo(cx, cy + dy * cornerLen);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx + dx * cornerLen, cy);
        ctx.stroke();
      }
      ctx.restore();
    } else {
      // 素雅单页：极克制的内框微线
      ctx.save();
      ctx.strokeStyle = theme.borderSoft;
      ctx.lineWidth = 0.9;
      ctx.strokeRect(pageX + 18, pageY + 18, pageW - 36, pageH - 36);
      ctx.restore();
    }

    // 2) 天头书眉（像实体书每一页顶部都会印着书名与章节名）
    const leftX = pageX + padLeft;
    const rightX = pageX + pageW - padRight;
    const centerX = (leftX + rightX) / 2;
    const headerTextY = pageY + (isFolio ? 58 : 48);
    const headerLineY = headerTextY + 13;

    ctx.save();
    ctx.font = `400 13.5px ${bodyFont}`;
    ctx.fillStyle = theme.muted;

    if (bookFormatted && chapterClean) {
      // 左右分排：左书名、右章节
      ctx.textAlign = 'left';
      ctx.fillText(bookFormatted, leftX, headerTextY);
      ctx.textAlign = 'right';
      ctx.fillText(chapterClean, rightX, headerTextY);
    } else if (chapterClean || bookFormatted) {
      // 单项居中显示
      ctx.textAlign = 'center';
      ctx.fillText(chapterClean || bookFormatted, centerX, headerTextY);
    }

    // 书眉底部极细横线（只要填了书名/章节，或在实体书页版式下都保留优雅书眉线）
    if (bookFormatted || chapterClean || isBook) {
      ctx.strokeStyle = theme.borderSoft;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(leftX, headerLineY);
      ctx.lineTo(rightX, headerLineY);
      ctx.stroke();
    }
    ctx.restore();

    // 3) 地脚实体书页码（居中优雅落位）
    if (pageNoClean) {
      const pageNoY = pageY + pageH - (isFolio ? 42 : 34);
      ctx.save();
      ctx.font = `400 13px Georgia, ${bodyFont}`;
      ctx.fillStyle = theme.muted;
      ctx.textAlign = 'center';
      const label = `·  ${pageNoClean}  ·`;
      ctx.fillText(label, centerX, pageNoY);
      ctx.restore();
    }
  }

  /**
   * 绘制单行富文本：支持中文印刷级两端对齐 + 重点句标记 + 上下残文自然渐现/渐隐
   */
  function drawRichLine(ctx, opts) {
    const {
      tokens,
      startX,
      maxLineWidth,
      baselineY,
      fontSize,
      letterSpacing,
      theme,
      markStyle,
      justify,
      fadeGradient,
      lineGlobalIdx,
      totalBodyLines,
      firstNormalLineIdx,
      lastNormalLineIdx,
    } = opts;

    if (!tokens.length) return;

    // 1) 测量每个字的自然宽度
    const charWidths = tokens.map((tok) => ctx.measureText(tok.char).width);
    const sumCharWidths = charWidths.reduce((a, b) => a + b, 0);
    const naturalLineWidth =
      sumCharWidths + Math.max(0, tokens.length - 1) * letterSpacing;

    // 2) 计算两端对齐补偿间距
    let effectiveSpacing = letterSpacing;
    if (justify && tokens.length >= 4) {
      const diff = maxLineWidth - naturalLineWidth;
      const perGap = diff / (tokens.length - 1);
      // 正向拉宽不超过 0.36em（避免长英文词拉出丑陋大缝），负向避头微压不超过 -0.10em
      if (perGap > 0 && perGap <= fontSize * 0.36) {
        effectiveSpacing = letterSpacing + perGap;
      } else if (perGap < 0 && perGap >= -fontSize * 0.1) {
        effectiveSpacing = letterSpacing + perGap;
      }
    }

    // 3) 生成最终逐字精确坐标
    const items = [];
    let x = startX;
    for (let i = 0; i < tokens.length; i++) {
      const w = charWidths[i];
      items.push({
        char: tokens[i].char,
        highlight: Boolean(tokens[i].highlight),
        fade: Boolean(tokens[i].fade),
        x,
        w,
      });
      x += w + effectiveSpacing;
    }

    // 4) 合并连续高亮区间
    const runs = [];
    let runStart = -1;
    for (let i = 0; i < items.length; i++) {
      if (items[i].highlight) {
        if (runStart === -1) runStart = i;
      } else if (runStart !== -1) {
        runs.push([runStart, i - 1]);
        runStart = -1;
      }
    }
    if (runStart !== -1) runs.push([runStart, items.length - 1]);

    // 5) 绘制高亮底纹/底线/着重号
    if (runs.length > 0) {
      ctx.save();
      if (markStyle === 'marker') {
        ctx.fillStyle = theme.marker;
        const bandH = Math.round(fontSize * 0.44);
        const bandY = baselineY - Math.round(fontSize * 0.34);
        for (const [s, e] of runs) {
          const rx = items[s].x - 2.5;
          const rw = items[e].x + items[e].w - items[s].x + 5;
          roundRect(ctx, rx, bandY, rw, bandH, 4);
          ctx.fill();
        }
      } else if (markStyle === 'underline') {
        ctx.strokeStyle = theme.underline;
        ctx.lineWidth = Math.max(1.6, fontSize * 0.075);
        ctx.lineCap = 'round';
        const uy = baselineY + Math.round(fontSize * 0.23);
        for (const [s, e] of runs) {
          ctx.beginPath();
          ctx.moveTo(items[s].x, uy);
          ctx.lineTo(items[e].x + items[e].w, uy);
          ctx.stroke();
        }
      } else if (markStyle === 'dots') {
        ctx.fillStyle = theme.accent;
        const dotY = baselineY + Math.round(fontSize * 0.33);
        const dotR = Math.max(1.7, fontSize * 0.072);
        for (const [s, e] of runs) {
          for (let i = s; i <= e; i++) {
            const it = items[i];
            if (SKIP_DOT_CHARS.has(it.char)) continue;
            ctx.beginPath();
            ctx.arc(it.x + it.w / 2, dotY, dotR, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.restore();
    }

    // 6) 计算本行中核心正文字符的起止位置（用于行内首尾残句的水平渐现/渐隐）
    let firstNormalCharIdx = -1;
    let lastNormalCharIdx = -1;
    for (let i = 0; i < items.length; i++) {
      if (!items[i].fade) {
        if (firstNormalCharIdx === -1) firstNormalCharIdx = i;
        lastNormalCharIdx = i;
      }
    }

    // 7) 逐字绘制墨色（支持顶部淡入、底部淡出、首行左起残句渐现、末行右向残句渐隐）
    ctx.save();
    ctx.fillStyle = theme.ink;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      let alpha = 1;

      if (it.fade) {
        if (!fadeGradient || firstNormalLineIdx === -1) {
          alpha = 0.42;
        } else if (lineGlobalIdx < firstNormalLineIdx) {
          // 位于核心正文上方的完整残文行：自顶向下由淡入深（模拟视线从上一页聚焦下来）
          const topCount = firstNormalLineIdx;
          const p = (lineGlobalIdx + 0.5) / topCount;
          alpha = 0.14 + 0.38 * Math.pow(p, 0.85);
        } else if (lineGlobalIdx > lastNormalLineIdx) {
          // 位于核心正文下方的完整残文行：自上而下渐隐融入纸底
          const bottomCount = Math.max(1, totalBodyLines - 1 - lastNormalLineIdx);
          const p = (lineGlobalIdx - lastNormalLineIdx - 0.5) / bottomCount;
          alpha = 0.50 - 0.36 * Math.pow(p, 0.85);
        } else if (
          lineGlobalIdx === firstNormalLineIdx &&
          firstNormalCharIdx > 0 &&
          i < firstNormalCharIdx
        ) {
          // 首行开头半截残句（如 “存在了。”）：自左向右轻柔渐显，衔接核心正文
          const q = firstNormalCharIdx > 1 ? i / (firstNormalCharIdx - 1) : 1;
          alpha = 0.22 + 0.36 * q;
        } else if (
          lineGlobalIdx === lastNormalLineIdx &&
          lastNormalCharIdx !== -1 &&
          lastNormalCharIdx < items.length - 1 &&
          i > lastNormalCharIdx
        ) {
          // 末行结尾半截残句：自左向右轻柔渐隐
          const tailLen = items.length - 1 - lastNormalCharIdx;
          const q = tailLen > 1 ? (i - lastNormalCharIdx - 1) / (tailLen - 1) : 1;
          alpha = 0.56 - 0.36 * q;
        } else {
          // 正文中间夹杂的淡化旁白
          alpha = 0.42;
        }
      }

      ctx.globalAlpha = alpha;
      ctx.fillText(it.char, it.x, baselineY);
    }
    ctx.restore();
  }

  function drawSpacedText(ctx, text, startX, baselineY, spacing) {
    let x = startX;
    for (const ch of Array.from(text)) {
      ctx.fillText(ch, x, baselineY);
      x += ctx.measureText(ch).width + spacing;
    }
  }

  function drawSealStamp(ctx, x, y, size, text, theme, bodyFont) {
    const chars = Array.from(text).slice(0, 2);
    if (!chars.length) return;

    ctx.save();
    ctx.fillStyle = theme.sealFill;
    ctx.globalAlpha = 0.88;
    roundRect(ctx, x, y, size, size, 4);
    ctx.fill();

    ctx.strokeStyle = theme.sealText;
    ctx.globalAlpha = 0.42;
    ctx.lineWidth = 1;
    roundRect(ctx, x + 2.5, y + 2.5, size - 5, size - 5, 2.5);
    ctx.stroke();

    ctx.globalAlpha = 0.96;
    ctx.fillStyle = theme.sealText;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (chars.length === 1) {
      ctx.font = `700 ${Math.round(size * 0.56)}px ${bodyFont}`;
      ctx.fillText(chars[0], x + size / 2, y + size / 2 + 1);
    } else {
      ctx.font = `700 ${Math.round(size * 0.38)}px ${bodyFont}`;
      ctx.fillText(chars[0], x + size / 2, y + size * 0.31 + 0.5);
      ctx.fillText(chars[1], x + size / 2, y + size * 0.71 + 0.5);
    }

    ctx.restore();
  }

  function roundRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function scheduleRender() {
    if (renderPending) return;
    renderPending = true;
    requestAnimationFrame(() => {
      renderPending = false;
      renderCard();
    });
  }

  // =========================================================================
  // 9. 交互逻辑：Tab 两格缩进、高亮、整理排版、PNG 导出、历史书摘
  // =========================================================================

  /**
   * 文本框按 Tab 自动插入两格中文全角缩进（\u3000\u3000），支持多行缩进与 Shift+Tab 反缩进
   */
  function handleTextareaTab(e) {
    if (e.key !== 'Tab') return;
    e.preventDefault();

    const ta = els.inputExcerpt;
    const val = ta.value;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const INDENT = '\u3000\u3000'; // 标准中文两格全角缩进

    if (!e.shiftKey && start === end) {
      ta.value = val.slice(0, start) + INDENT + val.slice(end);
      const nextPos = start + INDENT.length;
      ta.setSelectionRange(nextPos, nextPos);
    } else {
      const lineStart = val.lastIndexOf('\n', start - 1) + 1;
      let lineEnd = val.indexOf('\n', end);
      if (lineEnd === -1) lineEnd = val.length;
      if (end > start && val[end - 1] === '\n') {
        lineEnd = end - 1;
      }

      const block = val.slice(lineStart, lineEnd);
      const lines = block.split('\n');
      let firstLineDelta = 0;
      let totalDelta = 0;

      const updatedLines = lines.map((line, idx) => {
        if (!e.shiftKey) {
          if (idx === 0) firstLineDelta = INDENT.length;
          totalDelta += INDENT.length;
          return INDENT + line;
        } else {
          const match = line.match(/^(\u3000{1,2}|\t| {1,4})/);
          if (match) {
            const removed = match[0].length;
            if (idx === 0) firstLineDelta = -removed;
            totalDelta -= removed;
            return line.slice(removed);
          }
          return line;
        }
      });

      const replaced = updatedLines.join('\n');
      ta.value = val.slice(0, lineStart) + replaced + val.slice(lineEnd);

      if (start === end) {
        const nextPos = Math.max(lineStart, start + firstLineDelta);
        ta.setSelectionRange(nextPos, nextPos);
      } else {
        const nextStart = Math.max(lineStart, start + firstLineDelta);
        const nextEnd = Math.max(nextStart, end + totalDelta);
        ta.setSelectionRange(nextStart, nextEnd);
      }
    }

    state.excerpt = ta.value;
    updateCharCount();
    saveStateToLocal();
    scheduleRender();
  }

  function toggleInlineMarker(marker, emptyHint) {
    const ta = els.inputExcerpt;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const mLen = marker.length;

    if (start === end) {
      showToast(emptyHint);
      ta.focus();
      return;
    }

    const val = ta.value;
    const selected = val.slice(start, end);

    if (
      selected.startsWith(marker) &&
      selected.endsWith(marker) &&
      selected.length > mLen * 2
    ) {
      const unwrapped = selected.slice(mLen, -mLen);
      ta.value = val.slice(0, start) + unwrapped + val.slice(end);
      ta.setSelectionRange(start, start + unwrapped.length);
    } else if (
      val.slice(start - mLen, start) === marker &&
      val.slice(end, end + mLen) === marker
    ) {
      ta.value = val.slice(0, start - mLen) + selected + val.slice(end + mLen);
      ta.setSelectionRange(start - mLen, end - mLen);
    } else {
      // 跨段选中时保留每段开头的全角缩进，仅给文字部分包上标记
      const wrapped = selected
        .split('\n')
        .map((line) => {
          const m = line.match(/^([\s\u3000]*)(.*?)([\s\u3000]*)$/);
          if (!m || !m[2]) return line;
          return `${m[1]}${marker}${m[2]}${marker}${m[3]}`;
        })
        .join('\n');
      ta.value = val.slice(0, start) + wrapped + val.slice(end);
      ta.setSelectionRange(start, start + wrapped.length);
    }

    state.excerpt = ta.value;
    updateCharCount();
    saveStateToLocal();
    scheduleRender();
    ta.focus();
  }

  function cleanExcerptFormatting() {
    const raw = els.inputExcerpt.value;
    if (!raw.trim()) {
      showToast('正文为空，无需整理');
      return;
    }

    // 整理粘贴文本：统一两格全角缩进，但若某段直接以 ~~ 开头（承接上一页的残句），保留顶格
    const cleaned = raw
      .replace(/\r\n/g, '\n')
      .split(/\n+/)
      .map((line) => line.replace(/^[\s\u3000]+/, '').replace(/[\s\u3000]+$/, ''))
      .filter(Boolean)
      .map((line) => (line.startsWith('~~') ? line : `\u3000\u3000${line}`))
      .join('\n');

    els.inputExcerpt.value = cleaned;
    state.excerpt = cleaned;
    updateCharCount();
    saveStateToLocal();
    scheduleRender();
    showToast('已整理空行并规范全角缩进');
  }

  function downloadPNG() {
    renderCard();
    const bookPart = (state.book || '').trim().replace(/[\\/:*?"<>|《》]/g, '');
    const now = new Date();
    const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
      now.getDate()
    ).padStart(2, '0')}_${String(now.getHours()).padStart(2, '0')}${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    const filename = bookPart ? `笺页_${bookPart}_${stamp}.png` : `笺页书摘_${stamp}.png`;

    els.previewCanvas.toBlob((blob) => {
      if (!blob) {
        const url = els.previewCanvas.toDataURL('image/png');
        triggerDownload(url, filename);
        showToast(`已保存高清图片：${filename}`);
        return;
      }
      const url = URL.createObjectURL(blob);
      triggerDownload(url, filename);
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      showToast(`已保存高清图片：${filename}`);
    }, 'image/png');
  }

  function triggerDownload(href, filename) {
    const a = document.createElement('a');
    a.href = href;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  async function copyImageToClipboard() {
    renderCard();
    if (!navigator.clipboard || typeof ClipboardItem === 'undefined') {
      showToast('当前环境不支持直写剪贴板，请右键预览图选「复制图像」');
      return;
    }

    try {
      const blob = await new Promise((resolve) =>
        els.previewCanvas.toBlob(resolve, 'image/png')
      );
      if (!blob) throw new Error('生成图片失败');
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      showToast('已复制高清图片！可直接去微信/聊天窗口粘贴');
    } catch (_) {
      showToast('本地文件模式受浏览器权限限制，请右键预览图点「复制图像」');
    }
  }

  function saveCurrentToHistory() {
    const text = (state.excerpt || '').trim();
    if (!text) {
      showToast('请先输入一段小说文字再存入记录');
      return;
    }
    const item = {
      id: Date.now(),
      excerpt: state.excerpt,
      book: state.book,
      author: state.author,
      chapter: state.chapter,
      pageNo: state.pageNo,
      context: state.context,
      theme: state.theme,
      layout: state.layout,
      savedAt: new Date().toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' }),
    };
    historyItems = [item, ...historyItems.filter((h) => h.excerpt !== item.excerpt)].slice(0, 15);
    saveHistoryToLocal();
    renderHistoryList();
    showToast('已存入「我的书摘记录」');
  }

  function renderHistoryList() {
    if (!historyItems.length) {
      els.historyList.innerHTML =
        '<p class="history-empty">暂无保存的书摘，点右上角「存入记录」可随时留存</p>';
      return;
    }

    els.historyList.innerHTML = '';
    for (const item of historyItems) {
      const row = document.createElement('div');
      row.className = 'history-item';

      const info = document.createElement('div');
      info.className = 'history-info';

      const excerptEl = document.createElement('div');
      excerptEl.className = 'history-excerpt';
      excerptEl.textContent = item.excerpt.replace(/==|~~/g, '').replace(/[\s\u3000]+/g, ' ').trim();

      const metaEl = document.createElement('div');
      metaEl.className = 'history-meta';
      const metaParts = [];
      if (item.book) metaParts.push(formatBookTitle(item.book));
      if (item.author) metaParts.push(item.author);
      if (item.savedAt) metaParts.push(item.savedAt);
      metaEl.textContent = metaParts.join(' · ') || '未填出处';

      info.appendChild(excerptEl);
      info.appendChild(metaEl);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'history-del';
      delBtn.title = '删除这条记录';
      delBtn.textContent = '×';
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        historyItems = historyItems.filter((h) => h.id !== item.id);
        saveHistoryToLocal();
        renderHistoryList();
      });

      row.appendChild(info);
      row.appendChild(delBtn);

      row.addEventListener('click', () => {
        state.excerpt = item.excerpt;
        state.book = item.book || '';
        state.author = item.author || '';
        state.chapter = item.chapter || '';
        state.pageNo = item.pageNo || '';
        state.context = item.context || '';
        if (item.theme && THEMES[item.theme]) state.theme = item.theme;
        if (item.layout) state.layout = item.layout;
        syncControlsFromState();
        saveStateToLocal();
        scheduleRender();
        showToast('已载入这条书摘');
      });

      els.historyList.appendChild(row);
    }
  }

  // =========================================================================
  // 10. UI 同步与事件绑定
  // =========================================================================

  function updateCharCount() {
    els.charCount.textContent = `${countPlainChars(state.excerpt)} 字`;
  }

  function setGroupActive(container, attr, value) {
    container.querySelectorAll(`[data-${attr}]`).forEach((btn) => {
      btn.classList.toggle('active', btn.dataset[attr] === value);
    });
  }

  function syncControlsFromState() {
    els.inputExcerpt.value = state.excerpt;
    els.inputBook.value = state.book;
    els.inputAuthor.value = state.author;
    els.inputChapter.value = state.chapter;
    els.inputPageNo.value = state.pageNo;
    els.inputContext.value = state.context;

    setGroupActive(els.themeSelector, 'theme', state.theme);
    setGroupActive(els.layoutSelector, 'layout', state.layout);
    setGroupActive(els.ratioSelector, 'ratio', state.ratio);
    setGroupActive(els.fontSelector, 'font', state.font);
    setGroupActive(els.markSelector, 'mark', state.mark);

    els.rangeFontSize.value = String(state.fontSize);
    els.fontSizeVal.textContent = `${state.fontSize}px`;
    els.rangeLineHeight.value = String(state.lineHeight);
    els.lineHeightVal.textContent = Number(state.lineHeight).toFixed(2);

    els.chkBookFrame.checked = Boolean(state.bookFrame);
    els.chkJustify.checked = Boolean(state.justify);
    els.chkFadeGradient.checked = Boolean(state.fadeGradient);
    els.chkIndent.checked = Boolean(state.indent);
    els.chkQuoteMark.checked = Boolean(state.quoteMark);
    els.chkSeal.checked = Boolean(state.seal);
    els.inputSealText.value = state.sealText;
    els.sealTextRow.classList.toggle('hidden', !state.seal);

    updateCharCount();
  }

  function bindEvents() {
    const bindText = (el, key, onChange) => {
      el.addEventListener('input', () => {
        state[key] = el.value;
        if (onChange) onChange();
        saveStateToLocal();
        scheduleRender();
      });
    };

    bindText(els.inputExcerpt, 'excerpt', updateCharCount);
    bindText(els.inputBook, 'book');
    bindText(els.inputAuthor, 'author');
    bindText(els.inputChapter, 'chapter');
    bindText(els.inputPageNo, 'pageNo');
    bindText(els.inputContext, 'context');
    bindText(els.inputSealText, 'sealText');

    // 正文输入框 Tab 两格缩进 & Shift+Tab 取消缩进
    els.inputExcerpt.addEventListener('keydown', handleTextareaTab);

    const bindGroup = (container, attr, stateKey) => {
      container.addEventListener('click', (e) => {
        const btn = e.target.closest(`[data-${attr}]`);
        if (!btn) return;
        state[stateKey] = btn.dataset[attr];
        setGroupActive(container, attr, state[stateKey]);
        saveStateToLocal();
        scheduleRender();
      });
    };

    bindGroup(els.themeSelector, 'theme', 'theme');
    bindGroup(els.layoutSelector, 'layout', 'layout');
    bindGroup(els.ratioSelector, 'ratio', 'ratio');
    bindGroup(els.fontSelector, 'font', 'font');
    bindGroup(els.markSelector, 'mark', 'mark');

    els.rangeFontSize.addEventListener('input', () => {
      state.fontSize = Number(els.rangeFontSize.value);
      els.fontSizeVal.textContent = `${state.fontSize}px`;
      saveStateToLocal();
      scheduleRender();
    });

    els.rangeLineHeight.addEventListener('input', () => {
      state.lineHeight = Number(els.rangeLineHeight.value);
      els.lineHeightVal.textContent = state.lineHeight.toFixed(2);
      saveStateToLocal();
      scheduleRender();
    });

    const bindCheckbox = (el, key, extra) => {
      el.addEventListener('change', () => {
        state[key] = el.checked;
        if (extra) extra();
        saveStateToLocal();
        scheduleRender();
      });
    };

    bindCheckbox(els.chkBookFrame, 'bookFrame');
    bindCheckbox(els.chkJustify, 'justify');
    bindCheckbox(els.chkFadeGradient, 'fadeGradient');
    bindCheckbox(els.chkIndent, 'indent');
    bindCheckbox(els.chkQuoteMark, 'quoteMark');
    bindCheckbox(els.chkSeal, 'seal', () => {
      els.sealTextRow.classList.toggle('hidden', !state.seal);
    });

    els.btnHighlight.addEventListener('click', () =>
      toggleInlineMarker('==', '请先在文本框中选中想突出的重点句')
    );
    els.btnFade.addEventListener('click', () =>
      toggleInlineMarker('~~', '请先在文本框中选中想柔和淡化的上下文残句')
    );
    els.btnCleanText.addEventListener('click', cleanExcerptFormatting);

    els.btnClearText.addEventListener('click', () => {
      els.inputExcerpt.value = '';
      state.excerpt = '';
      updateCharCount();
      saveStateToLocal();
      scheduleRender();
      els.inputExcerpt.focus();
    });

    els.btnSample.addEventListener('click', () => {
      sampleIdx = (sampleIdx + 1) % SAMPLES.length;
      const sample = SAMPLES[sampleIdx];
      state.excerpt = sample.excerpt;
      state.book = sample.book;
      state.author = sample.author;
      state.chapter = sample.chapter;
      state.pageNo = sample.pageNo || '';
      state.context = sample.context;
      syncControlsFromState();
      saveStateToLocal();
      scheduleRender();
      showToast(`已切换示例：《${sample.book}》（${countPlainChars(sample.excerpt)} 字）`);
    });

    els.btnSaveDraft.addEventListener('click', saveCurrentToHistory);
    els.btnDownload.addEventListener('click', downloadPNG);
    els.btnCopyImg.addEventListener('click', copyImageToClipboard);

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        downloadPNG();
      }
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        scheduleRender();
      });
    }
  }

  // =========================================================================
  // 11. 启动初始化
  // =========================================================================

  function init() {
    loadStateFromLocal();
    syncControlsFromState();
    renderHistoryList();
    bindEvents();
    renderCard();
  }

  init();
})();
