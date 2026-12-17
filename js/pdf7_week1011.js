/* ==========================================================================
   PDF 7 — WEEK 10 & 11: DATA VISUALIZATION WITH PYTHON (52 SLIDES) — ★ DEEP-DIVE ★
   1D/2D/3D Dimensions, Pyplot (plt) vs Object-Oriented (fig, ax),
   Line Plot (Ex1 plt & ax), Histogram (Ex2), Box Plot (Ex3),
   Vertical & Horizontal Bar Plots (Bar Ex1 & Bar Ex2),
   AND All 7 Application Problems — Every Single One With Live SVG Figure + Interactive Code!
   ========================================================================== */

// Helper to build motor curve points T(t) = 25 + 40*(1 - exp(-0.5*t))
function buildMotorCurve() {
  const pts = [];
  for (let i = 0; i <= 25; i++) {
    const t = i * 0.4;
    pts.push([t, 25 + 40 * (1 - Math.exp(-0.5 * t))]);
  }
  return pts;
}

window.PDF_MODULES.push({
  id: 'week1011',
  tabLabel: 'PDF 7 • Week 10&11 (Matplotlib)',
  shortTitle: 'PDF 7 • Week 10&11: Visualization',
  badge: 'Week 10 & 11 • Data Visualization with Python',
  title: 'Week 10 & 11: Python ile Mühendislik Veri Görselleştirme (NumPy & Matplotlib)',
  slides: '52 Slayt',
  featured: true,
  desc: 'Veri boyutu (1D/2D/3D) kavramı, Pyplot (plt) ve Nesne Yönelimli (fig, ax) arayüzlerin tam dönüşüm tablosu, Line Plot, Histogram, Box Plot, Bar / Horizontal Bar grafiklerinin tüm parametreleri ve PDF’teki 12 örneğin tamamı.',
  topics: [
    {
      id: 'w10-t1',
      navTitle: '1. Veri Boyutları & plt vs ax Tablosu',
      title: '1. Veri Boyutlarını Anlamak (1D/2D/3D) ve Pyplot (plt) vs Object-Oriented (ax) Karşılaştırması',
      slideRef: 'Slayt 1–8',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi — Sınavda İlk Düşülen Tuzak!</strong>
          <strong>"Veri boyutu (Data dimension)" kağıtta çizdiğin eksen sayısı DEĞİLDİR! (Slayt 2 & 23)</strong>
          Örneğin bir Bar Chart veya Histogram'da hem X hem Y ekseni vardır ama ölçtüğün sayısal değişken <strong>tek bir tanedir</strong> (örn. makinelerin enerji tüketimi veya şaft çapları). Bu yüzden Line plot (zamana bağlı tek değişken), Histogram, Box plot ve Bar chart <strong>1 Boyutlu (1D) Veri Görselleştirme</strong> araçlarıdır!
        </div>

        <div class="grid-3">
          <div class="mini-card">
            <h4>📏 1D Data (Tek Değişken)</h4>
            <p>Zaman veya tekrarlar boyunca ölçülen tek bir büyüklük (sıcaklık, çap, mukavemet).<br><strong>Grafikler:</strong> Line plot, Histogram, Box plot, Bar chart.</p>
          </div>
          <div class="mini-card">
            <h4>📐 2D Data (Eşleşmiş İki Değişken / Izgara)</h4>
            <p>Pompa gücü vs debi veya bir plaka (x-y grid) üzerindeki sıcaklık dağılımı.<br><strong>Grafikler:</strong> Scatter plot, Line plot, Heatmap, Contour, Vector-field.</p>
          </div>
          <div class="mini-card">
            <h4>🧊 3D Data (Üç Koordinat / 2 Girdi 1 Çıktı)</h4>
            <p>Robotun x-y-z yörüngesi veya iki girdiye bağlı sistem yanıtı.<br><strong>Grafikler:</strong> 3D scatter, 3D line, 3D surface plot.</p>
          </div>
        </div>

        <h4 style="margin:1rem 0 0.45rem;font-size:0.96rem;">🔄 Pyplot (Implicit <code>plt.</code>) vs Object-Oriented (Explicit <code>fig, ax</code>) Tam Çeviri Tablosu (Slayt 5–7)</h4>
        <p style="font-size:0.89rem;margin-bottom:0.5rem;">
          Kural çok basit: <code>plt.</code> arayüzünde o anki aktif grafiğe gizlice çizilirken, <code>fig, ax = plt.subplots()</code> arayüzünde eksen ayarlarının başına <strong><code>ax.set_...</code></strong> gelir! (İstisna: <code>ax.grid()</code>, <code>ax.legend()</code> ve çizim komutları <code>ax.plot/bar/hist</code> <code>set_</code> almaz; kaydetme ise figüre ait olduğundan <code>fig.savefig()</code> olur!)
        </p>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>İşlem (Operation)</th><th>Pyplot Arayüzü (Implicit)</th><th>Object-Oriented Arayüzü (Explicit)</th></tr>
            </thead>
            <tbody>
              <tr><td>Figür ve çizim alanı oluşturma</td><td><code>plt.figure(figsize=(8, 5))</code></td><td><code>fig, ax = plt.subplots(figsize=(8, 5))</code></td></tr>
              <tr><td>Çizim komutları</td><td><code>plt.plot / scatter / bar / hist</code></td><td><code>ax.plot / scatter / bar / hist</code></td></tr>
              <tr><td>Başlık ve eksen etiketleri</td><td><code>plt.title()</code>, <code>plt.xlabel()</code>, <code>plt.ylabel()</code></td><td><code>ax.set_title()</code>, <code>ax.set_xlabel()</code>, <code>ax.set_ylabel()</code></td></tr>
              <tr><td>Eksen limitleri</td><td><code>plt.xlim(a, b)</code>, <code>plt.ylim(c, d)</code></td><td><code>ax.set_xlim(a, b)</code>, <code>ax.set_ylim(c, d)</code></td></tr>
              <tr><td>Eksen çentikleri (ticks)</td><td><code>plt.xticks(...)</code>, <code>plt.yticks(...)</code></td><td><code>ax.set_xticks(...)</code>, <code>ax.set_yticks(...)</code></td></tr>
              <tr><td>Izgara ve Lejant</td><td><code>plt.grid(True)</code>, <code>plt.legend()</code></td><td><code>ax.grid(True)</code>, <code>ax.legend()</code></td></tr>
              <tr><td>Görsel kaydetme ve gösterme</td><td><code>plt.savefig("name.png", dpi=300)</code>, <code>plt.show()</code></td><td><code>fig.savefig("name.png", dpi=300)</code>, <code>plt.show()</code></td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      id: 'w10-t2',
      navTitle: '2. Line Plot & Ex1 (Motor Isınması)',
      title: '2. 1D Line Plot — Ex 1: Elektrik Motorunun Termal Davranışı (Hem plt Hem ax Çözümü)',
      slideRef: 'Slayt 9–14',
      render: () => `
        <p style="font-size:0.91rem;margin-bottom:0.45rem;">
          <strong>Amaç:</strong> Sıralı bir bağımsız değişkene (zaman, konum vb.) göre ölçümün nasıl değiştiğini çizgiyle birleştirerek gösterir.
          <br><strong>Ex 1 (Slayt 10–14):</strong> Elektrik motorunun sıcaklığı $T(t) = T_0 + \\Delta T(1 - e^{-kt}) = 25 + 40(1 - e^{-0.5t})$ denklemiyle modelleniyor ($t \\in [0, 10]\\text{ s}, \\Delta t = 0.1\\text{ s}$).
        </p>

        <div class="warn-box">
          <strong>⚠️ NumPy <code>np.arange</code> Bitiş Noktası Püf Noktası:</strong>
          <code>np.arange(start, stop, step)</code> fonksiyonu tıpkı <code>range()</code> gibi <strong><code>stop</code> değerini DAHİL ETMEZ!</strong> Soru <em>"0'dan 10'a her iki uç da dahil (including both endpoints)"</em> dediği için bitiş değerine <code>t_max + dt</code> (yani <code>10 + 0.1</code>) yazıyoruz ki <code>10.0</code> saniye de dizide yer alsın!
        </div>

        <div class="plot-showcase">
          <div>
            ${renderCodeChallenge({
              id: 'w10-ex1-plt',
              title: 'Slayt 13 • Ex 1 (Versiyon A: Pyplot plt Arayüzü)',
              prompt: '10 saniyeyi de dahil eden np.arange bitişini, üstel e^(-k*t) fonksiyonunu ve grafik limit/lejant komutlarını tamamla.',
              code: `import numpy as np
import matplotlib.pyplot as plt

T0 = 25
delta_T = 40
k = 0.5
t_min, t_max, dt = 0, 10, 0.1

t = np.arange(t_min, @@t_max + dt||10.0 bitiş noktasının da diziye dahil olması için stop ifadesi@@, dt)
T = T0 + delta_T * (1 - np.@@exp(-k * t)||e üzeri (-k * t) hesaplayan NumPy fonksiyonu@@)

plt.figure(figsize=(8, 5))
plt.plot(t, T, color="red", linestyle="-", linewidth=2, label="Motor Temperature")

plt.xlabel("Time (s)")
plt.ylabel("Temperature (°C)")
plt.title("Motor Temperature vs. Time")
plt.@@xlim(0, 10)||X ekseni sınırlarını [0, 10] yapan pyplot komutu@@
plt.ylim(20, 70)
plt.grid(True)
plt.@@legend()||label='Motor Temperature' etiketini kutuda gösteren komut@@
plt.show()`,
              explanation: '<code>label="Motor Temperature"</code> yazsan bile en sonda <code>plt.legend()</code> çağırmazsan lejant kutusu grafikte görünmez!'
            })}
          </div>
          <div>
            ${renderMplSvg({
              title: 'Motor Temperature vs. Time',
              xLabel: 'Time (s)', yLabel: 'Temperature (°C)',
              xMin: 0, xMax: 10, yMin: 20, yMax: 70,
              xTicks: [0, 2, 4, 6, 8, 10], yTicks: [20, 30, 40, 50, 60, 70],
              grid: 'both',
              lines: [{ pts: buildMotorCurve(), color: '#ef4444', lw: 2.3 }],
              legend: [{ type: 'line', color: '#ef4444', label: 'Motor Temperature' }],
              caption: 'Slayt 13–14 Çıktısı: T(0)=25°C’den 65°C yatay asimptotuna yaklaşan üstel eğri'
            })}
          </div>
        </div>

        ${renderCodeChallenge({
          id: 'w10-ex1-ax',
          title: 'Slayt 14 • Ex 1 (Versiyon B: Object-Oriented fig, ax Arayüzü)',
          prompt: 'Aynı grafiği bu kez Nesne Yönelimli (fig, ax) arayüz komutlarıyla tamamla (set_ öneklerine dikkat et!).',
          code: `fig, ax = plt.@@subplots(figsize=(8, 5))||8x5 inçlik figür ve eksen (fig, ax) çifti üreten fonksiyon@@

ax.plot(t, T, color="red", linestyle="-", linewidth=2, label="Motor Temperature")

ax.@@set_xlabel("Time (s)")||OO arayüzde X ekseni etiketini ayarlayan metot@@
ax.set_ylabel("Temperature (°C)")
ax.@@set_title("Motor Temperature vs. Time")||OO arayüzde grafik başlığını ayarlayan metot@@
ax.@@set_xlim(0, 10)||OO arayüzde X ekseni limitlerini ayarlayan metot@@
ax.set_ylim(20, 70)
ax.grid(True)
ax.legend()
plt.show()`,
          explanation: 'Sınavda hoca <code>plt</code> kodunu verip <code>fig, ax</code> karşılığını (veya tam tersini) sorabilir: <code>xlabel → set_xlabel</code>, <code>title → set_title</code>, <code>xlim → set_xlim</code> olur ama <code>ax.grid(True)</code> ve <code>ax.legend()</code> değişmez!'
        })}
      `
    },
    {
      id: 'w10-t3',
      navTitle: '3. Histogram & Ex2 (Şaft Çapları)',
      title: '3. 1D Histogram — Ex 2: Mekanik Şaft Çaplarının Frekans Dağılımı',
      slideRef: 'Slayt 15–18',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi</strong>
          <strong>Histogram vs Bar Chart farkı:</strong> Bar chart ayrı <em>kategorileri</em> (Makine 1, Makine 2) karşılaştırır ve çubukların arasında boşluk vardır. <strong>Histogram</strong> ise tek bir sürekli sayısal veriyi eşit aralıklara (<strong>bins</strong> = kutular/sepetler) böler ve <em>"hangi aralıkta kaç adet ölçüm düştüğünü (frekansı)"</em> bitişik sütunlarla gösterir!
          <br>Aralık genişliği formülü: <strong>$h = (b - a) / B$</strong> ($a$: alt sınır, $b$: üst sınır, $B$: kutu/bin sayısı).
        </div>

        <div class="plot-showcase">
          <div>
            ${renderCodeChallenge({
              id: 'w10-ex2',
              title: 'Slayt 16–18 • Ex 2: 25 Mekanik Şaft Çapı Histogramı',
              prompt: 'Kutu genişliği (h) formülünü, histogram çizim fonksiyonunu, sayı sayımı için density ayarını ve yalnızca yatay (y ekseni) kılavuz çizgilerini tamamla.',
              code: `import matplotlib.pyplot as plt
diameters = [49.1, 49.3, 49.4, 49.5, 49.6,
             49.6, 49.7, 49.8, 49.8, 49.9,
             49.9, 50.0, 50.0, 50.0, 50.1,
             50.1, 50.2, 50.2, 50.3, 50.4,
             50.4, 50.5, 50.6, 50.7, 50.9]
a, b, B = 49, 51, 5
h = @@(b - a) / B||Bin genişliği formülü: (üst sınır - alt sınır) / bin sayısı@@
bin_edges = [49.0, 49.4, 49.8, 50.2, 50.6, 51.0]

plt.figure(figsize=(8, 5))
plt.@@hist||Histogram oluşturan pyplot fonksiyonu@@(
    diameters,
    bins=bin_edges,
    color="skyblue",
    edgecolor="black",
    linewidth=1.5,
    alpha=0.8,
    @@density=False||Olasılık yoğunluğu yerine ham frekans (adet) gösterilmesini sağlayan parametre@@,
    label="Diameter Measurements")

plt.xlabel("Shaft Diameter (mm)")
plt.ylabel("Frequency")
plt.title("Distribution of Shaft Diameters")
plt.xticks(bin_edges)
plt.xlim(a, b)
plt.grid(@@axis="y"||Yalnızca yatay (Y eksenine dik) ızgara çizgileri çizen parametre@@, alpha=0.3)
plt.legend()
plt.show()`,
              output: `Number of measurements: 25
Bin width: 0.4 mm`,
              explanation: '<code>bin_edges</code> olarak sınır listesi verildiğinde 5 aralık oluşur: [49.0–49.4): 2 adet, [49.4–49.8): 5 adet, [49.8–50.2): 9 adet, [50.2–50.6): 6 adet, [50.6–51.0]: 3 adet (toplam 25 şaft).'
            })}
          </div>
          <div>
            ${renderMplSvg({
              title: 'Distribution of Shaft Diameters',
              xLabel: 'Shaft Diameter (mm)', yLabel: 'Frequency',
              xMin: 49.0, xMax: 51.0, yMin: 0, yMax: 9.8,
              xTicks: ['49.0', '49.4', '49.8', '50.2', '50.6', '51.0'].map(s => ({ v: parseFloat(s), l: s })),
              yTicks: [0, 2, 4, 6, 8],
              grid: 'y', gridAlpha: 0.3,
              bars: [
                { x0: 49.0, x1: 49.4, h: 2, fill: '#87ceeb', alpha: 0.8 },
                { x0: 49.4, x1: 49.8, h: 5, fill: '#87ceeb', alpha: 0.8 },
                { x0: 49.8, x1: 50.2, h: 9, fill: '#87ceeb', alpha: 0.8 },
                { x0: 50.2, x1: 50.6, h: 6, fill: '#87ceeb', alpha: 0.8 },
                { x0: 50.6, x1: 51.0, h: 3, fill: '#87ceeb', alpha: 0.8 }
              ],
              legend: [{ type: 'box', color: '#87ceeb', label: 'Diameter Measurements' }],
              caption: 'Slayt 18 Çıktısı: Nominal 50.0 mm etrafında yoğunlaşan 5 kutulu (h=0.4 mm) histogram'
            })}
          </div>
        </div>
      `
    },
    {
      id: 'w10-t4',
      navTitle: '4. Box Plot & Ex3 (Malzeme Mukavemeti)',
      title: '4. 1D Box Plot — Ex 3: İki Malzeme Partisinin (Batch A & B) Çekme Mukavemeti Karşılaştırması',
      slideRef: 'Slayt 19–21, 36',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi — Kutu Grafiği Nasıl Okunur?</strong>
          Box plot bir veri grubunun 5'li röntgenini çeker:
          Kutunun <strong>alt kenarı %25'lik çeyrek (Q1)</strong>, içindeki <strong>çizgi Medyan (ortanca, Q2)</strong>, <strong>üst kenarı %75'lik çeyrek (Q3)</strong>, alttaki ve üstteki bıyıklar (whiskers) normal sınır uçlarını, bıyıkların dışına taşan tekil noktalar ise <strong>aykırı değerleri (outliers / fliers)</strong> gösterir. <code>showmeans=True</code> açılırsa ortalamayı da kutunun içinde işaretler!
          <br><em>Önemli Not:</em> Box plot'ta X ekseni grupları <code>1, 2, ...</code> diye numaralandırır; isim yazmak için <code>plt.xticks([1, 2], ["Batch A", "Batch B"])</code> kullanılır!
        </div>

        <div class="plot-showcase">
          <div>
            ${renderCodeChallenge({
              id: 'w10-ex3',
              title: 'Slayt 20–21 • Ex 3: Batch A vs Batch B Çekme Mukavemeti Box Plot',
              prompt: 'İki partiyi yan yana kutu grafiği çizen komutu, ortalama işaretini açan parametreyi ve 1, 2 konumlarına grup adlarını yazan komutu tamamla.',
              code: `import matplotlib.pyplot as plt

batch_A = [410, 420, 430, 440, 450]
batch_B = [430, 450, 460, 470, 480]

plt.figure(figsize=(8, 5))
plt.@@boxplot||Kutu grafiği çizen pyplot fonksiyonu@@(
    [batch_A, batch_B],
    @@showmeans=True||Kutuların üzerinde aritmetik ortalama işaretini de gösteren parametre@@)

plt.@@xticks([1, 2], ["Batch A", "Batch B"])||1 ve 2 numaralı X konumlarına grup etiketlerini yerleştiren çağrı@@

plt.xlabel("Material Batches")
plt.ylabel("Tensile Strength (MPa)")
plt.title("Tensile Strength Comparison")
plt.grid(True)
plt.show()`,
              explanation: 'Batch A\'nın medyanı ve ortalaması 430 MPa; Batch B\'nin medyanı 460 MPa, ortalaması ise 458 MPa (yeşil üçgen) olarak görselleşir.'
            })}
          </div>
          <div>
            ${renderMplSvg({
              title: 'Tensile Strength Comparison',
              xLabel: 'Material Batches', yLabel: 'Tensile Strength (MPa)',
              xMin: 0.4, xMax: 2.6, yMin: 405, yMax: 485,
              xTicks: [{ v: 1, l: 'Batch A' }, { v: 2, l: 'Batch B' }],
              yTicks: [410, 420, 430, 440, 450, 460, 470, 480],
              grid: 'both',
              boxes: [
                { x: 1, wMin: 410, q1: 420, med: 430, q3: 440, wMax: 450, mean: 430 },
                { x: 2, wMin: 430, q1: 450, med: 460, q3: 470, wMax: 480, mean: 458 }
              ],
              caption: 'Slayt 21 Çıktısı: Turuncu çizgi medyanı, yeşil üçgen ortalamayı gösterir'
            })}
          </div>
        </div>
      `
    },
    {
      id: 'w10-t5',
      navTitle: '5. Bar & Barh (Ex1 Makine & Ex2 Beton)',
      title: '5. Dikey (plt.bar) ve Yatay (plt.barh) Çubuk Grafikler + set_axisbelow() Mantığı',
      slideRef: 'Slayt 22–33, 37',
      render: () => `
        <div class="warn-box">
          <strong>🚨 Sınavda En Çok Şaşırtan Fark: <code>plt.bar()</code> vs <code>plt.barh()</code> Parametre Değişimi (Slayt 28 & 31)!</strong>
          <br>• Dikey <strong><code>plt.bar(x, height, width=0.8)</code></strong> → Sayısal değerler çubuğun boyunu belirlediği için <strong><code>height</code></strong> parametresine verilir; <code>width</code> ise çubuğun kalınlığıdır!
          <br>• Yatay <strong><code>plt.barh(y, width, height=0.8)</code></strong> → Çubuk yan yattığı için sayısal değerler bu kez <strong><code>width</code></strong> parametresine verilir; <code>height</code> ise yatay çubuğun kalınlığı olur!
          <br>• <strong><code>plt.bar_label(bars, padding=3)</code>:</strong> Çubukların tepesine/ucuna sayısal değerlerini otomatik yazar.
          <br>• <strong><code>plt.gca().set_axisbelow(True)</code> (Slayt 27):</strong> Izgara (grid) çizgilerini çubukların <strong>arkasına</strong> atar (<code>False</code> yaparsan kesikli çizgiler çubukların üstünden geçer!).
        </div>

        <div class="plot-showcase">
          <div>
            ${renderCodeChallenge({
              id: 'w10-bar-ex1',
              title: 'Slayt 29–30 • Bar Ex 1: 5 Makinenin Günlük Enerji Tüketimi (Dikey plt.bar)',
              prompt: 'Dikey çubuk grafiği fonksiyonunu, çubuk kalınlığı parametresini ve her çubuğun üstüne değerini yazan fonksiyonu tamamla.',
              code: `import matplotlib.pyplot as plt

machines = ["M1", "M2", "M3", "M4", "M5"]
energy = [45, 70, 55, 90, 65]

plt.figure(figsize=(8, 5))
bars = plt.@@bar||Dikey çubuk grafiği oluşturan fonksiyon@@(
    x=machines,
    height=energy,
    @@width=0.6||Dikey çubukların kalınlığını 0.6 yapan parametre@@,
    color="skyblue",
    edgecolor="black",
    alpha=0.7,
    linewidth=1.5,
    label="Energy Consumption")

plt.title("Daily Energy Consumption of Machines")
plt.xlabel("Machines")
plt.ylabel("Energy Consumption (kWh)")

plt.@@bar_label(bars, padding=3)|bar_label(bars,padding=3)|Çubukların üzerine sayısal değerlerini 3 birim boşlukla yazan çağrı@@
plt.ylim(0, 110)
plt.grid(axis="y", linestyle="--", alpha=0.4)
plt.legend()
plt.tight_layout()
plt.show()`,
              explanation: '<code>bars = plt.bar(...)</code> çıktısını bir değişkende tutmamızın sebebi, hemen altında <code>plt.bar_label(bars, padding=3)</code> fonksiyonuna bu çubuk nesnelerini verebilmektir!'
            })}
          </div>
          <div>
            ${renderMplSvg({
              title: 'Daily Energy Consumption of Machines',
              xLabel: 'Machines', yLabel: 'Energy Consumption (kWh)',
              xMin: 0.3, xMax: 5.7, yMin: 0, yMax: 110,
              xTicks: [{v:1,l:'M1'},{v:2,l:'M2'},{v:3,l:'M3'},{v:4,l:'M4'},{v:5,l:'M5'}],
              yTicks: [0, 20, 40, 60, 80, 100],
              grid: 'y', gridDash: true, gridAlpha: 0.4,
              bars: [
                { x0: 0.7, x1: 1.3, h: 45, fill: '#87ceeb', alpha: 0.7, label: '45' },
                { x0: 1.7, x1: 2.3, h: 70, fill: '#87ceeb', alpha: 0.7, label: '70' },
                { x0: 2.7, x1: 3.3, h: 55, fill: '#87ceeb', alpha: 0.7, label: '55' },
                { x0: 3.7, x1: 4.3, h: 90, fill: '#87ceeb', alpha: 0.7, label: '90' },
                { x0: 4.7, x1: 5.3, h: 65, fill: '#87ceeb', alpha: 0.7, label: '65' }
              ],
              legend: [{ type: 'box', color: '#87ceeb', label: 'Energy Consumption' }],
              caption: 'Slayt 30 Çıktısı: bar_label ile her çubuğun üstünde kWh değeri'
            })}
          </div>
        </div>

        <div class="plot-showcase" style="margin-top:1.2rem;">
          <div>
            ${renderCodeChallenge({
              id: 'w10-bar-ex2',
              title: 'Slayt 32–33 • Bar Ex 2: Koşullu Renkli Beton Basınç Dayanımı (Yatay plt.barh + axvline)',
              prompt: '30 MPa şartına göre yeşil/kırmızı renk listesini, yatay çubuk fonksiyonunu, dikey referans çizgisini ve ızgarayı arkaya atan komutu tamamla.',
              code: `import matplotlib.pyplot as plt

samples = ["C1", "C2", "C3", "C4", "C5"]
strength = [28, 35, 24, 42, 31]
minimum_strength = 30
colors = []

for value in strength:
    if @@value >= minimum_strength||Minimum 30 MPa dayanım şartını sağlama koşulu@@:
        colors.append("seagreen")
    else:
        colors.append("indianred")

plt.figure(figsize=(8, 5))
bars = plt.@@barh||Yatay çubuk grafiği oluşturan fonksiyon@@(
    samples, strength, height=0.6, color=colors, edgecolor="black")

plt.title("Compressive Strength of Concrete Samples")
plt.xlabel("Compressive Strength (MPa)")
plt.ylabel("Concrete Samples")
plt.bar_label(bars, padding=3)
plt.@@axvline||X eksenindeki sabit bir değerden dikey referans çizgisi çeken fonksiyon@@(
    x=minimum_strength, color="black", linestyle="--", label="Minimum Required Strength")
plt.xlim(0, 50)
plt.grid(axis="x", linestyle="--", alpha=0.5)
plt.gca().@@set_axisbelow(True)||Izgara çizgilerini çubukların arkasına yerleştiren metot@@
plt.legend()
plt.tight_layout()
plt.show()`,
              explanation: 'Koşullu renklendirmede <code>colors</code> listesi her örnek için bir renk tutar (<code>["indianred", "seagreen", "indianred", "seagreen", "seagreen"]</code>) ve <code>color=colors</code> ile doğrudan <code>plt.barh</code>\'a verilir!'
            })}
          </div>
          <div>
            ${renderMplSvg({
              title: 'Compressive Strength of Concrete Samples',
              xLabel: 'Compressive Strength (MPa)', yLabel: 'Concrete Samples',
              xMin: 0, xMax: 50, yMin: 0.3, yMax: 5.7,
              xTicks: [0, 10, 20, 30, 40, 50],
              yTicks: [{v:1,l:'C1'},{v:2,l:'C2'},{v:3,l:'C3'},{v:4,l:'C4'},{v:5,l:'C5'}],
              grid: 'x', gridDash: true, gridAlpha: 0.5,
              hbars: [
                { y: 1, w: 28, fill: '#cd5c5c', label: '28' },
                { y: 2, w: 35, fill: '#2e8b57', label: '35' },
                { y: 3, w: 24, fill: '#cd5c5c', label: '24' },
                { y: 4, w: 42, fill: '#2e8b57', label: '42' },
                { y: 5, w: 31, fill: '#2e8b57', label: '31' }
              ],
              vlines: [{ x: 30, color: '#111827', lw: 1.8 }],
              legend: [{ type: 'line', color: '#111827', dashed: true, label: 'Minimum Required Strength' }],
              caption: 'Slayt 33 Çıktısı: >=30 MPa olanlar yeşil, altındakiler kırmızı + x=30 dikey kesikli sınır'
            })}
          </div>
        </div>
      `
    },
    {
      id: 'w10-apps-123',
      navTitle: '6. Applications: Problem 1, 2 & 3',
      title: '6. APPLICATIONS (Slayt 38–44) — Problem 1 (Motor Line), Problem 2 (Detaylı Box Plot) & Problem 3 (Üretim Bar)',
      slideRef: 'Slayt 38–44',
      render: () => `
        <p style="font-size:0.91rem;margin-bottom:0.7rem;">
          PDF'in ikinci yarısındaki <strong>7 uygulama probleminin tamamı</strong> sınavda çıkabilecek en zengin Matplotlib parametrelerini öğretir. İlk üçünü aşağıda grafik çıktılarıyla birlikte kodla:
        </p>

        <!-- APP PROBLEM 1 -->
        <div class="plot-showcase">
          <div>
            ${renderCodeChallenge({
              id: 'w10-app1',
              title: 'Slayt 39–40 • Application Problem 1: İçten Yanmalı Motor Sıcaklığı (Line Plot)',
              prompt: 'Kırmızı kesikli çizgi stilini ("--"), dairesel işaretçiyi ("o") ve işaretçi boyutu (7) parametrelerini tamamla.',
              code: `import matplotlib.pyplot as plt

time = [0, 5, 10, 15, 20, 25, 30]
temperature = [25, 42, 58, 73, 85, 90, 92]

plt.figure(figsize=(8, 5))
plt.plot(time, temperature,
         color="red",
         @@linestyle="--"||Kesikli çizgi (dashed line) oluşturan parametre@@,
         linewidth=2,
         @@marker="o"||Her ölçüm noktasına daire (circular marker) koyan parametre@@,
         @@markersize=7||İşaretçi boyutunu 7 yapan parametre@@,
         label="Engine Temperature")

plt.title("Engine Temperature Variation")
plt.xlabel("Time (min)")
plt.ylabel("Temperature (°C)")
plt.grid(True)
plt.legend()
plt.tight_layout()
plt.show()`,
              explanation: '<code>linestyle="-"</code> düz çizgi, <code>"--"</code> kesikli çizgi, <code>":"</code> noktalı çizgidir. <code>marker="o"</code> daire, <code>"s"</code> kare (square), <code>"D"</code> elmas/baklava (diamond) işaretçi koyar.'
            })}
          </div>
          <div>
            ${renderMplSvg({
              title: 'Engine Temperature Variation',
              xLabel: 'Time (min)', yLabel: 'Temperature (°C)',
              xMin: -1, xMax: 31, yMin: 20, yMax: 96,
              xTicks: [0, 5, 10, 15, 20, 25, 30], yTicks: [30, 40, 50, 60, 70, 80, 90],
              grid: 'both',
              lines: [{ pts: [[0,25],[5,42],[10,58],[15,73],[20,85],[25,90],[30,92]], color: '#ef4444', dashed: true, lw: 2, marker: 'o', ms: 4 }],
              legend: [{ type: 'line', color: '#ef4444', dashed: true, label: 'Engine Temperature' }],
              legendLeft: true,
              caption: 'Slayt 40 Çıktısı: Kırmızı kesikli çizgi + dairesel marker="o"'
            })}
          </div>
        </div>

        <!-- APP PROBLEM 2 -->
        <div class="eli5-box" style="margin-top:1.1rem;">
          <strong class="eli5-badge">Problem 2 Özel Notu — Kutu İçi Boyama (patch_artist=True)</strong>
          Matplotlib'de <code>plt.boxplot()</code> kutusunun içini renkle doldurabilmek (<code>facecolor="lightblue"</code>) için mutlaka <strong><code>patch_artist=True</code></strong> açılmalıdır! Ardından kutu özellikleri <code>boxprops</code>, medyan çizgisi <code>medianprops</code>, aykırı değerler (48 MPa!) <code>flierprops</code> ve ortalama işareti (yeşil elmas <code>marker="D"</code>) <code>meanprops</code> sözlükleriyle özelleştirilir.
        </div>

        <div class="plot-showcase">
          <div>
            ${renderCodeChallenge({
              id: 'w10-app2',
              title: 'Slayt 41–42 • Application Problem 2: 15 Beton Numunesi Özelleştirilmiş Box Plot',
              prompt: 'Kutu içini boyamayı aktif eden parametreyi, aykırı değer (outlier) özellik sözlüğünü ve yeşil elmas (diamond) ortalama işaretçisini tamamla.',
              code: `import matplotlib.pyplot as plt

strength = [28, 30, 32, 35, 29, 31, 33, 34,
            36, 30, 32, 31, 29, 35, 48]

plt.figure(figsize=(6, 5))
plt.boxplot(strength, widths=0.4,
    @@patch_artist=True||Kutunun facecolor ile boyanabilmesini sağlayan zorunlu parametre@@, showmeans=True,
    boxprops=dict(facecolor="lightblue", edgecolor="black"),
    medianprops=dict(color="red", linewidth=2),
    @@flierprops||Aykırı değerlerin (outliers) görünümünü belirleyen parametre adı@@=dict(marker="o", markerfacecolor="red", markeredgecolor="red"),
    meanprops=dict(@@marker="D"||Elmas/baklava (diamond) şekilli işaretçi kodu@@, markerfacecolor="green", markeredgecolor="green"))

plt.title("Concrete Compressive Strength")
plt.xlabel("Concrete Specimens")
plt.ylabel("Compressive Strength (MPa)")
plt.xticks([1], ["Concrete"])
plt.grid(axis="y", linestyle="--")
plt.gca().set_axisbelow(True)
plt.tight_layout()
plt.show()`,
              explanation: 'Verideki <code>48 MPa</code> diğer değerlerden (28–36 MPa) çok uzak olduğu için <code>flierprops</code> ile kırmızı daire olarak otomatik aykırı değer (outlier) çizilir!'
            })}
          </div>
          <div>
            ${renderMplSvg({
              title: 'Concrete Compressive Strength',
              xLabel: 'Concrete Specimens', yLabel: 'Compressive Strength (MPa)',
              xMin: 0.4, xMax: 1.6, yMin: 27, yMax: 49.5,
              xTicks: [{ v: 1, l: 'Concrete' }],
              yTicks: [27.5, 30.0, 32.5, 35.0, 37.5, 40.0, 42.5, 45.0, 47.5],
              grid: 'y', gridDash: true,
              boxes: [{
                x: 1, pxWidth: 110, wMin: 28, q1: 30, med: 32, q3: 34.5, wMax: 36,
                fill: '#add8e6', medColor: 'red', mean: 32.87, meanShape: 'diamond',
                outliers: [48], outlierColor: 'red'
              }],
              caption: 'Slayt 42 Çıktısı: Açık mavi kutu, kırmızı medyan, yeşil elmas ortalama ve 48 MPa outlier'
            })}
          </div>
        </div>

        <!-- APP PROBLEM 3 -->
        <div class="plot-showcase" style="margin-top:1.1rem;">
          <div>
            ${renderCodeChallenge({
              id: 'w10-app3',
              title: 'Slayt 43–44 • Application Problem 3: Üretim Hatlarındaki Kusurlu Ürün Sayısı (Vertical Bar)',
              prompt: 'Turuncu renkli dikey bar grafiğini, çubuk üstü etiketlemeyi ve kılavuz çizgilerini arkaya atmayı tamamla.',
              code: `import matplotlib.pyplot as plt

lines = ["L1", "L2", "L3", "L4", "L5"]
defects = [12, 8, 18, 5, 14]

plt.figure(figsize=(8, 5))
bars = plt.@@bar(x=lines, height=defects,|bar(lines, defects,|lines ve defects ile dikey bar başlatma@@
    width=0.6, color="orange",
    edgecolor="black", alpha=0.8,
    linewidth=1.5, label="Defective Products")

plt.title("Defective Products by Production Line")
plt.xlabel("Production Lines")
plt.ylabel("Number of Defective Products")

plt.@@bar_label(bars, padding=3)||Çubukların üstüne kusur sayılarını yazan çağrı@@
plt.ylim(0, 22)
plt.grid(axis="y", linestyle="--", alpha=0.5)
plt.gca().@@set_axisbelow(True)||Grid çizgilerini barların arkasına koyan metot@@
plt.legend()
plt.tight_layout()
plt.show()`,
              explanation: '<code>plt.ylim(0, 22)</code> verilmesinin sebebi, en yüksek çubuk olan <code>18</code>\'in üstündeki etiketin ve lejant kutusunun çerçeveye çarpmamasıdır.'
            })}
          </div>
          <div>
            ${renderMplSvg({
              title: 'Defective Products by Production Line',
              xLabel: 'Production Lines', yLabel: 'Number of Defective Products',
              xMin: 0.3, xMax: 5.7, yMin: 0, yMax: 22,
              xTicks: [{v:1,l:'L1'},{v:2,l:'L2'},{v:3,l:'L3'},{v:4,l:'L4'},{v:5,l:'L5'}],
              yTicks: [0, 5, 10, 15, 20],
              grid: 'y', gridDash: true, gridAlpha: 0.5,
              bars: [
                { x0: 0.7, x1: 1.3, h: 12, fill: 'orange', alpha: 0.8, label: '12' },
                { x0: 1.7, x1: 2.3, h: 8, fill: 'orange', alpha: 0.8, label: '8' },
                { x0: 2.7, x1: 3.3, h: 18, fill: 'orange', alpha: 0.8, label: '18' },
                { x0: 3.7, x1: 4.3, h: 5, fill: 'orange', alpha: 0.8, label: '5' },
                { x0: 4.7, x1: 5.3, h: 14, fill: 'orange', alpha: 0.8, label: '14' }
              ],
              legend: [{ type: 'box', color: 'orange', label: 'Defective Products' }],
              caption: 'Slayt 44 Çıktısı: L3 hattında maksimum (18), L4 hattında minimum (5) kusur'
            })}
          </div>
        </div>
      `
    },
    {
      id: 'w10-apps-4567',
      navTitle: '7. Applications: Problem 4, 5, 6 & 7',
      title: '7. APPLICATIONS (Slayt 45–52) — Problem 4 (Sunucu Hist), Problem 5 (Solar Barh), Problem 6 (Kimyasal Line) & Problem 7 (Tıbbi Cihaz Hist)',
      slideRef: 'Slayt 45–52',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Referans Çizgisi Kuralı: axvline vs axhline</strong>
          İsimlerinin sonundaki harfe bak:
          <br>• <strong><code>plt.axvline(x=...)</code></strong> → <strong>v = Vertical (Dikey)</strong> çizgi! X eksenindeki bir eşik veya ortalamadan yukarıdan aşağıya dikey iner (Problem 4 ortalama süre, Problem 5 200 W güneş paneli sınırı, Problem 7 %2 hata sınırı).
          <br>• <strong><code>plt.axhline(y=...)</code></strong> → <strong>h = Horizontal (Yatay)</strong> çizgi! Y eksenindeki bir referans değerinden soldan sağa yatay uzanır (Problem 6'daki <code>0.5 mol/L</code> referans konsantrasyonu).
        </div>

        <!-- APP PROBLEM 4 -->
        <div class="plot-showcase">
          <div>
            ${renderCodeChallenge({
              id: 'w10-app4',
              title: 'Slayt 45–46 • Application Problem 4: Web Sunucusu Yanıt Süreleri Histogramı + Ortalama Çizgisi',
              prompt: 'Ortalama yanıt süresini, 5 eşit aralıklı mor histogramı ve ortalama değerden geçen kırmızı dikey kesikli çizgiyi tamamla.',
              code: `import matplotlib.pyplot as plt
response_times = [110, 125, 130, 145, 150, 155, 160, 165, 170, 175,
                  180, 185, 190, 195, 200, 210, 220, 230, 250, 280]

average = @@sum(response_times) / len(response_times)||20 yanıt süresinin aritmetik ortalaması@@

plt.figure(figsize=(8, 5))
plt.hist(response_times, @@bins=5||Veriyi 5 eşit genişlikte aralığa bölen parametre@@, color="purple",
         edgecolor="black", alpha=0.7, linewidth=1.2, label="Response Times")

plt.@@axvline(x=average,|axvline(average,|Ortalama yanıt süresinde dikey çizgi başlatan çağrı@@ color="red", linestyle="--",
            linewidth=2, label="Average Response Time")

plt.title("Distribution of Server Response Times")
plt.xlabel("Response Time (ms)")
plt.ylabel("Frequency")
plt.grid(axis="y", linestyle="--", alpha=0.5)
plt.gca().set_axisbelow(True)
plt.legend()
plt.tight_layout()
plt.show()`,
              explanation: 'Ortalama <code>181.25 ms</code> çıkar ve <code>plt.axvline(x=average, ...)</code> ile histogramın tam ortasında kırmızı kesikli dikey çizgi olarak gösterilir.'
            })}
          </div>
          <div>
            ${renderMplSvg({
              title: 'Distribution of Server Response Times',
              xLabel: 'Response Time (ms)', yLabel: 'Frequency',
              xMin: 102, xMax: 288, yMin: 0, yMax: 7.6,
              xTicks: [125, 150, 175, 200, 225, 250, 275], yTicks: [0, 1, 2, 3, 4, 5, 6, 7],
              grid: 'y', gridDash: true, gridAlpha: 0.5,
              bars: [
                { x0: 110, x1: 144, h: 3, fill: '#9333ea', alpha: 0.7 },
                { x0: 144, x1: 178, h: 7, fill: '#9333ea', alpha: 0.7 },
                { x0: 178, x1: 212, h: 6, fill: '#9333ea', alpha: 0.7 },
                { x0: 212, x1: 246, h: 2, fill: '#9333ea', alpha: 0.7 },
                { x0: 246, x1: 280, h: 2, fill: '#9333ea', alpha: 0.7 }
              ],
              vlines: [{ x: 181.25, color: 'red', lw: 2 }],
              legend: [
                { type: 'box', color: '#9333ea', label: 'Response Times' },
                { type: 'line', color: 'red', dashed: true, label: 'Average Response Time' }
              ],
              caption: 'Slayt 46 Çıktısı: 5 kutulu mor histogram + 181.25 ms kırmızı dikey ortalama çizgisi'
            })}
          </div>
        </div>

        <!-- APP PROBLEM 5 -->
        <div class="plot-showcase" style="margin-top:1.1rem;">
          <div>
            ${renderCodeChallenge({
              id: 'w10-app5',
              title: 'Slayt 47–48 • Application Problem 5: Güneş Panelleri Çıkış Gücü (Horizontal Bar Chart)',
              prompt: 'Yatay bar grafiğinde güç değerlerini veren width ve kalınlığı veren height=0.5 parametreleri ile 200 W dikey sınır çizgisini tamamla.',
              code: `import matplotlib.pyplot as plt

panels = ["P1", "P2", "P3", "P4", "P5"]
power = [180, 220, 195, 250, 210]

plt.figure(figsize=(8, 5))
bars = plt.barh(
    y=panels,
    @@width=power||Yatay çubukların uzunluğunu belirleyen sayısal güç listesi parametresi@@,
    @@height=0.5||Yatay çubukların kalınlığını 0.5 yapan parametre@@,
    color="green", edgecolor="darkgreen",
    alpha=0.75, linewidth=2, label="Output Power")

plt.@@axvline(x=200,|axvline(200,|Minimum gerekli 200 W gücünde dikey çizgi@@ color="red", linestyle="--",
            linewidth=2, label="Minimum Required Power")

plt.title("Output Power of Solar Panels")
plt.xlabel("Output Power (W)")
plt.ylabel("Solar Panels")
plt.bar_label(bars, padding=3)
plt.xlim(0, 300)
plt.grid(axis="x", linestyle="--", alpha=0.5)
plt.gca().set_axisbelow(True)
plt.legend()
plt.tight_layout()
plt.show()`,
              explanation: '<code>plt.barh</code> içinde sayısal değerlerin <code>width=power</code>, çubuk kalınlığının ise <code>height=0.5</code> olduğuna tekrar dikkat et!'
            })}
          </div>
          <div>
            ${renderMplSvg({
              title: 'Output Power of Solar Panels',
              xLabel: 'Output Power (W)', yLabel: 'Solar Panels',
              xMin: 0, xMax: 300, yMin: 0.3, yMax: 5.7,
              xTicks: [0, 50, 100, 150, 200, 250, 300],
              yTicks: [{v:1,l:'P1'},{v:2,l:'P2'},{v:3,l:'P3'},{v:4,l:'P4'},{v:5,l:'P5'}],
              grid: 'x', gridDash: true, gridAlpha: 0.5,
              hbars: [
                { y: 1, w: 180, fill: '#228b22', edge: '#006400', lw: 1.8, label: '180' },
                { y: 2, w: 220, fill: '#228b22', edge: '#006400', lw: 1.8, label: '220' },
                { y: 3, w: 195, fill: '#228b22', edge: '#006400', lw: 1.8, label: '195' },
                { y: 4, w: 250, fill: '#228b22', edge: '#006400', lw: 1.8, label: '250' },
                { y: 5, w: 210, fill: '#228b22', edge: '#006400', lw: 1.8, label: '210' }
              ],
              vlines: [{ x: 200, color: 'red', lw: 2 }],
              legend: [
                { type: 'line', color: 'red', dashed: true, label: 'Minimum Required Power' },
                { type: 'box', color: '#228b22', label: 'Output Power' }
              ],
              caption: 'Slayt 48 Çıktısı: P2, P4 ve P5 panelleri 200 W kırmızı sınır çizgisini geçer'
            })}
          </div>
        </div>

        <!-- APP PROBLEM 6 -->
        <div class="plot-showcase" style="margin-top:1.1rem;">
          <div>
            ${renderCodeChallenge({
              id: 'w10-app6',
              title: 'Slayt 49–50 • Application Problem 6: Kimyasal Reaksiyon Konsantrasyon Değişimi (Line + axhline)',
              prompt: 'Kare işaretçiyi ("s"), sarı iç dolgu rengini (markerfacecolor) ve y=0.5 mol/L yatay referans çizgisini tamamla.',
              code: `import matplotlib.pyplot as plt

time = [0, 10, 20, 30, 40, 50, 60]
concentration = [1.00, 0.82, 0.67, 0.55, 0.45, 0.37, 0.30]

plt.figure(figsize=(8, 5))
plt.plot(time, concentration, color="blue",
         linestyle="-", linewidth=2.5, @@marker="s"||Kare (square) şekilli işaretçi kodu@@,
         markersize=8, @@markerfacecolor="yellow"||İşaretçinin iç rengini sarı yapan parametre@@,
         markeredgecolor="blue", alpha=0.9, label="Concentration")

plt.@@axhline(y=0.5,|axhline(0.5,|y = 0.5 mol/L seviyesinde yatay referans çizgisi çeken çağrı@@ color="red", linestyle="--",
            linewidth=1.5, label="Reference Concentration")

plt.title("Concentration Variation During Reaction")
plt.xlabel("Time (s)")
plt.ylabel("Concentration (mol/L)")
plt.ylim(0, 1.1)
plt.grid(True, linestyle="--", alpha=0.5)
plt.legend()
plt.tight_layout()
plt.show()`,
              explanation: 'Yatay referans çizgisi olduğu için bu kez <code>axvline</code> değil <code>plt.axhline(y=0.5, ...)</code> kullanıldı!'
            })}
          </div>
          <div>
            ${renderMplSvg({
              title: 'Concentration Variation During Reaction',
              xLabel: 'Time (s)', yLabel: 'Concentration (mol/L)',
              xMin: -2, xMax: 62, yMin: 0, yMax: 1.1,
              xTicks: [0, 10, 20, 30, 40, 50, 60], yTicks: [0.0, 0.2, 0.4, 0.6, 0.8, 1.0],
              grid: 'both', gridDash: true, gridAlpha: 0.5,
              lines: [{
                pts: [[0,1.00],[10,0.82],[20,0.67],[30,0.55],[40,0.45],[50,0.37],[60,0.30]],
                color: '#2563eb', lw: 2.5, marker: 's', mfc: '#facc15', mec: '#2563eb'
              }],
              hlines: [{ y: 0.5, color: 'red', lw: 1.7 }],
              legend: [
                { type: 'line', color: '#2563eb', label: 'Concentration' },
                { type: 'line', color: 'red', dashed: true, label: 'Reference Concentration' }
              ],
              caption: 'Slayt 50 Çıktısı: Sarı dolgulu kare işaretçiler + y=0.5 yatay kesikli referans'
            })}
          </div>
        </div>

        <!-- APP PROBLEM 7 -->
        <div class="eli5-box" style="margin-top:1.1rem;">
          <strong class="eli5-badge">Problem 7 Özel Püf Noktası — Histogram Sütunlarının Üstüne Frekans Yazdırmak!</strong>
          <code>plt.hist(...)</code> fonksiyonu geriye <strong>3 elemanlı bir tuple</strong> döndürür: <strong><code>counts, bins, bars = plt.hist(...)</code></strong>! Histogram çubuklarının üstüne frekans adetlerini yazdırmak istediğinde bu üçlüden üçüncüsü olan <code>bars</code> nesnesini yakalayıp <code>plt.bar_label(bars, fmt="%.0f", padding=3)</code> içine verirsin!
        </div>

        <div class="plot-showcase">
          <div>
            ${renderCodeChallenge({
              id: 'w10-app7',
              title: 'Slayt 51–52 • Application Problem 7: Tıbbi Cihaz Ölçüm Hataları Histogramı (counts, bins, bars)',
              prompt: 'plt.hist’in döndürdüğü üçlü paketi açmayı, [0, 1, 2, 3, 4] bin sınırlarını, çubuk üstü tam sayı etiketini ve %2 maksimum kabul edilebilir hata çizgisini tamamla.',
              code: `import matplotlib.pyplot as plt
errors = [0.8, 1.2, 1.5, 0.9, 1.8, 2.1, 1.4, 1.6, 2.3, 1.1,
          2.5, 1.9, 0.7, 1.3, 2.0, 2.8, 3.1, 1.7, 2.2, 3.5]

plt.figure(figsize=(8, 5))
@@counts, bins, bars||plt.hist fonksiyonunun döndürdüğü (frekanslar, sınırlar, çubuklar) üçlüsü@@ = plt.hist(
    errors, @@bins=[0, 1, 2, 3, 4]||Sınır noktalarını 0, 1, 2, 3 ve 4 olarak belirleyen parametre@@, color="skyblue",
    edgecolor="navy", alpha=0.8, linewidth=1.5, label="Measurement Errors")

plt.@@bar_label(bars, fmt="%.0f", padding=3)|bar_label(bars,fmt="%.0f",padding=3)|Histogram çubuklarının üstüne tam sayı frekanslarını yazdıran çağrı@@
plt.@@axvline(x=2,|axvline(2,|%2 maksimum kabul edilebilir hata sınırında dikey çizgi@@ color="red", linestyle="--",
            linewidth=2, label="Maximum Acceptable Error")

plt.title("Distribution of Medical Device Errors")
plt.xlabel("Measurement Error (%)")
plt.ylabel("Frequency")
plt.xticks([0, 1, 2, 3, 4])
plt.ylim(0, 12)
plt.grid(axis="y", linestyle="--", alpha=0.5)
plt.gca().set_axisbelow(True)
plt.legend()
plt.tight_layout()
plt.show()`,
              explanation: '[0,1) aralığında 3 ölçüm, [1,2) aralığında 9 ölçüm (toplam 12 ölçüm <= %2 sınırında), [2,3) aralığında 6 ölçüm ve [3,4] aralığında 2 ölçüm bulunur.'
            })}
          </div>
          <div>
            ${renderMplSvg({
              title: 'Distribution of Medical Device Errors',
              xLabel: 'Measurement Error (%)', yLabel: 'Frequency',
              xMin: -0.2, xMax: 4.2, yMin: 0, yMax: 12,
              xTicks: [0, 1, 2, 3, 4], yTicks: [0, 2, 4, 6, 8, 10, 12],
              grid: 'y', gridDash: true, gridAlpha: 0.5,
              bars: [
                { x0: 0, x1: 1, h: 3, fill: '#87ceeb', edge: '#000080', lw: 1.5, alpha: 0.8, label: '3' },
                { x0: 1, x1: 2, h: 9, fill: '#87ceeb', edge: '#000080', lw: 1.5, alpha: 0.8, label: '9' },
                { x0: 2, x1: 3, h: 6, fill: '#87ceeb', edge: '#000080', lw: 1.5, alpha: 0.8, label: '6' },
                { x0: 3, x1: 4, h: 2, fill: '#87ceeb', edge: '#000080', lw: 1.5, alpha: 0.8, label: '2' }
              ],
              vlines: [{ x: 2, color: 'red', lw: 2 }],
              legend: [
                { type: 'box', color: '#87ceeb', label: 'Measurement Errors' },
                { type: 'line', color: 'red', dashed: true, label: 'Maximum Acceptable Error' }
              ],
              caption: 'Slayt 52 Çıktısı: [0,1,2,3,4] sınırlarında frekans etiketli (3, 9, 6, 2) histogram + x=2% sınırı'
            })}
          </div>
        </div>
      `
    }
  ]
});
