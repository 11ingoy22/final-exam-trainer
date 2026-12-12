/* ==========================================================================
   物理大二期末刷题系统 · 核心前端逻辑 (Pure Vanilla JS + localStorage + KaTeX)
   ========================================================================== */
(function () {
  "use strict";

  const STORAGE_KEY = "final_exam_trainer_v1";
  const DAILY_GOAL = 20;
  // 2027年1月7日 08:30 (北京时间 UTC+8)
  const EXAM_DATE = new Date("2027-01-07T08:30:00+08:00");

  // 固定题型顺序（严格对应文档「三、题型规律总结」，绝不自编题型）
  const MATH_CATEGORIES = [
    "复数运算",
    "解析/调和函数",
    "泰勒/洛朗展开",
    "奇点分类",
    "留数与实积分",
    "勒让德展开",
    "拉普拉斯/傅里叶变换",
    "分离变量法定解问题"
  ];

  const EM_CATEGORIES = [
    "静电场电势/场强计算",
    "电容器与电介质",
    "多电源直流电路基尔霍夫定律",
    "磁场计算（毕奥-萨伐尔定律）",
    "磁介质同轴圆柱",
    "线圈受力/力矩/磁力做功与感应电动势",
    "RL/RC 暂态能量转化分析",
    "交流电路复阻抗",
    "默写麦克斯韦方程组"
  ];

  // 汇总题库并建立索引
  const ALL_QUESTIONS = [
    ...(window.MATH_EXAM_QUESTIONS || []),
    ...(window.MATH_HW_QUESTIONS || []),
    ...(window.EM_EXAM_QUESTIONS || []),
    ...(window.EM_HW_QUESTIONS || [])
  ];

  const QUESTION_MAP = new Map();
  const VARIANT_OF = new Map(); // originalId -> variantQuestion
  ALL_QUESTIONS.forEach((q) => {
    QUESTION_MAP.set(q.id, q);
    if (q.parentId) {
      VARIANT_OF.set(q.parentId, q);
    }
  });

  const FORMULAS = window.FORMULA_CARDS || [];

  // ==================== 状态管理 (localStorage) ====================
  function createDefaultState() {
    return {
      theme: "dark",
      totalAttempts: 0,
      graduatedMistakes: 0,
      records: {},      // { [qid]: { attempts: number, mastered: boolean, lastAt: number } }
      mistakes: {},     // { [qid]: { wrongCount: number, streak: 0|1, addedAt: number, lastAt: number } }
      dailyLog: {},     // { "YYYY-MM-DD": number }
      examHistory: [],  // [ { id, dateStr, subject, totalScore, maxScore, usedSec, categoryStats } ]
      activeExam: null  // 进行中或待评分的模拟卷状态
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(createDefaultState(), parsed);
    } catch (e) {
      console.warn("Failed to parse localStorage, using defaults:", e);
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Failed to save state:", e);
    }
  }

  function getLocalDateKey(dateObj) {
    const d = dateObj || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function getTodayCount() {
    return state.dailyLog[getLocalDateKey()] || 0;
  }

  // 计算连续打卡天数（当日满 20 题算完成今日打卡；若今日尚未满 20 题但昨天连续达标，则保留昨天起的连续天数）
  function computeStreakInfo() {
    const log = state.dailyLog || {};
    let totalQualifyingDays = 0;
    Object.keys(log).forEach((k) => {
      if ((log[k] || 0) >= DAILY_GOAL) totalQualifyingDays++;
    });

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayKey = getLocalDateKey(today);
    const todayQualified = (log[todayKey] || 0) >= DAILY_GOAL;

    let streak = 0;
    let cursor = new Date(today);
    if (!todayQualified) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (true) {
      const key = getLocalDateKey(cursor);
      if ((log[key] || 0) >= DAILY_GOAL) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }
    return { streak, todayQualified, totalQualifyingDays };
  }

  function recordQuestionAttempt() {
    const todayKey = getLocalDateKey();
    const prev = state.dailyLog[todayKey] || 0;
    const next = prev + 1;
    state.dailyLog[todayKey] = next;
    state.totalAttempts = (state.totalAttempts || 0) + 1;

    if (prev < DAILY_GOAL && next >= DAILY_GOAL) {
      const { streak } = computeStreakInfo();
      showToast(`🔥 今日 ${DAILY_GOAL} 题打卡目标达成！已连续打卡 ${streak} 天！`);
    }
  }

  // ==================== KaTeX + Markdown 富文本安全渲染 ====================
  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderMathExpr(tex, displayMode) {
    const cleanTex = tex.trim();
    if (window.katex && typeof window.katex.renderToString === "function") {
      try {
        const html = window.katex.renderToString(cleanTex, {
          displayMode: displayMode,
          throwOnError: false,
          strict: false
        });
        return displayMode ? `<div class="katex-block-wrap">${html}</div>` : html;
      } catch (err) {
        return `<code>${escapeHtml(cleanTex)}</code>`;
      }
    }
    return `<code>${escapeHtml(cleanTex)}</code>`;
  }

  function renderRichText(raw) {
    if (!raw) return "";
    const mathBlocks = [];

    // 1. 提取块级公式 $$...$$
    let text = raw.replace(/\$\$([\s\S]*?)\$\$/g, (_, expr) => {
      const idx = mathBlocks.length;
      mathBlocks.push({ expr, display: true });
      return `@@MATH_BLOCK_${idx}@@`;
    });

    // 2. 提取行内公式 $...$
    text = text.replace(/\$(?!\$)([^\n$]+?)\$/g, (_, expr) => {
      const idx = mathBlocks.length;
      mathBlocks.push({ expr, display: false });
      return `@@MATH_INLINE_${idx}@@`;
    });

    // 3. HTML 转义非公式文本
    text = escapeHtml(text);

    // 4. 轻量级 Markdown 格式化（加粗、斜体、行内代码、分隔线、列表与段落）
    text = text.replace(/`([^`\n]+)`/g, "<code>$1</code>");
    text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    text = text.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");

    const lines = text.split(/\r?\n/);
    const out = [];
    let inUl = false;
    let inOl = false;

    function closeLists() {
      if (inUl) { out.push("</ul>"); inUl = false; }
      if (inOl) { out.push("</ol>"); inOl = false; }
    }

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        closeLists();
        continue;
      }

      if (/^---+$/.test(trimmed)) {
        closeLists();
        out.push('<hr class="sol-hr" />');
        continue;
      }

      const ulMatch = line.match(/^\s*[-*]\s+(.+)$/);
      if (ulMatch) {
        if (inOl) { out.push("</ol>"); inOl = false; }
        if (!inUl) { out.push("<ul>"); inUl = true; }
        out.push(`<li>${ulMatch[1]}</li>`);
        continue;
      }

      const olMatch = line.match(/^\s*(\d+)\.\s+(.+)$/);
      if (olMatch) {
        if (inUl) { out.push("</ul>"); inUl = false; }
        if (!inOl) { out.push("<ol>"); inOl = true; }
        out.push(`<li>${olMatch[2]}</li>`);
        continue;
      }

      closeLists();
      out.push(`<p>${trimmed}</p>`);
    }
    closeLists();

    let html = out.join("");

    // 5. 还原并渲染 KaTeX 公式
    html = html.replace(/@@MATH_(?:BLOCK|INLINE)_(\d+)@@/g, (_, idxStr) => {
      const item = mathBlocks[Number(idxStr)];
      if (!item) return "";
      return renderMathExpr(item.expr, item.display);
    });

    return `<div class="rich-text">${html}</div>`;
  }

  // ==================== Toast & 主题 & 导航 ====================
  function showToast(msg) {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s";
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("themeToggleBtn");
    if (btn) btn.textContent = theme === "dark" ? "🌙" : "☀️";
  }

  let currentTab = "dashboard";
  function switchTab(tabName) {
    currentTab = tabName;
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `panel-${tabName}`);
    });
    document.querySelectorAll(".nav-btn, .m-nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tabName);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (tabName === "dashboard") renderDashboard();
    if (tabName === "practice") ensurePracticeQuestion();
    if (tabName === "mistakes") renderMistakeSection();
    if (tabName === "formulas") renderFormulaSection();
    if (tabName === "exam") renderExamSection();
  }

  function updateGlobalBadges() {
    const mistakeCount = Object.keys(state.mistakes || {}).length;
    const navBadge = document.getElementById("navMistakeBadge");
    const mobBadge = document.getElementById("mobMistakeBadge");
    if (navBadge) navBadge.textContent = mistakeCount;
    if (mobBadge) {
      mobBadge.textContent = mistakeCount;
      mobBadge.hidden = mistakeCount === 0;
    }

    const { streak } = computeStreakInfo();
    const todayDone = getTodayCount();
    const hs = document.getElementById("headerStreakCount");
    const ht = document.getElementById("headerTodayCount");
    if (hs) hs.textContent = streak;
    if (ht) ht.textContent = `${todayDone}/${DAILY_GOAL}`;
  }

  // ==================== 1. 首页总览 (Dashboard) ====================
  function updateCountdown() {
    const now = new Date();
    const diff = EXAM_DATE.getTime() - now.getTime();
    const dEl = document.getElementById("cdDays");
    const hEl = document.getElementById("cdHours");
    const mEl = document.getElementById("cdMins");
    const sEl = document.getElementById("cdSecs");
    if (!dEl) return;

    if (diff <= 0) {
      dEl.textContent = "0";
      hEl.textContent = "00";
      mEl.textContent = "00";
      sEl.textContent = "00";
      return;
    }
    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    dEl.textContent = String(days);
    hEl.textContent = String(hours).padStart(2, "0");
    mEl.textContent = String(mins).padStart(2, "0");
    sEl.textContent = String(secs).padStart(2, "0");
  }

  function renderDashboard() {
    updateCountdown();
    updateGlobalBadges();

    const todayDone = getTodayCount();
    const { streak, todayQualified, totalQualifyingDays } = computeStreakInfo();

    document.getElementById("dashStreakDays").textContent = streak;
    document.getElementById("dashTodayDone").textContent = todayDone;
    document.getElementById("dashTotalCheckinDays").textContent = totalQualifyingDays;

    const pct = Math.min(100, Math.round((todayDone / DAILY_GOAL) * 100));
    document.getElementById("dailyGoalBar").style.width = `${pct}%`;
    document.getElementById("checkinStatusText").textContent = todayQualified
      ? `🎉 今日打卡已完成（已刷 ${todayDone} 题）！继续保持状态！`
      : `今日还差 ${DAILY_GOAL - todayDone} 题完成每日打卡目标`;

    // 14天热力格子
    const heatEl = document.getElementById("heatmapRow");
    heatEl.innerHTML = "";
    const base = new Date();
    base.setHours(0, 0, 0, 0);
    for (let offset = 13; offset >= 0; offset--) {
      const d = new Date(base);
      d.setDate(d.getDate() - offset);
      const key = getLocalDateKey(d);
      const cnt = state.dailyLog[key] || 0;
      const cell = document.createElement("div");
      let cls = "heat-cell";
      if (cnt >= DAILY_GOAL) cls += " done";
      else if (cnt >= 10) cls += " lv2";
      else if (cnt > 0) cls += " lv1";
      cell.className = cls;
      cell.title = `${key}：已刷 ${cnt} 题${cnt >= DAILY_GOAL ? "（打卡达标✓）" : ""}`;
      cell.textContent = offset === 0 ? "今" : String(d.getDate());
      heatEl.appendChild(cell);
    }

    // 统计卡片
    const totalBank = ALL_QUESTIONS.length;
    let practicedUnique = 0;
    let masteredUnique = 0;
    let mathTotal = 0, mathMastered = 0, mathPracticed = 0;
    let emTotal = 0, emMastered = 0, emPracticed = 0;

    ALL_QUESTIONS.forEach((q) => {
      const rec = state.records[q.id];
      const isPrac = !!(rec && rec.attempts > 0);
      const isMast = !!(rec && rec.mastered);
      if (isPrac) practicedUnique++;
      if (isMast) masteredUnique++;

      if (q.subject === "math") {
        mathTotal++;
        if (isPrac) mathPracticed++;
        if (isMast) mathMastered++;
      } else {
        emTotal++;
        if (isPrac) emPracticed++;
        if (isMast) emMastered++;
      }
    });

    document.getElementById("statPracticedUnique").textContent = practicedUnique;
    document.getElementById("statTotalBank").textContent = totalBank;
    document.getElementById("statMasteredFoot").textContent =
      `已掌握 ${masteredUnique} 题 · 累计刷题 ${state.totalAttempts || 0} 次`;

    const mistakeCount = Object.keys(state.mistakes || {}).length;
    document.getElementById("statMistakeCount").textContent = mistakeCount;

    const mathPct = mathTotal ? Math.round((mathMastered / mathTotal) * 100) : 0;
    const emPct = emTotal ? Math.round((emMastered / emTotal) * 100) : 0;
    document.getElementById("statMathProgress").textContent = `${mathPct}%`;
    document.getElementById("statMathDetail").textContent = `已掌握 ${mathMastered} / 已刷 ${mathPracticed} / 共 ${mathTotal} 题`;
    document.getElementById("statEmProgress").textContent = `${emPct}%`;
    document.getElementById("statEmDetail").textContent = `已掌握 ${emMastered} / 已刷 ${emPracticed} / 共 ${emTotal} 题`;
    document.getElementById("mathTotalPill").textContent = `${mathTotal} 题`;
    document.getElementById("emTotalPill").textContent = `${emTotal} 题`;

    renderSubjectCategoryList("math", MATH_CATEGORIES, "mathCategoryProgress");
    renderSubjectCategoryList("em", EM_CATEGORIES, "emCategoryProgress");
  }

  function renderSubjectCategoryList(subject, categories, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = "";

    categories.forEach((cat) => {
      const qs = ALL_QUESTIONS.filter((q) => q.subject === subject && q.category === cat);
      const total = qs.length;
      let prac = 0;
      let mast = 0;
      qs.forEach((q) => {
        const r = state.records[q.id];
        if (r && r.attempts > 0) prac++;
        if (r && r.mastered) mast++;
      });

      const pracPct = total ? Math.round((prac / total) * 100) : 0;
      const mastPct = total ? Math.round((mast / total) * 100) : 0;

      const row = document.createElement("div");
      row.className = "cat-item";
      row.innerHTML = `
        <div class="cat-top">
          <span class="cat-name">${escapeHtml(cat)}</span>
          <span class="cat-counts">已会 <strong>${mast}</strong> / 已刷 ${prac} / 共 ${total}</span>
        </div>
        <div class="dual-bar">
          <div class="dual-bar-practiced" style="width:${pracPct}%"></div>
          <div class="dual-bar-mastered" style="width:${mastPct}%"></div>
        </div>
      `;
      row.addEventListener("click", () => {
        jumpToPractice(subject, "all", cat);
      });
      container.appendChild(row);
    });
  }

  // ==================== 2. 刷题模式 (Practice Mode) ====================
  let pracCurrentId = null;
  let pracSolutionOpen = false;
  let pracHistory = [];

  function populatePracticeCategorySelect() {
    const sub = document.getElementById("pracSubject").value;
    const catSelect = document.getElementById("pracCategory");
    const prevVal = catSelect.value;
    catSelect.innerHTML = '<option value="all">全部固定题型</option>';

    const cats = sub === "math"
      ? MATH_CATEGORIES
      : sub === "em"
        ? EM_CATEGORIES
        : [...MATH_CATEGORIES.map((c) => ({ s: "数物", c })), ...EM_CATEGORIES.map((c) => ({ s: "电磁", c }))];

    cats.forEach((item) => {
      const opt = document.createElement("option");
      if (typeof item === "string") {
        opt.value = item;
        opt.textContent = item;
      } else {
        opt.value = item.c;
        opt.textContent = `[${item.s}] ${item.c}`;
      }
      catSelect.appendChild(opt);
    });

    if ([...catSelect.options].some((o) => o.value === prevVal)) {
      catSelect.value = prevVal;
    }
  }

  function getFilteredPracticePool() {
    const sub = document.getElementById("pracSubject").value;
    const src = document.getElementById("pracSource").value;
    const cat = document.getElementById("pracCategory").value;

    return ALL_QUESTIONS.filter((q) => {
      if (sub !== "all" && q.subject !== sub) return false;
      if (src !== "all" && q.sourceType !== src) return false;
      if (cat !== "all" && q.category !== cat) return false;
      return true;
    });
  }

  function pickNextPracticeQuestion(pushHistory = true) {
    const pool = getFilteredPracticePool();
    updatePracticePoolSummary(pool);

    if (pool.length === 0) {
      pracCurrentId = null;
      renderPracticeQuestion();
      return;
    }

    if (pushHistory && pracCurrentId) {
      pracHistory.push(pracCurrentId);
      if (pracHistory.length > 50) pracHistory.shift();
    }

    const mode = document.getElementById("pracMode").value;
    let nextQ = null;

    if (mode === "seq") {
      const idx = pool.findIndex((q) => q.id === pracCurrentId);
      nextQ = pool[(idx + 1) % pool.length];
    } else if (mode === "random") {
      const candidates = pool.length > 1 ? pool.filter((q) => q.id !== pracCurrentId) : pool;
      nextQ = candidates[Math.floor(Math.random() * candidates.length)];
    } else {
      // 智能随机：优先未做过的题 -> 其次未掌握/错题本中的题 -> 最后全池随机
      const unseen = pool.filter((q) => q.id !== pracCurrentId && !state.records[q.id]);
      const unmastered = pool.filter((q) => q.id !== pracCurrentId && (!state.records[q.id] || !state.records[q.id].mastered || state.mistakes[q.id]));
      const sourceArr = unseen.length > 0 ? unseen : (unmastered.length > 0 ? unmastered : (pool.length > 1 ? pool.filter((q) => q.id !== pracCurrentId) : pool));
      nextQ = sourceArr[Math.floor(Math.random() * sourceArr.length)];
    }

    pracCurrentId = nextQ.id;
    pracSolutionOpen = false;
    renderPracticeQuestion();
  }

  function updatePracticePoolSummary(pool) {
    const el = document.getElementById("pracPoolSummary");
    if (!el) return;
    let mastered = 0;
    pool.forEach((q) => {
      if (state.records[q.id] && state.records[q.id].mastered) mastered++;
    });
    el.textContent = `当前筛选池：共 ${pool.length} 题（已掌握 ${mastered} 题）`;
    document.getElementById("pracPrevBtn").disabled = pracHistory.length === 0;
  }

  function ensurePracticeQuestion() {
    const pool = getFilteredPracticePool();
    updatePracticePoolSummary(pool);
    if (!pracCurrentId || !pool.some((q) => q.id === pracCurrentId)) {
      pickNextPracticeQuestion(false);
    } else {
      renderPracticeQuestion();
    }
  }

  function jumpToPractice(subject, source, category, specificId) {
    document.getElementById("pracSubject").value = subject || "all";
    populatePracticeCategorySelect();
    document.getElementById("pracSource").value = source || "all";
    document.getElementById("pracCategory").value = category || "all";
    if (specificId && QUESTION_MAP.has(specificId)) {
      pracCurrentId = specificId;
      pracSolutionOpen = false;
    } else {
      pracCurrentId = null;
    }
    switchTab("practice");
  }

  function sourceBadgeHtml(q) {
    if (q.sourceType === "exam") return `<span class="pill pill-exam">🏛️ 往年真题 · ${escapeHtml(q.sourceLabel)}</span>`;
    if (q.sourceType === "homework") return `<span class="pill pill-hw">📚 课后作业 · ${escapeHtml(q.sourceLabel)}</span>`;
    return `<span class="pill pill-var">🔄 变式题 · ${escapeHtml(q.sourceLabel)}</span>`;
  }

  function subjectBadgeHtml(q) {
    return q.subject === "math"
      ? `<span class="pill pill-math">📘 数学物理方法</span>`
      : `<span class="pill pill-em">⚡ 电磁学</span>`;
  }

  function renderPracticeQuestion() {
    const area = document.getElementById("practiceQuestionArea");
    const pool = getFilteredPracticePool();
    updatePracticePoolSummary(pool);

    if (!pracCurrentId || !QUESTION_MAP.has(pracCurrentId)) {
      area.innerHTML = `<div class="card empty-state">当前筛选条件下暂无题目，请调整上方筛选条件。</div>`;
      return;
    }

    const q = QUESTION_MAP.get(pracCurrentId);
    const rec = state.records[q.id];
    const mis = state.mistakes[q.id];

    let statusPill = "";
    if (mis) {
      statusPill = `<span class="pill pill-mistake">📕 错题本中（连对 ${mis.streak}/2）</span>`;
    } else if (rec && rec.mastered) {
      statusPill = `<span class="pill pill-mastered">✓ 已掌握</span>`;
    }

    // 查找配对的原题或变式题
    const pairedQ = q.parentId ? QUESTION_MAP.get(q.parentId) : VARIANT_OF.get(q.id);
    const pairedBtnHtml = pairedQ
      ? `<button class="btn btn-sm btn-outline" id="pracPairedBtn">
           ${q.parentId ? "🏛️ 查看对应原题" : "🔄 练本题同类变式题"}
         </button>`
      : "";

    area.innerHTML = `
      <article class="q-card">
        <div class="q-meta-bar">
          <div class="q-badges">
            ${subjectBadgeHtml(q)}
            ${sourceBadgeHtml(q)}
            <span class="pill pill-cat">${escapeHtml(q.category)}</span>
            <span class="pill pill-cat">${q.score || 10} 分</span>
            ${statusPill}
          </div>
          <div>${pairedBtnHtml}</div>
        </div>

        ${q.diagram ? `<div class="q-diagram-wrap">${q.diagram}</div>` : ""}

        <div class="q-body">${renderRichText(q.question)}</div>

        <details class="q-scratchpad">
          <summary>📝 展开草稿演算区（可输入关键结果与解析对照，非必填）</summary>
          <textarea class="note-textarea" rows="3" placeholder="在此随手记录你的推导要点或最终答案表达式..."></textarea>
        </details>

        <div class="q-actions-bar">
          <div>
            <button class="btn ${pracSolutionOpen ? "btn-outline" : "btn-primary"}" id="toggleSolBtn">
              ${pracSolutionOpen ? "🙈 收起详细解析" : "👁️ 查看详细解析"}
            </button>
            <span class="kbd-hint">（快捷键：空格看解析 · 1不会 · 2会了）</span>
          </div>

          <div class="self-eval-btns">
            <button class="btn btn-danger" id="evalWrongBtn">❌ 不会（进错题本）</button>
            <button class="btn btn-success" id="evalRightBtn">✅ 会了（已掌握）</button>
          </div>
        </div>

        ${pracSolutionOpen ? `
          <div class="solution-box">
            <div class="solution-header">
              <span>📖 标准详细解析 · ${escapeHtml(q.sourceLabel)}</span>
              <span>自评后自动切换下一题</span>
            </div>
            <div class="solution-body">${renderRichText(q.solution)}</div>
          </div>
        ` : ""}
      </article>
    `;

    document.getElementById("toggleSolBtn").addEventListener("click", () => {
      pracSolutionOpen = !pracSolutionOpen;
      renderPracticeQuestion();
    });

    if (pairedQ) {
      document.getElementById("pracPairedBtn").addEventListener("click", () => {
        // 确保切换过去时筛选器能容纳目标来源
        const srcEl = document.getElementById("pracSource");
        if (srcEl.value !== "all" && srcEl.value !== pairedQ.sourceType) {
          srcEl.value = "all";
        }
        pracHistory.push(q.id);
        pracCurrentId = pairedQ.id;
        pracSolutionOpen = false;
        renderPracticeQuestion();
      });
    }

    document.getElementById("evalWrongBtn").addEventListener("click", () => handlePracticeEval(q, false));
    document.getElementById("evalRightBtn").addEventListener("click", () => handlePracticeEval(q, true));
  }

  function handlePracticeEval(q, isMastered) {
    const now = Date.now();
    const prevRec = state.records[q.id] || { attempts: 0, mastered: false };
    state.records[q.id] = {
      attempts: prevRec.attempts + 1,
      mastered: isMastered,
      lastAt: now
    };

    if (!isMastered) {
      const prevMis = state.mistakes[q.id];
      state.mistakes[q.id] = {
        wrongCount: prevMis ? prevMis.wrongCount + 1 : 1,
        streak: 0,
        addedAt: prevMis ? prevMis.addedAt : now,
        lastAt: now
      };
      showToast("📕 已加入错题本，后续在错题本连对 2 次即可移出");
    } else if (state.mistakes[q.id]) {
      // 如果此题原先在错题本中，做对一次连对 +1
      state.mistakes[q.id].streak += 1;
      state.mistakes[q.id].lastAt = now;
      if (state.mistakes[q.id].streak >= 2) {
        delete state.mistakes[q.id];
        state.graduatedMistakes = (state.graduatedMistakes || 0) + 1;
        showToast("🎉 该错题已连续做对 2 次，自动移出错题本！");
      } else {
        showToast("👍 已掌握！错题连对进度 1/2");
      }
    } else {
      showToast("✅ 已标记为会了！");
    }

    recordQuestionAttempt();
    saveState();
    updateGlobalBadges();
    pickNextPracticeQuestion(true);
  }

  // ==================== 3. 错题本 (Mistake Book) ====================
  let mistakeViewMode = "redo"; // "redo" | "list"
  let mistakeCurrentId = null;
  let mistakeSolOpen = false;

  function getFilteredMistakeList() {
    const sub = document.getElementById("misSubject").value;
    const streakFilter = document.getElementById("misStreakFilter").value;
    const ids = Object.keys(state.mistakes || {});

    return ids
      .map((id) => ({ q: QUESTION_MAP.get(id), m: state.mistakes[id] }))
      .filter((item) => {
        if (!item.q) return false;
        if (sub !== "all" && item.q.subject !== sub) return false;
        if (streakFilter !== "all" && String(item.m.streak) !== streakFilter) return false;
        return true;
      })
      .sort((a, b) => a.m.streak - b.m.streak || b.m.wrongCount - a.m.wrongCount);
  }

  function renderMistakeSection() {
    updateGlobalBadges();
    document.getElementById("mistakeRedoModeBtn").className =
      `btn btn-sm ${mistakeViewMode === "redo" ? "btn-primary" : "btn-outline"}`;
    document.getElementById("mistakeListModeBtn").className =
      `btn btn-sm ${mistakeViewMode === "list" ? "btn-primary" : "btn-outline"}`;

    const allMisCount = Object.keys(state.mistakes || {}).length;
    const filtered = getFilteredMistakeList();

    document.getElementById("mistakeStatsInline").innerHTML =
      `待攻克：<strong>${allMisCount}</strong> 题（当前筛选 ${filtered.length} 题） · 累计已攻克移出：<strong>${state.graduatedMistakes || 0}</strong> 题`;

    const area = document.getElementById("mistakeContentArea");
    if (filtered.length === 0) {
      area.innerHTML = `
        <div class="card empty-state">
          <h3>🎉 太棒了！当前筛选下没有待攻克的错题</h3>
          <p>在刷题模式或模拟考试中标记为「不会」的题目会自动收录到这里。</p>
          <button class="btn btn-primary" id="emptyGoPracticeBtn">去刷题模式练习</button>
        </div>
      `;
      document.getElementById("emptyGoPracticeBtn").addEventListener("click", () => switchTab("practice"));
      return;
    }

    if (mistakeViewMode === "list") {
      renderMistakeListView(filtered, area);
    } else {
      if (!mistakeCurrentId || !filtered.some((x) => x.q.id === mistakeCurrentId)) {
        mistakeCurrentId = filtered[0].q.id;
        mistakeSolOpen = false;
      }
      renderMistakeRedoCard(filtered, area);
    }
  }

  function renderMistakeListView(filtered, area) {
    const wrap = document.createElement("div");
    wrap.className = "mistake-list-grid";

    filtered.forEach(({ q, m }) => {
      const card = document.createElement("div");
      card.className = "mistake-item-card";
      const plainPreview = q.question.replace(/\$\$[\s\S]*?\$\$/g, "[公式]").replace(/\$/g, "").slice(0, 72);
      card.innerHTML = `
        <div>
          <div class="q-badges" style="margin-bottom:6px">
            ${subjectBadgeHtml(q)}
            ${sourceBadgeHtml(q)}
            <span class="pill pill-cat">${escapeHtml(q.category)}</span>
            <span class="pill pill-mistake">错 ${m.wrongCount} 次</span>
          </div>
          <div style="font-size:0.92rem;color:var(--text-secondary)">${escapeHtml(plainPreview)}...</div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;flex-shrink:0">
          <div class="streak-dots" title="连续做对2次自动移出">
            <span>连对 ${m.streak}/2</span>
            <span class="s-dot ${m.streak >= 1 ? "on" : ""}"></span>
            <span class="s-dot ${m.streak >= 2 ? "on" : ""}"></span>
          </div>
          <button class="btn btn-sm btn-primary">立即重做</button>
        </div>
      `;
      card.querySelector("button").addEventListener("click", () => {
        mistakeCurrentId = q.id;
        mistakeSolOpen = false;
        mistakeViewMode = "redo";
        renderMistakeSection();
      });
      wrap.appendChild(card);
    });

    area.innerHTML = "";
    area.appendChild(wrap);
  }

  function renderMistakeRedoCard(filtered, area) {
    const currentIdx = filtered.findIndex((x) => x.q.id === mistakeCurrentId);
    const { q, m } = filtered[currentIdx >= 0 ? currentIdx : 0];

    area.innerHTML = `
      <article class="q-card">
        <div class="q-meta-bar">
          <div class="q-badges">
            ${subjectBadgeHtml(q)}
            ${sourceBadgeHtml(q)}
            <span class="pill pill-cat">${escapeHtml(q.category)}</span>
            <span class="pill pill-mistake">累计错 ${m.wrongCount} 次 · 当前连对 ${m.streak}/2</span>
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <span class="muted-text">第 ${currentIdx + 1} / ${filtered.length} 道错题</span>
            <button class="btn btn-sm btn-outline" id="misSkipBtn">换一道错题 →</button>
          </div>
        </div>

        ${q.diagram ? `<div class="q-diagram-wrap">${q.diagram}</div>` : ""}
        <div class="q-body">${renderRichText(q.question)}</div>

        <div class="q-actions-bar">
          <button class="btn ${mistakeSolOpen ? "btn-outline" : "btn-primary"}" id="misToggleSolBtn">
            ${mistakeSolOpen ? "🙈 收起详细解析" : "👁️ 查看详细解析"}
          </button>

          <div class="self-eval-btns">
            <button class="btn btn-danger" id="misStillWrongBtn">❌ 还是不会（连对清零）</button>
            <button class="btn btn-success" id="misGotItBtn">
              ✅ 这次会了（${m.streak === 1 ? "达成2连对·移出！" : "连对 +1 → 1/2"}）
            </button>
          </div>
        </div>

        ${mistakeSolOpen ? `
          <div class="solution-box">
            <div class="solution-header">
              <span>📖 标准详细解析 · ${escapeHtml(q.sourceLabel)}</span>
              <span>再做对 ${2 - m.streak} 次即可移出错题本</span>
            </div>
            <div class="solution-body">${renderRichText(q.solution)}</div>
          </div>
        ` : ""}
      </article>
    `;

    document.getElementById("misToggleSolBtn").addEventListener("click", () => {
      mistakeSolOpen = !mistakeSolOpen;
      renderMistakeRedoCard(filtered, area);
    });

    document.getElementById("misSkipBtn").addEventListener("click", () => {
      const nextItem = filtered[(currentIdx + 1) % filtered.length];
      mistakeCurrentId = nextItem.q.id;
      mistakeSolOpen = false;
      renderMistakeSection();
    });

    document.getElementById("misStillWrongBtn").addEventListener("click", () => {
      m.wrongCount += 1;
      m.streak = 0;
      m.lastAt = Date.now();
      state.records[q.id] = {
        attempts: ((state.records[q.id] && state.records[q.id].attempts) || 0) + 1,
        mastered: false,
        lastAt: Date.now()
      };
      recordQuestionAttempt();
      saveState();
      showToast("💪 连对已重置为 0/2，仔细看完解析再战！");
      const nextList = getFilteredMistakeList();
      if (nextList.length > 1) {
        const others = nextList.filter((x) => x.q.id !== q.id);
        mistakeCurrentId = others[Math.floor(Math.random() * others.length)].q.id;
      }
      mistakeSolOpen = false;
      renderMistakeSection();
    });

    document.getElementById("misGotItBtn").addEventListener("click", () => {
      m.streak += 1;
      m.lastAt = Date.now();
      state.records[q.id] = {
        attempts: ((state.records[q.id] && state.records[q.id].attempts) || 0) + 1,
        mastered: true,
        lastAt: Date.now()
      };

      if (m.streak >= 2) {
        delete state.mistakes[q.id];
        state.graduatedMistakes = (state.graduatedMistakes || 0) + 1;
        showToast("🎉 恭喜！已连续做对 2 次，自动移出错题本！");
      } else {
        showToast("✨ 连对 1/2！下次重做再对 1 次即可移出错题本！");
      }

      recordQuestionAttempt();
      saveState();

      const nextList = getFilteredMistakeList();
      const others = nextList.filter((x) => x.q.id !== q.id);
      mistakeCurrentId = others.length > 0 ? others[0].q.id : (nextList[0] ? nextList[0].q.id : null);
      mistakeSolOpen = false;
      renderMistakeSection();
    });
  }

  // ==================== 4. 公式卡片 (Formula Cards) ====================
  let formulaSubjectFilter = "all";

  function renderFormulaConvention() {
    const banner = document.getElementById("fourierConventionBanner");
    if (!banner) return;
    banner.innerHTML = renderRichText(
      rConventionText()
    );
  }

  function rConventionText() {
    return "$$F(\\omega) = \\int_{-\\infty}^{+\\infty} f(x)e^{-i\\omega x}\\,\\mathrm{d}x, \\qquad f(x) = \\frac{1}{2\\pi}\\int_{-\\infty}^{+\\infty} F(\\omega)e^{i\\omega x}\\,\\mathrm{d}\\omega$$";
  }

  function renderFormulaSection() {
    const kw = (document.getElementById("formulaSearchInput").value || "").trim().toLowerCase();
    const reciteMode = document.getElementById("formulaReciteMode").checked;
    const grid = document.getElementById("formulaGrid");

    const list = FORMULAS.filter((f) => {
      if (formulaSubjectFilter !== "all" && f.subject !== formulaSubjectFilter) return false;
      if (!kw) return true;
      const hay = `${f.title} ${f.category} ${(f.tags || []).join(" ")} ${f.content}`.toLowerCase();
      return hay.includes(kw);
    });

    if (list.length === 0) {
      grid.innerHTML = `<div class="card empty-state" style="grid-column:1/-1">未找到匹配「${escapeHtml(kw)}」的公式卡片，请换个关键词试试。</div>`;
      return;
    }

    grid.innerHTML = "";
    list.forEach((f) => {
      const card = document.createElement("article");
      card.className = "formula-card";
      card.innerHTML = `
        <div class="formula-card-head">
          <div>
            <div style="margin-bottom:5px;display:flex;gap:6px;flex-wrap:wrap">
              ${f.subject === "math"
                ? '<span class="pill pill-math">📘 数物</span>'
                : '<span class="pill pill-em">⚡ 电磁</span>'}
              <span class="pill pill-cat">${escapeHtml(f.category)}</span>
            </div>
            <h3 class="formula-title">${escapeHtml(f.title)}</h3>
          </div>
          ${reciteMode ? '<span class="formula-mask-hint">点击显示/隐藏</span>' : ""}
        </div>
        <div class="formula-tags">
          ${(f.tags || []).map((t) => `<span class="f-tag">#${escapeHtml(t)}</span>`).join("")}
        </div>
        <div class="formula-content ${reciteMode ? "masked" : ""}">${renderRichText(f.content)}</div>
      `;

      if (reciteMode) {
        const contentEl = card.querySelector(".formula-content");
        const toggleMask = () => contentEl.classList.toggle("masked");
        contentEl.addEventListener("click", toggleMask);
        const hintEl = card.querySelector(".formula-mask-hint");
        if (hintEl) hintEl.addEventListener("click", toggleMask);
      }

      grid.appendChild(card);
    });
  }

  // ==================== 5. 模拟考试 (Mock Exam: 数物10题 / 电磁9题, 120分钟) ====================
  let examTimerInterval = null;

  function pickRandomN(arr, n) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, n);
  }

  function buildMockPaper(subject, sourceScope) {
    const filterByScope = (q) => {
      if (q.subject !== subject) return false;
      if (sourceScope === "original") return q.sourceType === "exam" || q.sourceType === "homework";
      if (sourceScope === "variant") return q.sourceType === "variant";
      return true;
    };

    const pool = ALL_QUESTIONS.filter(filterByScope);
    const selected = [];

    if (subject === "math") {
      // 数学物理方法：10 道计算大题，每题 10 分，满分 100 分（按 A 卷 8 大固定题型配比：1+1+1+1+2+1+1+2 = 10 题）
      const blueprint = [
        { category: "复数运算", count: 1, points: 10 },
        { category: "解析/调和函数", count: 1, points: 10 },
        { category: "泰勒/洛朗展开", count: 1, points: 10 },
        { category: "奇点分类", count: 1, points: 10 },
        { category: "留数与实积分", count: 2, points: 10 },
        { category: "勒让德展开", count: 1, points: 10 },
        { category: "拉普拉斯/傅里叶变换", count: 1, points: 10 },
        { category: "分离变量法定解问题", count: 2, points: 10 }
      ];
      blueprint.forEach((slot) => {
        let catPool = pool.filter((q) => q.category === slot.category);
        if (catPool.length < slot.count) {
          catPool = ALL_QUESTIONS.filter((q) => q.subject === "math" && q.category === slot.category);
        }
        pickRandomN(catPool, slot.count).forEach((q) => {
          selected.push({ qid: q.id, maxScore: slot.points, category: q.category });
        });
      });
    } else {
      // 电磁学：9 道大题，满分 100 分（9 大固定题型各抽 1 题，分值与历年真题一致）
      const blueprint = [
        { category: "静电场电势/场强计算", count: 1, points: 15 },
        { category: "电容器与电介质", count: 1, points: 15 },
        { category: "多电源直流电路基尔霍夫定律", count: 1, points: 10 },
        { category: "磁场计算（毕奥-萨伐尔定律）", count: 1, points: 12 },
        { category: "磁介质同轴圆柱", count: 1, points: 13 },
        { category: "线圈受力/力矩/磁力做功与感应电动势", count: 1, points: 10 },
        { category: "RL/RC 暂态能量转化分析", count: 1, points: 10 },
        { category: "交流电路复阻抗", count: 1, points: 10 },
        { category: "默写麦克斯韦方程组", count: 1, points: 5 }
      ];
      blueprint.forEach((slot) => {
        let catPool = pool.filter((q) => q.category === slot.category);
        if (catPool.length < slot.count) {
          catPool = ALL_QUESTIONS.filter((q) => q.subject === "em" && q.category === slot.category);
        }
        pickRandomN(catPool, slot.count).forEach((q) => {
          selected.push({ qid: q.id, maxScore: slot.points, category: q.category });
        });
      });
    }

    return {
      id: "exam-" + Date.now(),
      subject,
      sourceScope,
      status: "running", // "running" | "grading"
      startedAt: Date.now(),
      durationSec: 120 * 60,
      submittedAt: null,
      items: selected.map((it) => ({
        qid: it.qid,
        category: it.category,
        maxScore: it.maxScore,
        userNote: "",
        flagged: false,
        awardedScore: it.maxScore,
        graded: false
      }))
    };
  }

  function startMockExam(subject) {
    const scopeEl = document.getElementById("examScopeSelect");
    const scope = scopeEl ? scopeEl.value : "all";
    state.activeExam = buildMockPaper(subject, scope);
    saveState();
    renderExamSection();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function stopExamTimer() {
    if (examTimerInterval) {
      clearInterval(examTimerInterval);
      examTimerInterval = null;
    }
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function renderExamSection() {
    stopExamTimer();
    const container = document.getElementById("examContainer");
    if (!container) return;

    if (!state.activeExam) {
      renderExamLobby(container);
    } else if (state.activeExam.status === "running") {
      renderRunningExam(container);
    } else {
      renderGradingExam(container);
    }
  }

  function renderExamLobby(container) {
    const historyHtml = (state.examHistory || []).length === 0
      ? `<p class="muted-text">暂无历史模考记录，开始你的第一场 120 分钟全真模拟吧！</p>`
      : `
        <div style="overflow-x:auto">
          <table class="report-table">
            <thead>
              <tr>
                <th>交卷时间</th>
                <th>科目</th>
                <th>总分</th>
                <th>用时</th>
                <th>各题型得分概览</th>
              </tr>
            </thead>
            <tbody>
              ${state.examHistory.slice().reverse().map((h) => `
                <tr>
                  <td>${escapeHtml(h.dateStr)}</td>
                  <td>${h.subject === "math" ? "📘 数学物理方法" : "⚡ 电磁学"}</td>
                  <td><strong style="color:var(--primary)">${h.totalScore}</strong> / ${h.maxScore}</td>
                  <td>${Math.max(1, Math.round(h.usedSec / 60))} 分钟</td>
                  <td style="font-size:0.78rem;color:var(--text-muted)">
                    ${(h.categoryStats || []).map((c) => `${escapeHtml(c.category)} ${c.got}/${c.max}`).join(" · ")}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;

    container.innerHTML = `
      <div class="card">
        <div class="card-header" style="flex-wrap:wrap">
          <div>
            <h2 class="card-title">⏱️ 全真模拟考试（闭卷 120 分钟 · 满分 100 分）</h2>
            <p class="card-desc">严格按照期末考纲固定题型结构自动组卷，交卷后逐题对照评分并按题型统计得分率，失分题自动收入错题本。</p>
          </div>
          <div style="min-width:230px">
            <label style="font-size:0.75rem;color:var(--text-muted);display:block;margin-bottom:4px">组卷抽题范围</label>
            <select id="examScopeSelect" class="select-input">
              <option value="all">全题库（真题 + 作业 + 变式）</option>
              <option value="original">仅原题（往年真题 + 课后作业）</option>
              <option value="variant">仅同类变式新题（防背答案自测）</option>
            </select>
          </div>
        </div>

        <div class="exam-setup-grid">
          <div class="exam-subject-card math-card">
            <div>
              <span class="pill pill-math">📘 姚端正《数学物理方法》第四版</span>
              <h3 style="margin:10px 0 6px">数学物理方法 · 期末模拟卷</h3>
              <p class="muted-text">共 <strong>10 道计算大题</strong>，每题 10 分，满分 100 分，限时 120 分钟。</p>
              <p class="muted-text">组卷配比：复数运算(1)、解析/调和函数(1)、泰勒/洛朗展开(1)、奇点分类(1)、留数与实积分(2)、勒让德展开(1)、拉氏/傅氏变换(1)、分离变量法定解问题(2)。</p>
            </div>
            <button class="btn btn-primary btn-lg" id="startMathExamBtn">🚀 开始数物模拟考（10题 / 120分钟）</button>
          </div>

          <div class="exam-subject-card em-card">
            <div>
              <span class="pill pill-em">⚡ 赵凯华《电磁学》第四版</span>
              <h3 style="margin:10px 0 6px">电磁学 · 期末模拟卷</h3>
              <p class="muted-text">共 <strong>9 道大题</strong>，满分 100 分，限时 120 分钟。</p>
              <p class="muted-text">组卷配比：静电场(15分)、电容器与电介质(15分)、基尔霍夫电路(10分)、毕奥-萨伐尔磁场(12分)、磁介质同轴圆柱(13分)、受力/感应电动势(10分)、RL/RC暂态能量(10分)、交流复阻抗(10分)、麦克斯韦方程组(5分)。</p>
            </div>
            <button class="btn btn-accent btn-lg" id="startEmExamBtn">⚡ 开始电磁模拟考（9题 / 120分钟）</button>
          </div>
        </div>
      </div>

      <div class="card">
        <h3 class="card-title" style="margin-bottom:12px">📈 历史模拟考成绩单</h3>
        ${historyHtml}
      </div>
    `;

    document.getElementById("startMathExamBtn").addEventListener("click", () => startMockExam("math"));
    document.getElementById("startEmExamBtn").addEventListener("click", () => startMockExam("em"));
  }

  function renderRunningExam(container) {
    const ex = state.activeExam;
    const subTitle = ex.subject === "math" ? "📘 数学物理方法模拟卷（10题 · 100分）" : "⚡ 电磁学模拟卷（9题 · 100分）";

    const getRemainSec = () => {
      const elapsed = Math.floor((Date.now() - ex.startedAt) / 1000);
      return ex.durationSec - elapsed;
    };

    container.innerHTML = `
      <div class="exam-sticky-bar">
        <div>
          <strong>${subTitle}</strong>
          <div class="muted-text" style="margin:0">建议在草稿纸完整书写推导步骤，并在下方记录答案以便交卷核对</div>
        </div>
        <div class="exam-qnav" id="examNavDots">
          ${ex.items.map((it, idx) => `
            <button class="qnav-dot ${it.userNote.trim() ? "answered" : ""} ${it.flagged ? "flagged" : ""}"
                    data-jump="${idx}" title="跳转到第 ${idx + 1} 题">${idx + 1}</button>
          `).join("")}
        </div>
        <div style="display:flex;align-items:center;gap:12px">
          <div class="exam-timer" id="examTimerText">${formatMMSS(getRemainSec())}</div>
          <button class="btn btn-danger btn-sm" id="submitExamBtn">📩 交卷评分</button>
          <button class="btn btn-outline btn-sm" id="abortExamBtn">放弃</button>
        </div>
      </div>

      <div id="examQuestionsList">
        ${ex.items.map((it, idx) => {
          const q = QUESTION_MAP.get(it.qid);
          return `
            <article class="q-card" id="exam-q-${idx}" style="margin-bottom:16px">
              <div class="q-meta-bar">
                <div class="q-badges">
                  <span class="pill ${ex.subject === "math" ? "pill-math" : "pill-em"}">第 ${idx + 1} 题（${it.maxScore} 分）</span>
                  <span class="pill pill-cat">${escapeHtml(it.category)}</span>
                </div>
                <label style="font-size:0.83rem;cursor:pointer;color:var(--em-color);display:flex;align-items:center;gap:5px">
                  <input type="checkbox" class="exam-flag-cb" data-idx="${idx}" ${it.flagged ? "checked" : ""} />
                  <span>🚩 标记待查</span>
                </label>
              </div>
              ${q.diagram ? `<div class="q-diagram-wrap">${q.diagram}</div>` : ""}
              <div class="q-body">${renderRichText(q.question)}</div>
              <div style="margin-top:14px">
                <textarea class="note-textarea exam-note-input" data-idx="${idx}" rows="3"
                          placeholder="输入本题你的关键算式或最终答案（交卷后将与标准解析并排对照）...">${escapeHtml(it.userNote)}</textarea>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;

    // 题号跳转
    container.querySelectorAll(".qnav-dot").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(`exam-q-${btn.dataset.jump}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });

    // 保存草稿与标记
    const refreshNavDots = () => {
      const dots = container.querySelectorAll(".qnav-dot");
      ex.items.forEach((it, i) => {
        if (!dots[i]) return;
        dots[i].classList.toggle("answered", !!it.userNote.trim());
        dots[i].classList.toggle("flagged", !!it.flagged);
      });
    };

    container.querySelectorAll(".exam-note-input").forEach((ta) => {
      ta.addEventListener("input", () => {
        const idx = Number(ta.dataset.idx);
        ex.items[idx].userNote = ta.value;
        saveState();
        refreshNavDots();
      });
    });

    container.querySelectorAll(".exam-flag-cb").forEach((cb) => {
      cb.addEventListener("change", () => {
        const idx = Number(cb.dataset.idx);
        ex.items[idx].flagged = cb.checked;
        saveState();
        refreshNavDots();
      });
    });

    const submitPaper = (autoByTimeout) => {
      stopExamTimer();
      ex.status = "grading";
      ex.submittedAt = Date.now();
      saveState();
      if (autoByTimeout) {
        showToast("⏰ 120 分钟考试时间到，已自动交卷！请对照解析完成评分。");
      }
      renderExamSection();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    document.getElementById("submitExamBtn").addEventListener("click", () => {
      submitPaper(false);
    });

    document.getElementById("abortExamBtn").addEventListener("click", () => {
      if (window.confirm("确定放弃本场模拟考试吗？当前未交卷进度将被清除。")) {
        stopExamTimer();
        state.activeExam = null;
        saveState();
        renderExamSection();
      }
    });

    // 启动计时器
    const tick = () => {
      const rem = getRemainSec();
      const timerEl = document.getElementById("examTimerText");
      if (timerEl) {
        timerEl.textContent = formatMMSS(rem);
        timerEl.classList.toggle("urgent", rem <= 600);
      }
      if (rem <= 0) {
        submitPaper(true);
      }
    };
    tick();
    examTimerInterval = setInterval(tick, 1000);
  }

  function computeExamStats(ex) {
    let totalScore = 0;
    let maxScore = 0;
    const catMap = new Map();

    ex.items.forEach((it) => {
      const got = Number(it.awardedScore) || 0;
      totalScore += got;
      maxScore += it.maxScore;
      if (!catMap.has(it.category)) {
        catMap.set(it.category, { category: it.category, count: 0, got: 0, max: 0 });
      }
      const entry = catMap.get(it.category);
      entry.count += 1;
      entry.got += got;
      entry.max += it.maxScore;
    });

    return {
      totalScore: Math.round(totalScore * 10) / 10,
      maxScore,
      categoryStats: Array.from(catMap.values())
    };
  }

  function renderGradingExam(container) {
    const ex = state.activeExam;
    const usedSec = Math.min(ex.durationSec, Math.max(1, Math.floor(((ex.submittedAt || Date.now()) - ex.startedAt) / 1000)));
    const stats = computeExamStats(ex);

    container.innerHTML = `
      <div class="card" id="examReportSummaryCard">
        <div class="card-header" style="flex-wrap:wrap">
          <div>
            <span class="pill ${ex.subject === "math" ? "pill-math" : "pill-em"}">
              ${ex.subject === "math" ? "📘 数学物理方法" : "⚡ 电磁学"} · 模考成绩报告单
            </span>
            <h2 class="card-title" style="margin-top:8px">
              当前总得分：<span id="liveTotalScore" style="color:var(--primary);font-size:1.6rem">${stats.totalScore}</span> / ${stats.maxScore} 分
            </h2>
            <p class="card-desc">考试用时：${Math.floor(usedSec / 60)} 分 ${usedSec % 60} 秒 · 请在下方逐题对照解析核定得分（低于 60% 分值的题目归档时将自动收入错题本）</p>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button class="btn btn-success" id="finalizeExamBtn">✅ 确认评分并归档成绩（同步错题本）</button>
          </div>
        </div>

        <h3 style="font-size:0.96rem;margin:14px 0 8px">📊 按题型统计得分明细</h3>
        <div style="overflow-x:auto" id="liveCategoryTableWrap"></div>
      </div>

      <div>
        ${ex.items.map((it, idx) => {
          const q = QUESTION_MAP.get(it.qid);
          return `
            <article class="q-card" style="margin-bottom:16px">
              <div class="q-meta-bar">
                <div class="q-badges">
                  <span class="pill ${ex.subject === "math" ? "pill-math" : "pill-em"}">第 ${idx + 1} 题（满分 ${it.maxScore} 分）</span>
                  ${sourceBadgeHtml(q)}
                  <span class="pill pill-cat">${escapeHtml(it.category)}</span>
                </div>
              </div>

              ${q.diagram ? `<div class="q-diagram-wrap">${q.diagram}</div>` : ""}
              <div class="q-body">${renderRichText(q.question)}</div>

              <div style="margin-top:12px;padding:10px 14px;border-radius:10px;background:var(--bg-surface-2);font-size:0.88rem">
                <strong>📝 你的作答记录：</strong>
                <span style="color:var(--text-secondary)">${it.userNote.trim() ? escapeHtml(it.userNote) : "（未填写文字记录，请对照草稿纸自评）"}</span>
              </div>

              <div class="solution-box">
                <div class="solution-header">
                  <span>📖 标准解析与评分参考</span>
                  <span>满分 ${it.maxScore} 分</span>
                </div>
                <div class="solution-body">${renderRichText(q.solution)}</div>
              </div>

              <div class="score-rubric-bar">
                <strong>🎯 本题自评赋分：</strong>
                <div class="quick-score-btns">
                  <button class="btn btn-sm btn-success quick-sc" data-idx="${idx}" data-val="${it.maxScore}">满分 (${it.maxScore})</button>
                  <button class="btn btn-sm btn-outline quick-sc" data-idx="${idx}" data-val="${Math.round(it.maxScore * 0.7)}">70% (${Math.round(it.maxScore * 0.7)})</button>
                  <button class="btn btn-sm btn-outline quick-sc" data-idx="${idx}" data-val="${Math.round(it.maxScore * 0.5)}">半分 (${Math.round(it.maxScore * 0.5)})</button>
                  <button class="btn btn-sm btn-danger-ghost quick-sc" data-idx="${idx}" data-val="0">0分（进错题本）</button>
                  <input type="number" class="score-input-num" data-idx="${idx}" min="0" max="${it.maxScore}" step="1" value="${it.awardedScore}" />
                  <span class="muted-text">/ ${it.maxScore} 分</span>
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;

    const refreshLiveReport = () => {
      const s = computeExamStats(ex);
      document.getElementById("liveTotalScore").textContent = s.totalScore;
      document.getElementById("liveCategoryTableWrap").innerHTML = `
        <table class="report-table">
          <thead>
            <tr>
              <th>固定题型</th>
              <th>题数</th>
              <th>得分 / 满分</th>
              <th style="min-width:150px">得分率</th>
              <th>专项强化</th>
            </tr>
          </thead>
          <tbody>
            ${s.categoryStats.map((c) => {
              const rate = c.max ? Math.round((c.got / c.max) * 100) : 0;
              return `
                <tr>
                  <td><strong>${escapeHtml(c.category)}</strong></td>
                  <td>${c.count}</td>
                  <td><strong>${c.got}</strong> / ${c.max}</td>
                  <td>
                    <div style="display:flex;align-items:center;gap:8px">
                      <div class="progress-track" style="flex:1">
                        <div class="progress-fill ${rate >= 80 ? "success" : ""}"
                             style="width:${rate}%;${rate < 60 ? "background:var(--danger)" : ""}"></div>
                      </div>
                      <span style="font-size:0.8rem;min-width:36px">${rate}%</span>
                    </div>
                  </td>
                  <td>
                    <button class="btn btn-sm btn-outline jump-weak-btn" data-cat="${escapeHtml(c.category)}">去刷该题型</button>
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      `;
      container.querySelectorAll(".jump-weak-btn").forEach((b) => {
        b.addEventListener("click", () => {
          jumpToPractice(ex.subject, "all", b.dataset.cat);
        });
      });
    };

    refreshLiveReport();

    container.querySelectorAll(".quick-sc").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        const val = Number(btn.dataset.val);
        ex.items[idx].awardedScore = val;
        const input = container.querySelector(`.score-input-num[data-idx="${idx}"]`);
        if (input) input.value = val;
        saveState();
        refreshLiveReport();
      });
    });

    container.querySelectorAll(".score-input-num").forEach((inp) => {
      inp.addEventListener("input", () => {
        const idx = Number(inp.dataset.idx);
        let val = Number(inp.value);
        if (Number.isNaN(val)) val = 0;
        val = Math.max(0, Math.min(ex.items[idx].maxScore, val));
        ex.items[idx].awardedScore = val;
        saveState();
        refreshLiveReport();
      });
    });

    document.getElementById("finalizeExamBtn").addEventListener("click", () => {
      const finalStats = computeExamStats(ex);
      const now = Date.now();
      let addedMistakes = 0;

      ex.items.forEach((it) => {
        const mastered = it.awardedScore >= it.maxScore * 0.8;
        const prevRec = state.records[it.qid] || { attempts: 0, mastered: false };
        state.records[it.qid] = {
          attempts: prevRec.attempts + 1,
          mastered,
          lastAt: now
        };
        recordQuestionAttempt();

        if (it.awardedScore < it.maxScore * 0.6) {
          const prevMis = state.mistakes[it.qid];
          state.mistakes[it.qid] = {
            wrongCount: prevMis ? prevMis.wrongCount + 1 : 1,
            streak: 0,
            addedAt: prevMis ? prevMis.addedAt : now,
            lastAt: now
          };
          addedMistakes++;
        }
      });

      const d = new Date();
      const dateStr = `${getLocalDateKey(d)} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
      state.examHistory.push({
        id: ex.id,
        dateStr,
        subject: ex.subject,
        totalScore: finalStats.totalScore,
        maxScore: finalStats.maxScore,
        usedSec,
        categoryStats: finalStats.categoryStats
      });

      state.activeExam = null;
      saveState();
      updateGlobalBadges();
      showToast(`🎉 模考成绩 ${finalStats.totalScore} 分已归档！${addedMistakes > 0 ? `共 ${addedMistakes} 道失分题已同步至错题本` : ""}`);
      renderExamSection();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ==================== 题库目录弹窗 & 数据导入导出 ====================
  function openPracticeCatalog() {
    const pool = getFilteredPracticePool();
    const modal = document.getElementById("catalogModal");
    const listEl = document.getElementById("catalogList");
    document.getElementById("catalogTitle").textContent = `当前筛选题目目录（共 ${pool.length} 题）`;

    listEl.innerHTML = "";
    pool.forEach((q, i) => {
      const rec = state.records[q.id];
      const mis = state.mistakes[q.id];
      const row = document.createElement("div");
      row.className = `catalog-row ${q.id === pracCurrentId ? "current" : ""}`;
      row.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">
          <strong style="font-size:0.84rem;color:var(--text-muted)">#${i + 1}</strong>
          ${subjectBadgeHtml(q)}
          ${sourceBadgeHtml(q)}
          <span class="pill pill-cat">${escapeHtml(q.category)}</span>
        </div>
        <div>
          ${mis
            ? `<span class="pill pill-mistake">错题 ${mis.streak}/2</span>`
            : rec && rec.mastered
              ? '<span class="pill pill-mastered">✓ 已会</span>'
              : '<span class="muted-text">未掌握</span>'}
        </div>
      `;
      row.addEventListener("click", () => {
        if (pracCurrentId) pracHistory.push(pracCurrentId);
        pracCurrentId = q.id;
        pracSolutionOpen = false;
        modal.hidden = true;
        renderPracticeQuestion();
      });
      listEl.appendChild(row);
    });

    modal.hidden = false;
  }

  function bindEvents() {
    // 顶部与底部 Tab 切换
    document.querySelectorAll(".nav-btn, .m-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
    document.getElementById("brandHome").addEventListener("click", () => switchTab("dashboard"));

    // 主题切换
    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme(state.theme);
      saveState();
    });

    // 首页快捷入口
    document.getElementById("heroStartMathBtn").addEventListener("click", () => jumpToPractice("math", "all", "all"));
    document.getElementById("heroStartEmBtn").addEventListener("click", () => jumpToPractice("em", "all", "all"));
    document.getElementById("heroMockExamBtn").addEventListener("click", () => switchTab("exam"));
    document.getElementById("statMistakeCard").addEventListener("click", () => switchTab("mistakes"));

    // 刷题筛选事件
    document.getElementById("pracSubject").addEventListener("change", () => {
      populatePracticeCategorySelect();
      pickNextPracticeQuestion(false);
    });
    document.getElementById("pracSource").addEventListener("change", () => pickNextPracticeQuestion(false));
    document.getElementById("pracCategory").addEventListener("change", () => pickNextPracticeQuestion(false));
    document.getElementById("pracNextRandomBtn").addEventListener("click", () => pickNextPracticeQuestion(true));
    document.getElementById("pracPrevBtn").addEventListener("click", () => {
      if (pracHistory.length === 0) return;
      pracCurrentId = pracHistory.pop();
      pracSolutionOpen = false;
      renderPracticeQuestion();
    });

    // 题库目录弹窗
    document.getElementById("pracCatalogBtn").addEventListener("click", openPracticeCatalog);
    document.getElementById("closeCatalogBtn").addEventListener("click", () => {
      document.getElementById("catalogModal").hidden = true;
    });
    document.getElementById("catalogModal").addEventListener("click", (e) => {
      if (e.target.id === "catalogModal") e.target.hidden = true;
    });

    // 错题本事件
    document.getElementById("mistakeRedoModeBtn").addEventListener("click", () => {
      mistakeViewMode = "redo";
      renderMistakeSection();
    });
    document.getElementById("mistakeListModeBtn").addEventListener("click", () => {
      mistakeViewMode = "list";
      renderMistakeSection();
    });
    document.getElementById("misSubject").addEventListener("change", () => {
      mistakeCurrentId = null;
      renderMistakeSection();
    });
    document.getElementById("misStreakFilter").addEventListener("change", () => {
      mistakeCurrentId = null;
      renderMistakeSection();
    });

    // 公式速查事件
    document.getElementById("formulaSearchInput").addEventListener("input", renderFormulaSection);
    document.getElementById("formulaReciteMode").addEventListener("change", renderFormulaSection);
    document.querySelectorAll("#formulaSubjectChips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        formulaSubjectFilter = chip.dataset.fsub;
        document.querySelectorAll("#formulaSubjectChips .chip").forEach((c) => c.classList.toggle("active", c === chip));
        renderFormulaSection();
      });
    });

    // 数据导出 / 导入 / 重置
    document.getElementById("exportDataBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `final-exam-trainer-backup-${getLocalDateKey()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("📤 学习进度备份文件已导出！");
    });

    document.getElementById("importDataInput").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(String(reader.result));
          state = Object.assign(createDefaultState(), imported);
          applyTheme(state.theme || "dark");
          saveState();
          renderDashboard();
          showToast("📥 学习进度恢复成功！");
        } catch (err) {
          showToast("⚠️ 备份文件格式有误，无法导入");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    document.getElementById("resetDataBtn").addEventListener("click", () => {
      if (window.confirm("确定清空全部刷题记录、错题本、打卡天数与模考历史吗？建议先导出备份。")) {
        const curTheme = state.theme;
        state = createDefaultState();
        state.theme = curTheme;
        saveState();
        renderDashboard();
        showToast("🗑️ 本地学习记录已重置");
      }
    });

    // 刷题模式键盘快捷键
    document.addEventListener("keydown", (e) => {
      if (currentTab !== "practice") return;
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (!document.getElementById("catalogModal").hidden) return;

      if (e.code === "Space") {
        e.preventDefault();
        pracSolutionOpen = !pracSolutionOpen;
        renderPracticeQuestion();
      } else if (e.key === "1" && pracCurrentId) {
        handlePracticeEval(QUESTION_MAP.get(pracCurrentId), false);
      } else if (e.key === "2" && pracCurrentId) {
        handlePracticeEval(QUESTION_MAP.get(pracCurrentId), true);
      } else if (e.key.toLowerCase() === "n") {
        pickNextPracticeQuestion(true);
      }
    });
  }

  // ==================== 初始化启动 ====================
  function init() {
    applyTheme(state.theme || "dark");
    populatePracticeCategorySelect();
    renderFormulaConvention();
    bindEvents();
    renderDashboard();
    setInterval(updateCountdown, 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
