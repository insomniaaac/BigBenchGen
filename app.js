/* BigBenchGen v2 — Inline Cloze Engine, Reviewer #2 Stamp & 2x Retina Poster Exporter */

(() => {
  'use strict';

  const I18N = {
    zh: {
      page_title: 'BigBenchGen — 大 Bench 时代的万能公式',
      toggle_report: '展开实锤表',
      hide_report: '收起实锤表',
      sync_hf: '同步今日 HF',
      syncing_hf: '拉取中...',
      star_repo: 'GitHub Star',
      buzz_title: 'Table 1. 高频黑话覆盖率 (HF Daily Papers, n=100)',
      emoji_title: 'Table 2. 真实论文 README 高频 Emoji 与待办画饼原句',
      arxiv_title: 'Table 3. arXiv 各赛道含 Bench 率横向对比 (n=140)',
      hero_t1: '大 Bench 时代的',
      hero_t2: '万能公式',
      hero_sub: '套公式就是快啊 —— 点卡片里的【高亮词槽】直接改字或摇梗，30 秒群发 38 个学术群。',
      random_btn: '摇一篇顶会',
      meta_btn: '套娃宣发本网站',
      xray_btn: '🖊️ Reviewer #2 红笔批注',
      slot_tip: '💡 点击正文任意【高亮词槽】可直接改字或单独摇梗；底部四件套链接也能点开验货',
      btn_png: '导出 2x 高清梗图 (PNG)',
      btn_copy: '复制全文',
      copy_cipher: '复制纯 Emoji 暗号',
      ctrl_title: '炼丹炉配方旋钮',
      reset: '重置配方',
      label_track: '赛道配方',
      label_hype: '含饼量档位',
      hype_1: '卑微博士',
      hype_2: '顶会标准',
      hype_3: '融资画饼',
      hype_4: '纯暗号',
      label_oss: '开源诚意度',
      receipt_title: '🧾 宣发含饼量实时体检单',
      abs_summary: '真有论文要发？粘贴摘要一键套公式',
      btn_prompt: '复制满级 AI 改写咒语',
      pop_roll: '换个梗',
      footer_tagline: '权重和真机部署方案近期 release',
      pr_link: '提交你领域的黑话 PR',
      hype_badges: {
        1: 'Lv.1 卑微博士生',
        2: 'Lv.2 顶会标准范',
        3: 'Lv.3 融资画饼王',
        4: 'Lv.4 纯暗号脱水',
      },
      platforms: {
        x: '𝕏 推文',
        wechat: '💬 微信群',
        xhs: '📕 小红书',
        moments: '⭕ 朋友圈',
        emoji: '🔐 🤖📦📊🔄🚀🙏',
      },
      slot_names: {
        name: '工作英文名 / 缩写',
        org: '联合高校 / 机构',
        can_do: '现有方法已经能做……',
        cant_do: '却还不能做……（灵魂痛点）',
        module: '本次新增核心模块',
        metric_from: 'Baseline 原指标',
        metric_to: '暴涨后指标',
        surprise_obj: '意外泛化物体 / 场景',
      },
    },
    en: {
      page_title: 'BigBenchGen — The Universal Big-Bench Era Formula',
      toggle_report: 'Empirical Tables',
      hide_report: 'Hide Tables',
      sync_hf: 'Live HF Sync',
      syncing_hf: 'Syncing...',
      star_repo: 'GitHub Star',
      buzz_title: 'Table 1. Buzzword Saturation (HF Daily Papers, n=100)',
      emoji_title: 'Table 2. Top README Emojis & Real "Coming Soon" Checkboxes',
      arxiv_title: 'Table 3. arXiv Benchmark Saturation Across Tracks (n=140)',
      hero_t1: 'The Big-Bench Era ',
      hero_t2: 'Master Formula',
      hero_sub: 'Click any [highlighted slot] directly inside the card to edit or roll a fresh lab cliché—ship hype in 30s.',
      random_btn: 'Roll a Paper',
      meta_btn: 'Meta-Hype This Site',
      xray_btn: '🖊️ Reviewer #2 Red Pen',
      slot_tip: '💡 Click any [highlighted phrase] inside the post to edit or roll a joke; click the 4 footer links to inspect the repo',
      btn_png: 'Export 2x Poster (PNG)',
      btn_copy: 'Copy Text',
      copy_cipher: 'Copy Emoji Cipher',
      ctrl_title: 'Alchemy Formula Dials',
      reset: 'Reset',
      label_track: 'Research Track',
      label_hype: 'Hype Intensity',
      hype_1: 'Humble',
      hype_2: 'Top-Conf',
      hype_3: 'VC Pitch',
      hype_4: 'Cipher',
      label_oss: 'Open-Source Honesty',
      receipt_title: '🧾 Live Hype Telemetry Receipt',
      abs_summary: 'Real Paper? Paste Abstract for Custom AI Prompt',
      btn_prompt: 'Copy AI Rewrite Prompt',
      pop_roll: 'Roll Joke',
      footer_tagline: 'Weights & real-robot scripts coming soon™',
      pr_link: 'Submit a PR with Your Field Clichés',
      hype_badges: {
        1: 'Lv.1 Humble PhD',
        2: 'Lv.2 Standard Top-Conf',
        3: 'Lv.3 VC Keynote Hype',
        4: 'Lv.4 Pure Emoji Cipher',
      },
      platforms: {
        x: '𝕏 Post',
        wechat: '💬 Group Chat',
        xhs: '📕 RedNote',
        moments: '⭕ Moments',
        emoji: '🔐 🤖📦📊🔄🚀🙏',
      },
      slot_names: {
        name: 'Paper Acronym',
        org: 'Lab / Institution',
        can_do: 'Existing models can already...',
        cant_do: 'Yet still fail to...',
        module: 'Newly Added Module',
        metric_from: 'Baseline Score',
        metric_to: 'Our SOTA Score',
        surprise_obj: 'Unseen OOD Object / Case',
      },
    },
  };

  const state = {
    lang: 'zh',
    track: 'embodied',
    platform: 'x',
    hypeLevel: 2,
    openSource: 'quantum',
    xray: false,
    presetIndex: 0,
    activeSlot: null,
    fields: {
      name: '',
      org: '',
      can_do: '',
      cant_do: '',
      module: '',
      metric_from: '',
      metric_to: '',
      surprise_obj: '',
    },
  };

  let TEMPLATES = null;
  let LIVE_STATS = null;
  let toastTimer = null;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ==================== Initialization ==================== */

  async function init() {
    try {
      const [tplRes, statRes] = await Promise.all([
        fetch('./data/templates.json'),
        fetch('./data/live_stats.json'),
      ]);
      TEMPLATES = await tplRes.json();
      LIVE_STATS = await statRes.json();
    } catch (err) {
      console.error(err);
      return;
    }

    // Start right on Preset 0 (OmniFold-VLA) so the card immediately sparkles with personality
    applyPreset(0, false);
    renderObservatory(LIVE_STATS);
    bindEvents();
    applyI18n();
    renderAll();
  }

  function applyTrackDefaults(trackId) {
    const t = TEMPLATES.tracks[trackId];
    if (!t) return;
    state.track = trackId;
    const isEn = state.lang === 'en';
    state.fields.name = t.defaults.name;
    state.fields.org = isEn ? t.defaults.org_en : t.defaults.org;
    state.fields.can_do = isEn ? t.defaults.can_do_en : t.defaults.can_do;
    state.fields.cant_do = isEn ? t.defaults.cant_do_en : t.defaults.cant_do;
    state.fields.module = isEn ? t.defaults.module_en : t.defaults.module;
    state.fields.metric_from = t.defaults.metric_from;
    state.fields.metric_to = t.defaults.metric_to;
    state.fields.surprise_obj = isEn ? t.defaults.surprise_obj_en : t.defaults.surprise_obj;
  }

  function applyPreset(idx, notify = true) {
    const p = TEMPLATES.randomPresets[idx];
    if (!p) return;
    state.presetIndex = idx;
    state.track = p.track;
    state.openSource = p.openSource || 'quantum';
    state.hypeLevel = p.hypeLevel || 2;
    if (state.platform === 'emoji') state.platform = 'x';
    const isEn = state.lang === 'en';
    state.fields.name = p.name;
    state.fields.org = isEn ? p.org_en : p.org;
    state.fields.can_do = isEn ? p.can_do_en : p.can_do;
    state.fields.cant_do = isEn ? p.cant_do_en : p.cant_do;
    state.fields.module = isEn ? p.module_en : p.module;
    state.fields.metric_from = p.metric_from;
    state.fields.metric_to = p.metric_to;
    state.fields.surprise_obj = isEn ? p.surprise_obj_en : p.surprise_obj;
    $('#easter-inspector').classList.add('hidden');
    closePopover();
    renderAll();
    if (notify) {
      showToast(isEn ? `🎲 Rolled: ${p.name}` : `🎲 已装填顶会配方：${p.name}`);
    }
  }

  function renderSelectors() {
    const isEn = state.lang === 'en';

    // Preset capsules
    $('#preset-chips').innerHTML = TEMPLATES.randomPresets
      .map((p, idx) => {
        const tag = isEn && p.tag_en ? p.tag_en : p.tag;
        return `<button type="button" class="preset-chip ${idx === state.presetIndex ? 'active' : ''}" data-preset="${idx}">${escapeHtml(tag)} · ${escapeHtml(p.name)}</button>`;
      })
      .join('');

    // Track buttons
    $('#track-selector').innerHTML = Object.values(TEMPLATES.tracks)
      .map((t) => {
        const label = isEn ? t.label_en : t.label_zh;
        return `<button type="button" class="seg-btn ${t.id === state.track ? 'active' : ''}" data-track="${t.id}">${t.icon} ${escapeHtml(label)}</button>`;
      })
      .join('');

    // Hype segmented buttons
    $$('#hype-selector .hype-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.getAttribute('data-hype')) === state.hypeLevel);
    });
    $('#hype-badge').textContent = I18N[state.lang].hype_badges[state.hypeLevel];

    // Open-Source cards
    $('#oss-selector').innerHTML = Object.values(TEMPLATES.openSourceOptions)
      .map((o) => {
        const label = isEn ? o.label_en : o.label_zh;
        const mark = o.id === state.openSource ? '●' : '○';
        return `<button type="button" class="oss-card ${o.id === state.openSource ? 'active' : ''}" data-oss="${o.id}"><span>${escapeHtml(label)}</span><span>${mark}</span></button>`;
      })
      .join('');

    // Platform tabs
    $$('#platform-selector .plat-tab').forEach((tab) => {
      const p = tab.getAttribute('data-platform');
      tab.textContent = I18N[state.lang].platforms[p];
      tab.classList.toggle('active', p === state.platform);
    });

    // X-Ray button state
    const xBtn = $('#btn-xray');
    xBtn.classList.toggle('active', state.xray);
    xBtn.setAttribute('aria-pressed', String(state.xray));
  }

  function applyI18n() {
    const dict = I18N[state.lang];
    document.title = dict.page_title;
    $('#lang-label').textContent = state.lang === 'zh' ? 'EN' : '中文';
    $$('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    const drawerHidden = $('#obs-drawer').classList.contains('hidden');
    $('#btn-toggle-report span').textContent = drawerHidden ? dict.toggle_report : dict.hide_report;
  }

  function renderAll() {
    renderSelectors();
    renderReceipt();
    renderPreview();
  }

  /* ==================== Top Ticker & Empirical Tables ==================== */

  function renderObservatory(stats, isLive = false) {
    if (!stats) return;
    const h = stats.headline || {};
    const colonStat = (stats.title_formulas || []).find((x) => x.label.includes('Subtitle'));
    const colonRatio = colonStat ? colonStat.ratio : 68;
    const isEn = state.lang === 'en';

    $('#ticker-summary').innerHTML = isEn
      ? `${isLive ? '⚡ LIVE' : 'Sampled'} ${h.hf_papers_sampled || 100} HF Papers: Bench <strong>${h.bench_ratio}%</strong> · Coming Soon™ <strong>${h.coming_soon_ratio}%</strong> · 4-Pack Footer <strong>${h.four_pack_ratio}%</strong> · Colon Title <strong>${colonRatio}%</strong>`
      : `${isLive ? '⚡ 刚刚直连刷新' : '实测'} ${h.hf_papers_sampled || 100} 篇 HF 热文：含 Bench <strong>${h.bench_ratio}%</strong> · 仓库挂 Coming Soon <strong>${h.coming_soon_ratio}%</strong> · 四件套标配 <strong>${h.four_pack_ratio}%</strong> · 冒号起名 <strong>${colonRatio}%</strong>`;

    const buzzList = (stats.buzzwords || []).slice(0, 7);
    const maxR = Math.max(...buzzList.map((b) => b.ratio), 1);
    $('#buzz-bars').innerHTML = buzzList
      .map((b) => {
        const w = Math.max(6, Math.round((b.ratio / maxR) * 100));
        return `
          <div class="emp-bar-row">
            <span>${escapeHtml(b.label)}</span>
            <div class="emp-bar-track"><div class="emp-bar-fill" style="width:${w}%"></div></div>
            <span class="emp-bar-pct">${b.ratio}%</span>
          </div>`;
      })
      .join('');

    $('#emoji-cloud').innerHTML = (stats.top_emojis || [])
      .map((e) => `<span class="emp-emoji-chip">${escapeHtml(e.emoji)} ×${e.score}</span>`)
      .join('');

    $('#todo-samples').innerHTML = (stats.anonymized_coming_soon_todos || [])
      .slice(0, 5)
      .map((line) => `<li>- [ ] ${escapeHtml(line)}</li>`)
      .join('');

    $('#arxiv-tracks').innerHTML = (stats.arxiv_tracks || [])
      .map((t) => `
        <div class="emp-arxiv-row">
          <span>${escapeHtml(t.name)}</span>
          <span>Bench <strong>${t.bench_ratio}%</strong> · Framework <strong>${t.framework_ratio}%</strong></span>
        </div>`)
      .join('');

    $('#source-note').innerHTML = isEn
      ? `Reproduce corpus crawl anytime via <code>python3 scripts/mine_corpus.py</code>`
      : `本地随时重跑全量采集：<code>python3 scripts/mine_corpus.py</code>`;
  }

  async function liveSyncHuggingFace() {
    const btn = $('#btn-sync-hf');
    const span = btn.querySelector('span');
    btn.disabled = true;
    span.textContent = I18N[state.lang].syncing_hf;
    try {
      const res = await fetch('https://huggingface.co/api/daily_papers?limit=100');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const papers = await res.json();
      const total = papers.length;
      const texts = papers.map((it) => {
        const p = it.paper || {};
        return `${p.title || it.title || ''}\n${p.summary || it.summary || ''}\n${p.ai_summary || ''}`;
      });
      const titles = papers.map((it) => (it.paper && it.paper.title) || it.title || '');
      const defs = [
        ['Bench / Benchmark', /\b(?:bench|benchmark(?:s|ing)?)\b/i],
        ['Agent / Agentic', /\b(?:agent(?:s|ic)?)\b/i],
        ['Framework', /\bframework(?:s)?\b/i],
        ['Open-Source / Open', /\bopen(?:[- ]?(?:source|weight|world|vocabulary))?\b/i],
        ['World Model', /\bworld(?:\s+model(?:s)?)?\b/i],
        ['General / Generalist', /\bgeneral(?:ist|ization|izable)?\b/i],
        ['Reasoning', /\breasoning\b/i],
        ['VLA / Embodied', /\b(?:vla|embodied|manipulation|humanoid)\b/i],
      ];
      const buzzwords = defs
        .map(([label, rx]) => {
          const count = texts.filter((t) => rx.test(t)).length;
          return { label, count, ratio: Math.round((count / total) * 1000) / 10 };
        })
        .sort((a, b) => b.count - a.count);
      const colonCount = titles.filter((t) => /^[A-Za-z0-9\-_+]+(?:\s+[A-Za-z0-9\-_+]+)?\s*:/.test(t)).length;
      const benchRatio = buzzwords.find((b) => b.label.startsWith('Bench')).ratio;

      LIVE_STATS = {
        ...LIVE_STATS,
        headline: { ...LIVE_STATS.headline, hf_papers_sampled: total, bench_ratio: benchRatio },
        buzzwords,
        title_formulas: [
          { label: 'X: Subtitle', count: colonCount, ratio: Math.round((colonCount / total) * 1000) / 10 },
        ],
      };
      renderObservatory(LIVE_STATS, true);
      showToast(state.lang === 'en' ? `⚡ Synced ${total} HF papers! Bench rate: ${benchRatio}%` : `⚡ 已实时直连拉取 ${total} 篇 HF 论文！含 Bench 率 ${benchRatio}%`);
    } catch {
      showToast(state.lang === 'en' ? 'HF API unreachable; showing snapshot' : '直连 HF 超时，已保留实测快照');
    } finally {
      btn.disabled = false;
      span.textContent = I18N[state.lang].sync_hf;
    }
  }

  /* ==================== Thermal Receipt Telemetry ==================== */

  function renderReceipt() {
    const isEn = state.lang === 'en';
    const lv = state.hypeLevel;
    const oss = state.openSource;

    const hypePurity = Math.min(99.9, (lv === 1 ? 26 : lv === 2 ? 68 : lv === 3 ? 94 : 99) + (oss === 'vaporware' ? 5.8 : oss === 'quantum' ? 2.4 : -12));
    const estStars = lv === 1 ? (oss === 'honest' ? '★ 620' : '★ 180') : lv === 2 ? '★ 1,140' : lv === 3 ? '★ 2,890' : '★ 4,200';
    const askWeights = oss === 'honest' ? '0.0%' : oss === 'quantum' ? '96.8%' : '99.9%';
    const pyRatio = oss === 'honest' ? '100% (真能跑通)' : oss === 'quantum' ? '14% (仅 eval 壳子)' : '0.0% (仅 teaser.gif)';
    const pyRatioEn = oss === 'honest' ? '100% (Runnable!)' : oss === 'quantum' ? '14% (Eval stub)' : '0.0% (teaser.gif only)';

    let verdictZh = '诊断：标准顶会八股，群发 20 个学术群毫无违和感。';
    let verdictEn = 'Verdict: Textbook top-conf thread. Ready to drop in 20 Slack channels.';
    if (oss === 'honest' && lv === 1) {
      verdictZh = '诊断：老实人科研菩萨！建议把吹牛档位调到顶会标准别吃亏。';
      verdictEn = 'Verdict: Rare honest researcher! Bump Hype to Lv.2 so people notice.';
    } else if (oss === 'vaporware' || lv === 3) {
      verdictZh = '诊断：含饼量已突破物理定律，建议今晚直接拿着 README 去融天使轮！';
      verdictEn = 'Verdict: Peak vaporware achieved—pitch this README directly to VCs tonight!';
    } else if (lv === 4 || state.platform === 'emoji') {
      verdictZh = '诊断：已进化为学术摩尔斯电码，路人一脸懵，圈内人秒笑。';
      verdictEn = 'Verdict: Pure academic Morse code. Outsiders confused; insiders crying.';
    }

    $('#receipt-rows').innerHTML = isEn
      ? `
        <div class="receipt-row"><span>Hype Saturation</span><strong class="${hypePurity > 85 ? 'warn' : ''}">${hypePurity.toFixed(1)}%</strong></div>
        <div class="receipt-row"><span>Day-1 Star Forecast</span><strong>${estStars}</strong></div>
        <div class="receipt-row"><span>"Weights When?" Rate</span><strong class="${oss !== 'honest' ? 'warn' : ''}">${askWeights}</strong></div>
        <div class="receipt-row"><span>Actual .py Ratio</span><strong>${pyRatioEn}</strong></div>`
      : `
        <div class="receipt-row"><span>画饼纯度指数</span><strong class="${hypePurity > 85 ? 'warn' : ''}">${hypePurity.toFixed(1)}%</strong></div>
        <div class="receipt-row"><span>首日骗 Star 预估</span><strong>${estStars}</strong></div>
        <div class="receipt-row"><span>群友催更权重概率</span><strong class="${oss !== 'honest' ? 'warn' : ''}">${askWeights}</strong></div>
        <div class="receipt-row"><span>仓库真实代码含量</span><strong>${pyRatio}</strong></div>`;

    $('#receipt-verdict').textContent = isEn ? verdictEn : verdictZh;
  }

  /* ==================== Copy & Inline Cloze Builder ==================== */

  function makeSlotToken(slotKey, value, isLight, mode) {
    if (mode === 'plain') return value;
    const cls = isLight ? 'slot-chip slot-light' : 'slot-chip slot-dark';
    const tip = state.lang === 'en' ? 'Click to edit or roll' : '点击改字或摇梗';
    return `<span class="${cls}" data-slot="${slotKey}" title="${tip}">【${escapeHtml(value)}】</span>`;
  }

  function buildCopy(mode = 'html') {
    const t = TEMPLATES.tracks[state.track];
    const oss = TEMPLATES.openSourceOptions[state.openSource];
    const xr = TEMPLATES.xrayDictionary;
    const isEn = state.lang === 'en';
    const isLight = state.platform === 'xhs' || state.platform === 'moments';
    const lv = Number(state.hypeLevel);

    const rawName = (state.fields.name || t.defaults.name).trim();
    const baseName = rawName.replace(/[-_ ]?(?:Bench|Dataset|Loop|VLA|WAM|Agent|R1|4D|Net|0)$/i, '') || rawName;
    const rawOrg = (state.fields.org || (isEn ? t.defaults.org_en : t.defaults.org)).trim();
    const rawCan = (state.fields.can_do || (isEn ? t.defaults.can_do_en : t.defaults.can_do)).trim();
    const rawCant = (state.fields.cant_do || (isEn ? t.defaults.cant_do_en : t.defaults.cant_do)).trim();
    const rawMod = (state.fields.module || (isEn ? t.defaults.module_en : t.defaults.module)).trim();
    const rawFrom = (state.fields.metric_from || t.defaults.metric_from).trim();
    const rawTo = (state.fields.metric_to || t.defaults.metric_to).trim();
    const rawSurprise = (state.fields.surprise_obj || (isEn ? t.defaults.surprise_obj_en : t.defaults.surprise_obj)).trim();

    const S = (key, val) => makeSlotToken(key, val, isLight, mode);
    const T = (str) => (mode === 'html' ? escapeHtml(str) : str);

    const isMetaSelf = rawName.toLowerCase() === 'bigbenchgen';
    const footerPlain = isMetaSelf
      ? '🌐 在线套公式: https://insomniaaac.github.io/BigBenchGen/ | 💻 GitHub: https://github.com/insomniaaac/BigBenchGen'
      : '📄 Paper | 🌐 Project Page | 💻 GitHub | 🤗 HF Papers';

    // Pure Emoji Cipher Mode
    if (state.platform === 'emoji' || lv === 4) {
      return {
        isEmojiOnly: true,
        headline: isEn ? 'The Universal Big-Bench Era Formula' : '大bench时代的万能公式',
        subline: isEn ? `Template speedrun · ${rawName}` : `套公式就是快啊`,
        outro: isEn ? 'IYKYK?' : '懂？',
        items: TEMPLATES.emojiCipherDecode.map((item) => ({
          emoji: item.emoji,
          text: isEn ? item.en : item.zh,
          truth: isEn ? item.truth_en : item.truth_zh,
        })),
        plainText: isEn
          ? `The Big-Bench Era Formula\nTemplate speedrun\n🤖\n📦\n📊\n🔄\n🚀\n🙏\n📄 🌐 💻 🤗\nIYKYK?`
          : `大bench时代的万能公式\n套公式就是快啊\n🤖\n📦\n📊\n🔄\n🚀\n🙏\n📄 🌐 💻 🤗\n懂？`,
      };
    }

    if (!isEn) {
      // === CHINESE ===
      if (state.platform === 'xhs') {
        const titlePlain = lv === 1
          ? `科研人自荐｜和同门肝出来的 ${rawName} 终于挂上 arXiv 啦`
          : lv === 3
            ? `家人们谁懂啊😭 重新定义${t.vision_zh}！${rawName} 直接飙到 ${rawTo}！`
            : `熬了三个月大夜终于把 ${rawName} 肝出来了😭附全套思路+开源进展`;

        const blocks = [
          {
            text: lv === 1
              ? `${T('姐妹们/兄弟们好呀！分享一下我们联合 ')}${S('org', rawOrg)}${T(' 做的一个小工作 ')}${S('name', rawName)}${T(' 🤖')}`
              : `${T('家人们谁懂啊！！过去一年被一个问题折磨疯了：为什么现有的 ')}${T(t.model_type_zh)}${T(' 已经能')}${S('can_do', rawCan)}${T('，却死活不能')}${S('cant_do', rawCant)}${T('？！🤖')}`,
            xray: xr.problem.zh,
          },
          {
            text: `${T('复盘了大半年发现，瓶颈就卡在三件事：数据不够、评测不统一、闭环没打通！于是我们联合 ')}${S('org', rawOrg)}${T(' 搞了个面向' + t.domain_zh + '的统一框架 ')}${S('name', rawName)}${T(' 👇')}`,
            xray: xr.bottleneck.zh,
          },
          {
            text: `${T(`📦 缺数据？手搓了 ${baseName}-Dataset！整合${t.dataset_sources_zh}，攒了 ${t.dataset_scale_zh}，Scaling 曲线漂亮到想哭！`)}`,
            xray: xr.dataset.zh,
          },
          {
            text: `${T(`📊 评测太乱？直接建了 ${baseName}-Bench！覆盖${t.bench_scope_zh}，从${t.bench_dims_zh}全维度拷打模型，重新定义什么叫「任务做成功了」。`)}`,
            xray: xr.bench.zh,
          },
          {
            text: `${T(`🔄 没闭环？上了 ${baseName}-Loop！统一建模${t.loop_model_zh}，让系统自己${t.loop_flow_zh}，把每一次翻车变成下一次成功的数据！`)}`,
            xray: xr.loop.zh,
          },
          {
            text: `${T(`🚀 跑完实验全组惊呆：在${t.sim_metric_zh}直接 SOTA，${t.real_metric_zh}从 `)}${S('metric_from', rawFrom)}${T(' 飙到 ')}${S('metric_to', rawTo)}${T('！最离谱的是测试时随手换成')}${S('surprise_obj', rawSurprise)}${T('，靠着')}${S('module', rawMod)}${T('居然一把过！！')}`,
            xray: xr.results.zh,
          },
          {
            text: T(oss.zh),
            xray: oss.xray_zh,
          },
        ];
        const tags = `#大bench时代 #科研日常 #${t.id === 'embodied' ? '具身智能 #VLA' : t.id === 'llm' ? '大模型 #Agent' : t.id === 'vision' ? '世界模型 #AIGC' : '顶会论文'} #开源项目 #${baseName}`;
        return {
          isEmojiOnly: false,
          xhsTitle: titlePlain,
          xhsTags: tags,
          blocks,
          footerLinks: footerPlain,
          footerXray: xr.links.zh,
        };
      }

      if (state.platform === 'moments') {
        const blocks = [
          {
            text: lv === 1
              ? `${T('赶在 DDL 前把 ')}${S('name', rawName)}${T(' 投出去了，感谢 ')}${S('org', rawOrg)}${T(' 各位老师同门带飞！解决的是「能')}${S('can_do', rawCan)}${T('，却不能')}${S('cant_do', rawCant)}${T('」的老问题 🤖')}`
              : `${T('忙活大半年，和 ')}${S('org', rawOrg)}${T(' 合作的 ')}${S('name', rawName)}${T('（Dataset / Bench / Loop 全家桶）终于挂上 arXiv 了 🤖 主打解决「能')}${S('can_do', rawCan)}${T('，却不能')}${S('cant_do', rawCant)}${T('」。')}`,
            xray: xr.intro.zh,
          },
          {
            text: `${T(`结果比预想的稳不少：在${t.sim_metric_zh}刷新 SOTA，${t.real_metric_zh}从 `)}${S('metric_from', rawFrom)}${T(' 提到 ')}${S('metric_to', rawTo)}${T('，顺手换上')}${S('surprise_obj', rawSurprise)}${T('也稳稳拿捏。靠着新加的')}${S('module', rawMod)}${T(`，算是往${t.vision_zh}迈了一小步。`)}`,
            xray: xr.results.zh,
          },
          {
            text: T(oss.zh),
            xray: oss.xray_zh,
          },
        ];
        return { isEmojiOnly: false, blocks, footerLinks: footerPlain, footerXray: xr.links.zh };
      }

      // X / WeChat Academic Group (Classic Viral Meme Formula!)
      const blocks = [
        {
          text: lv === 1
            ? `${T('各位老师同学好，借贵群分享一下我们最近的小工作 ')}${S('name', rawName)}${T(' 🤖')}`
            : lv === 3
              ? `${T('🚨 重磅发布！各位老师同学好，借贵群隆重宣传我们最近的工作 ')}${S('name', rawName)}${T(' 🤖🔥')}`
              : `${T('各位老师同学好，借贵群宣传一下我们最近的工作 ')}${S('name', rawName)}${T(' 🤖')}`,
          xray: xr.intro.zh,
        },
        {
          text: `${T(`过去一年，我们一直在思考一个问题：为什么现有的 ${t.model_type_zh} 已经能`)}${S('can_do', rawCan)}${T('，却还不能')}${S('cant_do', rawCant)}${T('？')}`,
          xray: xr.problem.zh,
        },
        {
          text: `${T('我们发现，瓶颈主要来自三个方面：数据不够、评测不统一、闭环没打通。\n\n为此，我们联合 ')}${S('org', rawOrg)}${T('，推出了 ')}${S('name', rawName)}${T(`，一个面向${t.domain_zh}的统一框架：`)}`,
          xray: xr.bottleneck.zh,
        },
        {
          text: T(`📦 数据不够，我们搞了个 ${baseName}-Dataset。整合${t.dataset_sources_zh}，构建了 ${t.dataset_scale_zh}多源数据。随着数据规模扩大，我们观察到了清晰的 Scaling 趋势。`),
          xray: xr.dataset.zh,
        },
        {
          text: T(`📊 评测不统一，我们搞了个 ${baseName}-Bench。覆盖${t.bench_scope_zh}，从${t.bench_dims_zh}等维度系统评估。我们希望重新定义什么叫「任务做成功了」。`),
          xray: xr.bench.zh,
        },
        {
          text: T(`🔄 闭环没打通，我们提出了 ${baseName}-Loop。统一建模${t.loop_model_zh}，让系统能${t.loop_flow_zh}，把每一次失败变成下一次成功的数据。`),
          xray: xr.loop.zh,
        },
        {
          text: lv === 3
            ? `${T(`🚀 实验结果彻底超出了我们的预期！在${t.sim_metric_zh}全面斩获 SOTA，在${t.real_metric_zh}上从 `)}${S('metric_from', rawFrom)}${T(' 暴涨到 ')}${S('metric_to', rawTo)}${T('！最震撼的是，换成')}${S('surprise_obj', rawSurprise)}${T('之后，模型竟然零样本涌现出惊人的跨场景泛化能力！')}`
            : `${T(`🚀 实验结果也超出了我们的预期。在${t.sim_metric_zh}上取得 SOTA，在${t.real_metric_zh}上从 `)}${S('metric_from', rawFrom)}${T(' 提升到 ')}${S('metric_to', rawTo)}${T('。一个有意思的发现是，换成')}${S('surprise_obj', rawSurprise)}${T('之后，模型依然能完成任务，展现出初步的跨物体泛化能力。')}`,
          xray: xr.results.zh,
        },
        {
          text: `${T('这项工作只是一个起点。我们相信，')}${S('module', rawMod)}${T(`可能是走向${t.vision_zh}的关键一步。`)}`,
          xray: xr.vision.zh,
        },
        {
          text: T(oss.zh),
          xray: oss.xray_zh,
        },
      ];
      return { isEmojiOnly: false, blocks, footerLinks: footerPlain, footerXray: xr.links.zh };
    }

    // === ENGLISH ===
    const footerPlainEn = isMetaSelf
      ? '🌐 Live Generator: https://insomniaaac.github.io/BigBenchGen/ | 💻 GitHub: https://github.com/insomniaaac/BigBenchGen'
      : '📄 Paper | 🌐 Project Page | 💻 GitHub | 🤗 HF Papers';

    const blocksEn = [
      {
        text: lv === 3
          ? `${T('🚨 BREAKING: Excited to unveil ')}${S('name', rawName)}${T(' with ')}${S('org', rawOrg)}${T(' — redefining ' + t.domain_en + '! 🧵👇 🤖🔥')}`
          : `${T('Hi everyone! Excited to share our latest work with ')}${S('org', rawOrg)}${T(': ')}${S('name', rawName)}${T(' 🤖 🧵👇')}`,
        xray: xr.intro.en,
      },
      {
        text: `${T(`Over the past year, we've been asking one question: why can existing ${t.model_type_en} already `)}${S('can_do', rawCan)}${T(', yet still fail to ')}${S('cant_do', rawCant)}${T('?')}`,
        xray: xr.problem.en,
      },
      {
        text: `${T('We trace the bottleneck to scarce data, fragmented evals, and broken feedback loops. Enter ')}${S('name', rawName)}${T(`, a unified framework for ${t.domain_en}:`)}`,
        xray: xr.bottleneck.en,
      },
      {
        text: T(`📦 Scarce data → We built ${baseName}-Dataset, integrating ${t.dataset_sources_en} (${t.dataset_scale_en}) with clean scaling laws.`),
        xray: xr.dataset.en,
      },
      {
        text: T(`📊 Fragmented evals → We introduce ${baseName}-Bench across ${t.bench_scope_en}, redefining what "task success" really means.`),
        xray: xr.bench.en,
      },
      {
        text: T(`🔄 Broken loop → We propose ${baseName}-Loop (${t.loop_model_en}) so the agent can ${t.loop_flow_en}, turning every failure into training fuel.`),
        xray: xr.loop.en,
      },
      {
        text: `${T(`🚀 Results exceeded our expectations: new SOTA on ${t.sim_metric_en}, jumping from `)}${S('metric_from', rawFrom)}${T(' to ')}${S('metric_to', rawTo)}${T(` on ${t.real_metric_en}. Surprisingly, swapping in `)}${S('surprise_obj', rawSurprise)}${T(' works zero-shot out of the box!')}`,
        xray: xr.results.en,
      },
      {
        text: `${T('This is just the beginning. We believe our ')}${S('module', rawMod)}${T(` is a key step toward ${t.vision_en}.`)}`,
        xray: xr.vision.en,
      },
      {
        text: T(oss.en),
        xray: oss.xray_en,
      },
    ];

    return {
      isEmojiOnly: false,
      xhsTitle: `🚀 Introducing ${rawName}: ${rawFrom} → ${rawTo} on ${t.label_en}!`,
      xhsTags: `#BigBenchEra #AIResearch #${baseName} #ComingSoon`,
      blocks: blocksEn,
      footerLinks: footerPlainEn,
      footerXray: xr.links.en,
    };
  }

  function getPlainCopyText() {
    const data = buildCopy('plain');
    if (data.isEmojiOnly) return data.plainText;
    const prefix = state.platform === 'xhs' && data.xhsTitle ? `${data.xhsTitle}\n\n` : '';
    const suffix = state.platform === 'xhs' && data.xhsTags ? `\n\n${data.xhsTags}` : '';
    return `${prefix}${data.blocks.map((b) => b.text).join('\n\n')}\n\n${data.footerLinks}${suffix}`;
  }

  /* ==================== Preview Card Rendering ==================== */

  function getStampHtml() {
    if (!state.xray) return '';
    const isEn = state.lang === 'en';
    if (state.openSource === 'honest') {
      return `<div class="reviewer-stamp">${isEn ? 'REVIEWER #2 · SCORE: 6<br>WAIT, CODE ACTUALLY RUNS?!' : 'REVIEWER #2 · 6 分<br>代码居然真能跑通？！'}</div>`;
    }
    if (state.openSource === 'vaporware') {
      return `<div class="reviewer-stamp">${isEn ? 'REVIEWER #2 · SCORE: 2<br>REPO = 100% TEASER.GIF' : 'REVIEWER #2 · 2 分拒稿<br>仓库里只有一张动图'}</div>`;
    }
    return `<div class="reviewer-stamp">${isEn ? 'REVIEWER #2 · SCORE: 3<br>BENCHMARK INFLATION' : 'REVIEWER #2 · 3 分警告<br>又造新 Bench 自嗨'}</div>`;
  }

  function renderXrayHtml(text, isLight = false) {
    if (!state.xray || !text) return '';
    const pfx = state.lang === 'en' ? '↳ Reviewer #2:' : '↳ 人话翻译：';
    return `<div class="xray-note ${isLight ? 'xray-note-light' : ''}"><span class="xray-prefix">${pfx}</span>${escapeHtml(text)}</div>`;
  }

  function renderInteractiveFourPack() {
    return `
      <div class="four-pack-interactive">
        <button type="button" class="pack-link" data-egg="paper">📄 Paper</button><span>|</span>
        <button type="button" class="pack-link" data-egg="page">🌐 Project Page</button><span>|</span>
        <button type="button" class="pack-link" data-egg="github">💻 GitHub</button><span>|</span>
        <button type="button" class="pack-link" data-egg="hf">🤗 HF Papers</button>
      </div>`;
  }

  function getWatermarkStatus() {
    const isEn = state.lang === 'en';
    if (state.openSource === 'honest') return isEn ? 'All Weights Live' : '代码权重已全开源';
    if (state.openSource === 'vaporware') return isEn ? 'README-Only™' : '仅开源 README.md';
    return isEn ? 'Weights Coming Soon™' : '权重近期 release';
  }

  function renderPreview() {
    const stage = $('#preview-stage');
    const data = buildCopy('html');
    const t = TEMPLATES.tracks[state.track];
    const name = (state.fields.name || t.defaults.name).trim();
    const org = (state.fields.org || t.defaults.org).trim();

    if (data.isEmojiOnly) {
      const stackHtml = state.xray
        ? data.items
            .map(
              (item) => `
              <div class="emoji-decode-row">
                <div class="emoji-decode-icon">${escapeHtml(item.emoji)}</div>
                <div>
                  <div class="emoji-decode-main">${escapeHtml(item.text)}</div>
                  <div class="emoji-decode-truth">🖊️ ${escapeHtml(item.truth)}</div>
                </div>
              </div>`
            )
            .join('')
        : data.items.map((item) => `<div>${escapeHtml(item.emoji)}</div>`).join('');

      stage.innerHTML = `
        <article class="mock-emoji">
          ${getStampHtml()}
          <div class="emoji-header">
            <h3>${escapeHtml(data.headline)}</h3>
            <p>${escapeHtml(data.subline)}</p>
          </div>
          <div class="emoji-stack ${state.xray ? 'decoded' : ''}">${stackHtml}</div>
          <div class="emoji-outro">${escapeHtml(data.outro)}</div>
          <div class="mock-watermark">insomniaaac.github.io/BigBenchGen</div>
        </article>`;
      return;
    }

    if (state.platform === 'x') {
      const blocksHtml = data.blocks
        .map((b) => `<div class="mock-block"><div>${b.text.replace(/\n/g, '<br>')}</div>${renderXrayHtml(b.xray)}</div>`)
        .join('');
      stage.innerHTML = `
        <article class="mock-x">
          ${getStampHtml()}
          <div class="mock-x-head">
            <div class="mock-avatar">${t.icon}</div>
            <div class="mock-x-name-row">
              <span>${escapeHtml(t.defaults.display_name)}</span>
              <span class="x-verified">✓</span>
              <span class="mock-x-handle">${escapeHtml(t.defaults.handle)} · 4m</span>
            </div>
          </div>
          <div class="mock-x-body">${blocksHtml}</div>
          <div class="mock-x-links">${renderInteractiveFourPack()}</div>
          ${renderXrayHtml(data.footerXray)}
          <div class="mock-x-footer">
            <span>💬 48</span><span>🔁 392</span><span>❤️ 1.8K</span><span>📊 112K</span><span>🔖 740</span>
          </div>
          <div class="mock-watermark">BigBenchGen · ${escapeHtml(getWatermarkStatus())}</div>
        </article>`;
      return;
    }

    if (state.platform === 'wechat') {
      const blocksHtml = data.blocks
        .map((b) => `<div class="mock-block"><div>${b.text.replace(/\n/g, '<br>')}</div>${renderXrayHtml(b.xray)}</div>`)
        .join('');
      const groupTitle = state.lang === 'en' ? 'AI & Big-Bench Paper Exchange (498)' : `前沿${t.label_zh.split('/')[0].trim()}与大Bench交流群 (498)`;
      const r1 = state.lang === 'en' ? '🎓 Peer A: Huge congrats! Starred ⭐️ When are weights dropping?' : '🎓 群友 A：太强了老师！已点 Star ⭐️ 请问权重什么时候放？';
      const r2 = state.lang === 'en' ? '🧑‍💻 First Author: Cleaning up the repo right now, coming very soon™! 🙏' : '🧑‍💻 一作博士生：感谢支持！正在日夜整理代码，近期 release！🙏';

      stage.innerHTML = `
        <article class="mock-wechat">
          ${getStampHtml()}
          <div class="mock-wechat-bar"><span>‹ ${escapeHtml(groupTitle)}</span><span>···</span></div>
          <div class="mock-wechat-body">
            <div class="mock-wechat-avatar">${t.icon}</div>
            <div style="flex:1;min-width:0;">
              <div class="mock-wechat-sender">${escapeHtml(org)} · 一作</div>
              <div class="mock-wechat-bubble">
                ${blocksHtml}
                <div style="margin-top:10px;color:#60a5fa;">${renderInteractiveFourPack()}</div>
                ${renderXrayHtml(data.footerXray)}
              </div>
            </div>
          </div>
          <div class="mock-wechat-reply">
            <div class="wechat-mini-reply">${escapeHtml(r1)}</div>
            <div class="wechat-mini-reply">${escapeHtml(r2)}</div>
          </div>
          <div class="mock-watermark" style="padding:0 18px 10px;">BigBenchGen · ${escapeHtml(getWatermarkStatus())}</div>
        </article>`;
      return;
    }

    if (state.platform === 'xhs') {
      const blocksHtml = data.blocks
        .map((b) => `<div class="mock-block"><div>${b.text.replace(/\n/g, '<br>')}</div>${renderXrayHtml(b.xray, true)}</div>`)
        .join('');
      stage.innerHTML = `
        <article class="mock-xhs">
          ${getStampHtml()}
          <div class="mock-xhs-cover">
            <span class="mock-xhs-pill">${t.icon} ${escapeHtml(name)} · 大 Bench 时代速通</span>
            <h3 class="mock-xhs-headline">${escapeHtml(data.xhsTitle)}</h3>
          </div>
          <div class="mock-xhs-body">
            ${blocksHtml}
            <div style="margin-top:10px;color:#0047ff;">${renderInteractiveFourPack()}</div>
            ${renderXrayHtml(data.footerXray, true)}
            <div class="mock-xhs-tags">${escapeHtml(data.xhsTags)}</div>
          </div>
          <div class="mock-xhs-footer">
            <span>❤️ 3.4k &nbsp; ⭐ 6.1k &nbsp; 💬 428</span>
            <span>BigBenchGen · ${escapeHtml(getWatermarkStatus())}</span>
          </div>
        </article>`;
      return;
    }

    // WeChat Moments
    const blocksHtml = data.blocks
      .map((b) => `<div class="mock-block"><div>${b.text.replace(/\n/g, '<br>')}</div>${renderXrayHtml(b.xray, true)}</div>`)
      .join('');
    stage.innerHTML = `
      <article class="mock-moments">
        ${getStampHtml()}
        <div class="moments-row">
          <div class="moments-avatar">${t.icon}</div>
          <div class="moments-main">
            <div class="moments-name">${escapeHtml(org)} · ${escapeHtml(name)}</div>
            <div class="moments-content">${blocksHtml}</div>
            <div class="moments-linkcard">
              <div class="moments-link-icon">📄</div>
              <div style="min-width:0;">
                <strong>${escapeHtml(name)}: Towards General ${escapeHtml(state.lang === 'en' ? t.vision_en : t.vision_zh)}</strong>
                <div style="font-size:12px;color:#0047ff;">${renderInteractiveFourPack()}</div>
              </div>
            </div>
            ${renderXrayHtml(data.footerXray, true)}
            <div class="moments-meta">${state.lang === 'en' ? 'Lab Desk · 03:42 AM' : '某高校实验室工位 · 凌晨 03:42'}</div>
            <div class="moments-social">
              <div class="moments-likes">${state.lang === 'en' ? '♡ Advisor, Reviewer #2, Lab Mate, GPU #7' : '♡ 导师, Reviewer #2, 隔壁组卷王, 同门小王, 实验室 A100'}</div>
              <div class="moments-comment">${state.lang === 'en' ? '<strong>Advisor</strong>: Good job. Present this + 3 new ablations at Monday group meeting.' : '<strong>导师</strong>：不错，下周一组会展开讲讲，顺便把消融实验再补三组。'}</div>
              <div class="moments-comment">${state.lang === 'en' ? '<strong>Lab Mate</strong>: Be honest, was the demo clip Take #47 at 4x speed?' : '<strong>同门小王</strong>：老实交代，主页那条一镜到底是不是拍到第 47 次才没掉地上🐶'}</div>
            </div>
            <div class="mock-watermark" style="color:#71717a;">BigBenchGen · ${escapeHtml(getWatermarkStatus())}</div>
          </div>
        </div>
      </article>`;
  }

  /* ==================== Floating Inline Slot Editor ==================== */

  function openSlotPopover(slotKey, anchorEl) {
    state.activeSlot = slotKey;
    const pop = $('#slot-popover');
    const dict = I18N[state.lang];
    $('#pop-label').textContent = dict.slot_names[slotKey] || slotKey;
    const input = $('#pop-input');
    input.value = state.fields[slotKey] || '';

    const poolObj = (TEMPLATES.slotPools && TEMPLATES.slotPools[slotKey]) || {};
    const list = (state.lang === 'en' ? poolObj.en : poolObj.zh) || [];
    $('#pop-chips').innerHTML = list
      .map((item) => `<button type="button" class="pop-chip" data-val="${escapeHtml(item)}">${escapeHtml(item)}</button>`)
      .join('');

    pop.classList.remove('hidden');

    const rect = anchorEl.getBoundingClientRect();
    const popW = Math.min(360, window.innerWidth - 24);
    let left = rect.left;
    if (left + popW > window.innerWidth - 12) left = window.innerWidth - popW - 12;
    if (left < 12) left = 12;

    let top = rect.bottom + 8;
    const popH = pop.offsetHeight || 210;
    if (top + popH > window.innerHeight - 12) {
      top = Math.max(12, rect.top - popH - 8);
    }

    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
    input.focus();
    input.select();
  }

  function closePopover() {
    state.activeSlot = null;
    $('#slot-popover').classList.add('hidden');
  }

  /* ==================== Native 2x Retina Poster PNG Exporter ==================== */

  function wrapCanvasText(ctx, text, maxWidth) {
    const lines = [];
    for (const para of String(text || '').split('\n')) {
      if (!para) {
        lines.push('');
        continue;
      }
      let cur = '';
      const chars = Array.from(para);
      for (const ch of chars) {
        const test = cur + ch;
        if (ctx.measureText(test).width > maxWidth && cur.length > 0) {
          const sp = cur.lastIndexOf(' ');
          if (/[A-Za-z0-9]/.test(ch) && sp > cur.length * 0.55) {
            lines.push(cur.slice(0, sp));
            cur = cur.slice(sp + 1) + ch;
          } else {
            lines.push(cur);
            cur = ch;
          }
        } else {
          cur = test;
        }
      }
      if (cur) lines.push(cur);
    }
    return lines;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function exportCardToPNG() {
    const data = buildCopy('plain');
    const t = TEMPLATES.tracks[state.track];
    const name = (state.fields.name || t.defaults.name).trim();
    const org = (state.fields.org || t.defaults.org).trim();
    const isLight = state.platform === 'xhs' || state.platform === 'moments';

    const scale = 2;
    const width = 760;
    const padX = 42;
    const innerW = width - padX * 2;
    const bg = data.isEmojiOnly
      ? '#0d0f14'
      : state.platform === 'x'
        ? '#000000'
        : state.platform === 'wechat'
          ? '#181818'
          : '#ffffff';
    const textMain = isLight ? '#18181b' : '#e7e9ea';
    const textMuted = isLight ? '#64748b' : '#71767b';
    const fontFamily = '"Noto Sans SC", -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';

    const mCanvas = document.createElement('canvas');
    const mctx = mCanvas.getContext('2d');
    const ops = [];
    let y = 36;

    if (data.isEmojiOnly) {
      ops.push({ type: 'center', text: data.headline, y: y + 28, font: `900 30px ${fontFamily}`, color: '#ffe600' });
      y += 46;
      ops.push({ type: 'center', text: data.subline, y: y + 18, font: `600 16px ${fontFamily}`, color: '#cbd5e1' });
      y += 42;
      if (!state.xray) {
        for (const it of data.items) {
          ops.push({ type: 'center', text: it.emoji, y: y + 30, font: `400 34px ${fontFamily}`, color: '#ffffff' });
          y += 50;
        }
      } else {
        for (const it of data.items) {
          mctx.font = `700 16px ${fontFamily}`;
          const mLines = wrapCanvasText(mctx, it.text, innerW - 92);
          mctx.font = `500 14px ${fontFamily}`;
          const tLines = wrapCanvasText(mctx, `🖊️ ${it.truth}`, innerW - 92);
          const bh = 22 + mLines.length * 23 + tLines.length * 20;
          ops.push({ type: 'box', x: padX, y, w: innerW, h: bh, r: 10, fill: '#171b26', stroke: '#2d3548' });
          ops.push({ type: 'left', text: it.emoji, x: padX + 16, y: y + 34, font: `400 22px ${fontFamily}`, color: '#fff' });
          let ly = y + 25;
          for (const l of mLines) {
            ops.push({ type: 'left', text: l, x: padX + 80, y: ly, font: `700 16px ${fontFamily}`, color: '#f8fafc' });
            ly += 23;
          }
          for (const l of tLines) {
            ops.push({ type: 'left', text: l, x: padX + 80, y: ly, font: `500 14px ${fontFamily}`, color: '#fda4af' });
            ly += 20;
          }
          y += bh + 10;
        }
      }
      ops.push({ type: 'center', text: data.outro, y: y + 28, font: `900 24px ${fontFamily}`, color: '#ffe600' });
      y += 52;
    } else {
      if (state.platform === 'xhs') {
        ops.push({ type: 'box', x: 0, y: 0, w: width, h: 126, r: 0, fill: '#ff2442', stroke: '#0d0f14' });
        ops.push({ type: 'left', text: `${t.icon} ${name} · 大 Bench 时代速通`, x: padX, y: 40, font: `800 14px ${fontFamily}`, color: '#ffe600' });
        mctx.font = `900 23px ${fontFamily}`;
        wrapCanvasText(mctx, data.xhsTitle, innerW).slice(0, 2).forEach((l, i) => {
          ops.push({ type: 'left', text: l, x: padX, y: 74 + i * 30, font: `900 23px ${fontFamily}`, color: '#ffffff' });
        });
        y = 152;
      } else {
        const hTitle = state.platform === 'x'
          ? `${t.icon}  ${t.defaults.display_name}  ✓`
          : `${t.icon}  ${org} · ${name}`;
        const hSub = state.platform === 'x' ? `${t.defaults.handle} · 4m` : 'Lab Desk · 03:42 AM';
        ops.push({ type: 'left', text: hTitle, x: padX, y: y + 18, font: `800 18px ${fontFamily}`, color: textMain });
        ops.push({ type: 'left', text: hSub, x: padX, y: y + 40, font: `500 14px ${fontFamily}`, color: textMuted });
        y += 64;
      }

      const bFont = `400 17px ${fontFamily}`;
      for (const b of data.blocks) {
        mctx.font = bFont;
        for (const l of wrapCanvasText(mctx, b.text, innerW)) {
          ops.push({ type: 'left', text: l, x: padX, y: y + 17, font: bFont, color: textMain });
          y += 27;
        }
        if (state.xray && b.xray) {
          const xFont = `600 14px ${fontFamily}`;
          mctx.font = xFont;
          const pfx = state.lang === 'en' ? '↳ Reviewer #2: ' : '↳ 人话翻译：';
          const xLines = wrapCanvasText(mctx, pfx + b.xray, innerW - 24);
          const xh = 16 + xLines.length * 21;
          ops.push({
            type: 'box',
            x: padX,
            y: y + 4,
            w: innerW,
            h: xh,
            r: 6,
            fill: isLight ? '#fff1f2' : 'rgba(225,29,72,0.16)',
            stroke: '#e11d48',
          });
          let xy = y + 24;
          for (const xl of xLines) {
            ops.push({ type: 'left', text: xl, x: padX + 12, y: xy, font: xFont, color: isLight ? '#be123c' : '#fda4af' });
            xy += 21;
          }
          y += xh + 10;
        }
        y += 12;
      }

      y += 8;
      ops.push({ type: 'left', text: data.footerLinks, x: padX, y: y + 14, font: `700 15px ${fontFamily}`, color: '#0047ff' });
      y += 32;
    }

    const totalH = y + 42;
    const canvas = document.createElement('canvas');
    canvas.width = width * scale;
    canvas.height = totalH * scale;
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, totalH);
    ctx.strokeStyle = '#0d0f14';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, width - 4, totalH - 4);

    for (const op of ops) {
      if (op.type === 'box') {
        roundRect(ctx, op.x, op.y, op.w, op.h, op.r);
        ctx.fillStyle = op.fill;
        ctx.fill();
        if (op.stroke) {
          ctx.strokeStyle = op.stroke;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      } else if (op.type === 'left') {
        ctx.font = op.font;
        ctx.fillStyle = op.color;
        ctx.textAlign = 'left';
        ctx.fillText(op.text, op.x, op.y);
      } else if (op.type === 'center') {
        ctx.font = op.font;
        ctx.fillStyle = op.color;
        ctx.textAlign = 'center';
        ctx.fillText(op.text, width / 2, op.y);
      }
    }

    // Draw Reviewer #2 Rotated Stamp on Canvas if X-Ray ON
    if (state.xray) {
      ctx.save();
      ctx.translate(width - 135, 52);
      ctx.rotate(-0.12);
      roundRect(ctx, -96, -24, 192, 48, 5);
      ctx.fillStyle = 'rgba(255, 241, 242, 0.95)';
      ctx.fill();
      ctx.strokeStyle = '#e11d48';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = '#e11d48';
      ctx.font = `800 12px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText('REVIEWER #2 · SCORE: 3', 0, -4);
      ctx.fillText(state.openSource === 'vaporware' ? '100% TEASER.GIF' : 'BENCHMARK INFLATION', 0, 14);
      ctx.restore();
    }

    // Crisp bottom watermark
    ctx.textAlign = 'right';
    ctx.font = `700 12px "JetBrains Mono", ui-monospace, monospace`;
    ctx.fillStyle = isLight ? '#52525b' : '#94a3b8';
    ctx.fillText(`BigBenchGen · insomniaaac.github.io/BigBenchGen · ${getWatermarkStatus()}`, width - padX, totalH - 16);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `BigBenchGen-${name.replace(/[^a-zA-Z0-9_-]/g, '') || 'paper'}-${state.platform}${state.xray ? '-xray' : ''}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast(state.lang === 'en' ? '📸 2x Poster PNG exported!' : '📸 2x 高清梗图已导出！直接甩进群里吧');
  }

  /* ==================== Clipboard & AI Prompt ==================== */

  async function copyText(text, msg) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    showToast(msg);
  }

  function buildAIPrompt() {
    const t = TEMPLATES.tracks[state.track];
    const abs = ($('#in-abstract').value || '').trim();
    const fallback = getPlainCopyText();
    if (state.lang === 'en') {
      return `Rewrite my paper into a viral ${state.platform.toUpperCase()} announcement using the exact "Big-Bench Era Formula" (Hype: ${state.hypeLevel}/3, Open-Source: ${state.openSource}):
1. 🤖 Hook: "Why can existing ${t.model_type_en} already [X], yet still fail to [Y]?"
2. Frame 3 bottlenecks → unified framework
3. 📦 Dataset + scaling trend, 📊 Benchmark redefining task success, 🔄 Closed-loop self-improvement
4. 🚀 SOTA jump + one surprising zero-shot OOD object generalization
5. One-line grand vision + 🙏 Open-source CTA + 📄 Paper | 🌐 Project Page | 💻 GitHub | 🤗 HF Papers

My paper abstract / notes:
${abs || fallback}`;
    }
    return `请把下面这篇论文改写为一篇传播力极强的【${I18N.zh.platforms[state.platform]}】宣传稿（配方：${t.label_zh} · ${I18N.zh.hype_badges[state.hypeLevel]} · ${TEMPLATES.openSourceOptions[state.openSource].label_zh}）。

严格套用「大 Bench 时代万能公式」：
1. 🤖 借贵群破冰 + 灵魂反问（“为什么现有的 XX 已经能……却还不能……”）
2. 点出三大瓶颈（数据不够、评测不统一、闭环没打通），引出统一框架
3. 📦 XX-Dataset（多源数据+Scaling） + 📊 XX-Bench（重新定义成功） + 🔄 XX-Loop（失败变数据）
4. 🚀 SOTA 涨点幅度 + 一个换成意外物体依然成功的泛化彩蛋
5. 一句话升华到${t.vision_zh} + 🙏 开源节奏与求 Star + 底部四件套：📄 Paper | 🌐 Project Page | 💻 GitHub | 🤗 HF Papers

我的论文摘要 / 核心信息：
${abs || fallback}`;
  }

  /* ==================== Event Bindings ==================== */

  function bindEvents() {
    // Language switch
    $('#btn-lang').addEventListener('click', () => {
      state.lang = state.lang === 'zh' ? 'en' : 'zh';
      if (state.presetIndex >= 0) {
        applyPreset(state.presetIndex, false);
      } else {
        applyTrackDefaults(state.track);
      }
      applyI18n();
      renderObservatory(LIVE_STATS);
      renderAll();
    });

    // Empirical drawer
    $('#btn-toggle-report').addEventListener('click', () => {
      const hidden = $('#obs-drawer').classList.toggle('hidden');
      $('#btn-toggle-report').setAttribute('aria-expanded', String(!hidden));
      $('#btn-toggle-report span').textContent = hidden
        ? I18N[state.lang].toggle_report
        : I18N[state.lang].hide_report;
    });

    $('#btn-sync-hf').addEventListener('click', liveSyncHuggingFace);

    // Random & Meta-Self buttons
    $('#btn-random').addEventListener('click', () => {
      const n = TEMPLATES.randomPresets.length;
      let next = Math.floor(Math.random() * n);
      if (next === state.presetIndex) next = (next + 1) % n;
      applyPreset(next, true);
    });

    $('#btn-meta-self').addEventListener('click', () => {
      const idx = TEMPLATES.randomPresets.findIndex((p) => p.name === 'BigBenchGen');
      if (idx >= 0) applyPreset(idx, false);
      showToast(state.lang === 'en' ? '🤡 Loaded Meta-Hype for BigBenchGen itself!' : '🤡 已装填本网站套娃宣发稿（自带在线链接，可直接发群引流！）');
    });

    // Preset chips
    $('#preset-chips').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-preset]');
      if (chip) applyPreset(Number(chip.getAttribute('data-preset')), true);
    });

    // Platform tabs
    $('#platform-selector').addEventListener('click', (e) => {
      const tab = e.target.closest('[data-platform]');
      if (!tab) return;
      state.platform = tab.getAttribute('data-platform');
      if (state.platform !== 'emoji' && state.hypeLevel === 4) state.hypeLevel = 2;
      $('#easter-inspector').classList.add('hidden');
      closePopover();
      renderAll();
    });

    // Reviewer #2 toggle
    $('#btn-xray').addEventListener('click', () => {
      state.xray = !state.xray;
      renderAll();
    });

    // Track selector
    $('#track-selector').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-track]');
      if (!btn) return;
      state.presetIndex = -1;
      applyTrackDefaults(btn.getAttribute('data-track'));
      closePopover();
      renderAll();
    });

    // Hype segmented selector
    $('#hype-selector').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-hype]');
      if (!btn) return;
      state.hypeLevel = Number(btn.getAttribute('data-hype'));
      closePopover();
      renderAll();
    });

    // OSS selector
    $('#oss-selector').addEventListener('click', (e) => {
      const card = e.target.closest('[data-oss]');
      if (!card) return;
      state.openSource = card.getAttribute('data-oss');
      renderAll();
    });

    // Reset
    $('#btn-reset').addEventListener('click', () => {
      state.xray = false;
      state.platform = 'x';
      applyPreset(0, false);
      showToast(state.lang === 'en' ? 'Reset to classic formula' : '已恢复经典配方');
    });

    // Delegated clicks inside Live Preview Card (Inline Cloze Slots + 4-Pack Easter Eggs!)
    $('#preview-stage').addEventListener('click', (e) => {
      const slotEl = e.target.closest('[data-slot]');
      if (slotEl) {
        e.stopPropagation();
        openSlotPopover(slotEl.getAttribute('data-slot'), slotEl);
        return;
      }

      const eggBtn = e.target.closest('[data-egg]');
      if (eggBtn) {
        const kind = eggBtn.getAttribute('data-egg');
        const key = kind === 'github' ? `github_${state.openSource}` : kind;
        const eggObj = TEMPLATES.fourPackEasterEggs && TEMPLATES.fourPackEasterEggs[key];
        if (eggObj) {
          const msg = state.lang === 'en' ? eggObj.en : eggObj.zh;
          const box = $('#easter-inspector');
          box.innerHTML = `<span>${escapeHtml(msg)}</span><button type="button" class="easter-close" aria-label="Close">✕</button>`;
          box.classList.remove('hidden');
          box.querySelector('.easter-close').addEventListener('click', () => box.classList.add('hidden'));
          showToast(msg);
        }
      }
    });

    // Popover interactions
    $('#pop-input').addEventListener('input', (e) => {
      if (!state.activeSlot) return;
      state.fields[state.activeSlot] = e.target.value;
      renderPreview();
    });

    $('#pop-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === 'Escape') {
        closePopover();
      }
    });

    $('#pop-roll').addEventListener('click', () => {
      if (!state.activeSlot) return;
      const poolObj = (TEMPLATES.slotPools && TEMPLATES.slotPools[state.activeSlot]) || {};
      const list = (state.lang === 'en' ? poolObj.en : poolObj.zh) || [];
      if (!list.length) return;
      const cur = state.fields[state.activeSlot];
      const candidates = list.filter((x) => x !== cur);
      const pick = candidates[Math.floor(Math.random() * candidates.length)] || list[0];
      state.fields[state.activeSlot] = pick;
      $('#pop-input').value = pick;
      renderPreview();
    });

    $('#pop-chips').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-val]');
      if (!chip || !state.activeSlot) return;
      const val = chip.getAttribute('data-val');
      state.fields[state.activeSlot] = val;
      $('#pop-input').value = val;
      renderPreview();
    });

    $('#pop-close').addEventListener('click', closePopover);

    document.addEventListener('click', (e) => {
      const pop = $('#slot-popover');
      if (!pop.classList.contains('hidden') && !pop.contains(e.target) && !e.target.closest('[data-slot]')) {
        closePopover();
      }
    });

    // Export / Copy actions
    $('#btn-export-png').addEventListener('click', exportCardToPNG);

    $('#btn-copy').addEventListener('click', () => {
      copyText(getPlainCopyText(), state.lang === 'en' ? '📋 Copied announcement!' : '📋 宣发全文已复制！可直接群发学术群');
    });

    $('#btn-copy-cipher').addEventListener('click', () => {
      const cipher = state.lang === 'en'
        ? 'The Big-Bench Era Formula\nTemplate speedrun\n🤖\n📦\n📊\n🔄\n🚀\n🙏\n📄 🌐 💻 🤗\nIYKYK?'
        : '大bench时代的万能公式\n套公式就是快啊\n🤖\n📦\n📊\n🔄\n🚀\n🙏\n📄 🌐 💻 🤗\n懂？';
      copyText(cipher, state.lang === 'en' ? '🔐 Emoji Cipher copied!' : '🔐 纯 Emoji 暗号已复制，懂？');
    });

    $('#btn-copy-prompt').addEventListener('click', () => {
      copyText(buildAIPrompt(), state.lang === 'en' ? '🤖 Copied AI Rewrite Prompt!' : '🤖 满级套公式咒语已复制！丢给大模型即可');
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
