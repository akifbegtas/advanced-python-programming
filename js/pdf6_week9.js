/* ==========================================================================
   PDF 6 — WEEK 9: FUNCTION STRUCTURE AND BEHAVIOR (23 SLIDES) — ★ DEEP-DIVE ★
   All 6 Parameter Forms (/, *, *args, **kwargs, defaults), Combining Rules,
   Lambdas, Callbacks (sorted, map, filter), and Questions 1–4 Complete
   ========================================================================== */
window.PDF_MODULES.push({
  id: 'week9',
  tabLabel: 'PDF 6 • Week 9 (Functions & Lambda)',
  shortTitle: 'PDF 6 • Week 9: Functions',
  badge: 'Week 9 • Function Structure and Behavior',
  title: 'Week 9: Fonksiyon Yapısı, Parametre Kapıları (/, *, *args, **kwargs) ve Lambda Callback’ler',
  slides: '23 Slayt',
  featured: true,
  desc: 'Python fonksiyonlarında 6 parametre biçiminin tam kuralları, hepsini tek imzada birleştirme sırası, isimsiz lambda fonksiyonları, sorted/map/filter callback mekanizması ve 4 kapsamlı mühendislik sorusu.',
  topics: [
    {
      id: 'w9-t1',
      navTitle: '1. Fonksiyonun Rolü & Çoklu Return',
      title: '1. SDLC’de Fonksiyonun Rolü ve Çoklu Değer Döndürme (Tuple Unpacking)',
      slideRef: 'Slayt 1–2',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi</strong>
          Fonksiyon, mühendislikteki bir hesaplama yöntemini veya sistem gereksinimini isimlendirilmiş, tekrar kullanılabilir ve tek başına test edilebilir bir kutuya koymaktır. Python'da <code>return power_W, current_A</code> yazdığında fonksiyon aslında <strong>iki elemanlı bir <code>tuple</code></strong> döndürür; çağırırken de <code>power_W, current_A = ...</code> diyerek bu paketi iki değişkene aynı anda açarsın (unpacking).
        </div>

        ${renderCodeChallenge({
          id: 'w9-c1',
          title: 'Slayt 2 • Güç ve Akımı Birlikte Döndüren Fonksiyon',
          prompt: 'Ohm yasasıyla akımı (V / R), gücü (V * I) ve iki değeri birden döndüren return satırını tamamla.',
          code: `def calculate_power_and_current(voltage_V: float, resistance_ohm: float):
    current_A = @@voltage_V / resistance_ohm||Akım formülü: I = V / R@@
    power_W = voltage_V * current_A
    return @@power_W, current_A||Önce güç, sonra akım olacak şekilde çoklu dönüş@@

power_W, current_A = calculate_power_and_current(24, 8)
print(f"Power: {power_W} W, Current: {current_A} A")`,
          output: `Power: 72.0 W, Current: 3.0 A`,
          explanation: '24 V ve 8 ohm için akım <code>24 / 8 = 3.0 A</code>, güç <code>24 * 3.0 = 72.0 W</code> bulunur ve sırasıyla <code>power_W</code> ile <code>current_A</code> değişkenlerine atanır.'
        })}
      `
    },
    {
      id: 'w9-t2',
      navTitle: '2. 6 Parametre Biçimi (/, *, *args, **kwargs)',
      title: '2. Python’un 6 Parametre Biçimi: / ve * Sınır Kapılarının Mantığı',
      slideRef: 'Slayt 3–9',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi — Tek Bakışta / ve * Şifresi</strong>
          Öğrencilerin en çok karıştırdığı <code>/</code> ve <code>*</code> işaretlerini iki güvenlik kapısı gibi düşün:
          <br>🚪 <strong><code>/</code> (Slash) Kapısının SOLU → Sadece Sırayla (Positional-Only):</strong> İsim yazmak YASAK! <code>def f(a, b, /):</code> dediğinde <code>f(10, 20)</code> çalışır, ama <code>f(a=10, b=20)</code> dersen <strong><code>TypeError</code></strong> yersin!
          <br>🛋️ <strong><code>/</code> ile <code>*</code> ARASI → Serbest Bölge (Positional-or-Keyword):</strong> İster sırayla <code>f(24, 8)</code>, ister isimle <code>f(voltage_V=24, resistance_ohm=8)</code> çağırabilirsin.
          <br>🚪 <strong><code>*</code> (Yıldız) Kapısının SAĞI → Sadece İsimle (Keyword-Only):</strong> İsimsiz göndermek YASAK! <code>def f(v, i, *, unit):</code> dediğinde <code>f(12, 2, unit="W")</code> şarttır; <code>f(12, 2, "W")</code> dersen <strong><code>TypeError</code></strong> yersin!
          <br>🎒 <strong><code>*args</code> → Fazla Konumsalları <code>tuple</code> Yapar:</strong> Kaç adet sayı geleceği belli değilse (örn. 3 sensör veya 50 sensör) hepsini bir <strong>demet (<code>tuple</code>)</strong> içine paketler.
          <br>🗂️ <strong><code>**kwargs</code> → Fazla İsimlileri <code>dict</code> Yapar:</strong> <code>pump_id="P-04", fluid="water"</code> gibi değişken ek bilgileri (metadata) bir <strong>sözlük (<code>dict</code>)</strong> içine paketler.
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Sıra</th><th>Parametre Türü</th><th>İmza Örneği</th><th>Çağrı Kuralı / İçerideki Tipi</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td><strong>Positional-only</strong></td><td><code>identifier, /</code></td><td>Yalnızca konumsal verilir; isim yazılırsa <code>TypeError</code>.</td></tr>
              <tr><td>2</td><td><strong>Positional-or-keyword</strong></td><td><code>force_N</code></td><td>Hem konumsal hem <code>force_N=...</code> ile verilebilir.</td></tr>
              <tr><td>3</td><td><strong>Defaulted</strong></td><td><code>factor=1.0</code></td><td>Atlanırsa varsayılan değer (<code>1.0</code>) kullanılır.</td></tr>
              <tr><td>4</td><td><strong>Arbitrary positional</strong></td><td><code>*additional_loads_N</code></td><td>Fazla konumsal argümanları <strong><code>tuple</code></strong> içinde toplar.</td></tr>
              <tr><td>5</td><td><strong>Keyword-only</strong></td><td><code>*, unit</code> (veya <code>*args</code> sonrası <code>unit</code>)</td><td>Yalnızca <code>unit="N"</code> gibi isimle verilebilir; konumsal verilirse <code>TypeError</code>.</td></tr>
              <tr><td>6</td><td><strong>Keyword-only w/ default</strong></td><td><code>precision=2</code></td><td>İsimle verilir, atlanırsa varsayılan <code>2</code> olur.</td></tr>
              <tr><td>7</td><td><strong>Arbitrary keyword</strong></td><td><code>**metadata</code></td><td>Fazla isimli argümanları <strong><code>dict</code></strong> içinde toplar (her zaman EN SONDA!).</td></tr>
            </tbody>
          </table>
        </div>

        ${renderCodeChallenge({
          id: 'w9-params1',
          title: 'Slayt 3–8 • Positional-Only (/), Default, *args, Keyword-Only (*) ve **kwargs Örnekleri',
          prompt: 'Slayt 3–8 arasındaki 5 fonksiyon tanımında anlatılan anahtar parametre işaretlerini tamamla.',
          code: `# 2.1 Positional-only (Slayt 3): force_N ve area_mm2 isimle çağrılamasın!
def calculate_stress(force_N, area_mm2, @@/||Solundaki parametreleri yalnızca konumsal (positional-only) yapan işaret@@):
    return force_N / area_mm2

# 2.3 Default value (Slayt 5): offset_C verilmezse 0.0 olsun
def calibrate_temperature(raw_C, @@offset_C=0.0||Varsayılan değeri 0.0 olan parametre@@):
    return raw_C + offset_C

# 2.4 Arbitrary positional *args (Slayt 6): İstendiği kadar sayıyı tuple içinde toplasın
def arithmetic_mean(@@*values||Fazladan tüm konumsal argümanları values adlı tuple'da toplayan parametre@@):
    if not values:
        raise ValueError("At least one value is required.")
    return sum(values) / len(values)

# 2.5 Keyword-only (Slayt 7): unit parametresi MUTLAKA unit="W" diye isimle verilsin!
def calculate_power(voltage, current, @@*||Sağındaki parametreleri keyword-only yapan tekil işaret@@, unit):
    return voltage * current, unit

# 2.6 Arbitrary keyword **kwargs (Slayt 8): Ekstra isimli bilgileri sözlükte toplasın
def record_test_point(flow_m3_s, pressure_kPa, @@**metadata||Fazladan isimli argümanları metadata adlı sözlükte toplayan parametre@@):
    return {"flow": flow_m3_s, "pressure": pressure_kPa, "meta": metadata}

print(calculate_stress(18000, 120))
print(arithmetic_mean(2.1, 2.4, 2.7))
print(calculate_power(12, 2, unit="W"))`,
          output: `150.0
2.4
(24, 'W')`,
          explanation: 'Dikkat: <code>calculate_stress(force_N=18000, area_mm2=120)</code> veya <code>calculate_power(12, 2, "W")</code> çağrılarının ikisi de <code>TypeError</code> fırlatır!'
        })}

        ${renderCodeChallenge({
          id: 'w9-params-all',
          title: 'Slayt 9 • Tüm Parametre Biçimlerini Tek Fonksiyonda Birleştirme (engineering_operation)',
          prompt: 'Slayt 9’daki genel dizilim kuralına göre identifier’ı positional-only, additional_loads_N’i *args ve metadata’yı **kwargs yapacak şekilde imzayı tamamla.',
          code: `def engineering_operation(
    identifier,
    @@/||identifier'ı positional-only yapan işaret@@,
    force_N,
    factor=1.0,
    @@*additional_loads_N||Ekstra konumsal yükleri tuple olarak toplayan ve sağındakileri keyword-only yapan parametre@@,
    unit,
    precision=2,
    @@**metadata||Ekstra isimli argümanları en sonda dict olarak toplayan parametre@@
):
    total_N = (force_N + sum(additional_loads_N)) * factor
    return f"{identifier}: {total_N:.{precision}f} {unit}", metadata

print(engineering_operation("TEST-1", 100, 1.5, 20, 30, unit="N", operator="Aysun"))`,
          output: `('TEST-1: 225.00 N', {'operator': 'Aysun'})`,
          explanation: 'Burada <code>*additional_loads_N</code> zaten bir yıldız (<code>*</code>) içerdiği için ondan sonra gelen <code>unit</code> ve <code>precision=2</code> otomatik olarak <strong>keyword-only</strong> olur (araya ikinci bir çıplak <code>*</code> daha yazılmaz!).'
        })}
      `
    },
    {
      id: 'w9-t3',
      navTitle: '3. Lambda & Callbacks (sorted/map/filter)',
      title: '3. Lambda Fonksiyonları ve Callback Mekanizması (sorted, map, filter)',
      slideRef: 'Slayt 10–14',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi</strong>
          <strong>Lambda</strong>, tek satırlık "kullan-at" isimsiz fonksiyondur: <code>lambda x: x**2</code> yazmak <code>def square(x): return x**2</code> ile aynı işi yapar ama içinde <strong><code>return</code> kelimesi YAZILMAZ</strong> (ifadenin sonucu otomatik döner) ve çok satırlı döngü/blok alamaz.
          <br><br><strong>Callback (Geri Çağırım) Nedir? (Slayt 14):</strong> Bir lambda tek başına otomatik olarak callback değildir! Onu başka bir ana fonksiyona (<code>sorted</code>, <code>map</code>, <code>filter</code>) <em>"Al bu küçük kuralı, listedeki her eleman için sen içeride çağır"</em> diye parametre olarak verdiğinde <strong>callback</strong> olur:
          <br>• <strong><code>sorted(veri, key=lambda x: ...)</code></strong> → Elemanı neye göre sıralayacağını (sıralama anahtarını) ister.
          <br>• <strong><code>map(lambda x: ..., veri)</code></strong> → Her elemana hangi matematiksel/metinsel dönüşümü uygulayacağını ister (eleman sayısı değişmez).
          <br>• <strong><code>filter(lambda x: ..., veri)</code></strong> → Her eleman için <code>True</code> / <code>False</code> döndüren bir elek koşulu ister (sadece <code>True</code> olanlar kalır!).
        </div>

        ${renderCodeChallenge({
          id: 'w9-lambda-cb',
          title: 'Slayt 10–13 • Lambda Tanımı ve sorted(), map(), filter() Callback Örnekleri',
          prompt: 'Kare alan lambda’yı, sorted key parametresini, I = 2V dönüşümü yapan map çağrısını ve 25 °C üstünü süzen filter koşulunu tamamla.',
          code: `# Slayt 10: Kısa anonim kare alma fonksiyonu
square = @@lambda x: x**2|lambda x: x ** 2|x parametresini alıp karesini döndüren lambda ifadesi@@

# Slayt 11: sorted() ile callback
measurements = [8.5, 3.2, 6.7]
ordered = sorted(measurements, @@key=lambda value: value||sorted fonksiyonuna sıralama ölçütünü veren parametre ve lambda@@)

# Slayt 12: map() ile her gerilim için I = 2 * V hesaplama
voltages = [0.5, 1.0, 1.5]
currents = list(@@map||Listedeki her elemana callback uygulayan fonksiyon@@(lambda voltage: 2 * voltage, voltages))

# Slayt 13: filter() ile 25 °C'den büyük sıcaklıkları seçme
temperatures = [18, 24, 31, 16, 42]
high_temperatures = list(@@filter||Koşulu True çıkan elemanları tutan fonksiyon@@(@@lambda temperature: temperature > 25||Sıcaklığın 25'ten büyük olup olmadığını döndüren lambda@@, temperatures))

print("Ordered:", ordered)
print("Currents:", currents)
print("High temps:", high_temperatures)`,
          output: `Ordered: [3.2, 6.7, 8.5]
Currents: [1.0, 2.0, 3.0]
High temps: [31, 42]`,
          explanation: 'Python 3\'te <code>map()</code> ve <code>filter()</code> tembel (lazy) birer iterator döndürdüğü için sonuçları liste olarak görmek ve ekrana basmak üzere dışına <code>list(...)</code> sarılır.'
        })}
      `
    },
    {
      id: 'w9-q1',
      navTitle: '4. Question 1: EKG Nabız (Positional-Only)',
      title: '4. Question 1 — EKG RR Aralığından Kalp Atım Hızı (Positional-Only + map + filter)',
      slideRef: 'Slayt 15–16',
      render: () => `
        <p style="font-size:0.92rem;margin-bottom:0.45rem;">
          <strong>Soru:</strong> Bir EKG sistemi ardışık iki R-tepesi arasındaki süreyi (RR aralığı, saniye) ölçüyor. Kalp atım hızı (bpm):
        </p>
        <div class="formula-pill">HR = 60 / RR</div>
        <p style="font-size:0.91rem;margin:0.45rem 0;">
          <strong>İstenenler:</strong> Positional-only (yalnızca konumsal) bir <code>heart_rate</code> fonksiyonu tanımla, <code>[0.8, 0.6, 1.0, 0.5]</code> için hızları hesapla ve <code>lambda</code> callback ile <strong>100 bpm'den büyük</strong> hızları seç.
        </p>

        <div class="warn-box">
          <strong>Slayt 15'teki 3 Hata Kontrolü Sorusunun Cevabı:</strong>
          <ul class="styled-list">
            <li>RR aralığı <code>0</code> verilirse? → <code>if rr_seconds <= 0:</code> kontrolümüz devreye girer ve <strong><code>ValueError("RR interval must be positive.")</code></strong> fırlatır.</li>
            <li>Fonksiyon <code>heart_rate(rr_seconds=0.8)</code> diye isimle çağrılırsa? → Tanımda <code>/</code> olduğu için (positional-only) Python <strong><code>TypeError</code></strong> fırlatır!</li>
            <li>Aralık <code>"0.8"</code> string olarak verilirse? → <code>isinstance(rr_seconds, (int, float))</code> kontrolümüz yakalar ve <strong><code>TypeError("RR interval must be numeric.")</code></strong> fırlatır.</li>
          </ul>
        </div>

        ${renderCodeChallenge({
          id: 'w9-prob1',
          title: 'Slayt 16 • Question 1 Çözümü: heart_rate(rr_seconds, /)',
          prompt: 'Positional-only işaretini, pozitiflik kontrolünü, map ile tüm hızları hesaplamayı ve 100 bpm üstünü filtreleyen lambda’yı tamamla.',
          code: `def heart_rate(rr_seconds, @@/||rr_seconds parametresini positional-only yapan işaret@@):
    if not isinstance(rr_seconds, (int, float)):
        raise TypeError("RR interval must be numeric.")
    if @@rr_seconds <= 0||Sıfır veya negatif RR süresini reddeden koşul@@:
        raise ValueError("RR interval must be positive.")

    return 60 / rr_seconds

rr_intervals = [0.8, 0.6, 1.0, 0.5]

rates = list(@@map(heart_rate, rr_intervals)||heart_rate fonksiyonunu listedeki her RR değerine uygulayan map çağrısı@@)
high_rates = list(filter(@@lambda rate: rate > 100||100 bpm'den kesin büyük olan hızları seçen lambda@@, rates))

print("Heart rates:", rates)
print("Rates above 100 bpm:", high_rates)`,
          output: `Heart rates: [75.0, 100.0, 60.0, 120.0]
Rates above 100 bpm: [120.0]`,
          explanation: 'Dikkat: <code>0.6 s</code> için hız <code>60 / 0.6 = 100.0 bpm</code> çıkar. Soru "greater than 100 bpm" (<code>> 100</code>) dediği için 100.0 dahil edilmez, yalnızca <code>0.5 s → 120.0 bpm</code> seçilir!'
        })}
      `
    },
    {
      id: 'w9-q2',
      navTitle: '5. Question 2: Üretim Hattı (*args + filter)',
      title: '5. Question 2 — Üretim Hattı Sıcaklık Ortalaması (*args + all() + Liste Açma)',
      slideRef: 'Slayt 17–18',
      render: () => `
        <p style="font-size:0.92rem;margin-bottom:0.5rem;">
          <strong>Soru:</strong> Üretim hattında <code>[79, 81, 82, 105] °C</code> ölçülmüştür. <strong>70 °C ile 100 °C arası (sınırlar dahil / inclusive)</strong> kabul edilebilirdir. İstendiği kadar ölçüm alabilen <code>*args</code> tabanlı bir ortalama fonksiyonu yaz, <code>lambda</code> ile geçerli aralığı seç ve ortalamayı hesapla.
        </p>

        <div class="eli5-box">
          <strong class="eli5-badge">Çok Kritik Detay — Çağırırken Neden *valid_readings Yazıyoruz?</strong>
          <code>def mean_temperature(*readings):</code> fonksiyonu tek tek sayılar bekler: <code>mean_temperature(79, 81, 82)</code> gibi. Eğer elindeki listeyi yıldızsız <code>mean_temperature(valid_readings)</code> diye gönderirsen, içeride <code>readings = ([79, 81, 82],)</code> şeklinde <strong>tek elemanlı bir tuple içinde liste</strong> oluşur ve <code>isinstance(value, (int, float))</code> kontrolünden <code>TypeError</code> ile patlar! Çağırırken başına koyduğumuz <strong><code>*valid_readings</code></strong> yıldızı listeyi paketinden çıkarıp elemanları tek tek içeri serper!
        </div>

        ${renderCodeChallenge({
          id: 'w9-prob2',
          title: 'Slayt 18 • Question 2 Çözümü: mean_temperature(*readings)',
          prompt: '*args parametresini, tüm elemanların sayısal olduğunu doğrulayan all(...) kontrolünü, [70, 100] kapalı aralık lambda’sını ve liste açma (*valid_readings) çağrısını tamamla.',
          code: `def mean_temperature(@@*readings||İstendiği kadar sıcaklık argümanını tuple olarak toplayan parametre@@):
    if len(readings) == 0:
        raise ValueError("At least one reading is required.")

    if not @@all||Üreteçteki tüm elemanlar True ise True döndüren yerleşik fonksiyon@@(isinstance(value, (int, float)) for value in readings):
        raise TypeError("All readings must be numeric.")

    return sum(readings) / len(readings)

readings = [79, 81, 82, 105]

valid_readings = list(
    filter(@@lambda temperature: 70 <= temperature <= 100||70 ile 100 derece arasını (70 ve 100 dahil) seçen lambda@@, readings))

average = mean_temperature(@@*valid_readings||valid_readings listesinin elemanlarını açarak (unpack) fonksiyona gönderen ifade@@)

print("Acceptable readings:", valid_readings)
print(f"Mean temperature: {average:.2f} °C")`,
          output: `Acceptable readings: [79, 81, 82]
Mean temperature: 80.67 °C`,
          explanation: 'Hata durumları: Fonksiyona hiç argüman verilmezse <code>ValueError</code>; içlerinden biri sayısal değilse (veya liste yıldızsız gönderilirse) <code>TypeError</code> fırlatılır. <code>(79 + 81 + 82) / 3 = 80.67 °C</code>.'
        })}
      `
    },
    {
      id: 'w9-q34',
      navTitle: '6. Question 3 & 4: Paket Hızı & Motor Verimi',
      title: '6. Question 3 (Veri Paketi Hızı) ve Question 4 (Elektrik Motoru Verimi — **kwargs + sorted)',
      slideRef: 'Slayt 19–23',
      render: () => `
        <p style="font-size:0.91rem;margin-bottom:0.5rem;">
          <strong>Question 3 (Slayt 19–20):</strong> Veri paketleri için aktarım hızı $R(\\text{Mbit/s}) = \\dfrac{\\text{bytes} \\times 8}{\\text{seconds} \\times 1,000,000}$. Fonksiyon <strong>positional-or-keyword</strong> parametre alacak, <code>map</code> içindeki <code>lambda</code> sözlükteki değerleri isimli argüman olarak gönderecek ve <strong>en az 18 Mbit/s</strong> (<code>>= 18</code>) olanlar seçilecek.
          <br><em>Hata Durumları:</em> Veri boyutu negatifse → <code>ValueError</code>; Süre sıfır veya negatifse → <code>ValueError</code>; Zorunlu bir argüman eksikse → <code>TypeError</code>.
        </p>

        ${renderCodeChallenge({
          id: 'w9-prob3',
          title: 'Slayt 20 • Question 3 Çözümü: data_rate_mbps()',
          prompt: 'Mbit/s dönüşüm formülünü, paket sözlüğünden fonksiyonu çağıran map lambda’sını ve en az 18 Mbit/s filtresini tamamla.',
          code: `def data_rate_mbps(data_bytes, duration_seconds):
    if not isinstance(data_bytes, (int, float)):
        raise TypeError("Data size must be numeric.")
    if not isinstance(duration_seconds, (int, float)):
        raise TypeError("Duration must be numeric.")
    if data_bytes < 0:
        raise ValueError("Data size cannot be negative.")
    if duration_seconds <= 0:
        raise ValueError("Duration must be positive.")

    return @@data_bytes * 8 / duration_seconds / 1_000_000|(data_bytes * 8) / (duration_seconds * 1_000_000)|Baytı bite çevirip (*8) saniye ve 1.000.000'a bölen formül@@

packets = [
    {"bytes": 2_000_000, "seconds": 0.8},
    {"bytes": 1_000_000, "seconds": 0.5}]

rates = list(map(
    lambda packet: data_rate_mbps(
        data_bytes=@@packet["bytes"]||Sözlükten bayt değerini okuma@@,
        duration_seconds=@@packet["seconds"]||Sözlükten saniye değerini okuma@@),
    packets))

fast_rates = list(filter(@@lambda rate: rate >= 18||En az 18 Mbit/s (18 dahil) olan hızları seçen lambda@@, rates))

print("Packet rates:", rates)
print("Rates of at least 18 Mbit/s:", fast_rates)`,
          output: `Packet rates: [20.0, 16.0]
Rates of at least 18 Mbit/s: [20.0]`,
          explanation: '1. paket: <code>2,000,000 * 8 / (0.8 * 1,000,000) = 20.0 Mbit/s</code>. 2. paket: <code>1,000,000 * 8 / (0.5 * 1,000,000) = 16.0 Mbit/s</code>.'
        })}

        <div class="info-box" style="margin-top:1.1rem;">
          <strong>Question 4 (Slayt 21–23) — Elektrik Motoru Verimi $\\eta(\\%) = (\\text{output} / \\text{input}) \\times 100$:</strong>
          <code>motor_test(output_power_W, input_power_W, **test_details)</code> fonksiyonu ek bilgileri (<code>test_id="M-1", speed_rpm=1450</code>) <code>**test_details</code> sözlüğünde saklar ve <code>{"efficiency_percent": efficiency, "details": test_details}</code> sözlüğü döndürür. Ardından <code>sorted()</code> ve <code>lambda</code> ile verimi en düşükten en yükseğe sıralanır.
          <br><strong>Slayt 22 Görev 4 — Geçersiz Durumların İstisnaları:</strong>
          ① Giriş gücü $\\le 0$ → <strong><code>ValueError</code></strong> •
          ② Çıkış gücü $< 0$ → <strong><code>ValueError</code></strong> •
          ③ Zorunlu argüman eksik → <strong><code>TypeError</code></strong> •
          ④ Sıralama callback'ine gelen kayıtta <code>"efficiency_percent"</code> anahtarı yoksa → <strong><code>KeyError</code></strong>!
        </div>

        ${renderCodeChallenge({
          id: 'w9-prob4',
          title: 'Slayt 23 • Question 4 Çözümü: motor_test(..., **test_details) ve sorted() Callback',
          prompt: 'Ekstra test bilgilerini toplayan **kwargs parametresini, verim yüzdesi formülünü ve sözlük listesini efficiency_percent değerine göre sıralayan key lambda’sını tamamla.',
          code: `def motor_test(output_power_W, input_power_W, @@**test_details||test_id ve speed_rpm gibi ek bilgileri sözlük olarak toplayan parametre@@):
    if input_power_W <= 0:
        raise ValueError("Input power must be positive.")
    if output_power_W < 0:
        raise ValueError("Output power cannot be negative.")
    efficiency = @@output_power_W / input_power_W * 100|(output_power_W / input_power_W) * 100|Verim yüzdesi formülü: (çıkış / giriş) * 100@@
    return {
        "efficiency_percent": efficiency,
        "details": test_details}

tests = [
    motor_test(5000, 6250, test_id="M-1", speed_rpm=1450),
    motor_test(4500, 6000, test_id="M-2", speed_rpm=1400)]

ordered_tests = sorted(
    tests,
    @@key=lambda test: test["efficiency_percent"]||Her test sözlüğünün 'efficiency_percent' değerine göre küçükten büyüğe sıralayan parametre@@)

for test in ordered_tests:
    print(test["details"]["test_id"], f": {test['efficiency_percent']:.1f}%")`,
          output: `M-2 : 75.0%
M-1 : 80.0%`,
          explanation: 'M-1 verimi <code>5000 / 6250 * 100 = %80.0</code>, M-2 verimi <code>4500 / 6000 * 100 = %75.0</code>\'dır. <code>sorted()</code> varsayılan olarak küçükten büyüğe sıraladığı için önce M-2 (%75.0), sonra M-1 (%80.0) yazdırılır.'
        })}
      `
    }
  ]
});
