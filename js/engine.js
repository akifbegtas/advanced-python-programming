/* ==========================================================================
   ENG3050 INTERACTIVE ENGINE:
   - Single-pass Python Syntax Highlighter
   - Fill-in-the-Blank Code Evaluator (Quote & Whitespace Smart Normalization)
   - LocalStorage Progress Tracker, Search & PDF Tab Switcher
   - Matplotlib-Faithful SVG Plot Generator for Week 10&11
   ========================================================================== */

window.PDF_MODULES = [];
window.CHALLENGE_REGISTRY = {};
const STORAGE_KEY = 'eng3050_solved_challenges_v1';

function loadSolvedSet() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch (e) {
    return new Set();
  }
}

let solvedChallenges = loadSolvedSet();

function saveSolvedSet() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...solvedChallenges]));
  } catch (e) {}
  updateGlobalProgress();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Single-pass Python syntax highlighter (never double-matches generated HTML!)
const PY_TOKEN_REGEX = /(#[^\n]*)|([fFrRbB]?(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|\b(def|return|if|elif|else|for|in|while|break|continue|try|except|finally|raise|with|as|import|from|lambda|not|and|or|is|True|False|None|assert|pass|class|yield|global|nonlocal)\b|\b(print|len|sum|max|min|float|int|str|bool|list|dict|tuple|set|range|zip|enumerate|open|isinstance|type|all|any|sorted|map|filter|round|repr|abs|next|iter|input|breakpoint|ValueError|TypeError|ZeroDivisionError|FileNotFoundError|FileExistsError|PermissionError|IsADirectoryError|NotADirectoryError|OSError|KeyError|IndexError|NameError|UnboundLocalError|AttributeError|SyntaxError|IndentationError|TabError|ModuleNotFoundError|ImportError|UnicodeDecodeError|UnicodeEncodeError|OverflowError|RecursionError|AssertionError|StopIteration|EOFError|KeyboardInterrupt|Exception)\b|\b(\d+(?:_\d+)*(?:\.\d+)?)\b/g;

function highlightPythonSegment(rawText) {
  let result = '';
  let lastIndex = 0;
  PY_TOKEN_REGEX.lastIndex = 0;
  let match;
  while ((match = PY_TOKEN_REGEX.exec(rawText)) !== null) {
    if (match.index > lastIndex) {
      result += escapeHtml(rawText.slice(lastIndex, match.index));
    }
    const [full, comment, strLit, kw, bi, num] = match;
    if (comment !== undefined) {
      result += `<span class="tok-cmt">${escapeHtml(comment)}</span>`;
    } else if (strLit !== undefined) {
      result += `<span class="tok-str">${escapeHtml(strLit)}</span>`;
    } else if (kw !== undefined) {
      result += `<span class="tok-kw">${escapeHtml(kw)}</span>`;
    } else if (bi !== undefined) {
      result += `<span class="tok-bi">${escapeHtml(bi)}</span>`;
    } else if (num !== undefined) {
      result += `<span class="tok-num">${escapeHtml(num)}</span>`;
    } else {
      result += escapeHtml(full);
    }
    lastIndex = PY_TOKEN_REGEX.lastIndex;
  }
  if (lastIndex < rawText.length) {
    result += escapeHtml(rawText.slice(lastIndex));
  }
  return result;
}

// Normalize Python snippet so 'w' == "w" and minor spacing around commas/operators doesn't penalize user
function normalizePyAnswer(val) {
  return String(val || '')
    .trim()
    .replace(/'/g, '"')
    .replace(/\s+/g, ' ')
    .replace(/\s*([,:\(\)\[\]])\s*/g, '$1')
    .replace(/\s*(==|!=|<=|>=|\+=|-=|\*=|\/=|=|<|>|\+|-|\*|\/)\s*/g, '$1');
}

/**
 * Renders an interactive fill-in-the-blank code block.
 * Token syntax inside `cfg.code`: @@canonicalAnswer|alt1;alt2|Turkish hint@@
 */
function renderCodeChallenge(cfg) {
  const id = cfg.id;
  const blanks = [];
  let fullCleanCode = '';
  let htmlCode = '';

  const parts = cfg.code.split(/@@([\s\S]*?)@@/g);
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 0) {
      fullCleanCode += parts[i];
      htmlCode += highlightPythonSegment(parts[i]);
    } else {
      const fields = parts[i].split('|');
      const answer = (fields[0] || '').trim();
      const altsRaw = (fields[1] || '').trim();
      const hint = (fields[2] || 'Slayttaki anahtar ifadeyi düşün.').trim();
      const alts = altsRaw ? altsRaw.split(';').map(s => s.trim()).filter(Boolean) : [];
      const bIdx = blanks.length;
      blanks.push({ answer, alts, hint });
      fullCleanCode += answer;

      const widthCh = Math.min(Math.max(answer.length + 3, 7), 44);
      htmlCode += `<input type="text" class="code-blank" data-cid="${escapeHtml(id)}" data-bidx="${bIdx}" placeholder="___#${bIdx + 1}___" style="width:${widthCh}ch" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" oninput="autoGrowBlank(this)" onkeydown="handleBlankKey(event, '${escapeHtml(id)}')">`;
    }
  }

  window.CHALLENGE_REGISTRY[id] = {
    id,
    title: cfg.title || 'Python Uygulaması',
    blanks,
    fullCleanCode,
    explanation: cfg.explanation || ''
  };

  const isSolved = solvedChallenges.has(id);
  const filesHtml = (cfg.files && cfg.files.length)
    ? `<div class="file-tabs-grid">${cfg.files.map(f => `
        <div class="virtual-file">
          <div class="virtual-file-head"><span>📄 ${escapeHtml(f.name)}</span><span>${escapeHtml(f.type || '')}</span></div>
          <pre>${escapeHtml(f.content)}</pre>
        </div>`).join('')}</div>`
    : '';

  return `
    ${filesHtml}
    <div class="challenge-card ${isSolved ? 'solved' : ''}" id="ch-card-${escapeHtml(id)}" data-cid="${escapeHtml(id)}">
      <div class="challenge-top">
        <div class="challenge-label">
          <span>🐍 ${escapeHtml(cfg.title || 'İnteraktif Kod Bloğu')}</span>
          <span class="challenge-badge" id="ch-badge-${escapeHtml(id)}">${isSolved ? '✓ Tamamlandı' : `${blanks.length} Boşluk Doldur`}</span>
        </div>
        <button class="ch-btn" onclick="copyChallengeCode('${escapeHtml(id)}', this)">📋 Tam Kodu Kopyala</button>
      </div>
      ${cfg.prompt ? `<div class="challenge-prompt">🎯 <strong>Görev:</strong> ${cfg.prompt}</div>` : ''}
      <pre class="code-block"><code>${htmlCode}</code></pre>
      <div class="challenge-actions">
        <button class="ch-btn check-btn" onclick="checkChallenge('${escapeHtml(id)}')">✓ Kontrol Et</button>
        <button class="ch-btn reveal-btn" onclick="revealChallenge('${escapeHtml(id)}')">👁️ Cevabı Göster</button>
        <button class="ch-btn" onclick="resetChallenge('${escapeHtml(id)}')">↺ Sıfırla</button>
      </div>
      <div class="challenge-feedback" id="ch-fb-${escapeHtml(id)}"></div>
      ${cfg.output ? `<div class="challenge-output"><div class="challenge-output-title">Beklenen Çıktı (Console / Output)</div>${escapeHtml(cfg.output)}</div>` : ''}
    </div>
  `;
}

window.autoGrowBlank = function(input) {
  const cid = input.getAttribute('data-cid');
  const bidx = parseInt(input.getAttribute('data-bidx'), 10);
  const reg = window.CHALLENGE_REGISTRY[cid];
  const baseLen = reg && reg.blanks[bidx] ? reg.blanks[bidx].answer.length : 6;
  const target = Math.min(Math.max(input.value.length + 3, baseLen + 3, 7), 54);
  input.style.width = target + 'ch';
  input.classList.remove('is-correct', 'is-wrong', 'is-revealed');
};

window.handleBlankKey = function(event, cid) {
  if (event.key === 'Enter') {
    event.preventDefault();
    window.checkChallenge(cid);
  }
};

window.checkChallenge = function(cid) {
  const reg = window.CHALLENGE_REGISTRY[cid];
  if (!reg) return;
  const card = document.getElementById('ch-card-' + cid);
  const inputs = card.querySelectorAll('.code-blank');
  const fb = document.getElementById('ch-fb-' + cid);

  let allCorrect = true;
  const hints = [];

  inputs.forEach((inp, idx) => {
    const spec = reg.blanks[idx];
    const userRaw = inp.value;
    const userNorm = normalizePyAnswer(userRaw);
    const accepted = [spec.answer, ...spec.alts].map(normalizePyAnswer);

    inp.classList.remove('is-correct', 'is-wrong', 'is-revealed');
    if (userNorm && accepted.includes(userNorm)) {
      inp.classList.add('is-correct');
    } else {
      allCorrect = false;
      inp.classList.add('is-wrong');
      hints.push(`<li><strong>Boşluk #${idx + 1} İpucu:</strong> ${spec.hint}</li>`);
    }
  });

  fb.classList.add('visible');
  if (allCorrect) {
    solvedChallenges.add(cid);
    saveSolvedSet();
    card.classList.add('solved');
    document.getElementById('ch-badge-' + cid).textContent = '✓ Tamamlandı';
    fb.innerHTML = `<div style="color:#6ee7b7;font-weight:700;margin-bottom:0.3rem;">✅ Harika! Tüm boşlukları doğru doldurdun.</div>${reg.explanation ? `<div>${reg.explanation}</div>` : ''}`;
  } else {
    fb.innerHTML = `<div style="color:#fca5a5;font-weight:700;margin-bottom:0.35rem;">❌ Bazı boşluklar eksik veya hatalı. İpuçlarına göz at (yapamazsan "Cevabı Göster"e basabilirsin):</div><ul class="styled-list" style="margin:0;">${hints.join('')}</ul>`;
  }
};

window.revealChallenge = function(cid) {
  const reg = window.CHALLENGE_REGISTRY[cid];
  if (!reg) return;
  const card = document.getElementById('ch-card-' + cid);
  const inputs = card.querySelectorAll('.code-blank');
  const fb = document.getElementById('ch-fb-' + cid);

  const summaryItems = [];
  inputs.forEach((inp, idx) => {
    const spec = reg.blanks[idx];
    inp.value = spec.answer;
    inp.style.width = Math.min(Math.max(spec.answer.length + 3, 7), 54) + 'ch';
    inp.classList.remove('is-correct', 'is-wrong');
    inp.classList.add('is-revealed');
    summaryItems.push(`<li><strong>Boşluk #${idx + 1}:</strong> <code>${escapeHtml(spec.answer)}</code> — ${spec.hint}</li>`);
  });

  fb.classList.add('visible');
  fb.innerHTML = `
    <div style="color:#c7d2fe;font-weight:700;margin-bottom:0.35rem;">👁️ Doğru Cevaplar Yerleştirildi & Açıklama:</div>
    <ul class="styled-list" style="margin-bottom:0.5rem;">${summaryItems.join('')}</ul>
    ${reg.explanation ? `<div style="padding-top:0.45rem;border-top:1px solid #1e293b;color:#cbd5e1;">${reg.explanation}</div>` : ''}
  `;
};

window.resetChallenge = function(cid) {
  const reg = window.CHALLENGE_REGISTRY[cid];
  if (!reg) return;
  const card = document.getElementById('ch-card-' + cid);
  const inputs = card.querySelectorAll('.code-blank');
  const fb = document.getElementById('ch-fb-' + cid);

  inputs.forEach((inp, idx) => {
    inp.value = '';
    const spec = reg.blanks[idx];
    inp.style.width = Math.min(Math.max(spec.answer.length + 3, 7), 44) + 'ch';
    inp.classList.remove('is-correct', 'is-wrong', 'is-revealed');
  });
  fb.classList.remove('visible');
  fb.innerHTML = '';
};

window.copyChallengeCode = function(cid, btn) {
  const reg = window.CHALLENGE_REGISTRY[cid];
  if (!reg) return;
  navigator.clipboard.writeText(reg.fullCleanCode).then(() => {
    const orig = btn.textContent;
    btn.textContent = '✓ Kopyalandı!';
    setTimeout(() => { btn.textContent = orig; }, 1500);
  });
};

function updateGlobalProgress() {
  const total = Object.keys(window.CHALLENGE_REGISTRY).length;
  const done = [...solvedChallenges].filter(id => window.CHALLENGE_REGISTRY[id]).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const textEl = document.getElementById('progressCountText');
  const fillEl = document.getElementById('progressBarFill');
  if (textEl) textEl.textContent = `${done} / ${total} (%${pct})`;
  if (fillEl) fillEl.style.width = `${pct}%`;
}

// ==========================================================================
// THEME, NAVIGATION, TABS & SEARCH
// ==========================================================================
window.toggleTheme = function() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme');
  const isDark = current ? current === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
};

window.toggleSidebar = function(forceClose) {
  const sb = document.getElementById('sidebar');
  const bd = document.getElementById('sidebarBackdrop');
  if (!sb) return;
  if (forceClose === true) {
    sb.classList.remove('open');
    if (bd) bd.classList.remove('open');
  } else {
    sb.classList.toggle('open');
    if (bd) bd.classList.toggle('open');
  }
};

let activePdfTab = 'all';

window.selectPdfTab = function(pdfId, scrollToTopOfSection) {
  activePdfTab = pdfId;
  document.querySelectorAll('.pdf-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === pdfId);
  });

  const sections = document.querySelectorAll('.pdf-section');
  sections.forEach(sec => {
    if (pdfId === 'all') {
      sec.style.display = '';
    } else {
      sec.style.display = (sec.id === 'sec-' + pdfId) ? '' : 'none';
    }
  });

  const hero = document.getElementById('heroBanner');
  if (hero) {
    hero.style.display = (pdfId === 'all') ? '' : 'none';
  }

  applySearchAndFilters();

  if (scrollToTopOfSection) {
    const target = pdfId === 'all' ? document.body : document.getElementById('sec-' + pdfId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
};

window.jumpToTopic = function(pdfId, topicId) {
  if (activePdfTab !== 'all' && activePdfTab !== pdfId) {
    window.selectPdfTab(pdfId, false);
  }
  window.toggleSidebar(true);
  const el = document.getElementById(topicId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

window.applySearchAndFilters = function() {
  const q = (document.getElementById('topicSearch')?.value || '').trim().toLowerCase();
  const onlyUnsolved = document.getElementById('unsolvedOnlyToggle')?.checked || false;

  document.querySelectorAll('.topic-card').forEach(card => {
    const textMatch = !q || card.innerText.toLowerCase().includes(q);
    let unsolvedMatch = true;
    if (onlyUnsolved) {
      const chCards = card.querySelectorAll('.challenge-card');
      if (chCards.length === 0) {
        unsolvedMatch = false;
      } else {
        unsolvedMatch = [...chCards].some(c => !c.classList.contains('solved'));
      }
    }
    card.style.display = (textMatch && unsolvedMatch) ? '' : 'none';
  });
};

// ==========================================================================
// MATPLOTLIB-FAITHFUL SVG GENERATOR FOR ALL WEEK 10&11 EXAMPLES
// ==========================================================================
window.renderMplSvg = function(spec) {
  const W = 500, H = 320;
  const padL = 62, padR = 24, padT = 36, padB = 50;
  const pw = W - padL - padR;
  const ph = H - padT - padB;

  const xMap = (v) => padL + ((v - spec.xMin) / (spec.xMax - spec.xMin)) * pw;
  const yMap = (v) => padT + ph - ((v - spec.yMin) / (spec.yMax - spec.yMin)) * ph;

  let gridSvg = '';
  if (spec.grid) {
    const dash = spec.gridDash ? 'stroke-dasharray="4,3"' : '';
    const op = spec.gridAlpha || 0.35;
    if (spec.grid === 'both' || spec.grid === 'x') {
      (spec.xTicks || []).forEach(t => {
        const x = xMap(t.v !== undefined ? t.v : t);
        gridSvg += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + ph}" stroke="#94a3b8" stroke-opacity="${op}" ${dash} stroke-width="1"/>`;
      });
    }
    if (spec.grid === 'both' || spec.grid === 'y') {
      (spec.yTicks || []).forEach(t => {
        const y = yMap(t.v !== undefined ? t.v : t);
        gridSvg += `<line x1="${padL}" y1="${y}" x2="${padL + pw}" y2="${y}" stroke="#94a3b8" stroke-opacity="${op}" ${dash} stroke-width="1"/>`;
      });
    }
  }

  let bodySvg = '';

  // Histogram or Vertical Bars
  if (spec.bars) {
    spec.bars.forEach(b => {
      const x1 = xMap(b.x0);
      const x2 = xMap(b.x1);
      const y1 = yMap(b.h);
      const y0 = yMap(0);
      bodySvg += `<rect x="${x1}" y="${y1}" width="${Math.max(x2 - x1, 1)}" height="${Math.max(y0 - y1, 0)}" fill="${b.fill}" fill-opacity="${b.alpha ?? 0.8}" stroke="${b.edge || '#111'}" stroke-width="${b.lw || 1.3}"/>`;
      if (b.label !== undefined) {
        bodySvg += `<text x="${(x1 + x2) / 2}" y="${y1 - 5}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">${escapeHtml(b.label)}</text>`;
      }
    });
  }

  // Horizontal Bars (plt.barh)
  if (spec.hbars) {
    spec.hbars.forEach(b => {
      const yCenter = yMap(b.y);
      const barH = (b.heightRatio || 0.55) * (ph / Math.max(spec.hbars.length, 1));
      const x0 = xMap(0);
      const x1 = xMap(b.w);
      bodySvg += `<rect x="${x0}" y="${yCenter - barH / 2}" width="${Math.max(x1 - x0, 1)}" height="${barH}" fill="${b.fill}" fill-opacity="${b.alpha ?? 0.85}" stroke="${b.edge || '#111'}" stroke-width="${b.lw || 1.3}"/>`;
      if (b.label !== undefined) {
        bodySvg += `<text x="${x1 + 5}" y="${yCenter + 4}" font-size="10.5" font-weight="700" fill="#1e293b">${escapeHtml(b.label)}</text>`;
      }
    });
  }

  // Box plots
  if (spec.boxes) {
    spec.boxes.forEach(bx => {
      const cx = xMap(bx.x);
      const bw = bx.pxWidth || 54;
      const yMinW = yMap(bx.wMin);
      const yQ1 = yMap(bx.q1);
      const yMed = yMap(bx.med);
      const yQ3 = yMap(bx.q3);
      const yMaxW = yMap(bx.wMax);
      // Whisker lines & caps
      bodySvg += `<line x1="${cx}" y1="${yMinW}" x2="${cx}" y2="${yQ1}" stroke="#111" stroke-width="1.3"/>`;
      bodySvg += `<line x1="${cx}" y1="${yQ3}" x2="${cx}" y2="${yMaxW}" stroke="#111" stroke-width="1.3"/>`;
      bodySvg += `<line x1="${cx - bw * 0.35}" y1="${yMinW}" x2="${cx + bw * 0.35}" y2="${yMinW}" stroke="#111" stroke-width="1.3"/>`;
      bodySvg += `<line x1="${cx - bw * 0.35}" y1="${yMaxW}" x2="${cx + bw * 0.35}" y2="${yMaxW}" stroke="#111" stroke-width="1.3"/>`;
      // Box
      bodySvg += `<rect x="${cx - bw / 2}" y="${yQ3}" width="${bw}" height="${Math.max(yQ1 - yQ3, 1)}" fill="${bx.fill || 'none'}" stroke="#111" stroke-width="1.4"/>`;
      // Median
      bodySvg += `<line x1="${cx - bw / 2}" y1="${yMed}" x2="${cx + bw / 2}" y2="${yMed}" stroke="${bx.medColor || '#ea580c'}" stroke-width="2.2"/>`;
      // Mean marker
      if (bx.mean !== undefined) {
        const ym = yMap(bx.mean);
        if (bx.meanShape === 'diamond') {
          bodySvg += `<polygon points="${cx},${ym - 5} ${cx + 5},${ym} ${cx},${ym + 5} ${cx - 5},${ym}" fill="green" stroke="green"/>`;
        } else {
          bodySvg += `<polygon points="${cx},${ym - 5} ${cx - 4.5},${ym + 4} ${cx + 4.5},${ym + 4}" fill="#16a34a"/>`;
        }
      }
      // Outliers
      (bx.outliers || []).forEach(ov => {
        const yo = yMap(ov);
        bodySvg += `<circle cx="${cx}" cy="${yo}" r="4" fill="${bx.outlierColor || 'red'}" stroke="${bx.outlierColor || 'red'}"/>`;
      });
    });
  }

  // Line series
  if (spec.lines) {
    spec.lines.forEach(ln => {
      const pts = ln.pts.map(p => `${xMap(p[0]).toFixed(1)},${yMap(p[1]).toFixed(1)}`).join(' ');
      const dash = ln.dashed ? 'stroke-dasharray="6,4"' : '';
      bodySvg += `<polyline fill="none" stroke="${ln.color || 'red'}" stroke-width="${ln.lw || 2}" stroke-opacity="${ln.alpha ?? 1}" ${dash} points="${pts}"/>`;
      if (ln.marker) {
        ln.pts.forEach(p => {
          const cx = xMap(p[0]), cy = yMap(p[1]);
          if (ln.marker === 's') {
            bodySvg += `<rect x="${cx - 4}" y="${cy - 4}" width="8" height="8" fill="${ln.mfc || ln.color}" stroke="${ln.mec || ln.color}" stroke-width="1.5"/>`;
          } else {
            bodySvg += `<circle cx="${cx}" cy="${cy}" r="${ln.ms || 4}" fill="${ln.mfc || ln.color}" stroke="${ln.mec || ln.color}" stroke-width="1.3"/>`;
          }
        });
      }
    });
  }

  // Reference lines (axvline / axhline)
  if (spec.vlines) {
    spec.vlines.forEach(vl => {
      const x = xMap(vl.x);
      bodySvg += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + ph}" stroke="${vl.color || 'red'}" stroke-width="${vl.lw || 1.8}" stroke-dasharray="6,4"/>`;
    });
  }
  if (spec.hlines) {
    spec.hlines.forEach(hl => {
      const y = yMap(hl.y);
      bodySvg += `<line x1="${padL}" y1="${y}" x2="${padL + pw}" y2="${y}" stroke="${hl.color || 'red'}" stroke-width="${hl.lw || 1.8}" stroke-dasharray="6,4"/>`;
    });
  }

  const orderedContent = spec.gridAbove ? (bodySvg + gridSvg) : (gridSvg + bodySvg);

  // Ticks & Labels
  let ticksSvg = '';
  (spec.xTicks || []).forEach(t => {
    const val = t.v !== undefined ? t.v : t;
    const lbl = t.l !== undefined ? t.l : val;
    const x = xMap(val);
    ticksSvg += `<line x1="${x}" y1="${padT + ph}" x2="${x}" y2="${padT + ph + 4}" stroke="#334155"/>`;
    ticksSvg += `<text x="${x}" y="${padT + ph + 17}" text-anchor="middle" font-size="10.5" fill="#334155">${escapeHtml(lbl)}</text>`;
  });
  (spec.yTicks || []).forEach(t => {
    const val = t.v !== undefined ? t.v : t;
    const lbl = t.l !== undefined ? t.l : val;
    const y = yMap(val);
    ticksSvg += `<line x1="${padL - 4}" y1="${y}" x2="${padL}" y2="${y}" stroke="#334155"/>`;
    ticksSvg += `<text x="${padL - 8}" y="${y + 3.5}" text-anchor="end" font-size="10.5" fill="#334155">${escapeHtml(lbl)}</text>`;
  });

  // Legend
  let legendSvg = '';
  if (spec.legend && spec.legend.length) {
    const lx = spec.legendLeft ? (padL + 10) : (padL + pw - 165);
    const ly = padT + 8;
    const lh = spec.legend.length * 17 + 8;
    legendSvg += `<rect x="${lx}" y="${ly}" width="157" height="${lh}" rx="4" fill="#ffffff" fill-opacity="0.92" stroke="#cbd5e1"/>`;
    spec.legend.forEach((item, idx) => {
      const iy = ly + 14 + idx * 17;
      if (item.type === 'box') {
        legendSvg += `<rect x="${lx + 7}" y="${iy - 7}" width="16" height="9" fill="${item.color}" stroke="#111" stroke-width="1"/>`;
      } else {
        const dash = item.dashed ? 'stroke-dasharray="4,2"' : '';
        legendSvg += `<line x1="${lx + 7}" y1="${iy - 3}" x2="${lx + 24}" y2="${iy - 3}" stroke="${item.color}" stroke-width="2" ${dash}/>`;
      }
      legendSvg += `<text x="${lx + 29}" y="${iy + 1}" font-size="9.5" fill="#1e293b">${escapeHtml(item.label)}</text>`;
    });
  }

  return `
    <div class="mpl-figure-card">
      <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(spec.title || 'Matplotlib Chart')}">
        <rect width="${W}" height="${H}" fill="#ffffff"/>
        <text x="${padL + pw / 2}" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">${escapeHtml(spec.title || '')}</text>
        ${orderedContent}
        <rect x="${padL}" y="${padT}" width="${pw}" height="${ph}" fill="none" stroke="#334155" stroke-width="1.2"/>
        ${ticksSvg}
        <text x="${padL + pw / 2}" y="${H - 10}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">${escapeHtml(spec.xLabel || '')}</text>
        <text x="16" y="${padT + ph / 2}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b" transform="rotate(-90 16 ${padT + ph / 2})">${escapeHtml(spec.yLabel || '')}</text>
        ${legendSvg}
      </svg>
      ${spec.caption ? `<div class="mpl-caption">${escapeHtml(spec.caption)}</div>` : ''}
    </div>
  `;
};

// ==========================================================================
// RENDER ALL REGISTERED PDF MODULES INTO THE PAGE
// ==========================================================================
window.renderCoursePlatform = function() {
  const navEl = document.getElementById('sidebarNav');
  const tabsEl = document.getElementById('pdfTabsBar');
  const deckEl = document.getElementById('heroDeckPills');
  const contentEl = document.getElementById('modulesRoot');

  let navHtml = '';
  let tabsHtml = `<button class="pdf-tab-btn active" data-tab="all" onclick="selectPdfTab('all', true)">📚 Tüm PDF'ler (7/7)</button>`;
  let deckHtml = '';
  let sectionsHtml = '';

  window.PDF_MODULES.forEach(mod => {
    navHtml += `<div class="nav-group-title ${mod.featured ? 'focus-week' : ''}"><span>${mod.featured ? '🔥 ' : ''}${escapeHtml(mod.shortTitle)}</span><span>${escapeHtml(mod.slides)}</span></div>`;
    mod.topics.forEach(t => {
      navHtml += `<a href="#${escapeHtml(t.id)}" class="nav-link" onclick="event.preventDefault(); jumpToTopic('${escapeHtml(mod.id)}', '${escapeHtml(t.id)}')">${escapeHtml(t.navTitle)} <span class="slide-pill">${escapeHtml(t.slideRef)}</span></a>`;
    });

    tabsHtml += `<button class="pdf-tab-btn ${mod.featured ? 'star-tab' : ''}" data-tab="${escapeHtml(mod.id)}" onclick="selectPdfTab('${escapeHtml(mod.id)}', true)">${mod.featured ? '⭐ ' : ''}${escapeHtml(mod.tabLabel)}</button>`;

    deckHtml += `
      <button class="deck-card ${mod.featured ? 'featured' : ''}" onclick="selectPdfTab('${escapeHtml(mod.id)}', true)">
        <div class="deck-card-num">${mod.featured ? '🔥 ÖZEL DETAYLI • ' : ''}${escapeHtml(mod.badge)}</div>
        <div class="deck-card-title">${escapeHtml(mod.title)}</div>
        <div class="deck-card-meta">${escapeHtml(mod.slides)} • ${mod.topics.length} Konu & Tüm Örnekler</div>
      </button>
    `;

    sectionsHtml += `
      <section class="pdf-section" id="sec-${escapeHtml(mod.id)}">
        <div class="module-header ${mod.featured ? 'featured-header' : ''}">
          <div>
            <span class="module-tag ${mod.featured ? 'featured-tag' : ''}">${mod.featured ? '🔥 Özel Derinlemesine Anlatım • ' : ''}${escapeHtml(mod.badge)}</span>
            <h2 class="module-title">${escapeHtml(mod.title)}</h2>
            <p class="module-desc">${mod.desc}</p>
          </div>
          <span class="slide-ref">${escapeHtml(mod.slides)}</span>
        </div>
        ${mod.topics.map(t => `
          <article class="topic-card" id="${escapeHtml(t.id)}">
            <div class="topic-header">
              <h3 class="topic-title">${t.title}</h3>
              <span class="slide-ref">${escapeHtml(t.slideRef)}</span>
            </div>
            ${t.render()}
          </article>
        `).join('')}
      </section>
    `;
  });

  // Add Lab & Quiz tab
  tabsHtml += `<button class="pdf-tab-btn star-tab" data-tab="lab" onclick="selectPdfTab('lab', true)">🧪 Canlı Simülatörler & Quiz</button>`;
  navHtml += `<div class="nav-group-title focus-week"><span>🧪 Lab & Sınav Merkezi</span><span>7 PDF</span></div>`;
  navHtml += `<a href="#lab-simulators" class="nav-link" onclick="event.preventDefault(); jumpToTopic('lab', 'lab-simulators')">⚡ İnteraktif Simülatörler <span class="slide-pill">Canlı</span></a>`;
  navHtml += `<a href="#lab-flashcards" class="nav-link" onclick="event.preventDefault(); jumpToTopic('lab', 'lab-flashcards')">🃏 Teknik Terim Kartları <span class="slide-pill">Flip</span></a>`;
  navHtml += `<a href="#lab-quiz" class="nav-link" onclick="event.preventDefault(); jumpToTopic('lab', 'lab-quiz')">📝 Kapsamlı Sınav Testi <span class="slide-pill">Quiz</span></a>`;

  if (navEl) navEl.innerHTML = navHtml;
  if (tabsEl) tabsEl.innerHTML = tabsHtml;
  if (deckEl) deckEl.innerHTML = deckHtml;
  if (contentEl) contentEl.innerHTML = sectionsHtml;

  updateGlobalProgress();
};
