/* ==========================================================================
   INTERACTIVE LAB SIMULATORS (WEEKS 2-3, 7, 9, 10-11), FLASHCARDS & QUIZ
   ========================================================================== */

// 1. WEEK 7 LIVE FILE I/O + VALIDATION + EXCEPTION SIMULATOR
const W7_PRESETS = {
  valid: {
    missingFile: false,
    json: `{\n  "area_mm2": 20,\n  "allowable_stress_MPa": 100\n}`,
    csv: `time_s,force_N\n0.0,500\n0.5,900\n1.0,1300`
  },
  exceeded: {
    missingFile: false,
    json: `{\n  "area_mm2": 10,\n  "allowable_stress_MPa": 100\n}`,
    csv: `time_s,force_N\n0.0,600\n0.5,950\n1.0,1300`
  },
  missing: {
    missingFile: true,
    json: `{\n  "area_mm2": 20,\n  "allowable_stress_MPa": 100\n}`,
    csv: `time_s,force_N\n0.0,500`
  },
  badjson: {
    missingFile: false,
    json: `{\n  "area_mm2": 20,\n  "allowable_stress_MPa": 100`,
    csv: `time_s,force_N\n0.0,500`
  },
  keyerr: {
    missingFile: false,
    json: `{\n  "wrong_key": 20,\n  "allowable_stress_MPa": 100\n}`,
    csv: `time_s,force_N\n0.0,500`
  },
  valerr: {
    missingFile: false,
    json: `{\n  "area_mm2": -5,\n  "allowable_stress_MPa": 100\n}`,
    csv: `time_s,force_N\n0.0,500`
  },
  badcsv: {
    missingFile: false,
    json: `{\n  "area_mm2": 20,\n  "allowable_stress_MPa": 100\n}`,
    csv: `time_s,force_N\n0.0,500\n0.5,SENSOR_ERR`
  }
};

let w7SimMissingFlag = false;

window.loadW7Preset = function(name) {
  const p = W7_PRESETS[name];
  if (!p) return;
  w7SimMissingFlag = p.missingFile;
  document.getElementById('w7JsonInput').value = p.json;
  document.getElementById('w7CsvInput').value = p.csv;
  window.runW7Simulator();
};

window.runW7Simulator = function() {
  const out = document.getElementById('w7SimOut');
  if (!out) return;
  if (w7SimMissingFlag) {
    w7SimMissingFlag = false;
    out.textContent = `[yakalanan blok: except FileNotFoundError as error]\nFile not found: [Errno 2] No such file or directory: 'measurements.csv'`;
    return;
  }

  let cfg;
  try {
    cfg = JSON.parse(document.getElementById('w7JsonInput').value);
  } catch (e) {
    out.textContent = `[yakalanan blok: except (KeyError, ValueError, json.JSONDecodeError) -> JSONDecodeError]\nInvalid input data: Expecting ',' or '}' delimiter in config.json`;
    return;
  }

  if (!('area_mm2' in cfg) || !('allowable_stress_MPa' in cfg)) {
    const missingKey = !('area_mm2' in cfg) ? 'area_mm2' : 'allowable_stress_MPa';
    out.textContent = `[yakalanan blok: except (KeyError, ValueError, json.JSONDecodeError) -> KeyError]\nInvalid input data: '${missingKey}'`;
    return;
  }

  const area = Number(cfg.area_mm2);
  const allow = Number(cfg.allowable_stress_MPa);
  if (Number.isNaN(area) || Number.isNaN(allow)) {
    out.textContent = `[yakalanan blok: except (KeyError, ValueError, json.JSONDecodeError) -> ValueError]\nInvalid input data: could not convert string to float`;
    return;
  }
  if (area <= 0) {
    out.textContent = `[yakalanan blok: except (KeyError, ValueError, json.JSONDecodeError) -> raise ValueError]\nInvalid input data: Area must be greater than zero.`;
    return;
  }

  const lines = document.getElementById('w7CsvInput').value.trim().split(/\r?\n/).filter(Boolean);
  if (lines.length === 0) {
    out.textContent = `[yakalanan blok: except (KeyError, ValueError, json.JSONDecodeError) -> raise ValueError]\nInvalid input data: The CSV file contains no force measurements.`;
    return;
  }
  const headers = lines[0].split(',').map(s => s.trim());
  const fIdx = headers.indexOf('force_N');
  if (fIdx === -1) {
    out.textContent = `[yakalanan blok: except (KeyError, ValueError, json.JSONDecodeError) -> KeyError]\nInvalid input data: 'force_N' column missing in CSV header`;
    return;
  }

  const forces = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',');
    const raw = (cols[fIdx] || '').trim();
    const val = Number(raw);
    if (raw === '' || Number.isNaN(val)) {
      out.textContent = `[yakalanan blok: except (KeyError, ValueError, json.JSONDecodeError) -> ValueError]\nInvalid input data: could not convert string to float: '${raw}' (satır ${i + 1})`;
      return;
    }
    forces.push(val);
  }

  if (forces.length === 0) {
    out.textContent = `[yakalanan blok: except (KeyError, ValueError, json.JSONDecodeError) -> raise ValueError]\nInvalid input data: The CSV file contains no force measurements.`;
    return;
  }

  const stresses = forces.map(f => f / area);
  const mean = stresses.reduce((a, b) => a + b, 0) / stresses.length;
  const maxS = Math.max(...stresses);
  const assessment = maxS <= allow
    ? 'Within the allowable stress limit.'
    : 'The allowable stress limit is exceeded.';

  out.textContent =
`[Başarılı! report.txt yazıldı ve tekrar "r" kipinde açılıp okundu:]
--------------------------------------------------
Mean stress: ${mean.toFixed(2)} MPa
Maximum stress: ${maxS.toFixed(2)} MPa
Assessment: ${assessment}`;
};

// 2. WEEK 9 PARAMETER BINDING SIMULATOR
window.testW9Call = function(mode) {
  const out = document.getElementById('w9SimOut');
  if (!out) return;
  const cases = {
    valid_full: {
      call: `engineering_operation("S-01", 100, 1.5, 20, 30, unit="N", precision=1, temp_C=24, lab="B2")`,
      ok: true,
      bindings: [
        `identifier          = 'S-01'              (positional-only '/' solunda -> konumsal geçti ✓)`,
        `force_N             = 100                 (positional-or-keyword -> konumsal geçti ✓)`,
        `factor              = 1.5                 (default=1.0 ezildi -> 1.5 oldu ✓)`,
        `additional_loads_N  = (20, 30)            (*args -> fazla konumsallar TUPLE oldu ✓)`,
        `unit                = 'N'                 (keyword-only '*' sağında -> isimle verildi ✓)`,
        `precision           = 1                   (keyword-only default=2 ezildi -> 1 oldu ✓)`,
        `metadata            = {'temp_C': 24, 'lab': 'B2'} (**kwargs -> fazla isimliler DICT oldu ✓)`
      ]
    },
    valid_minimal: {
      call: `engineering_operation("S-01", force_N=80, unit="kN")`,
      ok: true,
      bindings: [
        `identifier          = 'S-01'   (positional-only ✓)`,
        `force_N             = 80       (positional-or-keyword olduğu için isimle de verilebilir ✓)`,
        `factor              = 1.0      (verilmedi -> varsayılan 1.0 kullanıldı ✓)`,
        `additional_loads_N  = ()       (*args -> ekstra konumsal yok, boş tuple () ✓)`,
        `unit                = 'kN'     (zorunlu keyword-only isimle verildi ✓)`,
        `precision           = 2        (verilmedi -> varsayılan 2 kullanıldı ✓)`,
        `metadata            = {}       (**kwargs -> ekstra isimli yok, boş dict {} ✓)`
      ]
    },
    err_pos_only: {
      call: `engineering_operation(identifier="S-01", force_N=100, unit="N")`,
      ok: false,
      err: `TypeError: engineering_operation() got some positional-only arguments passed as keyword arguments: 'identifier'\n\nNeden? 'identifier' parametresi '/' işaretinin SOLUNDA tanımlandığı için ASLA identifier=... diye isimle çağrılamaz!`
    },
    err_kw_only: {
      call: `engineering_operation("S-01", 100, 1.0, "N")`,
      ok: false,
      err: `TypeError: engineering_operation() missing 1 required keyword-only argument: 'unit'\n\nNeden? Gönderdiğin "N" konumsal olduğu için *additional_loads_N tuple'ının içine ('N',) olarak yutuldu! 'unit' yıldızdan sonra geldiği için mutlaka unit="N" yazılmalıdır!`
    }
  };

  const c = cases[mode];
  if (!c) return;
  if (c.ok) {
    out.textContent = `>>> ${c.call}\n✅ GEÇERLİ ÇAĞRI! Python Parametre Eşleştirmesi:\n` + c.bindings.map(b => '  • ' + b).join('\n');
  } else {
    out.textContent = `>>> ${c.call}\n❌ HATA FIRLATILDI:\n${c.err}`;
  }
};

// 3. WEEK 10&11 LIVE MATPLOTLIB PLAYGROUND (CODE + SVG SYNCED!)
window.updateMplPlayground = function() {
  const plotType = document.getElementById('mplTypeSel')?.value || 'bar';
  const iface = document.getElementById('mplIfaceSel')?.value || 'plt';
  const color = document.getElementById('mplColorSel')?.value || '#38bdf8';
  const colorName = document.getElementById('mplColorSel')?.selectedOptions[0]?.getAttribute('data-name') || 'skyblue';
  const refLine = document.getElementById('mplRefToggle')?.checked ?? true;
  const axisBelow = document.getElementById('mplAxisBelowToggle')?.checked ?? true;

  const svgHost = document.getElementById('mplPlaySvgHost');
  const codeHost = document.getElementById('mplPlayCodeOut');
  if (!svgHost || !codeHost) return;

  const cats = ['S1', 'S2', 'S3', 'S4', 'S5'];
  const vals = [32, 48, 27, 55, 41];
  const limitVal = 35;

  let spec;
  let pyLines = [`import matplotlib.pyplot as plt\n`];
  const isOO = iface === 'ax';

  pyLines.push(isOO ? `fig, ax = plt.subplots(figsize=(8, 5))` : `plt.figure(figsize=(8, 5))`);
  const target = isOO ? 'ax' : 'plt';

  if (plotType === 'bar') {
    spec = {
      title: 'Sensor Readings Comparison (Vertical Bar)',
      xLabel: 'Sensors', yLabel: 'Reading Value',
      xMin: 0.3, xMax: 5.7, yMin: 0, yMax: 65,
      xTicks: cats.map((c, i) => ({ v: i + 1, l: c })),
      yTicks: [0, 15, 30, 45, 60],
      grid: 'y', gridDash: true, gridAlpha: 0.55,
      gridAbove: !axisBelow,
      bars: vals.map((v, i) => ({ x0: i + 0.7, x1: i + 1.3, h: v, fill: color, alpha: 0.85, label: String(v) })),
      hlines: refLine ? [{ y: limitVal, color: 'red', lw: 2 }] : [],
      legend: refLine ? [{ type: 'line', color: 'red', dashed: true, label: 'Threshold (35)' }] : []
    };
    pyLines.push(`bars = ${target}.bar(["S1","S2","S3","S4","S5"], [32, 48, 27, 55, 41], width=0.6, color="${colorName}", edgecolor="black", alpha=0.85)`);
    pyLines.push(`${target}.bar_label(bars, padding=3)`);
    if (refLine) pyLines.push(`${target}.axhline(y=35, color="red", linestyle="--", linewidth=2, label="Threshold (35)")`);
  } else if (plotType === 'barh') {
    spec = {
      title: 'Sensor Readings Comparison (Horizontal Bar)',
      xLabel: 'Reading Value', yLabel: 'Sensors',
      xMin: 0, xMax: 65, yMin: 0.3, yMax: 5.7,
      xTicks: [0, 15, 30, 45, 60],
      yTicks: cats.map((c, i) => ({ v: i + 1, l: c })),
      grid: 'x', gridDash: true, gridAlpha: 0.55,
      gridAbove: !axisBelow,
      hbars: vals.map((v, i) => ({ y: i + 1, w: v, fill: color, alpha: 0.85, label: String(v) })),
      vlines: refLine ? [{ x: limitVal, color: 'red', lw: 2 }] : [],
      legend: refLine ? [{ type: 'line', color: 'red', dashed: true, label: 'Threshold (35)' }] : []
    };
    pyLines.push(`bars = ${target}.barh(y=["S1","S2","S3","S4","S5"], width=[32, 48, 27, 55, 41], height=0.55, color="${colorName}", edgecolor="black", alpha=0.85)`);
    pyLines.push(`${target}.bar_label(bars, padding=3)`);
    if (refLine) pyLines.push(`${target}.axvline(x=35, color="red", linestyle="--", linewidth=2, label="Threshold (35)")`);
  } else {
    spec = {
      title: 'Sensor Readings Over Time (Line Plot)',
      xLabel: 'Sample Index', yLabel: 'Reading Value',
      xMin: 0.7, xMax: 5.3, yMin: 15, yMax: 65,
      xTicks: [1, 2, 3, 4, 5],
      yTicks: [20, 30, 40, 50, 60],
      grid: 'both', gridDash: true, gridAlpha: 0.55,
      gridAbove: !axisBelow,
      lines: [{ pts: vals.map((v, i) => [i + 1, v]), color: color, lw: 2.5, marker: 'o', ms: 4.5 }],
      hlines: refLine ? [{ y: limitVal, color: 'red', lw: 2 }] : [],
      legend: refLine ? [{ type: 'line', color: 'red', dashed: true, label: 'Threshold (35)' }] : []
    };
    pyLines.push(`${target}.plot([1, 2, 3, 4, 5], [32, 48, 27, 55, 41], color="${colorName}", linewidth=2.5, marker="o", markersize=7)`);
    if (refLine) pyLines.push(`${target}.axhline(y=35, color="red", linestyle="--", linewidth=2, label="Threshold (35)")`);
  }

  if (isOO) {
    pyLines.push(`ax.set_title("${spec.title}")`);
    pyLines.push(`ax.set_xlabel("${spec.xLabel}")`);
    pyLines.push(`ax.set_ylabel("${spec.yLabel}")`);
    pyLines.push(`ax.grid(True, linestyle="--", alpha=0.5)`);
    pyLines.push(`ax.set_axisbelow(${axisBelow ? 'True' : 'False'})`);
    if (refLine) pyLines.push(`ax.legend()`);
  } else {
    pyLines.push(`plt.title("${spec.title}")`);
    pyLines.push(`plt.xlabel("${spec.xLabel}")`);
    pyLines.push(`plt.ylabel("${spec.yLabel}")`);
    pyLines.push(`plt.grid(True, linestyle="--", alpha=0.5)`);
    pyLines.push(`plt.gca().set_axisbelow(${axisBelow ? 'True' : 'False'})`);
    if (refLine) pyLines.push(`plt.legend()`);
  }
  pyLines.push(`plt.tight_layout()\nplt.show()`);

  svgHost.innerHTML = window.renderMplSvg(spec);
  codeHost.textContent = pyLines.join('\n');
};

// 4. FLASHCARDS & 21-QUESTION EXAM QUIZ ACROSS ALL 7 PDFS
const FLASHCARDS_DATA = [
  { term: "Verification vs Validation (W2&3)", front: "Verification ve Validation arasındaki temel fark nedir?", back: "Verification: 'Ürünü teknik kurallara uygun doğru inşa ediyor muyuz?' (Unit test, static analysis). Validation: 'Kullanıcının gerçek ihtiyacını çözen doğru ürünü mü inşa ettik?' (Acceptance test)." },
  { term: "Canary vs Blue-Green (W2&3)", front: "Canary deployment ile Blue-Green deployment farkı nedir?", back: "Canary yeni sürümü önce küçük bir yüzdede (%5) izleyip kademeli büyütür; Blue-Green iki tam ortam tutup trafiği anında yeniye çevirir ve sorun olursa anında geri alır." },
  { term: "TypeError vs ValueError (W4)", front: "`0 + '120'` ile `float('timeout')` hangi hataları fırlatır?", back: "`0 + '120'` uyumsuz tipler (`int + str`) yüzünden `TypeError`; `float('timeout')` ise tip `str` olarak kabul edilebilir ama içeriği sayı olmadığı için `ValueError` fırlatır." },
  { term: "bool Subclass of int (W5)", front: "`isinstance(True, int)` neden `True` döner ve nasıl engellenir?", back: "Python'da `bool`, `int` sınıfının alt sınıfıdır (`True == 1`). Tam sayı doğrularken `not isinstance(x, bool) and isinstance(x, int)` yazılmalıdır." },
  { term: "Exception Order (W5)", front: "`except OSError:` bloğu `except FileNotFoundError:` üstüne yazılırsa ne olur?", back: "`FileNotFoundError`, `OSError`'un alt sınıfı olduğu için her zaman üstteki `OSError` çalışır; alttaki özel bloğa asla ulaşılmaz. Özel hata daima üste yazılır!" },
  { term: "try - except - else (W5)", front: "`try-except-else` yapısında `else` bloğu ne zaman çalışır ve içindeki hatayı kim yakalar?", back: "`else` yalnızca `try` bloğunda HİÇ hata çıkmazsa çalışır. `else` içinde oluşan bir hatayı o `try` bloğunun `except`'i YAKALAMAZ!" },
  { term: "pdb Commands (W5)", front: "Debugger'da `n`, `s`, `c`, `p x` komutları ne işe yarar?", back: "`n`: fonksiyon içine girmeden sonraki satır, `s`: fonksiyonun içine adım at, `c`: sonraki breakpoint'e kadar devam et, `p x`: `x` değişkenini yazdır." },
  { term: "os.replace & .tmp (W6)", front: "Güvenli dosya güncellemede neden önce `sensor.tmp` yazılıp `os.replace()` çağrılır?", back: "Yazma sırasında çökme/kesinti olursa asıl verinin yarım kalıp bozulmasını önler (atomik yer değiştirme / data integrity)." },
  { term: "dump/load vs dumps/loads (W6)", front: "JSON ve Pickle'da sonundaki `s` harfi neyi değiştirir?", back: "`dump`/`load` doğrudan dosya nesnesiyle çalışır; `dumps`/`loads` ise bellekteki string (JSON) veya bytes (Pickle) ile çalışır." },
  { term: "Week 7 Exception Tuple (W7)", front: "Week 7 uygulamalarında `except (KeyError, ValueError, json.JSONDecodeError):` üçlüsünün her biri neyi yakalar?", back: "`KeyError`: eksik JSON alanı/CSV sütunu; `ValueError`: sayıya çevrilemeyen veri veya `raise ValueError` limit hatası; `JSONDecodeError`: bozuk JSON söz dizimi (HDF5 varsa `OSError` eklenir)." },
  { term: "Positional-Only `/` (W9)", front: "`def heart_rate(rr_seconds, /):` tanımındaki `/` neyi zorunlu kılar?", back: "`/` solundaki parametrelere isimle argüman vermeyi yasaklar; `heart_rate(rr_seconds=0.8)` çağrısı `TypeError` fırlatır." },
  { term: "Keyword-Only `*` (W9)", front: "`def calculate_power(v, i, *, unit):` tanımındaki `*` neyi zorunlu kılar?", back: "`*` sağındaki parametrelerin mutlaka isimle (`unit='W'`) verilmesini zorunlu kılar; konumsal verilirse `TypeError` fırlatır." },
  { term: "*args vs **kwargs (W9)", front: "Fonksiyon içinde `*args` ve `**kwargs` hangi veri tiplerinde saklanır?", back: "`*args` fazladan konumsal argümanları `tuple` (demet) olarak, `**kwargs` ise fazladan isimli argümanları `dict` (sözlük) olarak saklar." },
  { term: "sorted, map, filter Callbacks (W9)", front: "`sorted`, `map` ve `filter` içindeki lambda callback'leri sırasıyla ne döndürmelidir?", back: "`sorted(key=...)`: sıralama ölçütü değerini; `map`: her elemanın dönüştürülmüş yeni değerini; `filter`: elemanı tutmak için `True` veya elemek için `False`." },
  { term: "plt.bar vs plt.barh (W10&11)", front: "`plt.bar` ve `plt.barh` fonksiyonlarında sayısal büyüklük hangi parametreye verilir?", back: "Dikey `plt.bar(x, height=...)`'da sayısal büyüklük `height`'tır (`width` kalınlıktır). Yatay `plt.barh(y, width=...)`'da sayısal büyüklük `width`'tir (`height` kalınlıktır)!" },
  { term: "plt vs ax & set_axisbelow (W10&11)", front: "OO arayüzde `plt.title/xlabel/xlim` neye dönüşür ve `set_axisbelow(True)` ne yapar?", back: "`ax.set_title()`, `ax.set_xlabel()`, `ax.set_xlim()` olur. `set_axisbelow(True)` ise ızgara (grid) çizgilerini çubukların arkasına yerleştirir." }
];

const QUIZ_QUESTIONS = [
  {
    q: "1. [Week 2&3] 1.000 saatlik sistem testinde 20 arıza gözlenen bir servis için arıza oranı (λ), MTBF ve 24 saat arızasız çalışma olasılığı R(24) = e^(-λt) nedir?",
    options: [
      "λ = 0.02/saat, MTBF = 50 saat, R(24) ≈ 0.6188 (R(24) >= 0.90 şartını SAĞLAMAZ)",
      "λ = 50/saat, MTBF = 0.02 saat, R(24) ≈ 0.95",
      "λ = 0.02/saat, MTBF = 50 saat, R(24) ≈ 0.92 (şartı sağlar)",
      "λ = 0.20/saat, MTBF = 5 saat, R(24) ≈ 0.48"
    ],
    answer: 0,
    exp: "λ = 20 / 1000 = 0.02 h⁻¹, MTBF = 1 / 0.02 = 50 saat ve R(24) = e^(-0.02 * 24) = e^(-0.48) ≈ 0.6188 < 0.90 olduğu için şart sağlanmaz."
  },
  {
    q: "2. [Week 2&3] V-Model doğrulama eşleşmesinde `System Design` ve `Requirements` aşamalarının karşısındaki test seviyeleri sırasıyla hangileridir?",
    options: [
      "Unit Testing ve System Testing",
      "Integration Testing ve Acceptance Testing",
      "System Testing ve Unit Testing",
      "Acceptance Testing ve Integration Testing"
    ],
    answer: 1,
    exp: "V-Model'de Implementation ↔ Unit, System Design ↔ Integration, System Analysis ↔ System, Requirements ↔ Acceptance Testing ile eşleşir."
  },
  {
    q: "3. [Week 4] `raw_readings = ['120', '150', 'timeout', '180']` listesi üzerinde doğrudan `sum(raw_readings)` çalıştırıldığında Python'un fırlattığı İLK istisna nedir?",
    options: [
      "ValueError ('timeout' sayıya çevrilemediği için)",
      "SyntaxError",
      "TypeError (`sum()` 0 tam sayısıyla başlayıp `0 + '120'` denediği için)",
      "ZeroDivisionError"
    ],
    answer: 2,
    exp: "`sum()` varsayılan olarak integer `0` ile başlar ve ilk elemanda `0 + '120'` (`int + str`) yapmaya çalıştığı için `'timeout'`'a hiç ulaşmadan `TypeError` verir."
  },
  {
    q: "4. [Week 5] `def calc(d: float, t: float) -> float: return d / t` fonksiyonu `calc('120', 10.0)` ile çağrılırsa ne olur?",
    options: [
      "Type hint `'120'` metnini otomatik `120.0`'a çevirir ve `12.0` döner",
      "Type hint'ler çalışma zamanında dönüşüm yapmadığı için `'120' / 10.0` işleminde `TypeError` fırlatılır",
      "`ValueError` fırlatılır",
      "`1200.0` döner"
    ],
    answer: 1,
    exp: "Type hints (tip ipuçları) yalnızca belgeleme ve statik analiz içindir; çalışma anında (runtime) otomatik tip dönüşümü yapmaz."
  },
  {
    q: "5. [Week 5] `try:` bloğunda `float('120000')` ve `float('0')` başarıyla çevriliyor, `except ValueError:` bulunuyor ve `else:` bloğunda `120000.0 / 0.0` çalışıyor. Ne olur?",
    options: [
      "`except ValueError:` hatayı yakalar",
      "`else` bloğunda yakalanmamış (uncaught) bir `ZeroDivisionError` oluşur",
      "Sonsuz (`inf`) döner",
      "`SyntaxError` oluşur"
    ],
    answer: 1,
    exp: "İki string de geçerli sayı olduğu için `else` bloğuna girilir; `else` içindeki `120000 / 0` `ZeroDivisionError` üretir ve dış `except` blokları `else` içindeki hataları yakalamaz."
  },
  {
    q: "6. [Week 6] Pandas'ta `['25.0', 'ERROR', '28.5', '150.0']` sütunundaki `'ERROR'` metnini hata fırlatmadan `NaN`'a dönüştürmek için hangi komut kullanılır?",
    options: [
      "df['Temperature'].astype(float)",
      "pd.to_numeric(df['Temperature'], errors='coerce')",
      "df['Temperature'].isdecimal()",
      "np.loadtxt('sensors.csv')"
    ],
    answer: 1,
    exp: "`pd.to_numeric(..., errors='coerce')` sayıya çevrilemeyen `'ERROR'` gibi hücreleri güvenli şekilde `NaN` yapar."
  },
  {
    q: "7. [Week 6] HDF5 (`h5py`) dosyasında `Sensors` grubunun altındaki `Temperature` verisetinin yalnızca ilk iki elemanını belleğe okumak için hangi ifade kullanılır?",
    options: [
      "f.read(2)",
      "f['Sensors/Temperature'][:2]",
      "h5py.loads(f, 2)",
      "f['Sensors'].head(2)"
    ],
    answer: 1,
    exp: "HDF5 kısmi okumayı destekler: `dset = f['Sensors/Temperature']` üzerinden `dset[:]` tümünü, `dset[:2]` ise sadece ilk iki değeri okur."
  },
  {
    q: "8. [Week 7 • Özel] Çekme testi ve sunucu/köprü izleme uygulamalarında raporu `report.txt` dosyasına yazdıktan sonra içeriğini ekranda göstermek için slaytlarda uygulanan doğru yöntem hangisidir?",
    options: [
      "`with open('report.txt', 'w')` bloğunun hemen içinde `file.read()` çağırmak",
      "Yazma (`'w'`) bloğu kapandıktan sonra dosyayı `with open('report.txt', 'r') as file:` ile tekrar açıp `print(file.read())` yapmak",
      "`pickle.load(open('report.txt', 'rb'))` çağırmak",
      "`csv.DictReader('report.txt')` kullanmak"
    ],
    answer: 1,
    exp: "`'w'` kipi yalnızca yazma izni verir (içinde `read()` çağrılırsa hata verir). Week 7'deki tüm problemlerde yazma bloğu bittikten sonra dosya `'r'` kipinde yeniden açılıp `print(file.read())` ile okunur."
  },
  {
    q: "9. [Week 7 • Özel] Problem 3 (Nabız Sensörü) kodunda JSON'dan `minimum_bpm` ve `maximum_bpm` okunduktan hemen sonra neden `if minimum_bpm >= maximum_bpm: raise ValueError(...)` kontrolü yapılır?",
    options: [
      "JSON dosyası sayıları her zaman negatif okuduğu için",
      "İki limit tek başına geçerli sayı olsa bile alt limitin üst limite eşit veya büyük olması mantıksal/ilişkisel olarak geçersiz bir yapılandırma olduğu için",
      "`KeyError` fırlatmasını engellemek için",
      "CSV dosyasını otomatik sıralamak için"
    ],
    answer: 1,
    exp: "Bu bir 'Relationship Validation' (girdiler arası ilişki doğrulaması) örneğidir; örneğin min=110, max=60 girilirse aralık anlamsız olacağından `ValueError` ile reddedilir."
  },
  {
    q: "10. [Week 7 • Özel] Problem 4'te (Uçak Kanadı Gerinimi — `wing_test.h5`) diğer CSV problemlerinden farklı olarak `except` parantezine neden `OSError` eklenmiştir?",
    options: [
      "JSON dosyaları sadece `OSError` fırlattığı için",
      "Bozuk veya geçersiz ikili HDF5 dosyası açılırken `h5py` kütüphanesi `OSError` fırlatabildiği için",
      "`max()` fonksiyonu boş listede `OSError` verdiği için",
      "`float()` dönüşümü `OSError` verdiği için"
    ],
    answer: 1,
    exp: "Slayt 21: `except (KeyError, ValueError, OSError, json.JSONDecodeError):` — HDF5 dosya yapısı bozuksa `h5py.File` okuma sırasında `OSError` üretebilir."
  },
  {
    q: "11. [Week 9 • Özel] `def calculate_stress(force_N, area_mm2, /):` fonksiyonu `calculate_stress(force_N=18000, area_mm2=120)` şeklinde çağrılırsa ne olur?",
    options: [
      "`150.0` döner",
      "`ValueError` fırlatır",
      "`/` solundaki parametreler positional-only olduğu için `TypeError` fırlatır",
      "`KeyError` fırlatır"
    ],
    answer: 2,
    exp: "Slayt 3: `/` işaretinin solundaki parametrelere argüman adı yazılarak değer gönderilemez; gönderilirse `TypeError` oluşur."
  },
  {
    q: "12. [Week 9 • Özel] `def calculate_power(voltage, current, *, unit):` fonksiyonu için aşağıdaki çağrılardan hangisi GEÇERLİDİR?",
    options: [
      "calculate_power(12, 2, 'W')",
      "calculate_power(12, 2, unit='W')",
      "calculate_power(12, 2)",
      "calculate_power(unit='W')"
    ],
    answer: 1,
    exp: "Slayt 7: `*` işaretinden sonra gelen `unit` parametresi keyword-only'dir; mutlaka `unit='W'` şeklinde isimle verilmelidir."
  },
  {
    q: "13. [Week 9 • Özel] `def mean_temperature(*readings):` fonksiyonuna filtrelenmiş `valid_readings = [79, 81, 82]` listesini gönderirken neden `mean_temperature(*valid_readings)` şeklinde başına `*` koyarız?",
    options: [
      "Sayıların karesini almak için",
      "Keyword-only yapmak için",
      "Listeyi açıp (unpack) elemanlarını tek tek konumsal argüman `(79, 81, 82)` olarak göndermek için (yıldızsız gönderilirse `([79, 81, 82],)` olup `TypeError` verir)",
      "Sözlüğe çevirmek için"
    ],
    answer: 2,
    exp: "Slayt 18: `*readings` tekil konumsal değerleri bir tuple'da toplar; mevcut bir listeyi ona aktarırken `*valid_readings` ile liste elemanları açılır."
  },
  {
    q: "14. [Week 9 • Özel] Tüm parametre biçimlerini tek bir Python fonksiyonunda birleştirirken DOĞRU sıralama hangisidir?",
    options: [
      "(*args, positional_only, /, **kwargs, keyword_only)",
      "(positional_only, /, positional_or_keyword, defaulted=..., *args, keyword_only, keyword_default=..., **kwargs)",
      "(**kwargs, *args, /, positional_only)",
      "(keyword_only, *, positional_only, /)"
    ],
    answer: 1,
    exp: "Slayt 9: Önce `positional_only, /`, sonra normal ve varsayılanlı parametreler, sonra `*args` (veya `*`), sonra `keyword_only` parametreler ve en sonda `**kwargs` gelir."
  },
  {
    q: "15. [Week 9 • Özel] Question 4'teki `ordered_tests = sorted(tests, key=lambda test: test['efficiency_percent'])` satırında test sözlüklerinden birinde `'efficiency_percent'` anahtarı eksikse hangi hata oluşur?",
    options: [
      "ValueError",
      "IndexError",
      "KeyError",
      "ZeroDivisionError"
    ],
    answer: 2,
    exp: "Slayt 22-23: Sözlükte bulunmayan bir anahtara köşeli parantezle (`test['efficiency_percent']`) erişildiğinde `KeyError` fırlatılır."
  },
  {
    q: "16. [Week 10&11 • Özel] Bir çubuk grafiğin (Bar Plot) çizimde hem X hem Y olmak üzere iki görsel ekseni olmasına rağmen neden 1 Boyutlu (1D) veri görselleştirme sayılır?",
    options: [
      "Çünkü renkleri tek tiptir",
      "Çünkü veri boyutu çizilen eksen sayısını değil, kategoriler boyunca temsil edilen bağımsız sayısal değişken sayısını (tek bir sayısal değişkeni) ifade eder",
      "Çünkü Matplotlib sadece 1D çizebilir",
      "Çünkü Y ekseni her zaman logaritmiktir"
    ],
    answer: 1,
    exp: "Slayt 2 & 23: Veri boyutu grafikteki eksen sayısı değil, veriyi temsil eden koordinat/ölçülen sayısal değişken sayısıdır."
  },
  {
    q: "17. [Week 10&11 • Özel] Pyplot arayüzündeki `plt.title('T')`, `plt.xlabel('X')`, `plt.xlim(0, 10)` ve `plt.savefig('a.png')` komutlarının Nesne Yönelimli (`fig, ax = plt.subplots()`) arayüzdeki doğru karşılıkları hangisidir?",
    options: [
      "ax.title('T'), ax.xlabel('X'), ax.xlim(0, 10), ax.savefig('a.png')",
      "ax.set_title('T'), ax.set_xlabel('X'), ax.set_xlim(0, 10), fig.savefig('a.png')",
      "fig.set_title('T'), fig.set_xlabel('X'), fig.set_xlim(0, 10), ax.savefig('a.png')",
      "ax.add_title('T'), ax.add_xlabel('X'), ax.add_xlim(0, 10), plt.save('a.png')"
    ],
    answer: 1,
    exp: "Slayt 6-7: Eksen başlık/etiket/limit ayarları `ax.set_...` olurken, görseli dosyaya kaydetme figür nesnesine ait olduğu için `fig.savefig(...)` olur."
  },
  {
    q: "18. [Week 10&11 • Özel] Yatay çubuk grafiği (`plt.barh`) çizerken panellerin çıkış güçlerini (`power = [180, 220, ...]`) ve çubuk kalınlığını (`0.5`) hangi parametrelerle veririz?",
    options: [
      "plt.barh(y=panels, height=power, width=0.5)",
      "plt.barh(y=panels, width=power, height=0.5)",
      "plt.barh(x=panels, bins=power, size=0.5)",
      "plt.barh(panels, linewidth=power, alpha=0.5)"
    ],
    answer: 1,
    exp: "Slayt 31 & 48: Yatay bar grafiğinde (`plt.barh`) sayısal büyüklükler çubuğun yatay uzunluğunu belirlediği için `width=power`, çubuğun kalınlığı ise `height=0.5` ile verilir!"
  },
  {
    q: "19. [Week 10&11 • Özel] `plt.boxplot(strength, ...)` grafiğinde kutunun içini `facecolor='lightblue'` ile boyayabilmek ve ortalamayı yeşil elmas (`'D'`) olarak gösterebilmek için hangi iki anahtar ayar zorunludur?",
    options: [
      "density=True ve marker='D'",
      "patch_artist=True ve showmeans=True (meanprops içinde marker='D' ile)",
      "fill=True ve average=True",
      "boxfill='lightblue' ve showfliers=False"
    ],
    answer: 1,
    exp: "Slayt 36 & 42: `patch_artist=True` olmadan `facecolor` çalışmaz; `showmeans=True` olmadan da `meanprops` ortalama işaretçisi çizilmez."
  },
  {
    q: "20. [Week 10&11 • Özel] Application Problem 7'de (Tıbbi Cihaz Hataları Histogramı) her histogram sütununun tepesine frekans değerini `plt.bar_label(...)` ile yazdırabilmek için `plt.hist()` nasıl çağrılmıştır?",
    options: [
      "bars = plt.hist(errors)",
      "counts, bins, bars = plt.hist(errors, bins=[0, 1, 2, 3, 4], ...) ve ardından plt.bar_label(bars, fmt='%.0f', padding=3)",
      "fig, ax = plt.hist(errors)",
      "plt.hist_label(errors)"
    ],
    answer: 1,
    exp: "Slayt 52: `plt.hist()` `(counts, bins, bars)` şeklinde 3 değer döndürür; üçüncü değer olan `bars` konteyneri `plt.bar_label(bars, fmt='%.0f', padding=3)` içine verilir."
  },
  {
    q: "21. [Week 10&11 • Özel] `plt.gca().set_axisbelow(True)` komutu grafikte neyi değiştirir?",
    options: [
      "X eksenini grafiğin üstüne taşır",
      "Lejant kutusunu grafiğin altına koyar",
      "Izgara (grid) çizgilerini ve eksen çentiklerini çubuk/kutu gibi grafik elemanlarının arkasına yerleştirir",
      "Y eksenini ters çevirir"
    ],
    answer: 2,
    exp: "Slayt 27: `set_axisbelow(True)` grid çizgilerini çubukların arkasına atar; `False` yapılırsa kılavuz çizgileri çubukların üstünden geçer."
  }
];

window.renderLabAndQuiz = function() {
  // Flashcards
  const fcEl = document.getElementById('flashcardContainer');
  if (fcEl) {
    fcEl.innerHTML = FLASHCARDS_DATA.map((fc, i) => `
      <div class="flashcard" onclick="this.classList.toggle('flipped')">
        <div>
          <span class="term" style="margin-bottom:0.45rem;display:inline-block;">${escapeHtml(fc.term)}</span>
          <p class="fc-front-desc" style="font-size:0.86rem;margin-top:0.35rem;">${escapeHtml(fc.front)}</p>
          <p class="fc-back"><strong>Cevap:</strong> ${escapeHtml(fc.back)}</p>
        </div>
        <small style="color:var(--text-secondary);font-size:0.72rem;margin-top:0.55rem;">🔄 Çevirmek için tıkla (#${i + 1})</small>
      </div>
    `).join('');
  }

  // Quiz
  window.resetCourseQuiz();
  // Initial Simulator renders
  window.loadW7Preset('valid');
  window.testW9Call('valid_full');
  window.updateMplPlayground();
};

let quizScoreVal = 0;
let quizAnswered = new Set();

window.resetCourseQuiz = function() {
  quizScoreVal = 0;
  quizAnswered.clear();
  const badge = document.getElementById('quizScoreBadge');
  if (badge) badge.textContent = `Skor: 0 / ${QUIZ_QUESTIONS.length}`;
  const qEl = document.getElementById('quizContainer');
  if (!qEl) return;

  qEl.innerHTML = QUIZ_QUESTIONS.map((item, qIdx) => `
    <div style="margin-bottom:1.2rem;padding-bottom:1rem;border-bottom:1px solid var(--border);" id="qbox-${qIdx}">
      <p style="font-weight:700;margin-bottom:0.55rem;font-size:0.93rem;">${escapeHtml(item.q)}</p>
      ${item.options.map((opt, oIdx) => `
        <button class="quiz-option" onclick="answerCourseQuiz(${qIdx}, ${oIdx})">${escapeHtml(opt)}</button>
      `).join('')}
      <div id="qexp-${qIdx}" style="display:none;font-size:0.84rem;margin-top:0.45rem;padding:0.55rem 0.8rem;border-radius:8px;background:var(--surface-elevated);"></div>
    </div>
  `).join('');
};

window.answerCourseQuiz = function(qIdx, oIdx) {
  if (quizAnswered.has(qIdx)) return;
  quizAnswered.add(qIdx);
  const item = QUIZ_QUESTIONS[qIdx];
  const box = document.getElementById('qbox-' + qIdx);
  const btns = box.querySelectorAll('.quiz-option');
  btns.forEach((b, i) => {
    if (i === item.answer) b.classList.add('correct');
    else if (i === oIdx) b.classList.add('wrong');
  });
  if (oIdx === item.answer) quizScoreVal++;
  const badge = document.getElementById('quizScoreBadge');
  if (badge) badge.textContent = `Skor: ${quizScoreVal} / ${QUIZ_QUESTIONS.length}`;
  const exp = document.getElementById('qexp-' + qIdx);
  exp.style.display = 'block';
  exp.innerHTML = (oIdx === item.answer ? '✅ <strong>Doğru!</strong> ' : '❌ <strong>Yanlış.</strong> ') + escapeHtml(item.exp);
};
