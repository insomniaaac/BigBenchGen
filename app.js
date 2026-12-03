/* BigBenchGen v3.3 — Sharp Academic Satire, Platform-Native Voices, Full 24 Coherent Trilogies, Live BBI & 2x QR Poster */

(() => {
  'use strict';

  const I18N = {
    zh: {
      page_title: 'BigBenchGen — 大 Bench 时代的万能公式 & BBI 指数',
      jump_bbi: 'BBI 大盘',
      sync_hf: '实时重算 BBI',
      sync_hf_board: '立即重算今日 BBI',
      syncing_hf: '直连 HF 中...',
      star_repo: 'GitHub Star',
      hero_t1: '大 Bench 时代的',
      hero_t2: '万能公式',
      hero_sub: '套公式就是快啊 —— 戳卡片里的【高亮词槽】改字或摇梗，30 秒体面群发 38 个学术群。',
      random_btn: '摇一篇顶会',
      meta_btn: '套娃宣发本网站',
      xray_btn: '🖊️ Reviewer #2 红笔批注',
      cipher_select_label: '🔐 选择学术摩尔斯电码流派（共 8 套）：',
      roll_cipher: '换套暗号',
      slot_tip: '💡 点击正文任意【高亮词槽】可直接改字或单独摇梗；底部四件套链接也能点开验货',
      btn_png: '导出带二维码高清海报 (PNG)',
      btn_copy: '复制全文',
      copy_cipher: '复制当前暗号',
      ctrl_title: '炼丹炉配方旋钮（8 大赛道）',
      reset: '重置配方',
      label_track: '学科赛道配方',
      label_hype: '含饼量档位',
      hype_1: '卑微博士',
      hype_2: '顶会标准',
      hype_3: '融资画饼',
      hype_4: '纯暗号',
      label_oss: '开源诚意度',
      receipt_title: '🧾 宣发含饼量实时体检单',
      abs_summary: '真有论文要发？粘贴摘要一键套公式',
      btn_prompt: '复制满级 AI 改写咒语',
      bbi_h2: '大 Bench 指数（简称 BBI）',
      bbi_composite_label: 'BBI 综合泡沫指数',
      z_1: '0 冷静期',
      z_2: '50 灌水期',
      z_3: '75 大Bench时代',
      z_4: '100 全员AGI',
      c_bench_desc: 'HF 热文造榜覆盖率',
      c_soon_desc: 'README 量子开源画饼率',
      c_colon_desc: '“XX: Subtitle” 冒号起名率',
      c_pack_desc: 'Paper/主页/GitHub/HF 标配率',
      buzz_title: '🔥 高频黑话涨停榜（HF Daily Papers）',
      arxiv_title: '📡 八大学科赛道 BBI 分指排行（arXiv 实测）',
      emoji_title: '🚧 开源 README 高频 Emoji 与真实待办画饼池',
      pop_roll: '换个梗',
      footer_tagline: '代码已 100% 真开源，更多冷门方向黑话近期 release™',
      pr_link: '提交你领域的黑话 PR',
      expand_presets: '展开全部 24 套配方 ▾',
      collapse_presets: '收起配方 ▴',
      hype_badges: {
        1: 'Lv.1 礼貌克制版',
        2: 'Lv.2 标准顶会范',
        3: 'Lv.3 重磅画饼版',
        4: 'Lv.4 纯暗号脱水',
      },
      platforms: {
        x: '𝕏 推文',
        wechat: '💬 微信群',
        xhs: '📕 小红书',
        moments: '⭕ 朋友圈',
        emoji: '🔐 Emoji 暗号流派',
      },
      slot_names: {
        name: '工作英文名 / 缩写',
        org: '联合高校 / 机构',
        can_do: '现有方法已经能做……',
        cant_do: '却还不能做……（灵魂痛点）',
        module: '本次新增核心模块',
        metric_from: 'Baseline 原指标',
        metric_to: '暴涨后指标',
        surprise_obj: '意外泛化物体 / 彩蛋',
      },
    },
    en: {
      page_title: 'BigBenchGen — Master Formula & Big Bench Index (BBI)',
      jump_bbi: 'BBI Index',
      sync_hf: 'Live BBI Sync',
      sync_hf_board: 'Recalculate Today BBI',
      syncing_hf: 'Syncing HF...',
      star_repo: 'GitHub Star',
      hero_t1: 'The Big-Bench Era ',
      hero_t2: 'Master Formula',
      hero_sub: 'Copy-paste speedrun — click any [highlighted slot] to edit or roll a lab cliché, then blast 38 group chats in 30s.',
      random_btn: 'Roll a Paper',
      meta_btn: 'Meta-Hype This Site',
      xray_btn: '🖊️ Reviewer #2 Red Pen',
      cipher_select_label: '🔐 Choose Academic Emoji Cipher School (8 Styles):',
      roll_cipher: 'Roll Cipher',
      slot_tip: '💡 Click any [highlighted phrase] inside the post to edit or roll a joke; click the 4 footer links to inspect the repo',
      btn_png: 'Export HD Poster + QR (PNG)',
      btn_copy: 'Copy Text',
      copy_cipher: 'Copy Active Cipher',
      ctrl_title: 'Alchemy Dials (8 Tracks)',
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
      bbi_h2: 'Big Bench Index (BBI)',
      bbi_composite_label: 'BBI Composite Hype Score',
      z_1: '0 Calm',
      z_2: '50 SOTA-Farming',
      z_3: '75 Big-Bench Era',
      z_4: '100 Pure AGI',
      c_bench_desc: 'HF Papers mentioning Bench',
      c_soon_desc: 'README Coming Soon™ Rate',
      c_colon_desc: '"XX: Subtitle" Colon Naming',
      c_pack_desc: '4-Link Sacred Footer Rate',
      buzz_title: '🔥 Top Buzzword Tickers (HF Daily Papers)',
      arxiv_title: '📡 8-Track arXiv Sub-BBI Leaderboard',
      emoji_title: '🚧 Top README Emojis & Real "Coming Soon" TODOs',
      pop_roll: 'Roll Joke',
      footer_tagline: '100% real open-source code · more niche field clichés coming soon™',
      pr_link: 'Submit a PR with Your Field Clichés',
      expand_presets: 'Show All 24 Presets ▾',
      collapse_presets: 'Collapse ▴',
      hype_badges: {
        1: 'Lv.1 Humble PhD',
        2: 'Lv.2 Standard Top-Conf',
        3: 'Lv.3 VC Keynote Hype',
        4: 'Lv.4 Pure Emoji Cipher',
      },
      platforms: {
        x: '𝕏 Thread',
        wechat: '💬 Group Chat',
        xhs: '📕 RedNote',
        moments: '⭕ Moments',
        emoji: '🔐 8 Emoji Ciphers',
      },
      slot_names: {
        name: 'Paper Acronym',
        org: 'Lab / Institution',
        can_do: 'Existing models can already...',
        cant_do: 'Yet still fail to...',
        module: 'Newly Added Module',
        metric_from: 'Baseline Score',
        metric_to: 'Our SOTA Score',
        surprise_obj: 'Unseen OOD Object / Highlight',
      },
    },
  };

  const state = {
    lang: 'zh',
    track: 'embodied',
    platform: 'wechat', // Start on WeChat or X — let's default to X, user clicks freely
    emojiPack: 'vla_classic',
    hypeLevel: 2,
    openSource: 'quantum',
    xray: false,
    presetIndex: 0,
    showAllPresets: false,
    shuffleDeck: [],
    activeSlot: null,
    liveSyncedAt: null,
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
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ==================== Non-Repeating 24-Preset Shuffle Deck ==================== */

  function nextFromDeck() {
    const total = TEMPLATES.randomPresets.length;
    if (!state.shuffleDeck.length) {
      const indices = Array.from({ length: total }, (_, i) => i).filter((i) => i !== state.presetIndex);
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      state.shuffleDeck = indices;
    }
    return state.shuffleDeck.pop();
  }

  /* ==================== Initialization + Auto-Live Today BBI Sync ==================== */

  async function init() {
    state.platform = 'x';
    try {
      const bust = Date.now();
      const [tplRes, statRes] = await Promise.all([
        fetch(`./data/templates.json?v=3.3`, { cache: 'no-store' }),
        fetch(`./data/live_stats.json?t=${bust}`, { cache: 'no-store' }),
      ]);
      TEMPLATES = await tplRes.json();
      LIVE_STATS = await statRes.json();
    } catch (err) {
      console.error(err);
      return;
    }

    applyPreset(0, false);
    renderBBIBoard(LIVE_STATS, false);
    bindEvents();
    applyI18n();
    renderAll();

    // Automatically refresh today's BBI live from HuggingFace API right on page load!
    liveSyncHuggingFace(true);
  }

  function applyTrackDefaults(trackId) {
    const t = TEMPLATES.tracks[trackId];
    if (!t) return;
    state.track = trackId;
    if (t.defaultEmojiPack && TEMPLATES.emojiPacks[t.defaultEmojiPack]) {
      state.emojiPack = t.defaultEmojiPack;
    }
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
    const t = TEMPLATES.tracks[p.track];
    if (t && t.defaultEmojiPack) state.emojiPack = t.defaultEmojiPack;
    state.openSource = p.openSource || 'quantum';
    state.hypeLevel = p.hypeLevel || 2;
    if (state.platform === 'emoji') state.platform = 'x';
    const isEn = state.lang === 'en';
    state.fields.name = p.name;
    state.fields.org = isEn ? p.org_en : p.org;
    state.fields.can_do = isEn ? p.can_do_en : p.can_do;
    state.fields.cant_do = isEn ? p.cant_do_en : p.cant_do;
    state.fields.module = isEn ? p.module_en : p.module;
    state.fields.metric_from = isEn && p.metric_from_en ? p.metric_from_en : p.metric_from;
    state.fields.metric_to = isEn && p.metric_to_en ? p.metric_to_en : p.metric_to;
    state.fields.surprise_obj = isEn ? p.surprise_obj_en : p.surprise_obj;
    $('#easter-inspector').classList.add('hidden');
    closePopover();
    renderAll();

    if (notify) {
      showToast(isEn ? `🎲 Rolled (${idx + 1}/${TEMPLATES.randomPresets.length}): ${p.name}` : `🎲 已摇出顶会 (${idx + 1}/${TEMPLATES.randomPresets.length})：${p.name}`);
    }
  }

  function renderSelectors() {
    const isEn = state.lang === 'en';
    const allPresets = TEMPLATES.randomPresets;
    $('#preset-counter').textContent = `${state.presetIndex >= 0 ? state.presetIndex + 1 : 1}/${allPresets.length}`;

    // Show 8 featured presets (plus active preset if beyond 8) OR all 24 when expanded — ZERO edge clipping!
    const visibleIndices = state.showAllPresets
      ? allPresets.map((_, i) => i)
      : (() => {
          const base = allPresets.map((p, i) => (p.featured ? i : -1)).filter((i) => i >= 0);
          if (state.presetIndex >= 0 && !base.includes(state.presetIndex)) {
            base.push(state.presetIndex);
          }
          return base;
        })();

    $('#preset-chips').innerHTML = visibleIndices
      .map((idx) => {
        const p = allPresets[idx];
        const tag = isEn && p.tag_en ? p.tag_en : p.tag;
        return `<button type="button" class="preset-chip ${idx === state.presetIndex ? 'active' : ''}" data-preset="${idx}">${escapeHtml(tag)} · ${escapeHtml(p.name)}</button>`;
      })
      .join('');

    $('#preset-more-label').textContent = state.showAllPresets
      ? I18N[state.lang].collapse_presets
      : I18N[state.lang].expand_presets;

    // 8 uniform single-line Track buttons
    $('#track-selector').innerHTML = Object.values(TEMPLATES.tracks)
      .map((t) => {
        const label = isEn ? t.label_en : t.label_zh;
        return `<button type="button" class="seg-btn ${t.id === state.track ? 'active' : ''}" data-track="${t.id}" title="${escapeHtml(label)}">${t.icon} ${escapeHtml(label)}</button>`;
      })
      .join('');

    $$('#hype-selector .hype-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.getAttribute('data-hype')) === state.hypeLevel);
    });
    $('#hype-badge').textContent = I18N[state.lang].hype_badges[state.hypeLevel];

    $('#oss-selector').innerHTML = Object.values(TEMPLATES.openSourceOptions)
      .map((o) => {
        const label = isEn ? o.label_en : o.label_zh;
        const mark = o.id === state.openSource ? '●' : '○';
        return `<button type="button" class="oss-card ${o.id === state.openSource ? 'active' : ''}" data-oss="${o.id}"><span>${escapeHtml(label)}</span><span>${mark}</span></button>`;
      })
      .join('');

    $$('#platform-selector .plat-tab').forEach((tab) => {
      const p = tab.getAttribute('data-platform');
      tab.textContent = I18N[state.lang].platforms[p];
      tab.classList.toggle('active', p === state.platform);
    });

    const isEmojiMode = state.platform === 'emoji' || Number(state.hypeLevel) === 4;
    $('#cipher-pack-bar').classList.toggle('hidden', !isEmojiMode);
    $('#slot-tip-bar').classList.toggle('hidden', isEmojiMode);

    if (isEmojiMode && TEMPLATES.emojiPacks) {
      $('#cipher-pack-chips').innerHTML = Object.values(TEMPLATES.emojiPacks)
        .map((pk) => {
          const label = isEn ? pk.label_en : pk.label_zh;
          return `<button type="button" class="cipher-chip ${pk.id === state.emojiPack ? 'active' : ''}" data-pack="${pk.id}">${pk.icon} ${escapeHtml(label)}</button>`;
        })
        .join('');
    }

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
  }

  function renderAll() {
    renderSelectors();
    renderReceipt();
    renderPreview();
  }

  /* ==================== Big Bench Index (BBI) Main-Page Board ==================== */

  function computeBBIFromHeadline(h) {
    const raw =
      Math.min((h.bench_ratio || 50) / 60.0, 1.15) * 35.0 +
      Math.min((h.coming_soon_ratio || 30) / 40.0, 1.15) * 25.0 +
      Math.min((h.colon_ratio || 65) / 75.0, 1.10) * 20.0 +
      Math.min((h.four_pack_ratio || 50) / 60.0, 1.10) * 20.0;
    return Math.round(Math.min(99.9, Math.max(10.0, raw)) * 10) / 10;
  }

  function getRegimeLabel(bbi, isEn) {
    if (bbi >= 80) return isEn ? '🔥 EXTREME HYPE' : '🔥 红温通胀区';
    if (bbi >= 65) return isEn ? '📈 BIG-BENCH ERA' : '📈 大Bench景气区';
    return isEn ? '🌤️ MILD SOTA' : '🌤️ 温和刷榜区';
  }

  function formatLocalClock(d = new Date()) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }

  function renderBBIBoard(stats, isLive = false) {
    if (!stats) return;
    const h = stats.headline || {};
    const colonStat = (stats.title_formulas || []).find((x) => x.label.includes('Subtitle'));
    const colonRatio = h.colon_ratio ?? (colonStat ? colonStat.ratio : 69.0);
    const bbi = h.bbi_score ?? computeBBIFromHeadline({ ...h, colon_ratio: colonRatio });
    const isEn = state.lang === 'en';
    const totalN = (h.hf_papers_sampled || 100) + (h.readmes_sampled || 54) + (h.arxiv_sampled || 280);

    $('#top-bbi-val').textContent = bbi.toFixed(1);
    $('#ticker-summary').innerHTML = isEn
      ? `${isLive ? '🟢 LIVE TODAY' : 'BBI Index'} · $BENCH <strong>${h.bench_ratio}%</strong> · $SOON <strong>${h.coming_soon_ratio}%</strong> · $COLON <strong>${colonRatio}%</strong> · $4PACK <strong>${h.four_pack_ratio}%</strong>`
      : `${isLive ? '🟢 今日已实时刷新' : '大 Bench 指数实时行情'}：$BENCH <strong>${h.bench_ratio}%</strong> · $SOON <strong>${h.coming_soon_ratio}%</strong> · $COLON <strong>${colonRatio}%</strong> · $4PACK <strong>${h.four_pack_ratio}%</strong>`;

    if ($('#bbi-sync-time')) {
      $('#bbi-sync-time').textContent = isLive && state.liveSyncedAt
        ? (isEn ? `🟢 Live Synced: ${state.liveSyncedAt}` : `🟢 今日实时已同步：${state.liveSyncedAt}`)
        : (isEn ? `Snapshot: ${stats.updated_at}` : `本地快照：${stats.updated_at}`);
    }

    $('#bbi-score-main').textContent = bbi.toFixed(1);
    $('#bbi-meter-fill').style.width = `${Math.min(100, bbi)}%`;
    $('#bbi-regime-tag').textContent = getRegimeLabel(bbi, isEn);
    $('#bbi-sample-pill').textContent = isEn
      ? `n = ${totalN} (${h.hf_papers_sampled} HF + ${h.readmes_sampled} README + ${h.arxiv_sampled} arXiv)`
      : `样本 n = ${totalN}（${h.hf_papers_sampled} HF + ${h.readmes_sampled} 仓库 + ${h.arxiv_sampled} arXiv）`;

    $('#bbi-c-bench').textContent = `${h.bench_ratio}%`;
    $('#bbi-c-soon').textContent = `${h.coming_soon_ratio}%`;
    $('#bbi-c-colon').textContent = `${colonRatio}%`;
    $('#bbi-c-pack').textContent = `${h.four_pack_ratio}%`;

    const buzzList = (stats.buzzwords || []).slice(0, 9);
    const maxR = Math.max(...buzzList.map((b) => b.ratio), 1);
    $('#buzz-bars').innerHTML = buzzList
      .map((b) => {
        const w = Math.max(6, Math.round((b.ratio / maxR) * 100));
        return `
          <div class="emp-bar-row">
            <span class="emp-bar-label" title="${escapeHtml(b.label)}">${escapeHtml(b.label)}</span>
            <div class="emp-bar-track"><div class="emp-bar-fill" style="width:${w}%"></div></div>
            <span class="emp-bar-pct">${b.ratio}%</span>
          </div>`;
      })
      .join('');

    $('#arxiv-tracks').innerHTML = (stats.arxiv_tracks || [])
      .map((t) => {
        const sub = t.track_bbi ?? Math.round((t.bench_ratio * 0.9 + t.framework_ratio * 0.55 + 25) * 10) / 10;
        return `
          <div class="emp-arxiv-row">
            <span class="emp-arxiv-name" title="${escapeHtml(t.name)}">${escapeHtml(t.name)}</span>
            <span class="track-bbi-badge">BBI ${sub} · Bench ${t.bench_ratio}%</span>
          </div>`;
      })
      .join('');

    $('#emoji-cloud').innerHTML = (stats.top_emojis || [])
      .map((e) => `<span class="emp-emoji-chip">${escapeHtml(e.emoji)} ×${e.score}</span>`)
      .join('');

    $('#todo-samples').innerHTML = (stats.anonymized_coming_soon_todos || [])
      .slice(0, 6)
      .map((line) => `<li>- [ ] ${escapeHtml(line)}</li>`)
      .join('');

    $('#source-note').innerHTML = isEn
      ? `Refresh full 8-track snapshot locally via <code>python3 scripts/mine_corpus.py</code>`
      : `本地重跑全量八赛道 BBI 采集：<code>python3 scripts/mine_corpus.py</code>`;
  }

  async function liveSyncHuggingFace(silent = false) {
    const btns = [$('#btn-sync-hf'), $('#btn-sync-hf-2')].filter(Boolean);
    if (!silent) {
      btns.forEach((b) => {
        b.disabled = true;
        const sp = b.querySelector('span');
        if (sp) sp.textContent = I18N[state.lang].syncing_hf;
      });
    }

    try {
      const res = await fetch(`https://huggingface.co/api/daily_papers?limit=100&_=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const papers = await res.json();
      if (!Array.isArray(papers) || !papers.length) throw new Error('Empty HF payload');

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
        ['SOTA', /\b(?:sota|state[- ]of[- ]the[- ]art)\b/i],
      ];
      const buzzwords = defs
        .map(([label, rx]) => {
          const count = texts.filter((t) => rx.test(t)).length;
          return { label, count, ratio: Math.round((count / total) * 1000) / 10 };
        })
        .sort((a, b) => b.count - a.count);

      const colonRatio = Math.round((titles.filter((t) => /^[A-Za-z0-9\-_+]+(?:\s+[A-Za-z0-9\-_+]+)?\s*:/.test(t)).length / total) * 1000) / 10;
      const benchRatio = buzzwords.find((b) => b.label.startsWith('Bench')).ratio;

      const newHeadline = {
        ...LIVE_STATS.headline,
        hf_papers_sampled: total,
        bench_ratio: benchRatio,
        colon_ratio: colonRatio,
      };
      newHeadline.bbi_score = computeBBIFromHeadline(newHeadline);

      LIVE_STATS = {
        ...LIVE_STATS,
        headline: newHeadline,
        buzzwords,
      };
      state.liveSyncedAt = formatLocalClock();
      renderBBIBoard(LIVE_STATS, true);
      // If user is currently viewing BigBenchGen self-promo, update live numbers inside its copy too!
      const activePreset = state.presetIndex >= 0 ? TEMPLATES.randomPresets[state.presetIndex] : null;
      if (activePreset && activePreset.isSelfPromo) renderPreview();

      if (!silent) {
        showToast(state.lang === 'en' ? `⚡ Today's BBI synced: ${newHeadline.bbi_score}!` : `⚡ 今日 BBI 大 Bench 指数已实时重算：${newHeadline.bbi_score}（$BENCH ${benchRatio}%）`);
      }
    } catch {
      if (!silent) {
        showToast(state.lang === 'en' ? 'HF API unreachable; showing local snapshot' : '直连 HF 超时，继续展示实测 BBI 快照');
      }
    } finally {
      if ($('#btn-sync-hf span')) $('#btn-sync-hf span').textContent = I18N[state.lang].sync_hf;
      if ($('#btn-sync-hf-2 span')) $('#btn-sync-hf-2 span').textContent = I18N[state.lang].sync_hf_board;
      btns.forEach((b) => { b.disabled = false; });
    }
  }

  /* ==================== Thermal Receipt ==================== */

  function renderReceipt() {
    const isEn = state.lang === 'en';
    const lv = state.hypeLevel;
    const oss = state.openSource;
    const isSelf = isSelfPromoActive();

    if (isSelf) {
      const h = (LIVE_STATS && LIVE_STATS.headline) || { hf_papers_sampled: 100, readmes_sampled: 54, arxiv_sampled: 280 };
      const totalN = (h.hf_papers_sampled || 100) + (h.readmes_sampled || 54) + (h.arxiv_sampled || 280);
      $('#receipt-rows').innerHTML = isEn
        ? `
          <div class="receipt-row"><span>Actual Code Ratio</span><strong>100% (Zero Vaporware)</strong></div>
          <div class="receipt-row"><span>BBI Empirical Backing</span><strong>${totalN} Live Public Samples</strong></div>
          <div class="receipt-row"><span>Meta-Irony Level</span><strong class="warn">99.9% (Built an Index!)</strong></div>
          <div class="receipt-row"><span>Lab Slacking Hazard</span><strong>🔥 Hide From PI</strong></div>`
        : `
          <div class="receipt-row"><span>仓库真代码含量</span><strong>100%（真不止动图）</strong></div>
          <div class="receipt-row"><span>BBI 实测样本量</span><strong>${totalN} 篇公开 API 实测</strong></div>
          <div class="receipt-row"><span>屠龙变恶龙指数</span><strong class="warn">99.9%（反手造了大盘）</strong></div>
          <div class="receipt-row"><span>实验室摸鱼危害</span><strong>🔥 建议防导师查岗</strong></div>`;
      $('#receipt-verdict').textContent = isEn
        ? 'Verdict: Weaponized paper-hype satire backed by 100% real code. Reviewer #2 reluctantly concedes a Strong Accept.'
        : '诊断：用论文八股文套娃宣发论文八股生成器，连 Reviewer #2 都气笑着给了 8 分，直接贴群开炸！';
      return;
    }

    const hypePurity = Math.min(99.9, (lv === 1 ? 26 : lv === 2 ? 68 : lv === 3 ? 94 : 99) + (oss === 'vaporware' ? 5.8 : oss === 'quantum' ? 2.4 : -12));
    const estStars = lv === 1 ? (oss === 'honest' ? '★ 620' : '★ 180') : lv === 2 ? '★ 1,140' : lv === 3 ? '★ 2,890' : '★ 4,200';
    const askWeights = oss === 'honest' ? '0.0%' : oss === 'quantum' ? '96.8%' : '99.9%';
    const pyRatio = oss === 'honest' ? '100% (真能跑通)' : oss === 'quantum' ? '14% (仅 eval 壳子)' : '0.0% (仅 teaser.gif)';
    const pyRatioEn = oss === 'honest' ? '100% (Runnable!)' : oss === 'quantum' ? '14% (Eval stub)' : '0.0% (teaser.gif only)';

    let verdictZh = '诊断：标准顶会八股，群发 38 个学术群毫无破绽。';
    let verdictEn = 'Verdict: Textbook top-conf thread. Ready to drop in 38 group chats.';
    if (oss === 'honest' && lv === 1) {
      verdictZh = '诊断：科研界濒危老实人！建议把含饼量拉到顶会标准，别吃闷亏。';
      verdictEn = 'Verdict: Endangered honest researcher! Bump Hype to Lv.2 so people notice.';
    } else if (oss === 'vaporware' || lv === 3) {
      verdictZh = '诊断：含饼量已突破安全阈值，建议今晚直接拿着 README 去融天使轮！';
      verdictEn = 'Verdict: Peak vaporware—pitch this README straight to VCs tonight!';
    } else if (lv === 4 || state.platform === 'emoji') {
      const pk = getActiveEmojiPack();
      verdictZh = `诊断：当前暗号【${pk ? pk.label_zh : '暗号派'}】，圈外人一脸懵逼，圈内人三秒破防。`;
      verdictEn = `Verdict: Active cipher [${pk ? pk.label_en : 'Cipher'}]. Outsiders puzzled; insiders crying.`;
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

  /* ==================== Bespoke Truthful Self-Promo Copy for BigBenchGen ==================== */

  function isSelfPromoActive() {
    const p = state.presetIndex >= 0 ? TEMPLATES.randomPresets[state.presetIndex] : null;
    if (p && p.isSelfPromo) return true;
    return (state.fields.name || '').trim().toLowerCase() === 'bigbenchgen';
  }

  function makeSlotToken(slotKey, value, isLight, mode) {
    if (mode === 'plain') return value;
    if (mode === 'poster') return `【${value}】`;
    const cls = isLight ? 'slot-chip slot-light' : 'slot-chip slot-dark';
    const tip = state.lang === 'en' ? 'Click to edit or roll' : '点击改字或摇梗';
    return `<span class="${cls}" data-slot="${slotKey}" title="${tip}">【${escapeHtml(value)}】</span>`;
  }

  function getActiveEmojiPack() {
    return (TEMPLATES.emojiPacks && TEMPLATES.emojiPacks[state.emojiPack]) || Object.values(TEMPLATES.emojiPacks)[0];
  }

  function buildSelfPromoCopy(mode) {
    const isEn = state.lang === 'en';
    const isLight = state.platform === 'xhs' || state.platform === 'moments';
    const lv = Number(state.hypeLevel);
    const h = (LIVE_STATS && LIVE_STATS.headline) || {
      bbi_score: 83.9,
      hf_papers_sampled: 100,
      readmes_sampled: 54,
      arxiv_sampled: 280,
      bench_ratio: 52.0,
      coming_soon_ratio: 29.6,
      colon_ratio: 69.0,
      four_pack_ratio: 50.0,
    };
    const totalN = (h.hf_papers_sampled || 100) + (h.readmes_sampled || 54) + (h.arxiv_sampled || 280);

    const S = (key, val) => makeSlotToken(key, val, isLight, mode);
    const T = (str) => (mode === 'html' ? escapeHtml(str) : str);

    const rawName = (state.fields.name || 'BigBenchGen').trim();
    const rawCan = (state.fields.can_do || (isEn ? 'pull 15 all-nighters to finish a top-conf paper' : '熬三个月大夜把顶会论文肝完')).trim();
    const rawCant = (state.fields.cant_do || (isEn ? 'write platform-native hype for X, group chats & RedNote in 30 seconds' : '在 30 秒内切出微信群、X、小红书和朋友圈四套画风的宣发稿')).trim();
    const rawMod = (state.fields.module || (isEn ? 'Reviewer #2 Red-Pen Stamp & Reality Decoder' : 'Reviewer #2 红笔盖章与人话破译引擎')).trim();
    const rawFrom = (state.fields.metric_from || (isEn ? '2 hours' : '2 小时')).trim();
    const rawTo = (state.fields.metric_to || (isEn ? '15 seconds' : '15 秒')).trim();

    const footerUrlLines = isEn
      ? '🌐 Live App: https://insomniaaac.github.io/BigBenchGen/\n💻 GitHub: https://github.com/insomniaaac/BigBenchGen'
      : '🌐 在线体验：https://insomniaaac.github.io/BigBenchGen/\n💻 GitHub 开源仓库：https://github.com/insomniaaac/BigBenchGen';

    if (!isEn) {
      // 1. 微信学术群 — 拿论文宣发八股文自己套娃宣发自己，笑点密集且 100% 真功能
      if (state.platform === 'wechat') {
        const opener = lv === 1
          ? `${T('各位老师、同学好，借贵群宝地分享一个我们摸鱼肝出来的开源科研整活网页 ')}${S('name', rawName)}${T(' 🤖')}`
          : lv === 3
            ? `${T('各位老师、同学、行业前辈好！借贵群宝地隆重发布我们刚刚 100% 真开源的科研宣发基础设施 ')}${S('name', rawName)}${T(' 🤖🔥')}`
            : `${T('各位老师、同学好，借贵群宝地宣传一下我们刚开源的科研整活兼救急小工具 ')}${S('name', rawName)}${T(' 🤖')}`;
        const blocks = [
          {
            text: opener,
            xray: 'Reviewer #2 皱眉：嘴上说是摸鱼小工具，作者半夜三点还在狂刷 GitHub Star 通知的心虚藏都藏不住。',
          },
          {
            text: `${T('过去一年，大家大概率都被同一个魔幻现实折磨过：为什么科研人已经能')}${S('can_do', rawCan)}${T('，却还不能')}${S('cant_do', rawCant)}${T('？')}`,
            xray: '人间真实：论文肝了三个月，群发话术憋了一整晚，发完还生怕被隔壁组截图发小红书挂城墙。',
          },
          {
            text: T('我们发现瓶颈依旧逃不过老三样——梗库不够野、学术通胀没量化、黑话没人翻人话。干脆用「大 Bench 时代万能公式」自己套了个娃：'),
            xray: '科研界最高境界：先吐槽全行业爱套娃，再反手自己套一层更狠的娃。',
          },
          {
            text: T('📦 8 赛道 × 24 套全篇贯通的离谱顶会 + 8 套纯 Emoji 暗号：塞进了具身/VLA、大模型/Agent、世界模型、AI Infra、AI4Science、安全越狱、全双工语音、万物皆可 Bench。每篇从 Dataset 到 Loop 严丝合缝（含帮导师拿外卖、DDL 前极限压 8 页、Rebuttal 怒掰 3 分、哄湿实验师弟合成……），外加 8 套学术摩斯密码（🤖📦📊🔄🚀🙏 懂？）。'),
            xray: '作者显然是被 24 种不同的炼丹事故分别毒打过，不然绝写不出这么具体的 PTSD。',
          },
          {
            text: T(`📊 既然学术界最爱造新指标，我们反手造了个实时「BBI 大 Bench 指数」：基于 ${totalN} 篇公开 HF 热文、GitHub README 和八大赛道 arXiv 实测，今日造榜率 ${h.bench_ratio}%、README 挂 Coming Soon 画饼率 ${h.coming_soon_ratio}%、冒号起名率 ${h.colon_ratio}%，大盘飙到 ${h.bbi_score} / 100，打开网页就能浏览器直连 HF 一键重算。`),
            xray: '屠龙少年终成恶龙：为了吐槽人人爱造 Bench，自己反手先造了个 BBI 大盘指数。',
          },
          {
            text: `${T('🔄 戳高仿卡片里的【高亮词槽】就能当场改字或单点摇梗，一键开启 ')}${S('module', rawMod)}${T('，右上角直接给你盖拒稿红章、逐行把八股翻译回实验室大实话！随手点一下顶会卡片底部的 💻 GitHub 按钮还能当场验货是不是空壳，完事儿直出带可扫二维码的 2x 高清梗图（真发正经论文也能贴摘要一键出 AI 改写咒语）。')}`,
            xray: '点一下任意顶会卡片底下那个 💻 GitHub 按钮，就能欣赏 90% 论文仓库的真实灵魂：README + 一张 48MB 动图。',
          },
          {
            text: `${T('🚀 实测憋稿耗时从 ')}${S('metric_from', rawFrom)}${T(' 压缩到 ')}${S('metric_to', rawTo)}${T('。这次绝不量子开源——全套前端、语料和爬虫脚本已 100% 真开源（点进仓库真的不止一张 teaser.gif），欢迎进去摇一篇属于你们组的顶会，也欢迎提 PR 塞进你方向的祖传黑话！好玩的话求顺手点个 GitHub Star，感谢群主和各位老师同学🙏（顺手发个拼手气精神红包🧧）')}`,
            xray: '经 Reviewer #2 突击查岗：仓库里居然真塞了 index.html、app.js 和爬虫脚本，没靠 teaser.gif 糊弄，勉强给 8 分。',
          },
        ];
        return { isEmojiOnly: false, isSelfPromo: true, blocks, footerLinks: footerUrlLines, footerXray: '作者把网页链接和 GitHub 贴脸放这儿了，就差把「求 Star」刻你脑门上了。' };
      }

      // 2. X / Twitter — 毒舌干脆的中文推文串
      if (state.platform === 'x') {
        const blocks = [
          {
            text: lv === 3
              ? `${T('🚨 忍无可忍，把每天刷屏的「大 Bench 时代论文宣发公式」做成开源网页了——发布 ')}${S('name', rawName)}${T(' 🤖 🧵👇')}`
              : lv === 1
                ? `${T('摸鱼开源了个科研整活小网页 ')}${S('name', rawName)}${T(' 🤖：用魔法打败每天刷屏的 🤖📦📊🔄🚀🙏 论文八股 🧵👇')}`
                : `${T('受不了每天刷到一模一样的 🤖📦📊🔄🚀🙏 论文八股，干脆用魔法打败魔法，开源了个科研宣发整活网页 ')}${S('name', rawName)}${T(' 🧵👇')}`,
            xray: '作者在 X 上假装云淡风轻开源小玩具，后台每隔三分钟 F5 狂刷一次 GitHub Star 数。',
          },
          {
            text: `${T('科研人最大的魔幻现实：已经能')}${S('can_do', rawCan)}${T('，却死活不能')}${S('cant_do', rawCant)}${T('——真憋起来比写 Rebuttal 还折磨。')}`,
            xray: '凌晨四点刚拿到 arXiv 号、正在对着空白推文框发呆的一作博士生此刻已经默默流泪。',
          },
          {
            text: T('📦 8 赛道 × 24 套全篇贯通的离谱顶会 + 8 套纯 Emoji 学术暗号：帮导师拿外卖、截稿前压 8 页、怒掰 Reviewer #2 审稿分、哄湿实验师弟合成全塞进去了。戳卡片里的【高亮词槽】当场改字换梗，一页切完 X / 微信群 / 小红书 / 朋友圈四种画风。'),
            xray: '写不出真创新不要紧，戳两下词槽就能把隔壁组的痛点无缝嫁接成自己的大饼。',
          },
          {
            text: T(`📊 反手造了个实时「BBI 大 Bench 指数」：抓了 ${totalN} 篇公开 HF 热文、GitHub README 和 8 赛道 arXiv 算学术通胀——今日造榜率 ${h.bench_ratio}%、README 挂 Coming Soon 画饼率 ${h.coming_soon_ratio}%，大盘直接飙到 ${h.bbi_score} / 100，网页端一键直连 HF 实时刷新。`),
            xray: '学术通胀实锤：拿真 API 抓了 434 篇样本，证明不是你太菜，是整个圈子都在通货膨胀。',
          },
          {
            text: `${T('🔄 一键开启 ')}${S('module', rawMod)}${T('，右上角直接盖拒稿红章、把每句黑话翻译成实验室大实话（记得点一下任意顶会卡片底部的 💻 GitHub 按钮验货）。还能直出带二维码的 2x 高清梗图，真发正经论文也能贴摘要一键出 AI 改写 Prompt。')}`,
            xray: '表面上是在讽刺八股文，暗地里已经帮你把明天群发 38 个群的草稿和 AI 咒语全备好了。',
          },
          {
            text: `${T('🚀 憋稿从 ')}${S('metric_from', rawFrom)}${T(' 卷到 ')}${S('metric_to', rawTo)}${T('。纯静态零后端、100% 真开源（绝不权重近期 release）。欢迎来摇一篇顶会玩，也欢迎提 PR 塞进你方向的烂梗——觉得损的话求个 RT + GitHub Star ⭐️🙏')}`,
            xray: '嘴上说欢迎提 PR 扩充词库，真实目的其实是白嫖全网博士生的血泪吐槽。',
          },
        ];
        return { isEmojiOnly: false, isSelfPromo: true, blocks, footerLinks: footerUrlLines, footerXray: '居然既不要注册也不弹付费墙——在 2026 年的互联网属于濒危保护物种。' };
      }

      // 3. 小红书 — 原生科研搭子爆款种草吐槽体
      if (state.platform === 'xhs') {
        const xhsTitle = lv === 3
          ? `笑死😂 我把大 Bench 时代的论文八股做成开源网页了！`
          : `救命😂 谁把大 Bench 时代的万能公式做成在线网页了！！`;
        const blocks = [
          {
            text: `${T('科研搭子们谁懂啊！！每天刷学术群都能刷到一模一样的 🤖📦📊🔄🚀🙏，明明咱们已经能')}${S('can_do', rawCan)}${T('，却偏偏不能')}${S('cant_do', rawCant)}${T('😭 干脆一鼓作气肝了个免费开源网页 ')}${S('name', rawName)}${T('！')}`,
            xray: '看到那串 🤖📦📊🔄🚀🙏 评论区破防人数太多，作者连夜加班蹭上了自己这波热度。',
          },
          {
            text: T('🎲 连摇 24 篇顶会根本停不下来：具身、Agent、世界模型、AI Infra、AI4Science、安全、全双工语音全覆盖，帮导师拿外卖、截稿前压 8 页、Rebuttal 怒掰 3 分全是笑到拍桌的真实写照！戳正文【高亮词槽】直接改字换梗，还藏了 8 套纯 Emoji 暗号，圈内人三秒秒懂。'),
            xray: '实验室摸鱼新神器：导师路过时屏幕看着全是顶会论文，其实你已经连摇了 18 个段子。',
          },
          {
            text: `${T('🖊️ 最损的功能必须是 ')}${S('module', rawMod)}${T('——一点直接右上角盖拒稿红章，把每句高大上黑话逐行翻译回实验室大实话！别忘了点一下顶会卡片底部的 💻 GitHub 按钮验货（谁点谁笑死），还能一键导出带二维码的 2x 高清梗图发实验室群！')}`,
            xray: '转发实验室群之前记得先屏蔽导师，不然下周一组会 PPT 得你第一个上台讲。',
          },
          {
            text: T(`📈 还顺手搓了个实时「BBI 大 Bench 指数」大盘：扫了 ${totalN} 篇 HF 热文、GitHub README 和 arXiv，今天造榜率 ${h.bench_ratio}%、README 挂 Coming Soon 画饼率 ${h.coming_soon_ratio}%，大盘直接飙到 ${h.bbi_score}🔥 打开网页还能一键直连 HF 实时刷新。`),
            xray: 'Reviewer #2 认证：终于有人把学术画饼做成了 K 线大盘，建议下次直接开通做空接口。',
          },
          {
            text: `${T('🫶 真要发论文也能救急：切「卑微博士」档、贴上自己的摘要直接拿专属 AI 改写咒语，憋稿从 ')}${S('metric_from', rawFrom)}${T(' 省到 ')}${S('metric_to', rawTo)}${T('！免登录、100% 真开源（仓库里绝不止一张 teaser.gif），GitHub 搜 BigBenchGen 或点下面链接直接玩，求搭子们赐个 Star ⭐️ 祝刷到的宝子今年顶会全 Accept 🍀')}`,
            xray: '结尾放「祝全 Accept 🍀」属于小红书科研区防滑倒玄学，不加这一句算法都不给推流。',
          },
        ];
        return {
          isEmojiOnly: false,
          isSelfPromo: true,
          xhsTitle,
          xhsTags: '#大bench时代 #科研日常 #读博日常 #人工智能 #论文开源 #GitHub宝藏项目 #BigBenchGen',
          blocks,
          footerLinks: footerUrlLines,
          footerXray: '点进去要是看到 Coming Soon 欢迎顺着网线去提 Issue 骂作者。',
        };
      }

      // 4. 微信朋友圈 — 凌晨三点损且克制的短体
      const blocks = [
        {
          text: `${T('半夜摸鱼干了件缺德又实用的事：把天天在群里刷屏的「大 Bench 时代论文宣发万能公式」做成了开源网页 ')}${S('name', rawName)}${T(' 🤖，以后憋宣发直接从 ')}${S('metric_from', rawFrom)}${T(' 卷到 ')}${S('metric_to', rawTo)}${T('。')}`,
          xray: '嘴上说「半夜摸鱼顺手肝的」，Git 提交记录里明明通宵连肝了三个晚上。',
        },
        {
          text: `${T(`里面塞了 8 大赛道、24 套全篇贯通的离谱顶会和 8 套纯 Emoji 暗号，戳词槽就能换梗；还反手造了个实时「BBI 大 Bench 指数」（扫了 ${totalN} 篇 HF / GitHub / arXiv，今天造榜率 ${h.bench_ratio}%、画饼率 ${h.coming_soon_ratio}%，大盘 ${h.bbi_score}）。最欠揍的是 `)}${S('module', rawMod)}${T(' 和可点开验货的假 GitHub 按钮，直接出带二维码的高清梗图。')}`,
          xray: '朋友圈精准地图炮：顺手把同门、导师、隔壁组卷王全部扫射一遍，一个都别想跑。',
        },
        {
          text: T('这次真开源不画饼（仓库里真的不止一张 teaser.gif），链接放下面了，欢迎来摇一篇属于你们实验室的顶会，顺手赏个 Star 哈哈 🙏'),
          xray: '结尾那个「哈哈 🙏」背后，是一双死死盯着 GitHub Star 通知铃铛的熬夜熊猫眼。',
        },
      ];
      return { isEmojiOnly: false, isSelfPromo: true, blocks, footerLinks: footerUrlLines, footerXray: '发完这条朋友圈的未来两小时内，作者会反复打开微信看谁点了赞。' };
    }

    // === ENGLISH SELF-PROMO (Platform-native too!) ===
    const openerEn = state.platform === 'wechat'
      ? `${T('Hi everyone in the group! Sharing a chaotic little open-source tool we just shipped: ')}${S('name', rawName)}${T(' 🤖')}`
      : state.platform === 'moments'
        ? `${T('Built something mildly unhinged at 3 AM ☕️ — turned the daily AI paper-hype template into an open-source web app: ')}${S('name', rawName)}${T(' 🤖')}`
        : lv === 3
          ? `${T('🚨 Enough is enough. We turned the exact same AI paper-hype template flooding your feed every morning into an open-source generator: ')}${S('name', rawName)}${T(' 🤖 🧵👇')}`
          : `${T('Got tired of reading the exact same 🤖📦📊🔄🚀🙏 paper hype every morning—so we fought fire with fire and open-sourced ')}${S('name', rawName)}${T(' 🧵👇')}`;

    const blocksEn = [
      {
        text: openerEn,
        xray: 'Author acts casual about "a tiny side project" while hitting F5 on the GitHub Star counter every 90 seconds.',
      },
      {
        text: `${T('The cruel irony of modern AI research: we can ')}${S('can_do', rawCan)}${T(', yet still fail to ')}${S('cant_do', rawCant)}${T(' without suffering worse than rebuttal week.')}`,
        xray: 'Every first-year PhD who just got their arXiv ID at 4 AM is silently weeping.',
      },
      {
        text: T('📦 8 tracks × 24 unhinged-yet-coherent top-conf presets + 8 Emoji Cipher schools (🤖📦📊🔄🚀🙏): Embodied/VLA, Agent/RL, 4D World Models, CUDA Infra, AI4Science, Jailbreak Safety, Full-Duplex Speech & MetaBench. Click any [highlighted slot] right inside the mock card to edit or roll a fresh cliché.'),
        xray: 'Clearly authored by someone personally traumatized by all 24 distinct lab disasters.',
      },
      {
        text: T(`📊 To mock benchmark inflation, we naturally invented an index—the live "Big Bench Index (BBI)": ${h.bbi_score}/100 today across ${totalN} real HF Daily Papers, GitHub READMEs & 8 arXiv tracks (${h.bench_ratio}% mention Bench · ${h.coming_soon_ratio}% READMEs hang "Coming Soon"). Browser-direct live HF recalculation built in.`),
        xray: 'You either die roasting new benchmarks or live long enough to ship your own composite index.',
      },
      {
        text: `${T('🔄 Hit ')}${S('module', rawMod)}${T(' to slam a red rejection stamp & translate every hype line back into lab reality (bonus: click 💻 GitHub on any mock paper card to inspect if the repo is just teaser.gif). Exports 2x HD posters with a scannable QR code—and packs an AI rewrite prompt if you have a real paper.')}`,
        xray: 'Pretends to be satire while quietly prepping your actual 38-group-chat launch draft.',
      },
      {
        text: `${T('🚀 Cuts launch drafting from ')}${S('metric_from', rawFrom)}${T(' down to ')}${S('metric_to', rawTo)}${T('. 100% real open-source static code (actual JS & scraper scripts live right now, zero Coming Soon™). Roll a paper, PR your field\'s worst clichés, and drop a Star ⭐️🙏')}`,
        xray: 'Reviewer #2 audited the repo: actual code exists, zero vaporware. Reluctant Score: 8.',
      },
    ];
    return {
      isEmojiOnly: false,
      isSelfPromo: true,
      xhsTitle: `😂 We turned the Big-Bench Era paper-hype template into an open-source app (Live BBI: ${h.bbi_score})`,
      xhsTags: '#BigBenchEra #AIResearch #OpenSource #PhDLife #BigBenchGen',
      blocks: blocksEn,
      footerLinks: footerUrlLines,
      footerXray: 'No login, no paywall, no waitlist—basically an endangered species on the 2026 web.',
    };
  }

  /* ==================== General Paper Copy Engine (5 Platform-Native Voices!) ==================== */

  function buildCopy(mode = 'html') {
    const t = TEMPLATES.tracks[state.track];
    const oss = TEMPLATES.openSourceOptions[state.openSource];
    const xr = TEMPLATES.xrayDictionary;
    const isEn = state.lang === 'en';
    const isLight = state.platform === 'xhs' || state.platform === 'moments';
    const lv = Number(state.hypeLevel);

    // 1. Emoji Cipher Mode (always takes priority when platform === 'emoji' or Lv.4)
    if (state.platform === 'emoji' || lv === 4) {
      const pk = getActiveEmojiPack();
      const stripHtml = (s) => String(s || '').replace(/<[^>]+>/g, '');
      const headline = isEn ? pk.headline_en : pk.headline_zh;
      const subline = isEn ? pk.subline_en : pk.subline_zh;
      const outro = isEn ? pk.outro_en : pk.outro_zh;
      const packLabel = `${pk.icon} ${isEn ? pk.label_en : pk.label_zh}`;
      const items = pk.items.map((it) => ({
        emoji: it.emoji,
        text: stripHtml(isEn ? it.en : it.zh),
        truth: stripHtml(isEn ? it.truth_en : it.truth_zh),
      }));
      const emojiLines = items.map((it) => it.emoji).join('\n');
      return {
        isEmojiOnly: true,
        packLabel,
        headline,
        subline,
        outro,
        items,
        plainText: `${headline}\n${subline}\n${emojiLines}\n${outro}`,
      };
    }

    // 2. Dedicated Truthful Self-Promo when BigBenchGen is active!
    if (isSelfPromoActive()) {
      return buildSelfPromoCopy(mode);
    }

    const activePreset = state.presetIndex >= 0 ? TEMPLATES.randomPresets[state.presetIndex] : null;
    const triZh = activePreset && activePreset.trilogy_zh ? activePreset.trilogy_zh : null;
    const triEn = activePreset && activePreset.trilogy_en ? activePreset.trilogy_en : null;

    const rawName = (state.fields.name || t.defaults.name).trim();
    const baseName = rawName.replace(/[-_ ]?(?:Bench|Dataset|Loop|VLA|WAM|Agent|R1|4D|Net|DiT|Omni|Bio|Serve|Flash|Dex|0|1Bit|0B)$/i, '') || rawName;
    const rawOrg = (state.fields.org || (isEn ? t.defaults.org_en : t.defaults.org)).trim();
    const rawCan = (state.fields.can_do || (isEn ? t.defaults.can_do_en : t.defaults.can_do)).trim();
    const rawCant = (state.fields.cant_do || (isEn ? t.defaults.cant_do_en : t.defaults.cant_do)).trim();
    const rawMod = (state.fields.module || (isEn ? t.defaults.module_en : t.defaults.module)).trim();
    const rawFrom = (state.fields.metric_from || t.defaults.metric_from).trim();
    const rawTo = (state.fields.metric_to || t.defaults.metric_to).trim();
    const rawSurprise = (state.fields.surprise_obj || (isEn ? t.defaults.surprise_obj_en : t.defaults.surprise_obj)).trim();

    const S = (key, val) => makeSlotToken(key, val, isLight, mode);
    const T = (str) => (mode === 'html' ? escapeHtml(str) : str);
    const footerPlain = '📄 Paper | 🌐 Project Page | 💻 GitHub | 🤗 HF Papers';

    const datasetZh = triZh ? triZh.dataset : `📦 数据不够，我们搞了个 ${baseName}-Dataset。整合${t.dataset_sources_zh}，构建了 ${t.dataset_scale_zh}多源数据。随着数据规模扩大，我们观察到了清晰的 Scaling 趋势。`;
    const benchZh = triZh ? triZh.bench : `📊 评测不统一，我们搞了个 ${baseName}-Bench。覆盖${t.bench_scope_zh}，从${t.bench_dims_zh}等维度系统评估。我们希望重新定义什么叫「任务做成功了」。`;
    const loopZh = triZh ? triZh.loop : `🔄 闭环没打通，我们提出了 ${baseName}-Loop。统一建模${t.loop_model_zh}，让系统能${t.loop_flow_zh}，把每一次失败变成下一次成功的数据。`;
    const simZh = triZh ? triZh.sim : t.sim_metric_zh;
    const realZh = triZh ? triZh.real : t.real_metric_zh;

    if (!isEn) {
      // === PLATFORM A: 微信学术群 (正宗“借贵群” + 感谢群主 + 小红包) ===
      if (state.platform === 'wechat') {
        const blocks = [
          {
            text: lv === 1
              ? `${T('各位老师、同学好，借贵群宝地分享一下我们最近刚挂 arXiv 的小工作 ')}${S('name', rawName)}${T(` ${t.icon}`)}`
              : lv === 3
                ? `${T('各位老师、同学、行业前辈好！借贵群宝地隆重宣传我们联合 ')}${S('org', rawOrg)}${T(' 推出的最新突破工作 ')}${S('name', rawName)}${T(` ${t.icon}🔥`)}`
                : `${T('各位老师同学好，借贵群宣传一下我们最近的工作 ')}${S('name', rawName)}${T(` ${t.icon}`)}`,
            xray: xr.intro.zh,
          },
          {
            text: `${T(`过去一年，我们一直在思考一个问题：为什么现有的 ${t.model_type_zh} 已经能`)}${S('can_do', rawCan)}${T('，却还不能')}${S('cant_do', rawCant)}${T('？')}`,
            xray: xr.problem.zh,
          },
          {
            text: `${T('我们发现，瓶颈主要来自三个方面：数据不够、评测不统一、闭环没打通。为此，我们联合 ')}${S('org', rawOrg)}${T(' 推出了统一框架 ')}${S('name', rawName)}${T('：')}`,
            xray: xr.bottleneck.zh,
          },
          { text: T(datasetZh), xray: xr.dataset.zh },
          { text: T(benchZh), xray: xr.bench.zh },
          { text: T(loopZh), xray: xr.loop.zh },
          {
            text: `${T(`🚀 实验结果超出了我们的预期：在${simZh}上取得 SOTA，${realZh}从 `)}${S('metric_from', rawFrom)}${T(' 提升到 ')}${S('metric_to', rawTo)}${T('。更惊喜的是，换成')}${S('surprise_obj', rawSurprise)}${T('后靠着')}${S('module', rawMod)}${T('依然稳稳完成任务！')}`,
            xray: xr.results.zh,
          },
          {
            text: T(`${oss.zh} 感谢群主提供交流平台，祝各位老师同学科研顺利、篇篇中稿！（顺手发个拼手气小红包🧧）`),
            xray: oss.xray_zh,
          },
        ];
        return { isEmojiOnly: false, blocks, footerLinks: footerPlain, footerXray: xr.links.zh };
      }

      // === PLATFORM B: 𝕏 推文 ===
      if (state.platform === 'x') {
        const blocks = [
          {
            text: lv === 1
              ? `${T('分享一下我们和 ')}${S('org', rawOrg)}${T(' 刚完成的新工作 ')}${S('name', rawName)}${T(` ${t.icon} 🧵👇`)}`
              : lv === 3
                ? `${T('🚨 重磅开源｜今天和 ')}${S('org', rawOrg)}${T(' 正式发布 ')}${S('name', rawName)}${T(` —— 彻底终结「换个场景就寄」魔咒！🧵👇 ${t.icon}🔥`)}`
                : `${T('🚀 开源新工作｜我们联合 ')}${S('org', rawOrg)}${T(' 发布了 ')}${S('name', rawName)}${T(` ${t.icon} 🧵👇`)}`,
            xray: '起手先甩一串 🧵👇，哪怕后面其实只有四条推文，气势上也得装作要发表诺奖级长文。',
          },
          {
            text: `${T(`做 ${t.label_zh} 的同行肯定都破防过：为什么现有 ${t.model_type_zh} 已经能`)}${S('can_do', rawCan)}${T('，却死活不能')}${S('cant_do', rawCant)}${T('？')}`,
            xray: xr.problem.zh,
          },
          { text: T(datasetZh), xray: xr.dataset.zh },
          { text: T(benchZh), xray: xr.bench.zh },
          { text: T(loopZh), xray: xr.loop.zh },
          {
            text: `${T(`🚀 实测结果直接拉满：${simZh}刷新 SOTA，${realZh}从 `)}${S('metric_from', rawFrom)}${T(' 飙升至 ')}${S('metric_to', rawTo)}${T('！测试时随手换成')}${S('surprise_obj', rawSurprise)}${T('，依然展现出惊人的零样本泛化！')}`,
            xray: xr.results.zh,
          },
          {
            text: `${T('这只是个开始。我们相信')}${S('module', rawMod)}${T(`会是迈向${t.vision_zh}的关键一步。`)}`,
            xray: xr.vision.zh,
          },
          {
            text: T(`${oss.zh} 觉得酷的话求个转推 RT + GitHub Star ⭐️！`),
            xray: oss.xray_zh,
          },
        ];
        return { isEmojiOnly: false, blocks, footerLinks: footerPlain, footerXray: xr.links.zh };
      }

      // === PLATFORM C: 📕 小红书 ===
      if (state.platform === 'xhs') {
        const titlePlain = lv === 1
          ? `科研人自荐｜和同门肝出来的 ${rawName} 终于挂上 arXiv 啦`
          : lv === 3
            ? `家人们谁懂啊😭 ${rawName} 直接从 ${rawFrom} 干到 ${rawTo}！！`
            : `熬大夜终于把 ${rawName} 肝出来了😭解决了一年老大难痛点`;

        const blocks = [
          {
            text: `${T('救命谁懂啊！！做实验这一年真的天天破大防：明明现有模型已经能')}${S('can_do', rawCan)}${T('，一让它')}${S('cant_do', rawCant)}${T('直接原地去世💀')}`,
            xray: xr.problem.zh,
          },
          {
            text: `${T('跟 ')}${S('org', rawOrg)}${T(' 的同门死磕几个月，直接整了套大狠活 ')}${S('name', rawName)}${T(' 👇')}`,
            xray: xr.bottleneck.zh,
          },
          { text: T(datasetZh.replace('📦 ', '✨ 攒数据｜')), xray: xr.dataset.zh },
          { text: T(benchZh.replace('📊 ', '✨ 造新榜｜')), xray: xr.bench.zh },
          { text: T(loopZh.replace('🔄 ', '✨ 搞闭环｜')), xray: xr.loop.zh },
          {
            text: `${T(`🔥 结果出来全组尖叫：${realZh}直接从 `)}${S('metric_from', rawFrom)}${T(' 飙到 ')}${S('metric_to', rawTo)}${T('！最离谱的是随手换成')}${S('surprise_obj', rawSurprise)}${T('，靠着')}${S('module', rawMod)}${T('居然一把过！！')}`,
            xray: xr.results.zh,
          },
          {
            text: T(`${oss.zh} 指路 GitHub 搜 ${rawName}，求科研搭子们三连+小星星⭐️ 祝刷到的宝子今年顶会全 Accept 🍀`),
            xray: oss.xray_zh,
          },
        ];
        const tags = `#大bench时代 #科研日常 #${t.label_zh.split('/')[0].trim()} #读博日常 #开源项目 #${baseName}`;
        return { isEmojiOnly: false, xhsTitle: titlePlain, xhsTags: tags, blocks, footerLinks: footerPlain, footerXray: xr.links.zh };
      }

      // === PLATFORM D: ⭕ 朋友圈 ===
      const blocks = [
        {
          text: `${T('赶在 DDL 前终于把 ')}${S('name', rawName)}${T(' 收尾挂上 arXiv 了，感谢 ')}${S('org', rawOrg)}${T(' 各位老师和同门几个月的并肩熬夜 ☕️')}`,
          xray: '凌晨 3:42 发朋友圈配一杯 ☕️，既要显得云淡风轻毫不费力，又要确保导师天亮第一眼就能刷到。',
        },
        {
          text: `${T('最初只是想解决「能')}${S('can_do', rawCan)}${T('，却老是不能')}${S('cant_do', rawCant)}${T(`」这个小痛点，顺手把 Dataset、Bench 和闭环串起来之后，没想到在${simZh}直接 SOTA 了，${realZh}从 `)}${S('metric_from', rawFrom)}${T(' 推到 ')}${S('metric_to', rawTo)}${T('，连临时换上')}${S('surprise_obj', rawSurprise)}${T('实测都一把过了 😂')}`,
          xray: xr.results.zh,
        },
        {
          text: `${T('算是一点微小的工作，靠新加的')}${S('module', rawMod)}${T(`往前挪了一小步。${oss.zh}`)}`,
          xray: oss.xray_zh,
        },
      ];
      return { isEmojiOnly: false, blocks, footerLinks: footerPlain, footerXray: xr.links.zh };
    }

    // === ENGLISH (Platform-differentiated too!) ===
    const datasetEn = triEn ? triEn.dataset : `📦 Scarce data → We built ${baseName}-Dataset, integrating ${t.dataset_sources_en} (${t.dataset_scale_en}) with clean scaling laws.`;
    const benchEn = triEn ? triEn.bench : `📊 Fragmented evals → We introduce ${baseName}-Bench across ${t.bench_scope_en}, redefining what "task success" really means.`;
    const loopEn = triEn ? triEn.loop : `🔄 Broken loop → We propose ${baseName}-Loop (${t.loop_model_en}) so the system can ${t.loop_flow_en}, turning every failure into fuel.`;
    const simEn = triEn ? triEn.sim : t.sim_metric_en;
    const realEn = triEn ? triEn.real : t.real_metric_en;

    const openerEn = state.platform === 'wechat'
      ? `${T('Hi everyone in the group! Sharing our latest work with ')}${S('org', rawOrg)}${T(': ')}${S('name', rawName)}${T(` ${t.icon} 🙏`)}`
      : state.platform === 'moments'
        ? `${T('Finally wrapped up ')}${S('name', rawName)}${T(' with ')}${S('org', rawOrg)}${T(' right before DDL ☕️')}`
        : `${T('🚨 Excited to release ')}${S('name', rawName)}${T(' with ')}${S('org', rawOrg)}${T(` — solving what existing ${t.model_type_en} still struggle with! 🧵👇 ${t.icon}`)}`;

    const introXrayEn = state.platform === 'x'
      ? 'Starts with 🧵👇 to project Nobel-prize thread energy even when the actual delta is 2 lines of PyTorch.'
      : state.platform === 'moments'
        ? 'Posted at 3:42 AM with a ☕️ emoji—maximally casual yet timed so the PI sees it first thing over breakfast.'
        : xr.intro.en;

    const blocksEn = [
      { text: openerEn, xray: introXrayEn },
      {
        text: `${T(`Why can existing ${t.model_type_en} already `)}${S('can_do', rawCan)}${T(', yet still fail to ')}${S('cant_do', rawCant)}${T('?')}`,
        xray: xr.problem.en,
      },
      { text: T(datasetEn), xray: xr.dataset.en },
      { text: T(benchEn), xray: xr.bench.en },
      { text: T(loopEn), xray: xr.loop.en },
      {
        text: `${T(`🚀 New SOTA on ${simEn}, jumping from `)}${S('metric_from', rawFrom)}${T(' to ')}${S('metric_to', rawTo)}${T(` on ${realEn}. Swapping in `)}${S('surprise_obj', rawSurprise)}${T(' works zero-shot out of the box!')}`,
        xray: xr.results.en,
      },
      {
        text: `${T('We believe our ')}${S('module', rawMod)}${T(` is a key step toward ${t.vision_en}.`)}`,
        xray: xr.vision.en,
      },
      { text: T(oss.en), xray: oss.xray_en },
    ];

    return {
      isEmojiOnly: false,
      xhsTitle: `🚀 Introducing ${rawName}: ${rawFrom} → ${rawTo} on ${t.label_en}!`,
      xhsTags: `#BigBenchEra #AIResearch #${baseName} #ComingSoon`,
      blocks: blocksEn,
      footerLinks: footerPlain,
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
    if (isSelfPromoActive()) {
      return `<div class="reviewer-stamp">${isEn ? 'REVIEWER #2 · SCORE: 8<br>TOO REAL, STRONG ACCEPT' : 'REVIEWER #2 · 8 分破防<br>太真实了，直接录用！'}</div>`;
    }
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

  function renderFooterLinksHtml(data) {
    if (data.isSelfPromo) {
      const isEn = state.lang === 'en';
      return `
        <div class="meta-direct-links">
          <span>🌐 ${isEn ? 'Live App:' : '在线体验：'}<a href="https://insomniaaac.github.io/BigBenchGen/" target="_blank" rel="noopener">https://insomniaaac.github.io/BigBenchGen/</a></span>
          <span>💻 ${isEn ? 'GitHub Repo:' : 'GitHub 开源仓库：'}<a href="https://github.com/insomniaaac/BigBenchGen" target="_blank" rel="noopener">https://github.com/insomniaaac/BigBenchGen</a></span>
        </div>`;
    }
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
    if (isSelfPromoActive() || state.openSource === 'honest') return isEn ? '100% Open Source' : '代码已 100% 真开源';
    if (state.openSource === 'vaporware') return isEn ? 'README-Only™' : '仅开源 README.md';
    return isEn ? 'Weights Coming Soon™' : '权重近期 release';
  }

  function renderPreview() {
    const stage = $('#preview-stage');
    stage.classList.toggle('has-stamp', state.xray);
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
            <span class="emoji-pack-tag">${escapeHtml(data.packLabel)}</span>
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
      const isEn = state.lang === 'en';
      const displayName = data.isSelfPromo ? 'BigBenchGen Official' : t.defaults.display_name;
      const handle = data.isSelfPromo ? (isEn ? '@BigBenchGen · just now' : '@BigBenchGen · 刚刚') : `${t.defaults.handle} · 4m`;
      stage.innerHTML = `
        <article class="mock-x">
          ${getStampHtml()}
          <div class="mock-x-head">
            <div class="mock-avatar">${data.isSelfPromo ? '🤖' : t.icon}</div>
            <div class="mock-x-name-row">
              <span>${escapeHtml(displayName)}</span>
              <span class="x-verified">✓</span>
              <span class="mock-x-handle">${escapeHtml(handle)}</span>
            </div>
          </div>
          <div class="mock-x-body">${blocksHtml}</div>
          <div class="mock-x-links">${renderFooterLinksHtml(data)}</div>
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
      const isEn = state.lang === 'en';
      const groupTitle = data.isSelfPromo
        ? (isEn ? 'Top-Conf Paper Exchange & Slacking (498)' : '顶会论文交流与科研摸鱼大群 (498)')
        : isEn
          ? 'AI & Big-Bench Paper Exchange (498)'
          : `前沿${t.label_zh.split('/')[0].trim()}与大Bench交流群 (498)`;
      const r1 = data.isSelfPromo
        ? (isEn ? '🎓 Peer A: Rolled 12 fake papers during lab meeting and forgot to mute mic, starred ⭐️' : '🎓 群友 A：哈哈哈哈组会摸鱼连摇了十二篇根本停不下来，已给 GitHub 点 Star ⭐️')
        : isEn
          ? '🎓 Peer A: Congrats! Starred ⭐️ When are weights dropping?'
          : '🎓 群友 A：太强了老师！已点 Star ⭐️ 请问权重什么时候放？';
      const r2 = data.isSelfPromo
        ? (isEn ? '🧑‍💻 Peer B: Clicked 💻 GitHub on a mock card and it actually exposed teaser.gif only—brutal 🤣' : '🧑‍💻 群友 B：救命，点顶会卡片底下的 💻 GitHub 还真弹出「仅含 teaser.gif」，太损了🤣')
        : isEn
          ? '🧑‍💻 First Author: Cleaning up the repo right now, coming very soon™! 🙏'
          : '🧑‍💻 一作博士生：感谢支持！正在日夜整理代码，近期 release！🙏';

      stage.innerHTML = `
        <article class="mock-wechat">
          ${getStampHtml()}
          <div class="mock-wechat-bar"><span>‹ ${escapeHtml(groupTitle)}</span><span>···</span></div>
          <div class="mock-wechat-body">
            <div class="mock-wechat-avatar">${data.isSelfPromo ? '🤖' : t.icon}</div>
            <div style="flex:1;min-width:0;">
              <div class="mock-wechat-sender">${escapeHtml(data.isSelfPromo ? (isEn ? 'BigBenchGen Author' : 'BigBenchGen 作者') : (isEn ? `${org} · First Author` : `${org} · 一作`))}</div>
              <div class="mock-wechat-bubble">
                ${blocksHtml}
                <div style="margin-top:10px;color:#60a5fa;">${renderFooterLinksHtml(data)}</div>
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
            <span class="mock-xhs-pill">${data.isSelfPromo ? (state.lang === 'en' ? '🤖 BigBenchGen · Open Source' : '🤖 BigBenchGen · 开源宝藏') : (state.lang === 'en' ? `${t.icon} ${escapeHtml(name)} · Big-Bench Speedrun` : `${t.icon} ${escapeHtml(name)} · 大 Bench 时代速通`)}</span>
            <h3 class="mock-xhs-headline">${escapeHtml(data.xhsTitle)}</h3>
          </div>
          <div class="mock-xhs-body">
            ${blocksHtml}
            <div style="margin-top:10px;color:#0047ff;">${renderFooterLinksHtml(data)}</div>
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
    const isEn = state.lang === 'en';
    const blocksHtml = data.blocks
      .map((b) => `<div class="mock-block"><div>${b.text.replace(/\n/g, '<br>')}</div>${renderXrayHtml(b.xray, true)}</div>`)
      .join('');
    const c1 = data.isSelfPromo
      ? (isEn ? '<strong>Lab Mate</strong>: Tested this on my weekly slide summary and the PI praised my "grand vision" 😂' : '<strong>同门小王</strong>：完蛋，刚刚拿这个生成了组会汇报文案，导师居然夸我总结得有格局😂')
      : isEn
        ? '<strong>Advisor</strong>: Good job. Present this + 3 new ablations Monday.'
        : '<strong>导师</strong>：不错，下周一组会展开讲讲，顺便把消融实验再补三组。';
    const c2 = data.isSelfPromo
      ? (isEn ? '<strong>Rival Lab</strong>: Starred! Opening a PR with our lab\'s worst CUDA OOM trauma tonight 🔥' : '<strong>隔壁组卷王</strong>：已 Star！马上提 PR 把我们组天天踩的炼丹坑塞进去🔥')
      : isEn
        ? '<strong>Lab Mate</strong>: Be honest, was the demo clip Take #47 at 4x speed?'
        : '<strong>同门小王</strong>：老实交代，主页那条一镜到底是不是拍到第 47 次才没掉地上🐶';

    stage.innerHTML = `
      <article class="mock-moments">
        ${getStampHtml()}
        <div class="moments-row">
          <div class="moments-avatar">${data.isSelfPromo ? '🤖' : t.icon}</div>
          <div class="moments-main">
            <div class="moments-name">${escapeHtml(data.isSelfPromo ? (isEn ? 'BigBenchGen Author' : 'BigBenchGen 作者') : `${org} · ${name}`)}</div>
            <div class="moments-content">${blocksHtml}</div>
            <div class="moments-linkcard">
              <div class="moments-link-icon">${data.isSelfPromo ? '🤖' : '📄'}</div>
              <div style="min-width:0;">
                <strong>${escapeHtml(data.isSelfPromo ? (isEn ? 'BigBenchGen — Big-Bench Era Master Formula & Live BBI' : 'BigBenchGen — 大 Bench 时代的万能公式 & BBI 实时指数') : `${name}: Towards General ${isEn ? t.vision_en : t.vision_zh}`)}</strong>
                <div style="font-size:12px;color:#0047ff;">${renderFooterLinksHtml(data)}</div>
              </div>
            </div>
            ${renderXrayHtml(data.footerXray, true)}
            <div class="moments-meta">${state.lang === 'en' ? 'Lab Desk · 03:42 AM' : '某高校实验室工位 · 凌晨 03:42'}</div>
            <div class="moments-social">
              <div class="moments-likes">${state.lang === 'en' ? '♡ Advisor, Reviewer #2, Lab Mate, GPU #7' : '♡ 导师, Reviewer #2, 隔壁组卷王, 同门小王, 实验室 A100'}</div>
              <div class="moments-comment">${c1}</div>
              <div class="moments-comment">${c2}</div>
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
    const popH = pop.offsetHeight || 215;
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

  /* ==================== Zero-Clip 2x Retina Poster PNG Exporter + QR Code ==================== */

  function wrapCanvasText(ctx, text, maxWidth) {
    const lines = [];
    for (const para of String(text || '').split('\n')) {
      if (!para) {
        lines.push('');
        continue;
      }
      let cur = '';
      for (const ch of Array.from(para)) {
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

  function drawHighlightedLine(ctx, line, x, y, baseFont, boldFont, textColor, isLight, startHighlighted = false) {
    let inHl = startHighlighted;
    let curX = x;
    let seg = '';
    const flush = (highlighted) => {
      if (!seg) return;
      if (highlighted) {
        ctx.font = boldFont;
        const w = ctx.measureText(seg).width;
        roundRect(ctx, curX - 1, y - 16, w + 2, 22, 4);
        ctx.fillStyle = isLight ? '#fef08a' : 'rgba(255, 230, 0, 0.22)';
        ctx.fill();
        ctx.fillStyle = isLight ? '#0d0f14' : '#ffe600';
        ctx.textAlign = 'left';
        ctx.fillText(seg, curX, y);
        curX += w;
      } else {
        ctx.font = baseFont;
        ctx.fillStyle = textColor;
        ctx.textAlign = 'left';
        ctx.fillText(seg, curX, y);
        curX += ctx.measureText(seg).width;
      }
      seg = '';
    };
    for (const ch of Array.from(line)) {
      if (ch === '【' && !inHl) {
        flush(false);
        inHl = true;
        seg += ch;
      } else if (ch === '】' && inHl) {
        seg += ch;
        flush(true);
        inHl = false;
      } else {
        seg += ch;
      }
    }
    flush(inHl);
    return inHl;
  }

  function drawQRMatrix(ctx, matrix, x, y, moduleSize) {
    if (!Array.isArray(matrix) || !matrix.length) return;
    const rows = matrix.length;
    const cols = matrix[0].length;
    const size = cols * moduleSize;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x, y, size, size);
    ctx.strokeStyle = '#0d0f14';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, size, size);

    ctx.fillStyle = '#0d0f14';
    for (let r = 0; r < rows; r++) {
      const rowStr = matrix[r];
      for (let c = 0; c < cols; c++) {
        if (rowStr[c] === '1') {
          ctx.fillRect(x + c * moduleSize, y + r * moduleSize, moduleSize, moduleSize);
        }
      }
    }
  }

  function exportCardToPNG() {
    const data = buildCopy('poster');
    const t = TEMPLATES.tracks[state.track];
    const name = (state.fields.name || t.defaults.name).trim();
    const org = (state.fields.org || t.defaults.org).trim();
    const isLight = state.platform === 'xhs' || state.platform === 'moments';
    const isEn = state.lang === 'en';
    const bbiVal = (LIVE_STATS && LIVE_STATS.headline && LIVE_STATS.headline.bbi_score) || 83.9;

    const scale = 2;
    const posterW = 860;
    const cardX = 44;
    const cardY = 66;
    const cardW = posterW - cardX * 2; // 772
    const padIn = 34;
    const contentX = cardX + padIn;
    const contentW = cardW - padIn * 2; // 704
    const safeWrapW = contentW - 8; // extra 8px safety buffer so highlighted pills NEVER clip!

    const fontSans = '"Noto Sans SC", -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    const fontMono = '"JetBrains Mono", ui-monospace, Menlo, monospace';
    const bodyFont = `400 16.5px ${fontSans}`;
    const bodyBoldFont = `700 16.5px ${fontSans}`;

    const cardBg = data.isEmojiOnly
      ? '#0d0f14'
      : state.platform === 'x'
        ? '#000000'
        : state.platform === 'wechat'
          ? '#181818'
          : '#ffffff';
    const textMain = isLight ? '#18181b' : '#e7e9ea';
    const textMuted = isLight ? '#64748b' : '#71767b';

    const mCanvas = document.createElement('canvas');
    const mctx = mCanvas.getContext('2d');

    const cardOps = [];
    let cy = cardY + 30;

    if (data.isEmojiOnly) {
      if (state.xray) cy += 18;
      mctx.font = `800 12px ${fontMono}`;
      const tagW = mctx.measureText(data.packLabel).width + 22;
      cardOps.push({ type: 'box', x: posterW / 2 - tagW / 2, y: cy, w: tagW, h: 24, r: 12, fill: 'rgba(255,230,0,0.16)', stroke: '#ffe600' });
      cardOps.push({ type: 'center', text: data.packLabel, y: cy + 16, font: `800 12px ${fontMono}`, color: '#ffe600' });
      cy += 38;

      cardOps.push({ type: 'center', text: data.headline, y: cy + 26, font: `900 28px ${fontSans}`, color: '#ffe600' });
      cy += 42;
      cardOps.push({ type: 'center', text: data.subline, y: cy + 16, font: `500 15px ${fontSans}`, color: '#cbd5e1' });
      cy += 34;
      cardOps.push({ type: 'line', x1: contentX, y1: cy, x2: contentX + contentW, y2: cy, color: '#2d3548' });
      cy += 22;

      if (!state.xray) {
        for (const it of data.items) {
          cardOps.push({ type: 'center', text: it.emoji, y: cy + 30, font: `400 34px ${fontSans}`, color: '#ffffff' });
          cy += 50;
        }
      } else {
        for (const it of data.items) {
          mctx.font = `700 15.5px ${fontSans}`;
          const mLines = wrapCanvasText(mctx, it.text, contentW - 102);
          mctx.font = `500 13.5px ${fontSans}`;
          const tLines = wrapCanvasText(mctx, `🖊️ ${it.truth}`, contentW - 102);
          const bh = 20 + mLines.length * 22 + tLines.length * 19;
          cardOps.push({ type: 'box', x: contentX, y: cy, w: contentW, h: bh, r: 10, fill: '#171b26', stroke: '#2d3548' });
          cardOps.push({ type: 'centerAt', text: it.emoji, x: contentX + 42, y: cy + 32, font: `400 20px ${fontSans}`, color: '#ffffff' });
          let ly = cy + 24;
          for (const l of mLines) {
            cardOps.push({ type: 'left', text: l, x: contentX + 86, y: ly, font: `700 15.5px ${fontSans}`, color: '#f8fafc' });
            ly += 22;
          }
          for (const l of tLines) {
            cardOps.push({ type: 'left', text: l, x: contentX + 86, y: ly, font: `500 13.5px ${fontSans}`, color: '#fda4af' });
            ly += 19;
          }
          cy += bh + 9;
        }
      }
      cardOps.push({ type: 'center', text: data.outro, y: cy + 28, font: `900 25px ${fontSans}`, color: '#ffe600' });
      cy += 48;
    } else {
      const headerSafeW = state.xray ? contentW - 190 : contentW;

      if (state.platform === 'xhs') {
        mctx.font = `900 21px ${fontSans}`;
        const tLines = wrapCanvasText(mctx, data.xhsTitle, headerSafeW).slice(0, 2);
        const headerH = 66 + tLines.length * 29;
        cardOps.push({ type: 'headerFill', x: cardX, y: cardY, w: cardW, h: headerH, fill: '#ff2442' });
      const pillTxt = data.isSelfPromo
        ? (isEn ? '🤖 BigBenchGen · Open Source' : '🤖 BigBenchGen · 开源宝藏')
        : (isEn ? `${t.icon} ${name} · Big-Bench Speedrun` : `${t.icon} ${name} · 大 Bench 时代速通`);
        mctx.font = `900 12px ${fontSans}`;
        const pw = mctx.measureText(pillTxt).width + 20;
        cardOps.push({ type: 'box', x: contentX, y: cardY + 18, w: pw, h: 24, r: 12, fill: '#ffe600', stroke: '#0d0f14' });
        cardOps.push({ type: 'left', text: pillTxt, x: contentX + 10, y: cardY + 34, font: `900 12px ${fontSans}`, color: '#0d0f14' });
        tLines.forEach((l, i) => {
          cardOps.push({ type: 'left', text: l, x: contentX, y: cardY + 68 + i * 29, font: `900 21px ${fontSans}`, color: '#ffffff' });
        });
        cy = cardY + headerH + 20;
      } else if (state.platform === 'wechat') {
        const gTitle = data.isSelfPromo
          ? (isEn ? '‹ Top-Conf Paper Exchange & Slacking (498)' : '‹ 顶会论文交流与科研摸鱼大群 (498)')
          : isEn
            ? '‹ AI & Big-Bench Paper Exchange (498)'
            : `‹ 前沿${t.label_zh.split('/')[0].trim()}与大Bench交流群 (498)`;
        cardOps.push({ type: 'headerFill', x: cardX, y: cardY, w: cardW, h: 52, fill: '#111111' });
        cardOps.push({ type: 'left', text: gTitle, x: cardX + 22, y: cardY + 32, font: `700 16px ${fontSans}`, color: '#e5e5e5' });
        cardOps.push({ type: 'box', x: contentX, y: cardY + 68, w: 38, h: 38, r: 6, fill: '#07c160', stroke: null });
        cardOps.push({ type: 'centerAt', text: data.isSelfPromo ? '🤖' : t.icon, x: contentX + 19, y: cardY + 94, font: `400 20px ${fontSans}`, color: '#fff' });
        cardOps.push({ type: 'left', text: data.isSelfPromo ? (isEn ? 'BigBenchGen Author' : 'BigBenchGen 作者') : (isEn ? `${org} · First Author` : `${org} · 一作博士生`), x: contentX + 50, y: cardY + 92, font: `600 14px ${fontSans}`, color: '#9ca3af' });
        cy = cardY + 122;
      } else {
        const avColor = state.platform === 'x' ? '#1d9bf0' : '#0047ff';
        cardOps.push({ type: 'box', x: contentX, y: cy - 6, w: 46, h: 46, r: state.platform === 'x' ? 23 : 8, fill: avColor, stroke: state.platform === 'x' ? '#ffffff' : null });
        cardOps.push({ type: 'centerAt', text: data.isSelfPromo ? '🤖' : t.icon, x: contentX + 23, y: cy + 25, font: `400 22px ${fontSans}`, color: '#ffffff' });

        const hTitle = state.platform === 'x'
          ? (data.isSelfPromo ? 'BigBenchGen Official ✓' : `${t.defaults.display_name} ✓`)
          : (data.isSelfPromo ? (isEn ? 'BigBenchGen Author' : 'BigBenchGen 作者') : `${org} · ${name}`);
        const hSub = state.platform === 'x'
          ? (data.isSelfPromo ? (isEn ? '@BigBenchGen · just now' : '@BigBenchGen · 刚刚') : `${t.defaults.handle} · 4m`)
          : (isEn ? 'Lab Desk · 03:42 AM' : '某高校实验室工位 · 凌晨 03:42');
        cardOps.push({ type: 'left', text: hTitle, x: contentX + 58, y: cy + 13, font: `800 17px ${fontSans}`, color: state.platform === 'moments' ? '#3b5998' : textMain });
        cardOps.push({ type: 'left', text: hSub, x: contentX + 58, y: cy + 34, font: `500 13.5px ${fontSans}`, color: textMuted });
        cy += 58;
      }

      // Body blocks (strictly wrapped within safeWrapW!)
      for (const b of data.blocks) {
        mctx.font = bodyBoldFont;
        let hlOpen = false;
        for (const l of wrapCanvasText(mctx, b.text, safeWrapW)) {
          cardOps.push({ type: 'richLine', text: l, x: contentX, y: cy + 17, isLight, textColor: textMain, startHl: hlOpen });
          for (const ch of Array.from(l)) {
            if (ch === '【') hlOpen = true;
            else if (ch === '】') hlOpen = false;
          }
          cy += 26;
        }
        if (state.xray && b.xray) {
          const xFont = `600 13.5px ${fontSans}`;
          mctx.font = xFont;
          const pfx = isEn ? '↳ Reviewer #2: ' : '↳ 人话翻译：';
          const xLines = wrapCanvasText(mctx, pfx + b.xray, contentW - 24);
          const xh = 14 + xLines.length * 20;
          cardOps.push({
            type: 'box',
            x: contentX,
            y: cy + 4,
            w: contentW,
            h: xh,
            r: 6,
            fill: isLight ? '#fff1f2' : 'rgba(225,29,72,0.16)',
            stroke: '#e11d48',
          });
          let xy = cy + 22;
          for (const xl of xLines) {
            cardOps.push({ type: 'left', text: xl, x: contentX + 12, y: xy, font: xFont, color: isLight ? '#be123c' : '#fda4af' });
            xy += 20;
          }
          cy += xh + 10;
        }
        cy += 10;
      }

      // Footer links (ALWAYS wrapped cleanly — zero edge clipping even for long URLs!)
      cardOps.push({ type: 'line', x1: contentX, y1: cy + 2, x2: contentX + contentW, y2: cy + 2, color: isLight ? '#e5e7eb' : '#262b33' });
      cy += 22;
      const linkFont = `700 14px ${fontSans}`;
      mctx.font = linkFont;
      for (const fl of wrapCanvasText(mctx, data.footerLinks, safeWrapW)) {
        cardOps.push({ type: 'left', text: fl, x: contentX, y: cy, font: linkFont, color: isLight ? '#0047ff' : '#38bdf8' });
        cy += 22;
      }

      if (state.platform === 'x') {
        cardOps.push({ type: 'line', x1: contentX, y1: cy + 2, x2: contentX + contentW, y2: cy + 2, color: '#24292e' });
        cy += 24;
        cardOps.push({ type: 'left', text: '💬 48          🔁 392          ❤️ 1.8K          📊 112K          🔖 740', x: contentX, y: cy, font: `600 13.5px ${fontSans}`, color: '#71767b' });
        cy += 16;
      } else if (state.platform === 'wechat') {
        cy += 4;
        const rFont = `500 13px ${fontSans}`;
        mctx.font = rFont;
        const replies = data.isSelfPromo
          ? (isEn
              ? ['🎓 Peer A: Rolled 12 fake papers during lab meeting and forgot to mute mic, starred ⭐️', '🧑‍💻 Peer B: Clicked 💻 GitHub on a mock card and it actually exposed teaser.gif only—brutal 🤣']
              : ['🎓 群友 A：哈哈哈哈组会摸鱼连摇了十二篇根本停不下来，已点 Star ⭐️', '🧑‍💻 群友 B：点顶会卡片底下的 💻 GitHub 还真弹出仅含 teaser.gif，太损了🤣'])
          : [isEn ? '🎓 Peer A: Starred ⭐️ When are weights dropping?' : '🎓 群友 A：太强了老师！已点 Star ⭐️ 请问权重什么时候放？', isEn ? '🧑‍💻 First Author: Cleaning up the repo, coming soon™! 🙏' : '🧑‍💻 一作博士生：感谢支持！正在日夜整理代码，近期 release！🙏'];
        for (const rep of replies) {
          const rLines = wrapCanvasText(mctx, rep, contentW - 24);
          const rh = 12 + rLines.length * 19;
          cardOps.push({ type: 'box', x: contentX, y: cy, w: contentW, h: rh, r: 7, fill: '#262626', stroke: null });
          rLines.forEach((rl, idx) => {
            cardOps.push({ type: 'left', text: rl, x: contentX + 12, y: cy + 20 + idx * 19, font: rFont, color: '#cbd5e1' });
          });
          cy += rh + 6;
        }
      } else if (state.platform === 'xhs') {
        if (data.xhsTags) {
          const tagFont = `700 13.5px ${fontSans}`;
          mctx.font = tagFont;
          for (const tl of wrapCanvasText(mctx, data.xhsTags, safeWrapW)) {
            cardOps.push({ type: 'left', text: tl, x: contentX, y: cy + 10, font: tagFont, color: '#0047ff' });
            cy += 22;
          }
        }
        cardOps.push({ type: 'left', text: '❤️ 3.4k      ⭐ 6.1k      💬 428', x: contentX, y: cy + 14, font: `700 13.5px ${fontSans}`, color: '#52525b' });
        cy += 22;
      } else if (state.platform === 'moments') {
        cy += 6;
        const cFont = `500 13px ${fontSans}`;
        mctx.font = cFont;
        const likesTxt = isEn ? '♡ Advisor, Reviewer #2, Lab Mate, GPU #7' : '♡ 导师, Reviewer #2, 隔壁组卷王, 同门小王, 实验室 A100';
        const cm1 = data.isSelfPromo
          ? (isEn ? 'Lab Mate: Tested this on my weekly slide summary and the PI praised my "grand vision" 😂' : '同门小王：拿这个生成了组会汇报文案，导师居然夸我总结得有格局😂')
          : (isEn ? 'Advisor: Good job. Present this + 3 new ablations Monday.' : '导师：不错，下周一组会展开讲讲，顺便把消融实验再补三组。');
        const cm2 = data.isSelfPromo
          ? (isEn ? 'Rival Lab: Starred! Opening a PR with our lab\'s worst CUDA OOM trauma tonight 🔥' : '隔壁组卷王：已 Star！马上提 PR 把我们组炼丹坑塞进去🔥')
          : (isEn ? 'Lab Mate: Was the demo clip Take #47 at 4x speed? 🐶' : '同门小王：主页那条视频是不是拍到第 47 次才没掉地上🐶');
        const l1 = wrapCanvasText(mctx, cm1, contentW - 24);
        const l2 = wrapCanvasText(mctx, cm2, contentW - 24);
        const boxH = 34 + (l1.length + l2.length) * 19 + 8;
        cardOps.push({ type: 'box', x: contentX, y: cy, w: contentW, h: boxH, r: 8, fill: '#f4f4f5', stroke: '#e4e4e7' });
        cardOps.push({ type: 'left', text: likesTxt, x: contentX + 12, y: cy + 21, font: `700 13px ${fontSans}`, color: '#3b5998' });
        let my = cy + 43;
        for (const line of l1) {
          cardOps.push({ type: 'left', text: line, x: contentX + 12, y: my, font: cFont, color: '#18181b' });
          my += 19;
        }
        for (const line of l2) {
          cardOps.push({ type: 'left', text: line, x: contentX + 12, y: my, font: cFont, color: '#52525b' });
          my += 19;
        }
        cy += boxH + 8;
      }
    }

    const cardH = cy - cardY + 18;
    const dockY = cardY + cardH + 22;
    const dockH = 128;
    const posterH = dockY + dockH + 32;

    const canvas = document.createElement('canvas');
    canvas.width = posterW * scale;
    canvas.height = posterH * scale;
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);

    // 1. Drafting Paper Mat + Crisp Dot Grid
    ctx.fillStyle = '#f3f4f6';
    ctx.fillRect(0, 0, posterW, posterH);
    ctx.fillStyle = '#d1d5db';
    for (let gx = 16; gx < posterW; gx += 22) {
      for (let gy = 16; gy < posterH; gy += 22) {
        ctx.fillRect(gx, gy, 1.5, 1.5);
      }
    }

    // 2. Top Masthead
    roundRect(ctx, cardX, 22, 198, 28, 5);
    ctx.fillStyle = '#0d0f14';
    ctx.fill();
    ctx.font = `800 12px ${fontMono}`;
    ctx.fillStyle = '#ffe600';
    ctx.textAlign = 'left';
    ctx.fillText('arXiv:2612.BENCH [cs.HYPE]', cardX + 10, 40);

    roundRect(ctx, cardX + 208, 22, 196, 28, 5);
    ctx.fillStyle = '#ffe600';
    ctx.fill();
    ctx.strokeStyle = '#0d0f14';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#0d0f14';
    ctx.fillText(`📈 BBI 大Bench指数 ${bbiVal}`, cardX + 218, 40);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#3f4654';
    ctx.font = `700 12px ${fontMono}`;
    ctx.fillText(getWatermarkStatus(), cardX + cardW, 40);

    // 3. Inner Social Card Shadow + Clipped Body
    roundRect(ctx, cardX + 8, cardY + 8, cardW, cardH, 16);
    ctx.fillStyle = data.isEmojiOnly ? '#ffe600' : '#0d0f14';
    ctx.fill();

    ctx.save();
    roundRect(ctx, cardX, cardY, cardW, cardH, 16);
    ctx.fillStyle = cardBg;
    ctx.fill();
    ctx.clip();

    for (const op of cardOps) {
      if (op.type === 'headerFill') {
        ctx.fillStyle = op.fill;
        ctx.fillRect(op.x, op.y, op.w, op.h);
        ctx.strokeStyle = '#0d0f14';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(op.x, op.y + op.h);
        ctx.lineTo(op.x + op.w, op.y + op.h);
        ctx.stroke();
      } else if (op.type === 'box') {
        roundRect(ctx, op.x, op.y, op.w, op.h, op.r);
        ctx.fillStyle = op.fill;
        ctx.fill();
        if (op.stroke) {
          ctx.strokeStyle = op.stroke;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      } else if (op.type === 'line') {
        ctx.beginPath();
        ctx.moveTo(op.x1, op.y1);
        ctx.lineTo(op.x2, op.y2);
        ctx.strokeStyle = op.color;
        ctx.lineWidth = 1;
        ctx.stroke();
      } else if (op.type === 'left') {
        ctx.font = op.font;
        ctx.fillStyle = op.color;
        ctx.textAlign = 'left';
        ctx.fillText(op.text, op.x, op.y);
      } else if (op.type === 'center') {
        ctx.font = op.font;
        ctx.fillStyle = op.color;
        ctx.textAlign = 'center';
        ctx.fillText(op.text, posterW / 2, op.y);
      } else if (op.type === 'centerAt') {
        ctx.font = op.font;
        ctx.fillStyle = op.color;
        ctx.textAlign = 'center';
        ctx.fillText(op.text, op.x, op.y);
      } else if (op.type === 'richLine') {
        drawHighlightedLine(ctx, op.text, op.x, op.y, bodyFont, bodyBoldFont, op.textColor, op.isLight, Boolean(op.startHl));
      }
    }
    ctx.restore();

    roundRect(ctx, cardX, cardY, cardW, cardH, 16);
    ctx.strokeStyle = '#0d0f14';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Reviewer #2 Stamp
    if (state.xray) {
      ctx.save();
      const stampY = state.platform === 'wechat' ? cardY + 76 : cardY + 46;
      ctx.translate(cardX + cardW - 118, stampY);
      ctx.rotate(-0.11);
      roundRect(ctx, -96, -22, 192, 44, 5);
      ctx.fillStyle = 'rgba(255, 241, 242, 0.96)';
      ctx.fill();
      ctx.strokeStyle = '#e11d48';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      roundRect(ctx, -91, -17, 182, 34, 3);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#e11d48';
      ctx.font = `800 11px ${fontMono}`;
      ctx.textAlign = 'center';
      const sLine1 = data.isSelfPromo ? 'REVIEWER #2 · SCORE: 8' : state.openSource === 'honest' ? 'REVIEWER #2 · SCORE: 6' : state.openSource === 'vaporware' ? 'REVIEWER #2 · SCORE: 2' : 'REVIEWER #2 · SCORE: 3';
      const sLine2 = data.isSelfPromo ? 'TOO REAL · STRONG ACCEPT' : state.openSource === 'honest' ? 'CODE ACTUALLY RUNS?!' : state.openSource === 'vaporware' ? '100% TEASER.GIF' : 'BENCHMARK INFLATION';
      ctx.fillText(sLine1, 0, -2);
      ctx.fillText(sLine2, 0, 12);
      ctx.restore();
    }

    // 4. Bottom Viral Signature Ticket + Scannable Vector QR Code (zero-clip width!)
    roundRect(ctx, cardX + 6, dockY + 6, cardW, dockH, 14);
    ctx.fillStyle = '#0d0f14';
    ctx.fill();

    roundRect(ctx, cardX, dockY, cardW, dockH, 14);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#0d0f14';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    const perfX = cardX + cardW - 148;
    const leftTicketW = perfX - (cardX + 24) - 16;

    roundRect(ctx, cardX + 22, dockY + 16, 182, 22, 4);
    ctx.fillStyle = '#ffe600';
    ctx.fill();
    ctx.strokeStyle = '#0d0f14';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.font = `800 11.5px ${fontMono}`;
    ctx.fillStyle = '#0d0f14';
    ctx.textAlign = 'left';
    ctx.fillText('🤖 BIGBENCHGEN · 万能公式', cardX + 30, dockY + 31);

    ctx.font = `900 20px ${fontSans}`;
    ctx.fillStyle = '#0d0f14';
    ctx.fillText(isEn ? 'BigBenchGen · Paper Hype in 30s' : '大 Bench 时代的万能公式 · 套公式就是快啊', cardX + 22, dockY + 63, leftTicketW);

    const subFont = `600 13px ${fontSans}`;
    ctx.font = subFont;
    ctx.fillStyle = '#3f4654';
    const ticketSub = isEn
      ? 'Scan QR for 24 top-conf presets, 8 Emoji Ciphers & Live BBI Index →'
      : '扫码在线摇 24 套有梗顶会、8 大暗号流派与今日 BBI 指数 →';
    ctx.fillText(ticketSub, cardX + 22, dockY + 89, leftTicketW);

    ctx.font = `700 12px ${fontMono}`;
    ctx.fillStyle = '#0047ff';
    ctx.fillText('https://insomniaaac.github.io/BigBenchGen/', cardX + 22, dockY + 111, leftTicketW);

    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(perfX, dockY + 12);
    ctx.lineTo(perfX, dockY + dockH - 12);
    ctx.stroke();
    ctx.restore();

    const qrMatrix = TEMPLATES.meta && TEMPLATES.meta.qr_matrix;
    drawQRMatrix(ctx, qrMatrix, perfX + 27, dockY + 17, 3);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `BigBenchGen-${name.replace(/[^a-zA-Z0-9_-]/g, '') || 'paper'}-${state.platform}${state.xray ? '-xray' : ''}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast(isEn ? '📸 HD Poster with scannable QR exported!' : '📸 带扫码二维码的 2x 高清海报已导出！');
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
      return `Rewrite my paper into a native ${state.platform.toUpperCase()} announcement (Track: ${t.label_en}, Hype: ${state.hypeLevel}/3, Open-Source: ${state.openSource}). Match the platform's authentic tone (do NOT use group-chat openers on X/Twitter):
1. ${t.icon} Platform-native hook + pain point ("Why can existing models do [X], yet still fail at [Y]?")
2. 📦 Dataset/Data + 📊 Benchmark/Eval + 🔄 Method/Loop (coherent with my real paper)
3. 🚀 Concrete SOTA gain + surprising OOD insight
4. 🙏 Open-source CTA + 📄 Paper | 🌐 Project Page | 💻 GitHub | 🤗 HF Papers

My paper abstract / notes:
${abs || fallback}`;
    }
    return `请把下面这篇论文改写为一篇贴合【${I18N.zh.platforms[state.platform]}】原生语气的宣传稿（赛道：${t.label_zh} · ${I18N.zh.hype_badges[state.hypeLevel]} · ${TEMPLATES.openSourceOptions[state.openSource].label_zh}）。

要求严格匹配平台画风（微信群用「各位老师同学好，借贵群宣传一下」；X 推文用「🚀 开源新工作｜🧵👇」绝不说借贵群；小红书用科研搭子种草体；朋友圈用简短凡尔赛体）：
1. 灵魂痛点反问（“为什么现有的 XX 已经能……却还不能……”）
2. 📦 数据/语料 + 📊 评测/Benchmark + 🔄 核心闭环/方法（紧扣我论文真实内容，不生硬套话）
3. 🚀 核心指标涨点 + 一个令人惊喜的泛化发现
4. 🙏 开源节奏与求 Star + 底部链接

我的论文摘要 / 核心信息：
${abs || fallback}`;
  }

  /* ==================== Events ==================== */

  function bindEvents() {
    $('#btn-lang').addEventListener('click', () => {
      state.lang = state.lang === 'zh' ? 'en' : 'zh';
      if (state.presetIndex >= 0) {
        applyPreset(state.presetIndex, false);
      } else {
        applyTrackDefaults(state.track);
      }
      applyI18n();
      renderBBIBoard(LIVE_STATS, Boolean(state.liveSyncedAt));
      renderAll();
    });

    $('#btn-sync-hf').addEventListener('click', () => liveSyncHuggingFace(false));
    if ($('#btn-sync-hf-2')) $('#btn-sync-hf-2').addEventListener('click', () => liveSyncHuggingFace(false));

    $('#btn-random').addEventListener('click', () => {
      applyPreset(nextFromDeck(), true);
    });

    $('#btn-meta-self').addEventListener('click', () => {
      const idx = TEMPLATES.randomPresets.findIndex((p) => p.isSelfPromo);
      if (idx >= 0) applyPreset(idx, false);
      showToast(state.lang === 'en' ? '🤡 Meta-mode active: hyping BigBenchGen with its own formula! Switch platforms above!' : '🤡 已启动套娃模式：用大 Bench 公式反手宣发 BigBenchGen（点上方切换四大平台！）');
    });

    $('#btn-toggle-presets').addEventListener('click', () => {
      state.showAllPresets = !state.showAllPresets;
      renderSelectors();
    });

    $('#preset-chips').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-preset]');
      if (chip) applyPreset(Number(chip.getAttribute('data-preset')), true);
    });

    $('#platform-selector').addEventListener('click', (e) => {
      const tab = e.target.closest('[data-platform]');
      if (!tab) return;
      state.platform = tab.getAttribute('data-platform');
      if (state.platform !== 'emoji' && state.hypeLevel === 4) state.hypeLevel = 2;
      $('#easter-inspector').classList.add('hidden');
      closePopover();
      renderAll();
    });

    $('#cipher-pack-chips').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-pack]');
      if (!chip) return;
      state.emojiPack = chip.getAttribute('data-pack');
      renderAll();
    });

    $('#btn-roll-cipher').addEventListener('click', () => {
      const keys = Object.keys(TEMPLATES.emojiPacks);
      const others = keys.filter((k) => k !== state.emojiPack);
      state.emojiPack = others[Math.floor(Math.random() * others.length)] || keys[0];
      renderAll();
      const pk = getActiveEmojiPack();
      showToast(state.lang === 'en' ? `🔐 Switched cipher: ${pk.label_en}` : `🔐 已切换暗号流派：${pk.label_zh}`);
    });

    $('#btn-xray').addEventListener('click', () => {
      state.xray = !state.xray;
      renderAll();
    });

    $('#track-selector').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-track]');
      if (!btn) return;
      state.presetIndex = -1;
      applyTrackDefaults(btn.getAttribute('data-track'));
      closePopover();
      renderAll();
    });

    $('#hype-selector').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-hype]');
      if (!btn) return;
      state.hypeLevel = Number(btn.getAttribute('data-hype'));
      closePopover();
      renderAll();
    });

    $('#oss-selector').addEventListener('click', (e) => {
      const card = e.target.closest('[data-oss]');
      if (!card) return;
      state.openSource = card.getAttribute('data-oss');
      renderAll();
    });

    $('#btn-reset').addEventListener('click', () => {
      state.xray = false;
      state.platform = 'x';
      applyPreset(0, false);
      showToast(state.lang === 'en' ? 'Reset to classic formula' : '已恢复经典具身原味配方');
    });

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

    $('#pop-input').addEventListener('input', (e) => {
      if (!state.activeSlot) return;
      state.fields[state.activeSlot] = e.target.value;
      renderPreview();
    });

    $('#pop-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === 'Escape') closePopover();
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

    $('#btn-export-png').addEventListener('click', exportCardToPNG);

    $('#btn-copy').addEventListener('click', () => {
      copyText(getPlainCopyText(), state.lang === 'en' ? '📋 Copied announcement!' : '📋 宣发全文已复制！可直接发群/发帖');
    });

    $('#btn-copy-cipher').addEventListener('click', () => {
      const pk = getActiveEmojiPack();
      const isEn = state.lang === 'en';
      const headline = isEn ? pk.headline_en : pk.headline_zh;
      const sub = isEn ? pk.subline_en : pk.subline_zh;
      const outro = isEn ? pk.outro_en : pk.outro_zh;
      const lines = pk.items.map((it) => it.emoji).join('\n');
      copyText(`${headline}\n${sub}\n${lines}\n${outro}`, isEn ? `🔐 Copied [${pk.label_en}] cipher!` : `🔐 已复制【${pk.label_zh}】纯 Emoji 暗号！`);
    });

    $('#btn-copy-prompt').addEventListener('click', () => {
      copyText(buildAIPrompt(), state.lang === 'en' ? '🤖 Copied AI Rewrite Prompt!' : '🤖 满级套公式咒语已复制！丢给大模型即可');
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
