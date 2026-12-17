/* ==========================================================================
   PDF 3 — WEEK 5: DETECTING AND DIAGNOSING PROBLEMS (55 SLIDES)
   Type Checking, Input Validation, Units, try/except/else, Tracebacks,
   Debugger/pdb/logging/print, and ALL 14 Problems!
   ========================================================================== */
window.PDF_MODULES.push({
  id: 'week5',
  tabLabel: 'PDF 3 • Week 5 (Validation & Debug)',
  shortTitle: 'PDF 3 • Week 5: Diagnosing',
  badge: 'Week 5 • Detecting & Diagnosing Problems',
  title: 'Problemleri Tespit Etme ve Teşhis Etme (Validation, try/except/else, Debugger)',
  slides: '55 Slayt',
  featured: false,
  desc: 'Tip kontrolü (isinstance vs type hints), girdi ve birim doğrulama, istisna hiyerarşisi, try-except-else yapısı, hata izi (traceback) okuma, pdb hata ayıklayıcı komutları ve 14 mühendislik problemi.',
  topics: [
    {
      id: 'w5-t1',
      navTitle: '1. Type Checking (Problem 1 & 2)',
      title: '1. Tip Kontrolü (Type Checking): Runtime Checks vs Type Hints & bool Tuzağı',
      slideRef: 'Slayt 1–10',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi</strong>
          Bu bölümde iki büyük tuzak var:
          <br>1️⃣ <strong>Type Hints (<code>x: float -> float</code>) trafik tabelası gibidir, polis değildir!</strong> Kodu okuyan insana ve editöre bilgi verir ama çalışma anında (runtime) metni sayıya <strong>dönüştürmez</strong> ve yanlış tipi <strong>durdurmaz</strong>. Durdurmak istiyorsan <code>isinstance()</code> yazacaksın!
          <br>2️⃣ <strong>Python'da <code>bool</code> tipi, <code>int</code> tipinin öz çocuğudur (alt sınıfıdır)!</strong> Yani <code>isinstance(True, int)</code> sonucu <strong><code>True</code></strong> çıkar ve <code>True > 0</code> da <code>1 > 0</code> gibi <strong><code>True</code></strong> döner! Tam sayı beklerken <code>True/False</code> sızmasını istemiyorsan önce <code>not isinstance(x, bool)</code> ile kapıyı kapatmalısın.
        </div>

        ${renderCodeChallenge({
          id: 'w5-c1',
          title: 'Slayt 6 • Runtime Type Check: calculate_force(pressure_pa, area_m2)',
          prompt: 'Basınç ve alanın int veya float olup olmadığını çalışma zamanında kontrol et; değilse TypeError fırlat.',
          code: `def calculate_force(pressure_pa, area_m2):
    if not @@isinstance(pressure_pa, (int, float))||pressure_pa değişkeninin int veya float tipinde olduğunu kontrol eden fonksiyon@@:
        raise @@TypeError||Uygunsuz veri tipi geldiğinde fırlatılan hata sınıfı@@("Pressure must be numeric.")

    if not isinstance(area_m2, (int, float)):
        raise TypeError("Area must be numeric.")

    return pressure_pa * area_m2`,
          explanation: '<code>isinstance(değer, (int, float))</code> bir tuple içinde birden fazla kabul edilen sayısal tipi tek seferde kontrol eder.'
        })}

        <div class="grid-2">
          <div class="mini-card">
            <h4>❓ Problem 1 (Slayt 7–8): Type Hints Dönüştürür mü?</h4>
            <p><code>def calculate_speed(distance_m: float, elapsed_time_s: float) -> float:</code> fonksiyonuna <code>raw_distance = "120"</code> ve <code>10.0</code> verilirse ne olur?</p>
            <p style="margin-top:0.35rem;color:var(--danger);"><strong>Cevap (B):</strong> Type hints metni sayıya çevirmez! <code>"120" / 10.0</code> denendiği anda <code>TypeError: unsupported operand type(s) for /: 'str' and 'float'</code> fırlatılır.</p>
          </div>
          <div class="mini-card">
            <h4>❓ Problem 2 (Slayt 9–10): <code>valid_sample_count(True)</code></h4>
            <p><code>return isinstance(count, int) and count > 0</code> fonksiyonuna <code>True</code> gönderilirse ne döner?</p>
            <p style="margin-top:0.35rem;color:var(--amber);"><strong>Cevap (C):</strong> <code>bool</code>, <code>int</code>'in alt sınıfı olduğu ve <code>True == 1 > 0</code> sayıldığı için yanlışlıkla <strong><code>True</code></strong> döner! Çözümü aşağıda kodla:</p>
          </div>
        </div>

        ${renderCodeChallenge({
          id: 'w5-p2',
          title: 'Slayt 9–10 • Problem 2 Çözümü: Boolean Değerleri Reddeden Pozitif Tam Sayı Kontrolü',
          prompt: 'count değişkeninin bool OLMADIĞINI, int olduğunu ve sıfırdan büyük olduğunu doğrulayan tek satırlık koşulu tamamla.',
          code: `def valid_sample_count(count):
    return @@not isinstance(count, bool)||Boolean değerleri açıkça reddeden kontrol@@ and isinstance(count, int) and count > 0

print("True için:", valid_sample_count(True))
print("5 için:", valid_sample_count(5))`,
          output: `True için: False
5 için: True`,
          explanation: 'Önce <code>not isinstance(count, bool)</code> kontrolü yapıldığında <code>True</code> ve <code>False</code> elenir; gerçek tam sayılar ise geçer.'
        })}
      `
    },
    {
      id: 'w5-t2',
      navTitle: '2. Input Validation & Birimler (Prob 3–6)',
      title: '2. Girdi Doğrulama, İlişki ve Birim Hataları (Problem 3, 4, 5, 6)',
      slideRef: 'Slayt 11–21',
      render: () => `
        <div class="info-box">
          <strong>Sağlam Girdi Doğrulama Sırası (5 Adım — Slayt 11):</strong>
          1. Tipi dönüştür veya doğrula → 2. Sonlu sayı mı (<code>NaN/inf</code> değil mi) bak → 3. Tekil sınırları kontrol et (örn. alan > 0) → 4. Girdiler arası ilişkileri kontrol et (örn. liste boyları eşit mi) → 5. Yalnızca tüm kontroller geçtikten sonra hesapla!
          <br><em>Unutma:</em> <strong>Testing</strong> davranışın yanlış olduğunu ortaya çıkarır; <strong>Debugging</strong> neden yanlış olduğunu araştırır (Slayt 4).
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>❓ Problem 3 (Slayt 12–14): Eksik Zaman Kontrolü</h4>
            <p><code>average_speed(distance_m, elapsed_time_s)</code> sadece <code>if distance_m < 0:</code> kontrolü yapıp <code>average_speed(100.0, 0.0)</code> ile çağrılırsa ne olur?</p>
            <p style="margin-top:0.3rem;"><strong>Cevap (E):</strong> Geçen sürenin pozitif (<code>elapsed_time_s <= 0</code>) olduğu kontrol edilmediği için sıfıra bölmeden <code>ZeroDivisionError</code> patlar.</p>
          </div>
          <div class="mini-card">
            <h4>🗂️ 5 Kusur Sınıfı (Slayt 15)</h4>
            <p>1. <code>Syntax error</code> (parse edilemez) • 2. <code>Runtime error</code> (çalışırken çöker) • 3. <code>Logic error</code> (yanlış formül/algoritma) • 4. <code>Data or unit error</code> (ms'yi saniye sanmak) • 5. <code>Numerical error</code> (float hassasiyet hatası).</p>
          </div>
        </div>

        ${renderCodeChallenge({
          id: 'w5-p456',
          title: 'Slayt 16–21 • Problem 4, 5 ve 6: Aralık Farkı, Birim Dönüşümü ve Enerji Formülü',
          prompt: 'Problem 4’te aralık hız formülünü (Δx / Δt), Problem 5’te milisaniyeyi saniyeye çevirmeyi ve Problem 6’da E = P * Δt enerji hesabını düzelt.',
          code: `# Problem 4 (Slayt 16-17): Konum örneklerinden aralık hızı v_i = (x_{i+1} - x_i) / (t_{i+1} - t_i)
positions_m = [0.0, 12.0, 31.0]
times_s = [0.0, 2.0, 5.0]
speeds = []
for i in range(len(times_s) - 1):
    speed = (@@positions_m[i + 1] - positions_m[i]||Konum farkı Δx@@) / (times_s[i + 1] - times_s[i])
    speeds.append(round(speed, 2))
print("Interval speeds:", speeds)

# Problem 5 (Slayt 18-19): Akış sensörü (Litre ve milisaniye -> Litre/saniye)
volume_change_l = 3.0
time_change_ms = 250.0
time_change_s = @@time_change_ms / 1000|time_change_ms / 1000.0|Milisaniyeyi saniyeye çeviren işlem@@
flow_rate_l_per_s = volume_change_l / time_change_s
print("Flow rate (L/s):", flow_rate_l_per_s)

# Problem 6 (Slayt 20-21): Batarya enerjisi E = P * Δt (time_s = 0.0 iken bölme değil çarpma!)
power_w = 75.0
time_s = 0.0
energy_j = @@power_w * time_s|time_s * power_w|Güç ile zamanın çarpımı@@
print("Energy (J):", energy_j)`,
          output: `Interval speeds: [6.0, 6.33]
Flow rate (L/s): 12.0
Energy (J): 0.0`,
          explanation: 'Problem 4: Toplam konumu toplam zamana bölmek mantık hatasıdır; farklar alınmalıdır. Problem 5: 250 ms = 0.25 s olduğundan debi 3.0 / 0.25 = 12.0 L/s olur (birim hatası). Problem 6: Hatalı kodda <code>power_w / time_s</code> yazıldığı için hem formül yanlıştı hem de <code>0.0</code> saniyede <code>ZeroDivisionError</code> veriyordu!'
        })}
      `
    },
    {
      id: 'w5-t3',
      navTitle: '3. try / except / else (Prob 7–10)',
      title: '3. try / except / else Mimarisi ve İstisna Sıralaması (Problem 7, 8, 9, 10)',
      slideRef: 'Slayt 22–37',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi</strong>
          Üç altın kuralı aklına kazı, sınavda buradan kesin soru gelir:
          <br>1️⃣ <strong>Boş <code>except:</code> (bare except) kullanma!</strong> Programlama hatalarını bile yutup gerçek sebebi gizler; her zaman <code>except ValueError:</code> gibi <strong>spesifik</strong> yakala.
          <br>2️⃣ <strong>Özelden Genele Sırala (Problem 7):</strong> <code>FileNotFoundError</code>, <code>OSError</code>'un alt sınıfıdır. Üste geniş olan <code>except OSError:</code> yazarsan süzgeç gibi hepsini o tutar, alttaki <code>except FileNotFoundError:</code> satırına sıra <strong>asla gelmez!</strong>
          <br>3️⃣ <strong><code>else:</code> bloğu neden var? (Slayt 30–37):</strong> <code>else</code> yalnızca <code>try</code> içinde <strong>hiç hata çıkmazsa</strong> çalışır ve <strong><code>else</code> içinde patlayan hatayı üstteki <code>except</code> YAKALAMAZ!</strong> Böylece <code>float("150")</code> dönüşümü başarılı olup <code>format_temperature(150)</code> sensör aralığı dışına çıktığında program yalan yere <em>"Sayı girmeliydin!"</em> demez, gerçek aralık hatasını gösterir!
        </div>

        ${renderCodeChallenge({
          id: 'w5-p7',
          title: 'Slayt 26–27 • Problem 7: İstisna Hiyerarşisinde Doğru Sıralama',
          prompt: 'Dosya bulunamadığında özel mesajın, diğer işletim sistemi dosya hatalarında genel mesajın çalışması için except bloklarını doğru sırayla yaz.',
          code: `try:
    with open("sensor_log.csv", "r") as file:
        readings = file.read()
except @@FileNotFoundError||Daha spesifik olan (alt sınıf) dosya bulunamadı hatası@@:
    print("Sensor log is missing.")
except @@OSError||Daha genel olan (üst sınıf) işletim sistemi dosya hatası@@:
    print("Another file-access failure occurred.")`,
          output: `Sensor log is missing.`,
          explanation: 'Slayt 26\'daki hatalı kodda <code>OSError</code> üstte olduğu için dosya yokken bile <code>"General file-access failure."</code> basıyordu. Spesifik alt sınıf (<code>FileNotFoundError</code>) daima üste konur.'
        })}

        <div class="info-box">
          <strong>Problem 8 Özeti (Slayt 28–29 — Malzeme Gerilme Testi <code>calculate_stress(force_text, area_text)</code>):</strong>
          <ul class="styled-list">
            <li><code>calculate_stress("unknown", "0")</code> → İlk satırda <code>float("unknown")</code> patlar → <code>except ValueError</code> yakalar (bölmeye hiç ulaşmaz!): <strong>invalid reading</strong>.</li>
            <li><code>calculate_stress("300", "0")</code> → Sayıya çevrilir, <code>0 < 0</code> değildir, <code>300 / 0</code> satırında patlar → <code>except ZeroDivisionError</code> yakalar: <strong>Area must be nonzero.</strong></li>
            <li><code>calculate_stress("300", "1")</code> → Gerilme <code>300.0 MPa > 250</code> limitini aşar, kodun kendisi <code>raise ValueError("Stress exceeds...")</code> fırlatır ve yine <code>except ValueError</code> yakalar! (Cevap: <strong>A</strong>)</li>
          </ul>
        </div>

        ${renderCodeChallenge({
          id: 'w5-p910',
          title: 'Slayt 31–37 • try-else ve Problem 9 & 10: hydraulic_resistance()',
          prompt: 'Sayıya çevirme hatasını dış except ile, sıfır debi (bölme) hatasını ise else bloğunun içindeki iç (nested) try-except ile ayrı ayrı yakala.',
          code: `def hydraulic_resistance(dp_raw, q_raw):
    try:
        delta_p_pa = float(dp_raw)
        flow_m3_s = float(q_raw)
    except @@ValueError||Metin sayıya çevrilemediğinde oluşan hata@@:
        return "Inputs must be numeric."
    @@else:||try bloğu hatasız tamamlandığında çalışan blok@@
        try:
            resistance = delta_p_pa / flow_m3_s
        except @@ZeroDivisionError||Debi (flow_m3_s) sıfır olduğunda oluşan bölme hatası@@:
            return "Flow rate must be nonzero."
        return f"{resistance:.2f} Pa·s/m³"

print(hydraulic_resistance("abc", "2"))
print(hydraulic_resistance("120000", "0"))
print(hydraulic_resistance("120000", "2"))`,
          output: `Inputs must be numeric.
Flow rate must be nonzero.
60000.00 Pa·s/m³`,
          explanation: 'Problem 9\'da iç <code>try-except</code> yokken <code>("120000", "0")</code> çağrısı <code>else</code> içinde yakalanmamış (uncaught) <code>ZeroDivisionError</code> fırlatır. Problem 10\'da (Cevap E) bölme işlemi <code>else</code> içinde yuvalanmış (nested) <code>try-except ZeroDivisionError</code> içine alınarak iki hata mesajı tertemiz ayrılır.'
        })}
      `
    },
    {
      id: 'w5-t4',
      navTitle: '4. Debugging, pdb & Loglama (Prob 11–14)',
      title: '4. Sistematik Hata Ayıklama, pdb Komutları, Logging ve Problem 11–14',
      slideRef: 'Slayt 38–55',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi</strong>
          <strong>Traceback okurken en alttan başla!</strong> En alt satır <em>ne</em> patladığını (örn. <code>ZeroDivisionError</code>), hemen üstü <em>hangi dosya ve satırda</em> patladığını, daha yukarılar ise oraya hangi fonksiyon çağrılarıyla gelindiğini söyler. Kodun içine <code>breakpoint()</code> koyduğunda ise Python o satırda zamanı dondurur ve terminalden değişkenleri sorgulamana izin verir.
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>⌨️ 7 Temel Python Debugger (pdb) Komutu (Slayt 45)</h4>
            <ul class="styled-list">
              <li><code>n</code> (next): Fonksiyonun içine girmeden bir sonraki satırı çalıştır</li>
              <li><code>s</code> (step): Çağrılan fonksiyonun <strong>içine adım at</strong></li>
              <li><code>c</code> (continue): Sonraki breakpoint'e veya bitişe kadar devam et</li>
              <li><code>p variable</code> (print): Değişkenin o anki değerini göster</li>
              <li><code>l</code> (list): Civardaki kaynak kod satırlarını listele</li>
              <li><code>w</code> (where): Mevcut çağrı yığınını (call stack) göster</li>
              <li><code>q</code> (quit): Debugger'dan çık</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🛠️ Hangi Aracı Ne Zaman Kullanmalı? (Slayt 43–48)</h4>
            <ul class="styled-list">
              <li>Belirli bir noktada değişkenleri incelemek → <strong>Breakpoint</strong> (<code>breakpoint()</code>)</li>
              <li>Satır satır ilerlemek → <strong>Debugger</strong> (not: 5m × 12 birim = 60 yerine <code>5 + 12 = 17</code> yazılan kablo maliyet hatasını yakalatır, ama kodu kendi düzeltmez!)</li>
              <li>Uzun süre çalışan sistemde programı durdurmadan kayıt tutmak → <strong>Logs</strong> (<code>logging</code>)</li>
              <li>Küçük programda hızlı ara kontrol → <code>print()</code></li>
            </ul>
          </div>
        </div>

        ${renderCodeChallenge({
          id: 'w5-log',
          title: 'Slayt 44 & 46 • Logging ve Breakpoint Kullanımı',
          prompt: 'Bilgi (INFO) seviyesinde log yapılandırmasını, sıcaklık log kaydını ve debugger duraklatma çağrısını tamamla.',
          code: `import logging

logging.basicConfig(level=logging.@@INFO||Bilgi seviyesindeki logları aktif eden sabit@@)
temperature = 28
logging.@@info||INFO seviyesinde log mesajı yazan metot@@("Measured temperature: %s", temperature)

# Slayt 44: Kablo siparişi maliyet düzeltmesi (5 metre * 12 birim = 60)
length_m = 5
price_per_meter = 12
total_cost = @@length_m * price_per_meter|price_per_meter * length_m|Toplam maliyet için toplama yerine çarpma@@
# Kod çalışırken bu noktada duraklatmak için kullanılan yerleşik fonksiyon:
# @@breakpoint()||Python'da yerleşik hata ayıklayıcıyı başlatan fonksiyon@@
print("Total cost:", total_cost)`,
          output: `INFO:root:Measured temperature: 28
Total cost: 60`,
          explanation: '<code>logging.info("Measured temperature: %s", temperature)</code> programı duraklatmadan zaman/olay kaydı tutar.'
        })}

        ${renderCodeChallenge({
          id: 'w5-p11_14',
          title: 'Slayt 41–42 & 49–54 • Problem 11, 12, 13 ve 14 Çözümleri',
          prompt: 'Problem 11 & 13’teki N-1 aralık döngü sınırını, Problem 12’deki CSV string dönüşümünü ve Problem 14’teki sözlük anahtar kontrolünü tamamla.',
          code: `# Problem 11 & 13 (Slayt 41-42, 51-52): N ölçüm varsa N - 1 ardışık aralık vardır!
def interval_speeds(position_m, time_s):
    speeds = []
    for i in range(@@len(time_s) - 1||4 ölçüm için 0, 1, 2 indekslerini (3 aralık) üreten sınır@@):
        distance_change_m = position_m[i + 1] - position_m[i]
        time_change_s = time_s[i + 1] - time_s[i]
        speeds.append(distance_change_m / time_change_s)
    return speeds

print("Speeds:", interval_speeds([0.0, 2.0, 5.0, 9.0], [0.0, 1.0, 2.0, 4.0]))

# Problem 12 (Slayt 49-50): CSV'den string gelen sensör değerine kalibrasyon ofseti ekleme
raw_value = "23.4"
offset = 0.6
calibrated_value = @@float(raw_value)||String sensör değerini ondalıklı sayıya çevirme@@ + offset
print("Calibrated:", calibrated_value)

# Problem 14 (Slayt 53-54): KeyError önlemek için sözlükte anahtar var mı kontrolü
readings = {"S-01": 0.018, "S-02": 0.021, "S-03": 0.017}
selected_sensor = "S-04"
if @@selected_sensor in readings||Anahtarın sözlükte bulunup bulunmadığını kontrol eden ifade@@:
    print(readings[selected_sensor])
else:
    print("Error: sensor ID was not found.")`,
          output: `Speeds: [2.0, 3.0, 2.0]
Calibrated: 24.0
Error: sensor ID was not found.`,
          explanation: 'Problem 11\'de <code>len(time_s) - 2</code> son aralığı yutuyordu; Problem 13\'te <code>len(times)</code> son turda <code>i + 1</code> yüzünden <code>IndexError</code> patlatıyordu. Her ikisinin de doğrusu $N$ ölçüm için $N-1$ aralık yani <code>range(len(...) - 1)</code> yazmaktır!'
        })}
      `
    }
  ]
});
