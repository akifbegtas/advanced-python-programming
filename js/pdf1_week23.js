/* ==========================================================================
   PDF 1 — WEEK 2 & 3: SOFTWARE DEVELOPMENT PROCESS (57 SLIDES)
   Complete explanations + all code snippets & 5 Engineering Problems
   ========================================================================== */
window.PDF_MODULES.push({
  id: 'week23',
  tabLabel: 'PDF 1 • Week 2&3 (SDLC)',
  shortTitle: 'PDF 1 • Week 2&3: SDLC',
  badge: 'Week 2 & 3 • Software Development Process',
  title: 'Yazılım Geliştirme Süreci (Software Development Process)',
  slides: '57 Slayt',
  featured: false,
  desc: 'Yazılımı sadece "kod yazmak" olarak değil; gereksinim, analiz, mimari tasarım, kontrollü kodlama, doğrulama (V-Model), güvenli yayımlama ve bakım halkalarından oluşan ölçülebilir bir mühendislik süreci olarak ele alır.',
  topics: [
    {
      id: 'w23-t1',
      navTitle: '1. SDLC & Mühendislik Bakışı',
      title: '1. Yazılım Geliştirme Yaşam Döngüsü (SDLC) Nedir?',
      slideRef: 'Slayt 1–5',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi</strong>
          Köprü yaparken mühendisler sahaya gidip rastgele beton dökmez; önce "kaç ton taşıyacak?" derler (<strong>Requirements</strong>), zemini incelerler (<strong>Analysis</strong>), plan çizerler (<strong>Design</strong>), inşa ederler (<strong>Implementation</strong>), yük testi yaparlar (<strong>Testing</strong>), trafiğe kontrollü açarlar (<strong>Deployment</strong>) ve yıllarca onarırlar (<strong>Maintenance</strong>). Yazılım da birebir aynıdır: <strong>"Kod çalıştı = İş bitti" düşüncesi amatörlüktür.</strong>
        </div>

        <p style="margin:0.7rem 0;font-size:0.92rem;">
          <strong>SDLC Akışı:</strong> <code>Requirements → Analysis → Design → Implementation → Testing → Deployment → Maintenance</code>.
          Düz ileri oklar planlanan ilerlemeyi, slayttaki <strong>kesikli geri oklar (rework)</strong> ise sonradan fark edilen bir hata veya değişen kısıt yüzünden önceki aşamaya geri dönüp düzeltme yapmayı temsil eder.
        </p>

        <div class="grid-2">
          <div class="mini-card">
            <h4>❌ Sadece Kodlama Bakışı (Coding-only View)</h4>
            <p>"Program çalışıyor, demek ki iş tamam." Mimariyi, operasyonel riski, bakım maliyetini ve izlenebilirliği yok sayar.</p>
          </div>
          <div class="mini-card">
            <h4>✅ Mühendislik Bakışı (Engineering View)</h4>
            <p><strong>Software Product Quality ≠ "Code Compiles"</strong>. Doğruluk şarttır ama yetmez: <code>Reliability</code> (güvenilirlik), <code>Security</code>, <code>Scalability</code>, <code>Performance</code>, <code>Maintainability</code>, <code>Availability</code>, <code>Auditability</code> ve <code>Safety</code> sağlanmalıdır.</p>
          </div>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Aşama (Phase)</th><th>Temel Soru</th><th>Somut Mühendislik Çıktısı (Artifact)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Requirements</strong></td><td>Sistem NE yapmalı?</td><td>SRS belgesi, kabul kriterleri (acceptance criteria), kısıtlar</td></tr>
              <tr><td><strong>Analysis</strong></td><td>Sistem içeride neyi başarmalı?</td><td>Use-case'ler, veri/durum/akış/risk modelleri, sistem sınırı</td></tr>
              <tr><td><strong>Design</strong></td><td>Çözüm teknik olarak NASIL kurulmalı?</td><td>Mimari yapı, arayüzler (APIs), veri modelleri</td></tr>
              <tr><td><strong>Implementation</strong></td><td>Tasarım güvenli şekilde koda nasıl dökülür?</td><td>Kaynak kod, birim testleri (unit tests), derleme çıktıları</td></tr>
              <tr><td><strong>Testing</strong></td><td>Doğruluğu hangi kanıt gösteriyor?</td><td>Test sonuçları, hata raporları, doğrulama kanıtları</td></tr>
              <tr><td><strong>Deployment</strong></td><td>Değişiklik canlıya güvenli nasıl alınır?</td><td>Canlı sistem, geri alma planı (rollback plan), izleme (monitoring)</td></tr>
              <tr><td><strong>Maintenance</strong></td><td>Sistem zamanla nasıl evrilir?</td><td>Hata düzeltmeleri, adaptasyon, refactoring, güncellemeler</td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      id: 'w23-t2',
      navTitle: '2. Gereksinim & Sistem Analizi',
      title: '2. Gereksinim Mühendisliği (Requirements) ve Sistem Analizi',
      slideRef: 'Slayt 6–11',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi</strong>
          Müşteri sana gelip <em>"Uygulama hızlı olsun"</em> derse bu çöp bir gereksinimdir; çünkü kime göre hızlı? Mühendis bunu sözleşmeye çevirir: <em>"1.000 eşzamanlı kullanıcı altında API isteklerinin en az %95'i 300 ms içinde tamamlanacaktır."</em> Bak artık ölçülebilir, otomatik test yazılabilir, geçti/kaldı denebilir!
        </div>

        <div class="formula-pill">Requirement = Need (İhtiyaç) + Constraint (Kısıt) + Measurable Acceptance Criterion (Ölçülebilir Kabul Kriteri)</div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>Functional Requirements (İşlevsel)</h4>
            <p>Sistemin sunacağı davranışı/hizmeti anlatır.<br><em>Örnek:</em> "Kimliği doğrulanmış kullanıcı uygun hesaplar arasında para transferi yapabilmelidir."</p>
          </div>
          <div class="mini-card">
            <h4>Non-Functional Requirements (İşlevsel Olmayan)</h4>
            <p>Sistemin <strong>ne kadar iyi / hangi kısıtlarla</strong> çalışacağını belirler: Performans (300 ms), güvenlik, güvenilirlik, ölçeklenebilirlik, erişilebilirlik.</p>
          </div>
        </div>

        <div class="info-box">
          <strong>Kaliteli Gereksinimin 6 Özelliği (Slayt 8):</strong>
          <code>Unambiguous</code> (tek anlamlı, yoruma kapalı) •
          <code>Complete</code> (tüm varsayım ve kısıtlar tam) •
          <code>Consistent</code> (diğer kurallarla çelişmeyen) •
          <code>Feasible</code> (bütçe/süre/teknoloji ile yapılabilir) •
          <code>Verifiable</code> (test/analiz ile kanıtlanabilir) •
          <code>Traceable</code> (geriye paydaş ihtiyacına, ileriye tasarım ve teste bağlanabilir).
        </div>

        <h4 style="margin:1rem 0 0.45rem;font-size:0.96rem;">Sistem Analizinin 4 Modeli (Slayt 9–11): Paydaş Dili ile Tasarım Arasındaki Boşluğu Kapatmak</h4>
        <div class="grid-2">
          <div class="mini-card">
            <h4>1. Use-Case Model (Kullanım Senaryosu)</h4>
            <p>Kim etkileşiyor (actors), ön koşullar, ana başarı yolu, alternatif ve hata yolları neler?</p>
          </div>
          <div class="mini-card">
            <h4>2. Data / State Model (Veri ve Durum)</h4>
            <p>Sistem hangi varlıkları (entities) tutuyor, aralarındaki ilişkiler, değişmez kurallar (invariants) ve durum geçişleri neler?</p>
          </div>
          <div class="mini-card">
            <h4>3. Flow Model (Bilgi Akışı)</h4>
            <p>Veri nereden geliyor (source), nasıl dönüşüyor, nereye gidiyor (sink), güven sınırları (trust boundaries) nerede?</p>
          </div>
          <div class="mini-card">
            <h4>4. Risk Model (Risk Analizi)</h4>
            <p>Tehlikeler, hata modları, olasılık × etki, risk azaltma (mitigation) ve kalan risk (residual risk) nedir?</p>
          </div>
        </div>
      `
    },
    {
      id: 'w23-t3',
      navTitle: '3. Tasarım: Monolith vs Microservices',
      title: '3. Sistem Tasarımı ve Mimari Ödünleşimler (Trade-offs)',
      slideRef: 'Slayt 12–17',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi</strong>
          <strong>Monolith</strong> her reyonu tek bir dev binada toplamak gibidir: ilk kurması çok kolaydır ama sadece kasa kuyruğu sıkışsa bile koca binanın aynısından bir tane daha dikmen gerekir. <strong>Microservices</strong> ise yetki, kurs, ödeme gibi işleri ayrı küçük dükkanlara bölmektir: sadece yoğun olan dükkanı büyütürsün, biri yanarsa diğerleri çalışır; ama dükkanlar arası haberleşme ve kargo (network/distributed data) yönetimi zorlaşır.
        </div>

        <div class="formula-pill">Architecture = argmin { Cost + Complexity + Risk }  subject to  Performance, Reliability, Security, Scalability</div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Boyut (Dimension)</th><th>Monolith (Tek Parça)</th><th>Microservices (Bağımsız Servisler)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Deployment Unit</strong></td><td>Tek uygulama olarak canlıya çıkar</td><td>Bağımsız küçük servisler halinde çıkar</td></tr>
              <tr><td><strong>Operasyonel Karmaşıklık</strong></td><td>Başlangıçta düşüktür</td><td>Yüksektir (ağ, orkestrasyon, gözlemlenebilirlik)</td></tr>
              <tr><td><strong>Ölçekleme (Scaling)</strong></td><td>Tüm uygulama birlikte ölçeklenir</td><td>Sadece darboğaz olan servis ölçeklenir</td></tr>
              <tr><td><strong>Hata İzolasyonu</strong></td><td>Zayıf olabilir (bir hata tüm süreci etkileyebilir)</td><td>İyi sınırlarla güçlüdür</td></tr>
              <tr><td><strong>Veri Tutarlılığı</strong></td><td>Basit tek-veritabanı transaction'ları</td><td>Dağıtık transaction karmaşıklığı vardır</td></tr>
              <tr><td><strong>Ekip Özerkliği</strong></td><td>Büyüdükçe ekipler birbirini bekler</td><td>Farklı ekipler bağımsız geliştirip yayımlar</td></tr>
            </tbody>
          </table>
        </div>
        <p style="font-size:0.88rem;color:var(--text-secondary);">
          <strong>Mühendislik İlkesi:</strong> En havalı veya en karmaşık mimari en iyisi değildir; teknik (gecikme, yük), organizasyonel (ekip boyutu, yetkinlik) ve ekonomik (bütçe, takvim, regülasyon) kısıtları en iyi dengeleyen mimari seçilir.
        </p>
      `
    },
    {
      id: 'w23-t4',
      navTitle: '4. Kodlama, V-Model, Yayım & Bakım',
      title: '4. Kontrollü Kodlama, V&V, V-Model, Deployment ve Bakım',
      slideRef: 'Slayt 18–28',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi</strong>
          Sınavda banko sorulan ikili: <strong>Verification</strong> = <em>"Ürünü teknik şartnameye uygun, hatasız inşa ediyor muyuz?"</em> (kod inceleme, birim testi). <strong>Validation</strong> = <em>"Doğru ürünü mü inşa ettik, kullanıcının gerçek derdini çözüyor mu?"</em> (kabul testi). Teknik olarak sıfır hatalı bir hesap makinesi yapıp müşterinin aslında muhasebe sistemi istediğini kaçırdıysan Verification geçer, Validation kalır!
        </div>

        <p style="margin:0.7rem 0;font-size:0.91rem;">
          Slayt 18'deki kontrollü kodlama örneği hem giriş/çıkış tiplerini belirtir, hem negatif kütleyi reddeder, hem de kuvveti hesaplar <em>(Not: Slayt 18'de <code>mass*cceleration</code> şeklinde bir harf eksik basılmıştır; doğrusu aşağıda <code>acceleration</code> olarak düzeltilmiştir)</em>:
        </p>

        ${renderCodeChallenge({
          id: 'w23-c1',
          title: 'Slayt 18 • Kontrollü Mühendislik Fonksiyonu: calculate_force()',
          prompt: 'Negatif kütle girildiğinde uygun Python hatasını fırlat ve F = m * a hesabını döndür.',
          code: `def calculate_force(mass: float, acceleration: float) -> float:
    if @@mass < 0||Kütlenin sıfırdan küçük olma koşulu@@:
        @@raise||Python'da bilinçli olarak hata fırlatan anahtar kelime@@ ValueError("Mass cannot be negative")
    return @@mass * acceleration|acceleration * mass|Kütle ile ivmenin çarpımı@@`,
          explanation: 'İyi mühendislik kodu yalnızca normal hesabı yapmaz; geçersiz girdide ne olacağını açıkça tanımlar (<code>raise ValueError</code>) ve tip ipuçlarıyla (type hints) arayüzü belgeler.'
        })}

        <div class="grid-2" style="margin-top:1rem;">
          <div class="mini-card">
            <h4>📐 V-Model ve 4 Test Seviyesi (Slayt 22–23)</h4>
            <ul class="styled-list">
              <li><strong>Unit Testing</strong> ↔ <code>Implementation</code> (Tek fonksiyon/sınıf; en hızlı, hatayı bulması en kolay)</li>
              <li><strong>Integration Testing</strong> ↔ <code>System Design</code> (Bileşenler arası arayüz ve veri alışverişi)</li>
              <li><strong>System Testing</strong> ↔ <code>System Analysis</code> (Uçtan uca tüm entegre sistem ve performans)</li>
              <li><strong>Acceptance Testing</strong> ↔ <code>Requirements</code> (Kullanıcı/iş açısından gerçek ihtiyaç kontrolü)</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🚀 4 Deployment (Canlıya Alma) Stratejisi (Slayt 24–25)</h4>
            <ul class="styled-list">
              <li><strong>Big-bang:</strong> %100 kullanıcıya aynı anda açılır. Basittir ama hata varsa herkes etkilenir.</li>
              <li><strong>Blue-green:</strong> Eski (Blue) ve yeni (Green) iki canlı ortam tutulur; trafik tek hamlede çevrilir, sorun olursa anında geri alınır.</li>
              <li><strong>Canary:</strong> Önce küçük bir gruba (<code>5% → Monitor → 50% → 100%</code>) açılır, izlenir, temizse büyütülür.</li>
              <li><strong>Rolling:</strong> Sunucular tek tek sırayla güncellenir; kesinti olmaz ama kısa süre eski ve yeni sürüm bir arada çalışır.</li>
            </ul>
          </div>
        </div>

        <div class="info-box">
          <strong>4 Bakım Türü (Slayt 26):</strong>
          <strong>Corrective</strong> (canlıda çıkan bug'ı düzeltme) •
          <strong>Adaptive</strong> (yeni işletim sistemi, veritabanı veya dış API'ye uyum sağlama) •
          <strong>Perfective</strong> (hızı, kullanılabilirliği artırma veya yeni özellik ekleme) •
          <strong>Preventive</strong> (gelecekteki arızaları önlemek için kod temizleme/refactoring ve test kapsamını artırma).
        </div>
      `
    },
    {
      id: 'w23-t5',
      navTitle: '5. Problem 1: Kusur Maliyeti',
      title: '5. Engineering Problem 1 — Kusur Yayılımı ve Düzeltme Maliyeti (Defect Economics)',
      slideRef: 'Slayt 27, 29–42',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi</strong>
          Temeldeki yamukluğu çizim kağıdında silgiyle düzeltmek <strong>100 TL</strong> ise, apartman bittikten sonra (Maintenance) kolonu kırıp düzeltmek <strong>15.000 TL</strong>'dir (tam <strong>150 katı!</strong>). Bu problemde 80 potansiyel hatanın her aşamada yüzde kaçının yakalandığını ve yakalanamayanların bir sonraki aşamaya nasıl daha pahalı şekilde sarktığını hesaplıyoruz.
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Aşama</th><th>Giren Kusur</th><th>Yakalama Oranı</th><th>Yakalanan</th><th>Kalan (Sonraki Faza)</th><th>Birim Maliyet</th><th>Faz Maliyeti</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Requirements</strong></td><td>80.000</td><td>%60 (0.60)</td><td>48.000</td><td>32.000</td><td>100</td><td>4,800.00</td></tr>
              <tr><td><strong>Analysis</strong></td><td>32.000</td><td>%20 (0.20)</td><td>6.400</td><td>25.600</td><td>300</td><td>1,920.00</td></tr>
              <tr><td><strong>Design</strong></td><td>25.600</td><td>%30 (0.30)</td><td>7.680</td><td>17.920</td><td>800</td><td>6,144.00</td></tr>
              <tr><td><strong>Implementation</strong></td><td>17.920</td><td>%50 (0.50)</td><td>8.960</td><td>8.960</td><td>2,000</td><td>17,920.00</td></tr>
              <tr><td><strong>Testing</strong></td><td>8.960</td><td>%80 (0.80)</td><td>7.168</td><td>1.792</td><td>6,000</td><td>43,008.00</td></tr>
              <tr><td><strong>Maintenance</strong></td><td>1.792</td><td>Kalanın tamamı</td><td>1.792</td><td>0</td><td>15,000</td><td>26,880.00</td></tr>
              <tr><td colspan="6"><strong>Toplam Yaşam Döngüsü Kusur Düzeltme Maliyeti</strong></td><td><strong>100,672.00</strong></td></tr>
            </tbody>
          </table>
        </div>

        ${renderCodeChallenge({
          id: 'w23-p1',
          title: 'Slayt 40–42 • Engineering Problem 1: Defect Propagation Python Kodu',
          prompt: 'Her fazda yakalanan kusur sayısını, kalan kusur güncellemesini ve Maintenance maliyet hesabını tamamla.',
          code: `initial_defects = 80
phases = [
    ("Requirements", 0.60, 100),
    ("Analysis", 0.20, 300),
    ("Design", 0.30, 800),
    ("Implementation", 0.50, 2000),
    ("Testing", 0.80, 6000)]

remaining_defects = initial_defects
total_cost = 0

for phase, detection_rate, cost_per_defect in phases:
    detected_defects = @@remaining_defects * detection_rate|detection_rate * remaining_defects|Kalan kusur sayısı ile yakalama oranının çarpımı@@
    phase_cost = detected_defects * cost_per_defect
    remaining_defects @@-=||Kalan kusurlardan yakalananları çıkaran atama operatörü@@ detected_defects
    total_cost += phase_cost
    print(f"{phase} -> Detected: {detected_defects:.3f}, Remaining: {remaining_defects:.3f}, Cost: {phase_cost:.2f}")

maintenance_cost_per_defect = 15000
maintenance_cost = @@remaining_defects * maintenance_cost_per_defect|maintenance_cost_per_defect * remaining_defects|Canlıya sızan kalan kusurlar çarpı 15000@@
total_cost += maintenance_cost
print(f"Total lifecycle correction cost: {total_cost:.2f}")`,
          output: `Requirements -> Detected: 48.000, Remaining: 32.000, Cost: 4800.00
Analysis -> Detected: 6.400, Remaining: 25.600, Cost: 1920.00
Design -> Detected: 7.680, Remaining: 17.920, Cost: 6144.00
Implementation -> Detected: 8.960, Remaining: 8.960, Cost: 17920.00
Testing -> Detected: 7.168, Remaining: 1.792, Cost: 43008.00
Total lifecycle correction cost: 100672.00`,
          explanation: 'Döngüde her faz bir önceki fazdan sızan <code>remaining_defects</code> üzerinden yüzde alır. Testten sonra hâlâ <code>1.792</code> kusur canlıya kaçar ve tanesi 15.000 birimden <code>26,880</code> maliyet çıkarır.'
        })}
      `
    },
    {
      id: 'w23-t6',
      navTitle: '6. Problem 2: İzlenebilirlik Matrisi',
      title: '6. Engineering Problem 2 — Gereksinim İzlenebilirlik Kapsaması (Traceability Matrix)',
      slideRef: 'Slayt 43–53',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi</strong>
          8 tane gereksinim (satırlar <code>R1..R8</code>) ve 6 tane test senaryosu (sütunlar <code>T1..T6</code>) var. Tablodaki <code>1</code> "bu test bu gereksinimi doğruluyor" demek. NumPy'da satır boyunca toplamak için <code>axis=1</code> kullanırız: bir satırın toplamı <code>0</code> ise o gereksinimi test eden hiçbir şey yoktur (<code>R5</code>)! Kritik gereksinimler (<code>R1, R3, R6</code>) için en az 2 test şartını ise sadece 1 testi olan <code>R6</code> ihlal eder.
        </div>

        ${renderCodeChallenge({
          id: 'w23-p2',
          title: 'Slayt 52–53 • Engineering Problem 2: Traceability Coverage (NumPy)',
          prompt: 'Satır bazlı test sayısını hesapla, en az 1 testi olanların oranını bul ve kritik gereksinim alt sınır kontrolünü yaz.',
          code: `import numpy as np
matrix = np.array([
    [1, 1, 0, 0, 0, 0],  # R1 -> 2 test
    [1, 0, 0, 0, 0, 0],  # R2 -> 1 test
    [0, 1, 1, 0, 0, 0],  # R3 -> 2 test
    [0, 0, 0, 1, 0, 0],  # R4 -> 1 test
    [0, 0, 0, 0, 0, 0],  # R5 -> 0 test!
    [0, 0, 1, 0, 0, 0],  # R6 -> 1 test!
    [0, 0, 0, 0, 1, 1],  # R7 -> 2 test
    [0, 0, 0, 0, 0, 1]]) # R8 -> 1 test

requirements = ["R1", "R2", "R3", "R4", "R5", "R6", "R7", "R8"]

# Her satırdaki (gereksinimdeki) 1'leri topla
test_count = matrix.sum(@@axis=1|1|Satır boyunca (yatay) toplama yapan NumPy eksen parametresi@@)

# Task 1: Kapsama oranı (%)
covered = @@test_count > 0||En az bir testi olan gereksinimleri True yapan koşul@@
coverage = (covered.sum() / len(requirements)) * 100
print(f"Requirement Coverage: {coverage:.1f}%")

# Task 2: Hiç test edilmemiş gereksinimler
untested = [requirements[i] for i in range(len(requirements)) if @@test_count[i] == 0||Test sayısının sıfır olma koşulu@@]
print("Untested Requirements:", untested)

# Task 3: Kritik gereksinimler (en az 2 test şartı)
critical_requirements = ["R1", "R3", "R6"]
minimum_tests = 2
print("\\nCritical Requirement Check:")
for requirement in critical_requirements:
    index = requirements.index(requirement)
    count = test_count[index]
    status = "PASS" if @@count >= minimum_tests||Test sayısının minimum_tests değerine eşit veya büyük olması@@ else "FAIL"
    print(f"{requirement}: {count} test(s) -> {status}")`,
          output: `Requirement Coverage: 87.5%
Untested Requirements: ['R5']

Critical Requirement Check:
R1: 2 test(s) -> PASS
R3: 2 test(s) -> PASS
R6: 1 test(s) -> FAIL`,
          explanation: '<code>matrix.sum(axis=1)</code> her satırı toplayıp <code>[2, 1, 2, 1, 0, 1, 2, 1]</code> dizisini üretir. 8 gereksinimden 7 tanesi > 0 olduğu için <code>7 / 8 * 100 = %87.5</code> çıkar.'
        })}
      `
    },
    {
      id: 'w23-t7',
      navTitle: '7. Problem 3, 4 & 5: Kapasite, Güvenilirlik, Canary',
      title: '7. Engineering Problems 3, 4 & 5 — Kapasite, Güvenilirlik ve Canary Yayım Hesapları',
      slideRef: 'Slayt 54–57',
      render: () => `
        <div class="grid-3">
          <div class="mini-card">
            <h4>🖥️ Problem 3: Kapasite Planlama (Slayt 54)</h4>
            <p>Peak yük = <code>1,200 req/s</code>, Güvenlik katsayısı = <code>1.35</code>, Sunucu kapasitesi = <code>170 req/s</code>, Kural: <code>N + 1</code> yedeklilik.</p>
            <p style="margin-top:0.4rem;"><strong>Çözüm:</strong><br>Design load = <code>1200 × 1.35 = 1,620 req/s</code>.<br>Gerekli aktif sunucu $N = \\lceil 1620 / 170 \\rceil = \\lceil 9.529 \\rceil = 10$ sunucu.<br>1 sunucu çöktüğünde bile 10 sunucu kalması için $N + 1 = \\mathbf{11}$ <strong>sunucu</strong> kurulmalıdır.</p>
          </div>
          <div class="mini-card">
            <h4>⏱️ Problem 4: Yazılım Güvenilirliği (Slayt 55)</h4>
            <p>Test süresi $T = 1,000\\text{ h}$, Gözlenen arıza $N_f = 20$, Görev süresi $t = 24\\text{ h}$, Hedef: $R(24) \\ge 0.90$.</p>
            <p style="margin-top:0.4rem;"><strong>Çözüm:</strong><br>Arıza oranı $\\lambda = 20 / 1000 = 0.02\\text{ arıza/saat}$.<br>$\\text{MTBF} = 1 / \\lambda = 50\\text{ saat}$.<br>$R(24) = e^{-0.02 \\times 24} = e^{-0.48} \\approx \\mathbf{0.6188}$ (%61.9).<br>$0.6188 < 0.90$ olduğu için <strong>gereksinim SAĞLANMAZ!</strong></p>
          </div>
          <div class="mini-card">
            <h4>🐤 Problem 5: Big-Bang vs Canary (Slayt 56)</h4>
            <p>Toplam <code>50,000</code> kullanıcı, ciddi hata olasılığı $P = 0.04$. Canary: ilk <code>%5</code> (2,500 kişi) alır, izleme hatayı <code>%90</code> olasılıkla yakalar.</p>
            <p style="margin-top:0.4rem;"><strong>Çözüm:</strong><br><strong>Big-bang:</strong> $0.04 \\times 50,000 = \\mathbf{2,000}$ kişi.<br><strong>Canary:</strong> Hata varsa %90 ihtimalle 2,500 kişide durur, %10 ihtimalle kaçıp 50,000 kişiyi vurur: $E[\\text{etkilenen}|\\text{hata}] = 0.90(2500) + 0.10(50000) = 7,250$.<br>Beklenen etki = $0.04 \\times 7,250 = \\mathbf{290}$ <strong>kişi</strong> (~7 kat daha az risk!).</p>
          </div>
        </div>

        ${renderCodeChallenge({
          id: 'w23-p345',
          title: 'Slayt 54–56 • Problems 3, 4 & 5 Mühendislik Hesaplamaları (Python)',
          prompt: 'Yukarıdaki üç mühendislik probleminin Python formüllerini (yukarı yuvarlama, üstel güvenilirlik ve Canary beklenen etki) tamamla.',
          code: `import math

# Problem 3: Capacity Planning (N + 1 redundancy)
design_load = 1200 * 1.35
active_servers = math.@@ceil||Ondalıklı sunucu sayısını bir üst tam sayıya yuvarlayan math fonksiyonu@@(design_load / 170)
provisioned_servers = active_servers + 1

# Problem 4: Software Reliability R(t) = e^(-lambda * t)
failure_rate = 20 / 1000
mtbf = 1 / failure_rate
r_24 = math.@@exp||e üzeri x hesabını yapan math fonksiyonu@@(-failure_rate * 24)

# Problem 5: Big-Bang vs Canary Expected Impact
users = 50_000
p_defect = 0.04
big_bang_impact = p_defect * users
canary_given_defect = (0.90 * (0.05 * users)) + (@@0.10|1 - 0.90|Canary aşamasında hatanın yakalanamama olasılığı (%10)@@ * users)
canary_impact = p_defect * canary_given_defect

print(f"Servers needed: {provisioned_servers}")
print(f"MTBF: {mtbf:.1f} h | R(24): {r_24:.4f} | Meets >=0.90: {r_24 >= 0.90}")
print(f"Expected affected users -> Big-bang: {big_bang_impact:.0f}, Canary: {canary_impact:.0f}")`,
          output: `Servers needed: 11
MTBF: 50.0 h | R(24): 0.6188 | Meets >=0.90: False
Expected affected users -> Big-bang: 2000, Canary: 290`,
          explanation: 'Sunucu sayısında 9.53 sunucu kurulamayacağı için <code>round()</code> değil mutlaka <code>math.ceil()</code> kullanılır (10 aktif + 1 yedek = 11). Canary yayımı beklenen kullanıcı hasarını 2000 kişiden 290 kişiye düşürür.'
        })}
      `
    }
  ]
});
