/* ==========================================================================
   PDF 5 — WEEK 7: APPLICATIONS (24 SLIDES) — ★ DEEP-DIVE MODULE ★
   Universal Exam Blueprint + All 5 End-to-End Engineering Problems
   (JSON + CSV / HDF5 -> Validation -> Math -> TXT Write & Reopen -> try/except)
   ========================================================================== */
window.PDF_MODULES.push({
  id: 'week7',
  tabLabel: 'PDF 5 • Week 7 (Applications)',
  shortTitle: 'PDF 5 • Week 7: Applications',
  badge: 'Week 7 • End-to-End Engineering Applications',
  title: 'Week 7: Uçtan Uca Mühendislik Uygulamaları (SDLC + JSON + CSV/HDF5 + TXT + Hata Yönetimi)',
  slides: '24 Slayt',
  featured: true,
  desc: 'Önceki tüm haftaları (SDLC aşamaları, dosya okuma/yazma, veri doğrulama ve istisna yakalama) tek bir klasik sınav sorusu formatında birleştiren 5 tam mühendislik uygulaması.',
  topics: [
    {
      id: 'w7-blueprint',
      navTitle: '0. Week 7 Altın Sınav Şablonu',
      title: '0. Week 7 Sorularının Şifresi: Her Soruda Tekrarlanan 2 Parçalı Altın Şablon',
      slideRef: 'Slayt 1–24 Özeti',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi</strong>
          Week 7'deki 5 sorunun tamamı aslında <strong>aynı iskeletin 5 farklı mühendislik bölümüne (Makine, Bilgisayar, Biyomedikal, Uçak, İnşaat) uyarlanmış halidir!</strong> Bu iskeleti bir kez mantığıyla kavradığında sınavda hangi sensör gelirse gelsin gözün kapalı tam puan alırsın.
        </div>

        <div class="grid-2">
          <div class="mini-card">
            <h4>📝 Şık (a) Nasıl Yazılır? (5 Aşamalı SDLC Şablonu)</h4>
            <p style="margin-bottom:0.4rem;">Her sorunun (a) şıkkı <em>"Bu sistem için Requirements, Design, Implementation, Testing ve Maintenance aşamalarını kısaca açıklayın"</em> der. Kalıp şudur:</p>
            <ul class="styled-list">
              <li><strong>Requirements (Gereksinimler):</strong> Hangi dosyadan hangi ölçüm okunacak (CSV/HDF5), hangi dosyadan hangi limit okunacak (JSON), hangi özet değerler (ortalama, maksimum, limit aşımı) hesaplanacak?</li>
              <li><strong>Design (Tasarım):</strong> İşlemi ayrı adımlara böl: 1) Dosyaları okuma, 2) Veriyi doğrulama, 3) Mühendislik hesabını yapma, 4) <code>report.txt</code> raporunu oluşturma.</li>
              <li><strong>Implementation (Kodlama):</strong> JSON ve CSV/HDF5 dosyalarını okuyup doğrulayan, hesabı yapan ve TXT raporunu üreten Python kodunu yazma.</li>
              <li><strong>Testing (Test):</strong> Programı 3 senaryoyla dene: ① Geçerli normal veri, ② Eksik dosya (<code>FileNotFoundError</code>), ③ Bozuk/sayısal olmayan/eksik alanlı veri.</li>
              <li><strong>Maintenance (Bakım):</strong> İleride yeni sensör sütunları eklendiğinde, limit değerleri veya hesaplama formülü değiştiğinde programı güncelleme.</li>
            </ul>
          </div>

          <div class="mini-card">
            <h4>🐍 Şık (b) Kod İskeleti Neden Hep Aynı Sırayla Gider?</h4>
            <ul class="styled-list">
              <li><strong>1. Tek bir dış <code>try:</code> bloğu</strong> tüm akışı sarar.</li>
              <li><strong>2. JSON Limit Okuma & Mantık Doğrulaması:</strong> <code>json.load(file)</code> ile ayar sözlüğü alınır, <code>float(...)</code> ile sayıya çevrilir. Fiziksel/mantıksal şart kontrol edilir (örn. <code>area <= 0</code> veya <code>minimum_bpm >= maximum_bpm</code> ise <code>raise ValueError(...)</code>).</li>
              <li><strong>3. Ölçüm Okuma (CSV <code>DictReader</code> veya HDF5 <code>h5py.File</code>):</strong> Sayılar listeye toplanır. <strong>Kritik kontrol:</strong> <code>if len(liste) == 0: raise ValueError(...)</code>! Bunu yapmazsan boş dosyada <code>sum/len</code> sıfıra bölme hatası, <code>max([])</code> ise boş dizi hatası patlatır.</li>
              <li><strong>4. Hesaplama & Karşılaştırma:</strong> Ortalama (<code>sum/len</code>), maksimum (<code>max</code>) ve limit karşılaştırması (durum metni veya <code>exceedances += 1</code> sayacı).</li>
              <li><strong>5. TXT Yaz ve Tekrar Açıp Oku:</strong> Önce <code>open("report.txt", "w")</code> ile raporu yaz; blok kapanınca <code>open("report.txt", "r")</code> ile tekrar açıp <code>print(file.read())</code> yap!</li>
              <li><strong>6. İki Katmanlı <code>except</code>:</strong><br>
                • <code>except FileNotFoundError:</code> → Dosya yok!<br>
                • <code>except (KeyError, ValueError, json.JSONDecodeError):</code> → JSON'da/CSV'de sütun adı eksikse <code>KeyError</code>, metin sayıya çevrilemezse veya bizim <code>raise ValueError</code> çalışırsa <code>ValueError</code>, JSON parantezi bozuksa <code>JSONDecodeError</code> (HDF5 varsa buna <code>OSError</code> eklenir)!</li>
            </ul>
          </div>
        </div>
      `
    },
    {
      id: 'w7-p1',
      navTitle: '1. Problem 1: Çekme Testi (Gerilme)',
      title: '1. Problem 1 — Çelik Numune Çekme Testi: Gerilme Analizi (JSON + CSV → TXT)',
      slideRef: 'Slayt 2–7',
      render: () => `
        <p style="font-size:0.92rem;margin-bottom:0.5rem;">
          <strong>Mühendislik Senaryosu:</strong> Çelik bir numuneye uygulanan kuvvetler <code>measurements.csv</code> dosyasında, numunenin kesit alanı (<code>area_mm2</code>) ve izin verilen maksimum gerilme (<code>allowable_stress_MPa</code>) ise <code>config.json</code> dosyasında tutulmaktadır. Gerilme formülü:
        </p>
        <div class="formula-pill">σ_MPa = F_N / A_mm²   (1 N/mm² = 1 MPa)</div>

        <div class="info-box">
          <strong>(a) SDLC Aşamaları Özeti (Slayt 4–5):</strong>
          <strong>Requirements:</strong> Kuvvetleri CSV'den, kesit alanı ve izin verilen gerilmeyi JSON'dan oku; ortalama ve maksimum gerilmeyi hesapla. •
          <strong>Design:</strong> Dosya okuma, veri doğrulama, gerilme hesabı ve rapor yazma adımlarını ayır. •
          <strong>Implementation:</strong> Doğrulama, hesaplama ve limit değerlendirmesini Python ile kodla. •
          <strong>Testing:</strong> Geçerli veri, eksik dosya ve geçersiz sayısal değerlerle test et. •
          <strong>Maintenance:</strong> Yeni ölçüm alanları veya ek mühendislik hesapları gerektiğinde güncelle.
        </div>

        <div class="eli5-box">
          <strong class="eli5-badge">Adım Adım Mantık</strong>
          Kesit alanı <code>20 mm²</code>; kuvvetler <code>500, 900, 1300 N</code>.
          List comprehension ile her kuvveti alana böleriz: <code>[500/20, 900/20, 1300/20] = [25.0, 45.0, 65.0] MPa</code>.
          Ortalama = <code>(25 + 45 + 65) / 3 = 45.00 MPa</code>, Maksimum = <code>65.00 MPa</code>. İzin verilen sınır <code>100 MPa</code> olduğu için <code>65.0 <= 100</code> sağlanır!
          Dikkat: Alan sıfır veya negatif olamaz (hem fiziksel olarak imkânsızdır hem de <code>force / area</code> sıfıra bölünür), bu yüzden hemen <code>if area <= 0: raise ValueError(...)</code> ile koruma koyuyoruz.
        </div>

        ${renderCodeChallenge({
          id: 'w7-prob1',
          title: 'Slayt 6–7 • Problem 1: stress_analysis.py',
          prompt: 'JSON yüklemeyi, pozitif alan doğrulamasını, CSV DictReader okumasını, list comprehension ile gerilme hesabını ve çoklu except demetini tamamla.',
          files: [
            { name: 'config.json', type: 'JSON', content: `{\n  "area_mm2": 20,\n  "allowable_stress_MPa": 100\n}` },
            { name: 'measurements.csv', type: 'CSV', content: `time_s,force_N\n0.0,500\n0.5,900\n1.0,1300` }
          ],
          code: `import csv
import json

try:
    # 1. JSON dosyasından ayarları oku
    with open("config.json", "r", encoding="utf-8") as file:
        config = json.@@load(file)||Açık JSON dosya nesnesini Python sözlüğüne yükleyen fonksiyon@@
    area = float(config["area_mm2"])
    allowable_stress = float(config["allowable_stress_MPa"])

    if @@area <= 0||Kesit alanının sıfır veya negatif olmasını yakalayan koşul@@:
        raise ValueError("Area must be greater than zero.")

    # 2. CSV dosyasından kuvvet ölçümlerini oku
    forces = []
    with open("measurements.csv", "r", newline="", encoding="utf-8") as file:
        reader = csv.@@DictReader(file)||CSV satırlarını sütun başlığı anahtarlarıyla sözlük olarak okuyan sınıf@@
        for row in reader:
            forces.append(float(row[@@"force_N"|'force_N'|Kuvvet sütununun başlık adı@@]))

    if len(forces) == 0:
        raise ValueError("The CSV file contains no force measurements.")

    # 3. Gerilmeleri (MPa), ortalamayı ve maksimumu hesapla
    stresses = [@@force / area||Her bir kuvvetin alana bölümü (σ = F / A)@@ for force in forces]
    mean_stress = sum(stresses) / len(stresses)
    maximum_stress = max(stresses)

    if maximum_stress <= allowable_stress:
        assessment = "Within the allowable stress limit."
    else:
        assessment = "The allowable stress limit is exceeded."

    # 4. Sonuçları TXT dosyasına yaz ve tekrar açıp ekrana bas
    with open("report.txt", "w", encoding="utf-8") as file:
        file.write(f"Mean stress: {mean_stress:.2f} MPa\\n")
        file.write(f"Maximum stress: {maximum_stress:.2f} MPa\\n")
        file.write(f"Assessment: {assessment}\\n")

    with open("report.txt", "r", encoding="utf-8") as file:
        print(file.@@read()||Rapor dosyasının tüm metin içeriğini okuyan metot@@)

except FileNotFoundError as error:
    print(f"File not found: {error}")

except (@@KeyError, ValueError, json.JSONDecodeError||Eksik anahtar, geçersiz sayı/değer ve bozuk JSON formatı hatalarının üçlüsü@@) as error:
    print(f"Invalid input data: {error}")`,
          output: `Mean stress: 45.00 MPa
Maximum stress: 65.00 MPa
Assessment: Within the allowable stress limit.`,
          explanation: 'Tek bir <code>except (KeyError, ValueError, json.JSONDecodeError) as error:</code> satırıyla; JSON/CSV\'de eksik sütun adını (<code>KeyError</code>), sayıya çevrilemeyen metni veya negatif alanı (<code>ValueError</code>) ve bozuk JSON yazımını (<code>JSONDecodeError</code>) tek merkezden temiz şekilde yakalıyoruz.'
        })}
      `
    },
    {
      id: 'w7-p2',
      navTitle: '2. Problem 2: Sunucu CPU & Bellek',
      title: '2. Problem 2 — Sunucu CPU ve Bellek İzleme Sistemi (Çift Metrikli Analiz)',
      slideRef: 'Slayt 8–12',
      render: () => `
        <p style="font-size:0.92rem;margin-bottom:0.5rem;">
          <strong>Mühendislik Senaryosu:</strong> Bilgisayar mühendisliği laboratuvarında bir sunucunun CPU yüzdesi ve RAM kullanımı <code>server_data.csv</code> dosyasında, uyarı limitleri ise <code>settings.json</code> dosyasında saklanıyor. Hem CPU hem bellek için ayrı ayrı ortalama ve maksimum hesaplanıp limit aşımı kontrol edilecek.
        </p>

        <div class="eli5-box">
          <strong class="eli5-badge">Problem 1'den Farkı Ne?</strong>
          Burada CSV'nin her satırından <strong>iki ayrı listeye</strong> aynı anda veri çekiyoruz: <code>cpu_values</code> (<code>55, 72, 88</code> → ort: <code>71.67%</code>, maks: <code>88.00% > 80</code> → <strong>limit aşıldı!</strong>) ve <code>memory_values</code> (<code>4200, 5100, 7900</code> → ort: <code>5733.33 MB</code>, maks: <code>7900.00 MB <= 8000</code> → <strong>limit içinde!</strong>).
        </div>

        <div class="info-box">
          <strong>(a) SDLC Aşamaları (Slayt 10):</strong>
          <strong>Requirements:</strong> Sunucu ölçümlerini ve uyarı limitlerini oku, ortalama/maksimum kullanımı hesapla ve limit ihlallerini raporla. •
          <strong>Design:</strong> Dosya okuma, veri kontrolü, sonuç hesaplama ve rapor yazma adımlarını ayır. •
          <strong>Implementation:</strong> CSV ve JSON dosyalarını işleyip raporu üreten Python kodunu yaz. •
          <strong>Testing:</strong> Geçerli veri, eksik dosya ve geçersiz ölçüm değerleriyle sına. •
          <strong>Maintenance:</strong> Yeni sunucu metrikleri veya yeni uyarı limitleri gerektiğinde güncelle.
        </div>

        ${renderCodeChallenge({
          id: 'w7-prob2',
          title: 'Slayt 11–12 • Problem 2: cpu_data.py (Server Monitoring)',
          prompt: 'CSV satırından CPU ve bellek değerlerini float olarak çekmeyi, ortalama CPU hesabını, limit aşım koşulunu ve hata yakalayıcıları tamamla.',
          files: [
            { name: 'settings.json', type: 'JSON', content: `{\n  "cpu_limit_percent": 80,\n  "memory_limit_MB": 8000\n}` },
            { name: 'server_data.csv', type: 'CSV', content: `time,cpu_percent,memory_MB\n10:00,55,4200\n10:05,72,5100\n10:10,88,7900` }
          ],
          code: `import csv
import json

try:
    with open("settings.json", "r") as file:
        settings = json.load(file)

    cpu_limit = settings["cpu_limit_percent"]
    memory_limit = settings["memory_limit_MB"]

    cpu_values = []
    memory_values = []

    with open("server_data.csv", "r") as file:
        reader = csv.DictReader(file)
        for row in reader:
            cpu_values.append(@@float(row["cpu_percent"])||Satırdaki cpu_percent sütununu float'a çevirerek ekleme@@)
            memory_values.append(@@float(row["memory_MB"])||Satırdaki memory_MB sütununu float'a çevirerek ekleme@@)

    average_cpu = @@sum(cpu_values) / len(cpu_values)||Ortalama CPU yüzdesi formülü@@
    maximum_cpu = max(cpu_values)
    average_memory = sum(memory_values) / len(memory_values)
    maximum_memory = max(memory_values)

    if @@maximum_cpu > cpu_limit||Maksimum CPU kullanımının limiti aşma koşulu@@:
        cpu_status = "CPU limit exceeded."
    else:
        cpu_status = "CPU is within the limit."

    if maximum_memory > memory_limit:
        memory_status = "Memory limit exceeded."
    else:
        memory_status = "Memory is within the limit."

    with open("report.txt", "w") as file:
        file.write(f"Average CPU usage: {average_cpu:.2f}%\\n")
        file.write(f"Maximum CPU usage: {maximum_cpu:.2f}%\\n")
        file.write(f"{cpu_status}\\n")
        file.write(f"Average memory usage: {average_memory:.2f} MB\\n")
        file.write(f"Maximum memory usage: {maximum_memory:.2f} MB\\n")
        file.write(f"{memory_status}\\n")

    with open("report.txt", "r") as file:
        print(file.read())

except FileNotFoundError:
    print("An input file could not be found.")
except (@@ValueError, KeyError|KeyError, ValueError|Sayısal dönüşüm/boş liste hatası ve eksik sütun/anahtar hatası ikilisi@@):
    print("The input data is invalid or incomplete.")`,
          output: `Average CPU usage: 71.67%
Maximum CPU usage: 88.00%
CPU limit exceeded.
Average memory usage: 5733.33 MB
Maximum memory usage: 7900.00 MB
Memory is within the limit.`,
          explanation: 'Not: CSV dosyası boş gelirse <code>len(cpu_values) == 0</code> olur; bunu ayrıca <code>if len(cpu_values) == 0: raise ValueError(...)</code> ile kontrol etmek veya <code>ZeroDivisionError</code> yakalamak daha da güvenli yapar.'
        })}
      `
    },
    {
      id: 'w7-p3',
      navTitle: '3. Problem 3: Nabız Sensörü (Alt-Üst Sınır)',
      title: '3. Problem 3 — Biyomedikal Nabız Sensörü: Çift Taraflı Aralık ve İlişkisel Doğrulama',
      slideRef: 'Slayt 13–16',
      render: () => `
        <p style="font-size:0.92rem;margin-bottom:0.5rem;">
          <strong>Mühendislik Senaryosu:</strong> Dinlenme halindeki bir katılımcının kalp atım hızı (<code>heart_rate.csv</code>) ile kabul edilebilir alt ve üst sınırlar (<code>settings.json</code>: <code>60</code>–<code>100 bpm</code>) okunuyor. Program tıbbi teşhis koymaz; yalnızca yapılandırılan aralığın dışına çıkan ölçüm sayısını raporlar.
        </p>

        <div class="eli5-box">
          <strong class="eli5-badge">Buradaki İki İnce Noktaya Dikkat!</strong>
          <br>1️⃣ <strong>İlişkisel Girdi Doğrulaması (Relationship Validation):</strong> JSON'da yanlışlıkla <code>minimum_bpm: 120, maximum_bpm: 80</code> yazılmış olabilir! İkisi tek başına geçerli sayıdır ama birlikte saçmadır. Bu yüzden <strong><code>if minimum_bpm >= maximum_bpm: raise ValueError(...)</code></strong> kontrolü şarttır!
          <br>2️⃣ <strong>Çift Taraflı Aralık Dışı Sayacı:</strong> Bir nabzın <code>[60, 100]</code> aralığının <em>dışında</em> kalması demek ya 60'tan küçük <strong>VEYA (<code>or</code>)</strong> 100'den büyük olması demektir: <code>if bpm < minimum_bpm or bpm > maximum_bpm:</code> (sakın <code>and</code> yazma, bir sayı aynı anda hem 60'tan küçük hem 100'den büyük olamaz!).
        </div>

        ${renderCodeChallenge({
          id: 'w7-prob3',
          title: 'Slayt 15–16 • Problem 3: heart_report.py',
          prompt: 'Alt sınırın üst sınırdan küçük olduğunu doğrulayan koşulu, boş ölçüm kontrolünü ve aralık dışı (outside_range) koşulunu tamamla.',
          files: [
            { name: 'settings.json', type: 'JSON', content: `{\n  "minimum_bpm": 60,\n  "maximum_bpm": 100\n}` },
            { name: 'heart_rate.csv', type: 'CSV', content: `time_s,heart_rate_bpm\n0,70\n10,75\n20,82` }
          ],
          code: `import csv
import json

try:
    with open("settings.json", "r") as file:
        settings = json.load(file)

    minimum_bpm = float(settings["minimum_bpm"])
    maximum_bpm = float(settings["maximum_bpm"])

    if @@minimum_bpm >= maximum_bpm||Alt limitin üst limite eşit veya büyük olması hatasını yakalayan koşul@@:
        raise ValueError("The minimum limit must be lower than the maximum limit.")

    heart_rates = []
    with open("heart_rate.csv", "r") as file:
        reader = csv.DictReader(file)
        for row in reader:
            heart_rates.append(float(row["heart_rate_bpm"]))

    if @@len(heart_rates) == 0|not heart_rates|CSV'den hiç ölçüm çıkmaması durumu@@:
        raise ValueError("The CSV file contains no measurements.")

    average_bpm = sum(heart_rates) / len(heart_rates)
    highest_bpm = max(heart_rates)

    outside_range = 0
    for bpm in heart_rates:
        if @@bpm < minimum_bpm or bpm > maximum_bpm||Nabzın alt limitten küçük VEYA üst limitten büyük olma koşulu@@:
            outside_range += 1

    with open("report.txt", "w") as file:
        file.write("Heart Rate Measurement Report\\n")
        file.write(f"Minimum limit: {minimum_bpm} bpm\\n")
        file.write(f"Maximum limit: {maximum_bpm} bpm\\n")
        file.write(f"Average heart rate: {average_bpm:.2f} bpm\\n")
        file.write(f"Highest heart rate: {highest_bpm:.2f} bpm\\n")
        file.write(f"Readings outside the limits: {outside_range}\\n")

    with open("report.txt", "r") as file:
        print(file.read())

except FileNotFoundError:
    print("An input file could not be found.")
except (ValueError, KeyError, json.JSONDecodeError):
    print("The input data is invalid or incomplete.")`,
          output: `Heart Rate Measurement Report
Minimum limit: 60.0 bpm
Maximum limit: 100.0 bpm
Average heart rate: 75.67 bpm
Highest heart rate: 82.00 bpm
Readings outside the limits: 0`,
          explanation: '70, 75 ve 82 değerlerinin üçü de 60 ile 100 arasında olduğu için <code>outside_range</code> 0 çıkar; ortalama <code>(70 + 75 + 82) / 3 = 75.67 bpm</code> olur.'
        })}
      `
    },
    {
      id: 'w7-p4',
      navTitle: '4. Problem 4: Uçak Kanadı (HDF5 + JSON)',
      title: '4. Problem 4 — Uçak Uçuş Testi Kanat Gerinim (Strain) Analizi (HDF5 + JSON → TXT)',
      slideRef: 'Slayt 17–21',
      render: () => `
        <div class="warn-box">
          <strong>⭐ Sınavda Fark Yaratan Soru (CSV Yerine HDF5 Kullanılıyor!):</strong>
          Diğer 4 soruda ölçümler CSV'deyken, Problem 4'te uçak kanadındaki gerinim (<code>strain_micro</code>) verileri <strong><code>wing_test.h5</code> adlı bir HDF5 dosyasında</strong> tutuluyor!
          <br>1. HDF5 dosyasından verisetini okurken <code>file["strain_micro"][:]</code> dilimlemesi kullanılır (ve Python listesine çevirmek için <code>list(file["strain_micro"][:])</code> yapılır).
          <br>2. Bozuk veya HDF5 formatında olmayan bir dosya açılırsa <code>h5py</code> <strong><code>OSError</code></strong> (ve eksik dataset adında <code>KeyError</code>) fırlatır; bu yüzden ikinci <code>except</code> demetine <strong><code>OSError</code></strong> da eklenmiştir!
        </div>

        <p style="font-size:0.91rem;margin:0.6rem 0;">
          Slayt 19'da önce örnek <code>limits.json</code> ve <code>wing_test.h5</code> dosyalarını üreten hazırlık kodu, Slayt 20–21'de ise asıl analiz programı verilmiştir. İkisini de sırayla tamamla:
        </p>

        ${renderCodeChallenge({
          id: 'w7-prob4a',
          title: 'Slayt 19 • Problem 4 (Bölüm 1): Örnek HDF5 ve JSON Girdi Dosyalarını Oluşturma',
          prompt: 'JSON dosyasını girintili kaydetmeyi ve HDF5 dosyası içine time_s ile strain_micro verisetlerini oluşturmayı tamamla.',
          code: `import json
import h5py

limits = {
    "maximum_strain_micro": 200
}

with open("limits.json", "w") as file:
    json.@@dump(limits, file, indent=4)|dump(limits,file,indent=4)|limits sözlüğünü JSON dosyasına yazan çağrı@@

with h5py.@@File("wing_test.h5", "w")||wing_test.h5 adlı HDF5 dosyasını yazma kipinde açan çağrı@@ as file:
    file.@@create_dataset||HDF5 dosyası içinde yeni bir sayısal veriseti oluşturan metot@@("time_s", data=[0, 1, 2, 3, 4])
    file.create_dataset("strain_micro", data=[120, 145, 170, 210, 185])

print("Input files created.")`,
          output: `Input files created.`,
          explanation: 'Grup oluşturmadan doğrudan kök (root) seviyesinde de <code>file.create_dataset("strain_micro", data=[...])</code> ile veriseti kaydedilebilir.'
        })}

        ${renderCodeChallenge({
          id: 'w7-prob4b',
          title: 'Slayt 20–21 • Problem 4 (Bölüm 2): HDF5 Kanat Gerinim Analizi ve Raporlama',
          prompt: 'HDF5 dosyasından strain_micro verisetinin tüm elemanlarını okumayı, limit aşım sayacını ve HDF5 kaynaklı OSError dahil except demetini tamamla.',
          files: [
            { name: 'limits.json', type: 'JSON', content: `{\n  "maximum_strain_micro": 200\n}` },
            { name: 'wing_test.h5', type: 'HDF5 Datasets', content: `time_s:       [0, 1, 2, 3, 4]\nstrain_micro: [120, 145, 170, 210, 185]` }
          ],
          code: `import json
import h5py

try:
    # 1. JSON'dan izin verilen maksimum gerinim limitini oku
    with open("limits.json", "r") as file:
        settings = json.load(file)
    maximum_allowed = float(settings["maximum_strain_micro"])

    # 2. HDF5 dosyasından gerinim ölçümlerini oku
    with h5py.File("wing_test.h5", "r") as file:
        strain_values = list(file["strain_micro"][@@:]||HDF5 verisetindeki tüm elemanları çeken dilimleme ifadesi@@)

    if len(strain_values) == 0:
        raise ValueError("No strain measurements were found.")

    # 3. Ortalama, maksimum ve limit (200) aşım sayısını hesapla
    average_strain = sum(strain_values) / len(strain_values)
    maximum_strain = max(strain_values)

    exceedances = 0
    for strain in strain_values:
        if @@strain > maximum_allowed||Ölçümün izin verilen limiti aşma koşulu@@:
            exceedances += 1

    # 4. TXT raporunu yaz ve tekrar açıp göster
    with open("report.txt", "w") as file:
        file.write("Aircraft Wing Strain Report\\n")
        file.write(f"Average strain: {average_strain:.2f} microstrain\\n")
        file.write(f"Maximum strain: {maximum_strain:.2f} microstrain\\n")
        file.write(f"Permitted limit: {maximum_allowed:.2f} microstrain\\n")
        file.write(f"Measurements above the limit: {exceedances}\\n")

    with open("report.txt", "r") as file:
        print(file.read())

except FileNotFoundError:
    print("An input file could not be found.")
except (KeyError, ValueError, @@OSError||Bozuk veya okunamayan HDF5 dosyalarında h5py tarafından fırlatılan hata@@, json.JSONDecodeError):
    print("The input data is invalid or incomplete.")`,
          output: `Aircraft Wing Strain Report
Average strain: 166.00 microstrain
Maximum strain: 210.00 microstrain
Permitted limit: 200.00 microstrain
Measurements above the limit: 1`,
          explanation: '<code>[120, 145, 170, 210, 185]</code> toplamı 830, ortalaması <code>830 / 5 = 166.00</code>, maksimumu <code>210.00</code>\'dır ve 200 sınırını aşan tek değer 210 olduğu için <code>exceedances = 1</code> çıkar.'
        })}
      `
    },
    {
      id: 'w7-p5',
      navTitle: '5. Problem 5: Köprü Sehim (Deflection)',
      title: '5. Problem 5 — İnşaat Mühendisliği Köprü Yük Testi Düşey Sehim (Deflection) Analizi',
      slideRef: 'Slayt 22–24',
      render: () => `
        <p style="font-size:0.92rem;margin-bottom:0.5rem;">
          <strong>Mühendislik Senaryosu:</strong> Yük testi sırasında bir köprünün düşey sehimi (eğilmesi) <code>bridge_readings.csv</code> dosyasında (<code>2.1, 3.4, 8.5, 4.2 mm</code>), izin verilen maksimum sehim ise <code>limits.json</code> dosyasında (<code>8.0 mm</code>) kayıtlıdır.
        </p>

        ${renderCodeChallenge({
          id: 'w7-prob5',
          title: 'Slayt 23–24 • Problem 5: bridge_deflection.py',
          prompt: 'Şimdi tüm Week 7 kalıbını kendi başına birleştir: JSON okuma, CSV DictReader, boş liste kontrolü, aşım sayacı ve TXT rapor okumasını tamamla.',
          files: [
            { name: 'limits.json', type: 'JSON', content: `{\n  "maximum_deflection_mm": 8.0\n}` },
            { name: 'bridge_readings.csv', type: 'CSV', content: `time_s,deflection_mm\n0,2.1\n1,3.4\n2,8.5\n3,4.2` }
          ],
          code: `import csv
import json

try:
    with open("limits.json", "r") as file:
        limits = @@json.load(file)||JSON dosyasını sözlüğe çeviren çağrı@@

    maximum_allowed = float(limits["maximum_deflection_mm"])

    deflections = []
    with open("bridge_readings.csv", "r") as file:
        reader = @@csv.DictReader(file)||CSV dosyasını sütun isimleriyle okuyan sınıf@@
        for row in reader:
            deflections.append(float(row["deflection_mm"]))

    if @@len(deflections) == 0|not deflections|Sehim listesinin boş olma kontrolü@@:
        raise ValueError("No deflection measurements were found.")

    average_deflection = sum(deflections) / len(deflections)
    maximum_deflection = max(deflections)

    exceedances = 0
    for value in deflections:
        if @@value > maximum_allowed||Sehim değerinin izin verilen limiti aşma koşulu@@:
            exceedances += 1

    with open("report.txt", "w") as file:
        file.write("Bridge Deflection Report\\n")
        file.write(f"Average deflection: {average_deflection:.2f} mm\\n")
        file.write(f"Maximum deflection: {maximum_deflection:.2f} mm\\n")
        file.write(f"Permitted limit: {maximum_allowed:.2f} mm\\n")
        file.write(f"Measurements above the limit: {exceedances}\\n")

    with open("report.txt", "r") as file:
        print(@@file.read()||Raporu ekrana basmak için tüm içeriği okuma@@)

except FileNotFoundError:
    print("An input file could not be found.")
except (ValueError, KeyError, json.JSONDecodeError):
    print("The input data is invalid or incomplete.")`,
          output: `Bridge Deflection Report
Average deflection: 4.55 mm
Maximum deflection: 8.50 mm
Permitted limit: 8.00 mm
Measurements above the limit: 1`,
          explanation: '<code>(2.1 + 3.4 + 8.5 + 4.2) / 4 = 18.2 / 4 = 4.55 mm</code> ortalama; <code>8.50 mm</code> maksimum ve <code>8.0 mm</code> sınırını aşan <code>1</code> ölçüm raporlanır.'
        })}
      `
    }
  ]
});
