/* ==========================================================================
   PDF 2 — WEEK 4: PYTHON ERRORS (27 SLIDES)
   3 Error Types, All 26 Exception Names Table, Problems 1–4 Interactive
   ========================================================================== */
window.PDF_MODULES.push({
  id: 'week4',
  tabLabel: 'PDF 2 • Week 4 (Python Errors)',
  shortTitle: 'PDF 2 • Week 4: Python Errors',
  badge: 'Week 4 • Python Errors',
  title: 'Python Hataları ve Hata Sınıflandırması (Python Errors)',
  slides: '27 Slayt',
  featured: false,
  desc: 'SyntaxError, Runtime Error ve Logic Error ayrımı; Python’daki 26 temel istisna (exception) türünün tam tablosu ve sensör, elektrik direnci, ağırlıklı ortalama ve web servisi logları üzerine 4 mühendislik problemi.',
  topics: [
    {
      id: 'w4-t1',
      navTitle: '1. Temel Terimler & 3 Hata Türü',
      title: '1. Temel Terimler ve 3 Ana Hata Kategorisi',
      slideRef: 'Slayt 1–7',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi</strong>
          Üç hata türünü yemek tarifine benzet:
          <br>1️⃣ <strong>SyntaxError (Yazım Hatası):</strong> Tarifte cümlenin yarısı silinmiş, Türkçe kuralları bozuk — aşçı daha ocağı bile yakmadan <em>"Ben bu cümleyi okuyamıyorum!"</em> deyip durur.
          <br>2️⃣ <strong>Runtime Error (Çalışma Zamanı Hatası):</strong> Tarif düzgün yazılmış, aşçı yemeği yapmaya başlar ama 3. adımda <em>"0 yumurtaya böl"</em> yazar — çalışırken patlar!
          <br>3️⃣ <strong>Logic Error (Mantık Hatası):</strong> En sinsisidir! Tarif kurallı, aşçı hiç itiraz etmeden yemeği pişirir, hata mesajı çıkmaz ama tuz yerine şeker yazıldığı için sonuç yanlış çıkar!
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>📌 4 Temel Terim (Slayt 6)</h4>
            <ul class="styled-list">
              <li><strong>Exception:</strong> Python'un çalışma sırasında fırlattığı hata durumu.</li>
              <li><strong>Traceback:</strong> Çağrı yolunu (call path) ve hatanın patladığı satırı gösteren rapor.</li>
              <li><strong>Debugger:</strong> Programı duraklatıp değişkenlerin içini inceleten araç.</li>
              <li><strong>Breakpoint:</strong> Kodun bilerek duraklatılması için seçtiğimiz satır/nokta.</li>
            </ul>
          </div>
          <div class="mini-card">
            <h4>🧭 Nasıl Ayırt Ederiz? (Slayt 7)</h4>
            <ul class="styled-list">
              <li><strong>SyntaxError:</strong> Program çalışmaya <strong>başlamadan önce</strong> (parsing aşamasında) durur. Örn: <code>if</code> sonunda <code>:</code> unutmak.</li>
              <li><strong>Runtime Error:</strong> Yazım geçerlidir, çalışırken imkânsız bir işlemde durur. Örn: <code>8 / 0</code>.</li>
              <li><strong>Logic Error:</strong> Hata fırlatmaz! Beklenen sonuç (expected) ile üretilen sonucu (actual) karşılaştırarak yakalanır.</li>
            </ul>
          </div>
        </div>
      `
    },
    {
      id: 'w4-t2',
      navTitle: '2. 26 Python Hatası Tam Tablo',
      title: '2. Yaygın Python Hata İsimleri (Slayttaki 26 Hatanın Tamamı)',
      slideRef: 'Slayt 8–12',
      render: () => `
        <p style="font-size:0.9rem;margin-bottom:0.6rem;">
          Slayt 8–12 arasındaki tabloda yer alan <strong>26 Python istisnasının tamamı</strong>, düz anlamları ve slayttaki birebir örnekleriyle aşağıdadır (sınavda kod verip <em>"ilk hangi hatayı fırlatır?"</em> diye sorulur):
        </p>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Hata Adı (Exception)</th><th>Ne Anlama Gelir?</th><th>Slayttaki Örnek</th></tr>
            </thead>
            <tbody>
              <tr><td><code>SyntaxError</code></td><td>Python kodun yazım yapısını çözemez (eksik <code>:</code>, kapanmamış parantez).</td><td><code>if temperature > 80</code> (<code>:</code> eksik)</td></tr>
              <tr><td><code>IndentationError</code></td><td>Girinti (boşluk) blok yapısına uymaz.</td><td><code>if True:</code> altında girintisiz <code>print("Hello")</code></td></tr>
              <tr><td><code>TabError</code></td><td>Aynı blokta Tab ve Space girintileri karıştırılmıştır.</td><td>Fonksiyon içinde bazı satırlar Tab, bazıları Space</td></tr>
              <tr><td><code>TypeError</code></td><td>İşleme uygunsuz <strong>veri tipi</strong> verilmiştir (veya yanlış argüman sayısı).</td><td><code>3 + "ms"</code></td></tr>
              <tr><td><code>ValueError</code></td><td>Veri tipi doğrudur ama <strong>içindeki değer</strong> uygunsuzdur.</td><td><code>int("abc")</code></td></tr>
              <tr><td><code>ZeroDivisionError</code></td><td><code>/</code>, <code>//</code> veya <code>%</code> işleminde bölen sıfırdır.</td><td><code>8 / 0</code></td></tr>
              <tr><td><code>IndexError</code></td><td>Liste/tuple/string indeksi geçerli aralığın dışındadır.</td><td><code>[4, 9][5]</code></td></tr>
              <tr><td><code>KeyError</code></td><td>Sözlükte (dict) istenen anahtar yoktur.</td><td><code>{"id": 7}["name"]</code></td></tr>
              <tr><td><code>NameError</code></td><td>Tanımlanmamış veya yanlış yazılmış değişken adı kullanılmıştır.</td><td>Tanımsız <code>print(sensor_value)</code></td></tr>
              <tr><td><code>UnboundLocalError</code></td><td>Fonksiyon içinde yerel (local) sayılan değişken değer atanmadan okunmuştur.</td><td><code>def f(): x += 1</code> çağrısı</td></tr>
              <tr><td><code>AttributeError</code></td><td>Nesnenin öyle bir metodu veya özelliği yoktur (sıklıkla <code>None</code> üzerinde).</td><td><code>None.append(10)</code></td></tr>
              <tr><td><code>FileNotFoundError</code></td><td>İstenen dosya veya klasör mevcut değildir.</td><td>Olmayan dosyada <code>open("missing.csv", "r")</code></td></tr>
              <tr><td><code>FileExistsError</code></td><td>Yeni dosya şart koşulan <code>"x"</code> kipinde dosya zaten vardır.</td><td>Var olan dosyada <code>open("results.txt", "x")</code></td></tr>
              <tr><td><code>PermissionError</code></td><td>İşletim sistemi okuma/yazma/silme yetkisini reddeder.</td><td><code>open("protected.txt", "w")</code></td></tr>
              <tr><td><code>IsADirectoryError</code></td><td>Dosya beklenirken klasör açılmaya çalışılmıştır.</td><td>Klasör olan yolda <code>open("reports", "r")</code></td></tr>
              <tr><td><code>NotADirectoryError</code></td><td>Yolun ara parçası klasör sanılmıştır ama normal dosyadır.</td><td><code>open("data.txt/results.csv")</code></td></tr>
              <tr><td><code>ModuleNotFoundError</code></td><td><code>import</code> edilen modül/paket bulunamaz.</td><td><code>import module_that_does_not_exist</code></td></tr>
              <tr><td><code>ImportError</code></td><td>Modül bulunur ama içinden istenen isim çekilemez (veya döngüsel import).</td><td><code>from math import missing_function</code></td></tr>
              <tr><td><code>UnicodeDecodeError</code></td><td>Byte dizisi seçilen kodlamayla (örn. UTF-8) metne çevrilemez.</td><td><code>b"\\xff".decode("utf-8")</code></td></tr>
              <tr><td><code>UnicodeEncodeError</code></td><td>Metindeki karakter hedef kodlamada (örn. ASCII) karşılık bulamaz.</td><td><code>"ğ".encode("ascii")</code></td></tr>
              <tr><td><code>OverflowError</code></td><td>Sayısal hesaplama desteklenen kayan nokta (float) sınırını aşar.</td><td><code>math.exp(1000)</code></td></tr>
              <tr><td><code>RecursionError</code></td><td>Öz-yinelemeli (recursive) fonksiyon Python çağrı derinlik sınırını aşar.</td><td>Durma koşulsuz <code>def f(): return f()</code></td></tr>
              <tr><td><code>AssertionError</code></td><td><code>assert</code> doğrulama koşulu <code>False</code> çıkar.</td><td><code>assert 5 > 10</code></td></tr>
              <tr><td><code>StopIteration</code></td><td>Tükenmiş bir iterator üzerinde varsayılansız <code>next()</code> çağrılır.</td><td><code>next(iter([]))</code></td></tr>
              <tr><td><code>EOFError</code></td><td>Girdi akışı bitmişken <code>input()</code> veri bekler.</td><td>Veri kalmadığında <code>input("Enter a value: ")</code></td></tr>
              <tr><td><code>KeyboardInterrupt</code></td><td>Kullanıcı çalışan programı klavyeden (<code>Ctrl+C</code>) keser.</td><td>Sonsuz döngüyü <code>Ctrl+C</code> ile durdurmak</td></tr>
            </tbody>
          </table>
        </div>
        <div class="warn-box">
          <strong>🔥 Sınav Tuzağı — <code>TypeError</code> vs <code>ValueError</code> Farkı:</strong>
          <code>float("abc")</code> → <code>float()</code> fonksiyonu zaten metin (<code>str</code>) kabul edebilir, yani <strong>tip uygun ama değer sayı değil</strong> → <code>ValueError</code>!
          Ama <code>0 + "120"</code> → <code>+</code> operatörü <code>int</code> ile <code>str</code> tiplerini hiç toplayamaz, metnin içinde rakam yazsa bile <strong>tipler uyumsuz</strong> → <code>TypeError</code>!
        </div>
      `
    },
    {
      id: 'w4-t3',
      navTitle: '3. Problem 1: Sensör Isınma (SyntaxError)',
      title: '3. Problem 1 — Sensör Aşırı Isınma Tespiti (SyntaxError & Sınır Değer)',
      slideRef: 'Slayt 13–15',
      render: () => `
        <p style="font-size:0.91rem;margin-bottom:0.6rem;">
          <strong>Senaryo:</strong> Birden fazla sıcaklık sensöründen gelen ölçümlerde <strong>80 °C'yi aşan</strong> (<code>exceed 80 °C</code>) sensörlerin kimliklerini döndüren fonksiyon yazılıyor. <strong>Tam 80 °C olan sensör uyarı üretmemelidir.</strong>
        </p>
        <div class="info-box">
          <strong>Hata Analizi (Slayt 14):</strong> Hatalı satır <code>if temperature_c > limit_c</code> satırıdır çünkü sonunda iki nokta üst üste (<code>:</code>) eksiktir. Bu bir <strong>Syntax error</strong> kategorisidir ve Python daha sensörleri hiç okumadan <code>SyntaxError: expected ':'</code> fırlatır.
        </div>

        ${renderCodeChallenge({
          id: 'w4-p1',
          title: 'Slayt 13–15 • Problem 1: find_overheated()',
          prompt: 'Sözlükteki (id, sıcaklık) çiftlerini gezen metodu, tam 80 °C’de uyarı vermeyecek karşılaştırma koşulunu (iki nokta dahil!) tamamla.',
          code: `def find_overheated(readings, limit_c=80):
    alerts = []

    for sensor_id, temperature_c in readings.@@items()||Sözlükteki anahtar ve değerleri birlikte döndüren metot@@:
        if @@temperature_c > limit_c:|temperature_c>limit_c:|Sıcaklığın limiti aşma koşulu ve blok başlatan ':' işareti@@
            alerts.append(sensor_id)

    return alerts

temperatures = {
    "S1": 78,
    "S2": 80,
    "S3": 84,
    "S4": 91}

alerts = find_overheated(temperatures)
print("Overheated sensors:", alerts)`,
          output: `Overheated sensors: ['S3', 'S4']`,
          explanation: '<code>>=</code> değil <code>></code> kullanıldığı için <code>S2: 80</code> sınır değerde kalır ve listeye girmez; yalnızca 80\'i aşan <code>S3</code> ve <code>S4</code> döner.'
        })}
      `
    },
    {
      id: 'w4-t4',
      navTitle: '4. Problem 2: Direnç Hesabı (ZeroDivisionError)',
      title: '4. Problem 2 — Elektrik Direnç Hesabı R = V / I (Runtime Error)',
      slideRef: 'Slayt 16–19',
      render: () => `
        <p style="font-size:0.91rem;margin-bottom:0.6rem;">
          <strong>Senaryo:</strong> $R = V / I$ formülüyle <code>[(12, 2), (9, 0), (24, 3)]</code> ölçümleri işleniyor. Hatalı kodda 2. örnekteki <code>(9, 0)</code> için <code>9 / 0</code> denendiğinde <strong>Runtime error</strong> (<code>ZeroDivisionError: division by zero</code>) oluşur ve program çöktüğü için 3. örnek (<code>24 / 3 = 8.0</code>) hiç işlenemez!
        </p>

        ${renderCodeChallenge({
          id: 'w4-p2',
          title: 'Slayt 19 • Problem 2: Sıfır Akımı Güvenli Atlayarak Direnç Hesaplama',
          prompt: 'Akım sıfırsa uyarı basıp None döndür; ana döngüde de yalnızca None olmayan geçerli sonuçları listeye ekle.',
          code: `def calculate_resistance(voltage_v, current_a):
    if @@current_a == 0||Akımın sıfır olma kontrolü@@:
        print("Invalid measurement: Current cannot be zero.")
        return @@None||Geçersiz ölçümü temsil eden boş Python nesnesi@@

    return voltage_v / current_a

samples = [(12, 2), (9, 0), (24, 3)]
resistances = []
sample_number = 1

for voltage_v, current_a in samples:
    print(f"Processing sample {sample_number}")
    resistance = calculate_resistance(voltage_v, current_a)

    if @@resistance is not None|resistance != None|Dönen sonucun None olmadığını kontrol eden ifade@@:
        resistances.append(resistance)
        print(f"Resistance: {resistance:.2f} ohm")

    sample_number += 1

print("Valid resistances:", resistances)`,
          output: `Processing sample 1
Resistance: 6.00 ohm
Processing sample 2
Invalid measurement: Current cannot be zero.
Processing sample 3
Resistance: 8.00 ohm
Valid resistances: [6.0, 8.0]`,
          explanation: 'Bölmeden önce <code>if current_a == 0: return None</code> kontrolü yapmak (önleyici doğrulama), 2. örnekte çökmeden uyarı verip 3. örneğe devam etmemizi sağlar.'
        })}
      `
    },
    {
      id: 'w4-t5',
      navTitle: '5. Problem 3: Ağırlıklı Ortalama (Logic Error)',
      title: '5. Problem 3 — Sensör Ağırlıklı Ortalaması (Logic Error & Girdi Doğrulama)',
      slideRef: 'Slayt 20–23',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi</strong>
          Üniversite genel not ortalamanı (GANO) hesaplarken <code>(Not × Kredi)</code> toplamını <strong>ders sayısına</strong> mı bölersin, yoksa <strong>toplam krediye</strong> mi? Toplam krediye bölersin! Hatalı kodda pay doğru hesaplanmış (<code>10*1 + 20*2 + 30*3 = 140</code>) ama paydada ağırlıkların toplamı (<code>1+2+3 = 6</code>) yerine eleman sayısına (<code>len(readings) = 3</code>) bölündüğü için Python hiç hata vermeden yanlış sonuç (<code>46.67</code> yerine doğrusu <code>23.33</code>) üretiyor. İşte bu saf bir <strong>Logic Error</strong>'dur!
        </div>

        ${renderCodeChallenge({
          id: 'w4-p3',
          title: 'Slayt 20–23 • Problem 3: Doğrulamalı weighted_average()',
          prompt: 'Slayt 20’de istenen doğrulamaları (eşit uzunluk, negatif ağırlık yasağı, sıfır toplam ağırlık) ve doğru paydayı tamamla.',
          code: `def weighted_average(readings, weights):
    if len(readings) == 0 or @@len(readings) != len(weights)|len(weights) != len(readings)|İki listenin uzunluklarının eşit olmaması durumu@@:
        raise ValueError("Lists must be non-empty and have equal lengths.")
    if any(w < 0 for w in weights):
        raise ValueError("Weights cannot be negative.")
    if @@sum(weights) == 0|sum(weights) <= 0|Ağırlıklar toplamının sıfır olması durumu@@:
        raise ValueError("Total weight cannot be zero.")

    weighted_sum = 0
    for reading, weight in @@zip(readings, weights)||İki listeyi eşleştirerek aynı anda gezen yerleşik fonksiyon@@:
        weighted_sum += reading * weight

    return weighted_sum / @@sum(weights)||Ağırlıklı ortalamanın doğru paydası (ağırlıklar toplamı)@@

readings = [10, 20, 30]
weights = [1, 2, 3]

result = weighted_average(readings, weights)
print(f"Weighted average: {result:.2f}")`,
          output: `Weighted average: 23.33`,
          explanation: 'Pay: <code>10(1) + 20(2) + 30(3) = 140</code>. Payda: <code>sum(weights) = 1 + 2 + 3 = 6</code>. Sonuç: <code>140 / 6 = 23.33</code>.'
        })}
      `
    },
    {
      id: 'w4-t6',
      navTitle: '6. Problem 4: Yanıt Süreleri (TypeError & isdecimal)',
      title: '6. Problem 4 — Web Servisi Yanıt Süreleri (Neden ValueError Değil TypeError?)',
      slideRef: 'Slayt 24–27',
      render: () => `
        <div class="warn-box">
          <strong>🔥 Klasik Sınav Sorusu (Slayt 24–25):</strong>
          <code>raw_readings = ["120", "150", "timeout", "180"]</code> listesine doğrudan <code>sum(raw_readings)</code> dersek ilk hangi hata çıkar?
          <br>Öğrencilerin %80'i <code>"timeout"</code> yüzünden <code>ValueError</code> sanır — <strong>YANLIŞ!</strong>
          <code>sum()</code> varsayılan olarak <code>0</code> (integer) ile başlar ve daha <strong>ilk elemanda</strong> <code>0 + "120"</code> yapmaya çalışır. <code>"120"</code> tırnak içinde bir <code>str</code> olduğu için <code>"timeout"</code>'a hiç ulaşamadan <strong><code>TypeError: unsupported operand type(s) for +: 'int' and 'str'</code></strong> fırlatır!
        </div>

        <p style="font-size:0.91rem;margin:0.65rem 0;">
          <strong>Çözüm Yöntemi (Slayt 26–27):</strong> Negatif olmayan tam sayı metinlerini çevirmeden önce <code>raw_value.isdecimal()</code> ile kontrol ederiz (<code>"120".isdecimal() → True</code>, <code>"timeout".isdecimal() → False</code>). Geçerli hiçbir ölçüm kalmazsa sıfıra bölünmeyi önlemek için <code>None</code> döndürürüz.
        </p>

        ${renderCodeChallenge({
          id: 'w4-p4',
          title: 'Slayt 27 • Problem 4: average_response_time() Metin Verisi İşleme',
          prompt: 'Metnin rakamlardan oluşup oluşmadığını kontrol eden string metodunu, sayıya dönüşümü ve boş liste kontrolünü tamamla.',
          code: `def average_response_time(raw_readings):
    valid_readings = []
    entry_number = 1

    for raw_value in raw_readings:
        if raw_value.@@isdecimal()||Bir string'in yalnızca ondalık rakamlardan oluştuğunu kontrol eden metot@@:
            value_ms = @@float(raw_value)|int(raw_value)|Metni sayısal değere dönüştürme@@
            valid_readings.append(value_ms)
        else:
            print(
                f"Entry {entry_number} skipped: "
                f"'{raw_value}' is not a valid whole-number reading.")

        entry_number = entry_number + 1

    if @@len(valid_readings) == 0|not valid_readings|Geçerli ölçüm listesinin boş olma koşulu@@:
        print("No valid measurements are available.")
        return None
    return sum(valid_readings) / len(valid_readings)

raw_readings = ["120", "150", "timeout", "180"]
average_ms = average_response_time(raw_readings)

if average_ms is not None:
    print(f"Average response time: {average_ms:.1f} ms")`,
          output: `Entry 3 skipped: 'timeout' is not a valid whole-number reading.
Average response time: 150.0 ms`,
          explanation: '120, 150 ve 180 geçerlidir; 3. sıradaki <code>"timeout"</code> atlanır. Ortalama: <code>(120 + 150 + 180) / 3 = 450 / 3 = 150.0 ms</code>.'
        })}
      `
    }
  ]
});
