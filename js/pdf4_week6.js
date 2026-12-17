/* ==========================================================================
   PDF 4 — WEEK 6: READING AND WRITING DATA (34 SLIDES)
   pathlib, TXT, Safe Updates, NumPy TXT, CSV, Pandas (Clean & Chunks),
   Pickle, JSON, HDF5 (h5py), Numerical Precision & Format Decision Guide
   ========================================================================== */
window.PDF_MODULES.push({
  id: 'week6',
  tabLabel: 'PDF 4 • Week 6 (File I/O & Data)',
  shortTitle: 'PDF 4 • Week 6: File I/O',
  badge: 'Week 6 • Reading and Writing Data',
  title: 'Veri Okuma, Yazma ve Mühendislik Dosya Formatları (TXT, CSV, Pandas, Pickle, JSON, HDF5)',
  slides: '34 Slayt',
  featured: false,
  desc: 'Mühendislik veri akışında kalıcı kayıt: pathlib ile yollar, dosya kipleri, güvenli atomik güncelleme (os.replace), TXT, CSV, Pandas veri temizleme ve parça parça (chunk) okuma, Pickle, JSON, HDF5 ve sayısal hassasiyet doğrulaması.',
  topics: [
    {
      id: 'w6-t1',
      navTitle: '1. pathlib & open() Dosya Kipleri',
      title: '1. pathlib ile Dosya Yolları, open() Kipleri ve with Deyimi',
      slideRef: 'Slayt 1–8',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi</strong>
          Windows ters eğik çizgi (<code>\\</code>), Mac/Linux düz çizgi (<code>/</code>) kullanır. Elle string birleştirmek yerine <code>pathlib.Path</code> kullanırsan <code>folder / "temperature.txt"</code> yazdığında her işletim sisteminde doğru yolu kendi üretir! Dosya açarken de <code>f = open(...)</code> yapıp kapatmayı unutma riskine girme; <strong><code>with open(...) as f:</code></strong> bloğu bittiği an (içeride hata patlasa bile!) dosyayı otomatik kapatır.
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Kip (Mode)</th><th>Amacı</th><th>Dosya Varsa / Yoksa Kritik Davranışı</th></tr>
            </thead>
            <tbody>
              <tr><td><code>"r"</code></td><td>Read (Okuma)</td><td>Dosya mevcut olmalıdır, yoksa <code>FileNotFoundError</code> verir.</td></tr>
              <tr><td><code>"w"</code></td><td>Write (Yazma)</td><td>Yoksa oluşturur; <strong>varsa eski içeriğin tamamını SİLER!</strong></td></tr>
              <tr><td><code>"a"</code></td><td>Append (Sona Ekleme)</td><td>Eski veriyi korur, yeni veriyi dosyanın en sonuna ekler.</td></tr>
              <tr><td><code>"x"</code></td><td>Exclusive Creation</td><td>Yalnızca yeni dosya oluşturur; <strong>dosya zaten varsa <code>FileExistsError</code> fırlatır!</strong></td></tr>
              <tr><td><code>"rb"</code> / <code>"wb"</code></td><td>Binary Read / Write</td><td>Metin değil ham <code>bytes</code> okur/yazar (Pickle gibi ikili dosyalar için şarttır).</td></tr>
              <tr><td><code>"r+"</code> / <code>"w+"</code> / <code>"a+"</code></td><td>Okuma + Yazma</td><td><code>"r+"</code> içeriği silmez; <code>"w+"</code> eski içeriği siler; <code>"a+"</code> korur ve sona yazar.</td></tr>
            </tbody>
          </table>
        </div>

        ${renderCodeChallenge({
          id: 'w6-c1',
          title: 'Slayt 6–8 • pathlib ile Klasör/Yol Yönetimi ve with open()',
          prompt: 'Klasör zaten varsa hata vermeyecek parametreyi, yol birleştirme operatörünü, dosya uzantısı özelliğini ve güvenli yazma bloğunu tamamla.',
          code: `from pathlib import Path

folder = Path("engineering_data")
folder.mkdir(@@exist_ok=True||Klasör zaten varsa hata fırlatılmasını önleyen parametre@@)

file_path = folder @@/||Path nesnelerinde yol bileşenlerini birleştiren operatör@@ "temperature.txt"
print(file_path.@@suffix||Dosyanın '.txt' uzantısını döndüren özellik@@)
print(file_path.exists())

# Slayt 7-8: Önerilen otomatik kapanan dosya yazma yaklaşımı
@@with||Dosyayı blok sonunda otomatik kapatan bağlam yöneticisi@@ open("data.txt", @@"w"||Yazma (varsa üzerine yazma) kipi@@, encoding="utf-8") as f:
    f.write("Sensor active")`,
          output: `.txt
False`,
          explanation: 'Dikkat: Yanlışlıkla <code>"a"</code> yerine <code>"w"</code> kullanmak daha önce kaydedilmiş tüm sensör geçmişini siler!'
        })}
      `
    },
    {
      id: 'w6-t2',
      navTitle: '2. TXT Dosyaları, Güvenli Güncelleme & NumPy',
      title: '2. TXT Okuma/Yazma, İleri Kipler, Atomik Güncelleme (os.replace) ve NumPy TXT',
      slideRef: 'Slayt 9–16',
      render: () => `
        <div class="warn-box">
          <strong>⚠️ İki Önemli Tuzak (Slayt 9 & 11):</strong>
          <br>1. <code>writelines()</code> adında "lines" geçmesine rağmen satır sonuna <strong>otomatik <code>\\n</code> EKLEMEZ!</strong> String listesinin içinde <code>"12.5\\n"</code> şeklinde kendin vermelisin.
          <br>2. <code>f.read()</code> dosyayı sonuna kadar okuduğu için okuma imleci en sonda kalır; aynı blokta tekrar okumak için imleci <strong><code>f.seek(0)</code></strong> ile başa sarmalısın!
        </div>

        ${renderCodeChallenge({
          id: 'w6-txt1',
          title: 'Slayt 9–13 • TXT write/writelines, read/readline/readlines ve seek(0)',
          prompt: 'Çoklu string yazan metodu, dosya imlecini başa saran komutu ve tüm satırları liste olarak okuyan metodu tamamla.',
          code: `readings = ["22.5\\n", "23.1\\n", "24.0\\n"]
with open("temperatures.txt", "w", encoding="utf-8") as f:
    f.@@writelines(readings)||Bir string koleksiyonunu tek seferde dosyaya yazan metot@@

# Slayt 10: Mevcut veriyi silmeden sona yeni ölçüm ekleme
with open("temperatures.txt", @@"a"||Dosyanın sonuna ekleme (append) kipi@@, encoding="utf-8") as f:
    f.write("24.8\\n")

# Slayt 11: Üç farklı okuma metodu ve imleci başa sarma
with open("temperatures.txt", "r", encoding="utf-8") as f:
    print("read():", repr(f.read()))
    f.@@seek(0)||Dosya imlecini en başa (0. bayta) geri götüren metot@@
    print("readline():", repr(f.readline()))
    f.seek(0)
    print("readlines():", f.@@readlines()||Tüm satırları bir string listesi (list) olarak döndüren metot@@)`,
          output: `read(): '22.5\\n23.1\\n24.0\\n24.8\\n'
readline(): '22.5\\n'
readlines(): ['22.5\\n', '23.1\\n', '24.0\\n', '24.8\\n']`,
          explanation: '<code>read() → str</code> (tüm dosya tek string), <code>readline() → str</code> (tek satır), <code>readlines() → list</code> (her satır bir eleman). Slayt 13\'teki <code>"w+"</code> ve <code>"a+"</code> kiplerinde de yazdıktan hemen sonra okumak için yine <code>f.seek(0)</code> çağrılır.'
        })}

        ${renderCodeChallenge({
          id: 'w6-safe-np',
          title: 'Slayt 14–16 • Güvenli Dosya Güncelleme (os.replace) ve NumPy TXT (savetxt / loadtxt)',
          prompt: 'Geçici dosyayı asıl dosyanın yerine güvenle koyan os fonksiyonunu ve NumPy metin kaydetme/yükleme fonksiyonlarını tamamla.',
          code: `import os
import numpy as np

temperatures_list = [22.5, 23.1, 24.0]
# Adım 1: Önce geçici (.tmp) dosyaya yaz (yazarken elektrik kesilirse asıl dosya bozulmaz!)
with open("sensor.tmp", "w") as f:
    for value in temperatures_list:
        f.write(f"{value:.1f}\\n")

# Adım 2: Yazma başarıyla bitince asıl dosyayı atomik olarak değiştir
os.@@replace("sensor.tmp", "sensor.txt")||Geçici dosyayı hedef dosyanın yerine güvenli şekilde koyan os çağrısı@@

# Slayt 16: NumPy dizisini TXT'ye kaydetme ve geri yükleme
arr = np.array([22.5, 23.1, 24.0])
np.@@savetxt||NumPy dizisini metin dosyasına kaydeden fonksiyon@@("temperatures_np.txt", arr, fmt="%.1f")
restored = np.@@loadtxt||Metin dosyasındaki sayısal veriyi NumPy dizisine yükleyen fonksiyon@@("temperatures_np.txt")
print("Restored array:", restored)`,
          output: `Restored array: [22.5 23.1 24. ]`,
          explanation: 'Doğrudan önemli bir dosyanın üzerine <code>"w"</code> ile yazarken program yarıda çökerse dosya yarım/bozuk kalır. Önce <code>sensor.tmp</code>\'ye yazıp <code>os.replace()</code> yapmak veri bütünlüğünü (data integrity) korur.'
        })}
      `
    },
    {
      id: 'w6-t3',
      navTitle: '3. CSV, Eksik Veri & Pandas (Chunks)',
      title: '3. CSV (writer, reader vs DictReader), np.genfromtxt ve Pandas ile Temizleme & Chunk İşleme',
      slideRef: 'Slayt 17–24',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi</strong>
          CSV dosyası virgülden ibaret düz metindir; o yüzden <strong>içindeki sayılar bile okunduğunda <code>str</code> olarak gelir</strong> (hesap için <code>float()</code> şarttır!).
          <br>• <code>csv.reader</code> her satırı <strong>liste</strong> (<code>row[0]</code>) olarak verir ve başlık satırını da normal veri gibi okur.
          <br>• <code>csv.DictReader</code> ise ilk satırı anahtar yapıp her satırı <strong>sözlük</strong> (<code>row["Name"]</code>) olarak verir; mühendislik kodlarında çok daha okunaklıdır!
          <br>• Windows'ta CSV yazarken fazladan boş satır oluşmaması için <code>open(..., newline="")</code> unutulmaz.
        </div>

        ${renderCodeChallenge({
          id: 'w6-csv',
          title: 'Slayt 18–21 • CSV Yazma/Okuma ve Eksik Sayısal Verileri np.genfromtxt ile Okuma',
          prompt: 'Fazladan boş satırı önleyen open parametresini, çoklu satır yazma metodunu, sütun adıyla okuyan okuyucuyu ve NaN değerleri yoksayarak ortalama alan NumPy fonksiyonunu tamamla.',
          code: `import csv
import numpy as np

data = [[0, 22.5, 101.3], [1, 23.1, 101.5], [2, 24.0, 101.8]]
with open("measurements.csv", "w", @@newline=""||CSV yazarken fazladan boş satır oluşmasını önleyen parametre@@, encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["Time", "Temperature", "Pressure"])
    writer.@@writerows(data)||Birden fazla satırı (liste listesini) tek seferde yazan metot@@

# Slayt 19: Sütun isimleriyle sözlük olarak okuma
with open("measurements.csv", "r", newline="") as file:
    reader = csv.@@DictReader(file)||Her satırı sütun başlıklarını anahtar yapan bir sözlük olarak okuyan sınıf@@
    for row in reader:
        print(row["Time"], "->", float(row["Temperature"]))

# Slayt 21: Eksik (boş) ölçümleri NaN olarak yükleyip ortalamasını alma
raw_arr = np.@@genfromtxt||Eksik değer içeren CSV/metin verisini NaN desteğiyle yükleyen NumPy fonksiyonu@@("sensor_missing.csv", delimiter=",", skip_header=1)
average = np.@@nanmean||NaN (eksik) değerleri yoksayarak ortalama hesaplayan NumPy fonksiyonu@@(raw_arr[:, 1])`,
          output: `0 -> 22.5
1 -> 23.1
2 -> 24.0`,
          explanation: '<code>np.loadtxt()</code> eksik hücre görürse hata verirken, <code>np.genfromtxt()</code> eksik hücreyi <code>nan</code> yapar ve <code>np.nanmean()</code> bu <code>nan</code>\'ları atlayarak sağlam ortalamayı bulur.'
        })}

        ${renderCodeChallenge({
          id: 'w6-pandas',
          title: 'Slayt 22–24 • Pandas ile Veri Temizleme (to_numeric + between) ve Büyük Dosyayı Chunk ile Okuma',
          prompt: '"ERROR" gibi bozuk metinleri NaN yapan errors parametresini, [-20, 100] aralık filtresini ve dosyayı ikişer satırlık parçalarla okuyan parametreyi tamamla.',
          code: `import pandas as pd

# Slayt 23: Hatalı ("ERROR") ve fiziksel olarak imkânsız ("150.0") sensör verisini temizleme
df = pd.DataFrame({
    "Sensor": ["S1", "S2", "S3", "S4"],
    "Temperature": ["25.0", "ERROR", "28.5", "150.0"]})

df["Temperature"] = pd.to_numeric(df["Temperature"], @@errors="coerce"||Sayıya çevrilemeyen 'ERROR' gibi değerleri hata vermeden NaN'a çeviren parametre@@)
valid = df[df["Temperature"].@@between(-20, 100)||Değerin -20 ile 100 çalışma aralığında olduğunu kontrol eden Pandas metodu@@].copy()
print("Cleaned mean:", valid["Temperature"].mean())

# Slayt 24: Milyonlarca satırlık dev CSV'yi belleği şişirmeden parça parça (chunk) işleme
total = 0
count = 0
for chunk in pd.read_csv("measurements.csv", @@chunksize=2||Her seferinde yalnızca 2 satır okunmasını sağlayan parametre@@):
    total += chunk["Temperature"].sum()
    count += chunk["Temperature"].count()

average = total / count`,
          output: `Cleaned mean: 26.75`,
          explanation: '<code>errors="coerce"</code> ile <code>"ERROR" → NaN</code> olur; <code>.between(-20, 100)</code> hem <code>NaN</code> olan S2\'yi hem de 150.0 °C olan S4\'ü eler, geriye S1 (25.0) ve S3 (28.5) kalır (ortalama 26.75). <code>chunksize=2</code> ise tüm dosyayı RAM\'e yüklemeden akış halinde ortalama hesaplatır.'
        })}
      `
    },
    {
      id: 'w6-t4',
      navTitle: '4. Pickle, JSON, HDF5 & Hassasiyet',
      title: '4. Pickle, JSON, HDF5 (h5py), Sayısal Hassasiyet ve Format Seçim Rehberi',
      slideRef: 'Slayt 25–34',
      render: () => `
        <div class="eli5-box">
          <strong class="eli5-badge">Mala Anlatır Gibi</strong>
          <strong><code>dump/load</code> ile <code>dumps/loads</code> farkı (hem Pickle hem JSON'da aynı!):</strong>
          Sonunda <strong>"s" yoksa</strong> doğrudan <strong>dosya</strong> ile çalışır (<code>dump(veri, dosya)</code> / <code>load(dosya)</code>).
          Sonunda <strong>"s" varsa</strong> dosya yoktur, bellekteki <strong>string</strong> (JSON'da) veya <strong>bytes</strong> (Pickle'da) ile çalışır!
          <br>• <strong>JSON:</strong> İnsan okuyabilir, her dil açar (ayar/konfigürasyon ve API için idealdir), metin kipi (<code>"w"/"r"</code>) kullanır.
          <br>• <strong>Pickle:</strong> Python nesnelerini (NumPy dizisi dahil) olduğu gibi ikili (binary <code>"wb"/"rb"</code>) dondurur; sadece güvenilir kendi checkpoint'lerin için kullanılır.
          <br>• <strong>HDF5 (<code>h5py</code>):</strong> İçinde klasör (<code>Group</code>), dev çok boyutlu sayısal dizi (<code>Dataset</code>, <code>gzip</code> sıkıştırmalı) ve birim etiketi (<code>attrs["Unit"]</code>) barındıran bilimsel veri deposudur; tamamını RAM'e çekmeden <code>dset[:2]</code> ile sadece ilk 2 elemanı bile dilimleyip okuyabilirsin!
        </div>

        ${renderCodeChallenge({
          id: 'w6-pkl-json',
          title: 'Slayt 25–28 • Pickle (Binary) ve JSON (Text) Serileştirme',
          prompt: 'Pickle ikili dosya yazma kipini, bellek içi byte serileştirmeyi, JSON dosyaya girintili kaydetmeyi ve JSON string’den geri yüklemeyi tamamla.',
          code: `import pickle
import json
import numpy as np

# 1. PICKLE (Slayt 26): Python nesnesini ikili (binary) dosyaya ve byte'a çevirme
sim_data = {"iteration": 500, "temperature": np.array([22.5, 23.1, 24.0]), "error": 0.0025}
with open("simulation.pkl", @@"wb"||Pickle dosyaya yazarken zorunlu olan ikili yazma (write binary) kipi@@) as f:
    pickle.dump(sim_data, f, protocol=pickle.HIGHEST_PROTOCOL)

binary_data = pickle.@@dumps(sim_data)||Dosya kullanmadan bellekte bytes nesnesine dönüştüren Pickle fonksiyonu@@
recovered_pkl = pickle.loads(binary_data)

# 2. JSON (Slayt 28): Okunabilir metin formatında yapılandırılmış veri
sensor_cfg = {"Sensor_ID": "S101", "Temperature": [22.5, 23.1, 24.0], "Unit": "Celsius"}
with open("sensor.json", "w") as f:
    json.@@dump(sensor_cfg, f, indent=4)|dump(sensor_cfg,f,indent=4)|Sözlüğü 4 boşluk girintiyle JSON dosyasına kaydeden çağrı@@

json_text = json.dumps(sensor_cfg)
recovered_json = json.@@loads(json_text)||Bellekteki JSON metnini (string) Python sözlüğüne çeviren fonksiyon@@
print(recovered_json["Sensor_ID"])`,
          output: `S101`,
          explanation: 'Pickle ikili olduğu için <code>"wb"</code> / <code>"rb"</code> şarttır; JSON metin olduğu için normal <code>"w"</code> / <code>"r"</code> ve okunabilirlik için <code>indent=4</code> kullanılır.'
        })}

        ${renderCodeChallenge({
          id: 'w6-hdf5-prec',
          title: 'Slayt 29–32 • HDF5 (h5py) Gruplar/Verisetleri ve Sayısal Hassasiyet Doğrulaması',
          prompt: 'HDF5 grubu oluşturmayı, sıkıştırmalı dataset kaydını, metadata (attrs) atamasını, tüm diziyi okumayı ve float64 tam hassasiyet kontrolünü tamamla.',
          code: `import h5py
import numpy as np

temperatures = np.array([22.5, 23.1, 24.0])

# Slayt 30: HDF5 oluşturma, grup, sıkıştırılmış dataset ve birim metadatası
with h5py.File("sensor.h5", "w") as f:
    group = f.@@create_group("Sensors")||Verisetlerini düzenlemek için 'Sensors' grubunu oluşturan metot@@
    dset = group.@@create_dataset||NumPy dizisini HDF5 içinde saklayan metot@@(
        "Temperature", data=temperatures, compression="gzip")
    dset.@@attrs||Dataset üzerine birim gibi üstveri (metadata) ekleyen özellik@@["Unit"] = "Celsius"

with h5py.File("sensor.h5", "r") as f:
    dset = f["Sensors/Temperature"]
    print("Data:", dset[@@:]||HDF5 dataset içindeki tüm değerleri okuyan dilimleme ifadesi@@)
    print("First two:", dset[:2])
    print("Unit:", dset.attrs["Unit"])

# Slayt 32: float64 hassasiyetini koruyarak kaydetme ve doğrulama
prec_data = np.array([22.123456789, 23.987654321])
np.savetxt("results.txt", prec_data, fmt=@@"%.17g"||float64 için bilgi kaybını önleyen 17 anlamlı basamak formatı@@)
restored = np.loadtxt("results.txt")
print("All close:", np.@@allclose(prec_data, restored)||İki dizinin sayısal tolerans dahilinde eşit olduğunu doğrulayan NumPy fonksiyonu@@)`,
          output: `Data: [22.5 23.1 24. ]
First two: [22.5 23.1]
Unit: Celsius
All close: True`,
          explanation: 'HDF5\'te <code>f["Sensors/Temperature"]</code> doğrudan diziyi değil veriseti nesnesini verir; değerleri çekmek için <code>dset[:]</code> veya kısmi okuma için <code>dset[:2]</code> kullanılır. Sayısal veride <code>fmt="%.1f"</code> yuvarlama kaybı yaratırken <code>fmt="%.17g"</code> 64-bit kayan nokta hassasiyetini korur.'
        })}

        <div class="info-box">
          <strong>🧭 Mühendislik Format Seçim Kuralları (Slayt 33–34 Özeti):</strong>
          Tablo halinde sensör ölçümleri → <strong>CSV</strong> •
          Ayar / konfigürasyon / metadata / dış sistem alışverişi → <strong>JSON</strong> •
          Güvenilir Python nesnesi veya simülasyon checkpoint'i → <strong>Pickle (<code>.pkl</code>)</strong> •
          Büyük, çok boyutlu bilimsel/simülasyon verisi → <strong>HDF5 (<code>.h5</code>)</strong> •
          Tek bir NumPy dizisini tam tipiyle (dtype) hızlı saklama → <strong>NumPy (<code>.npy</code>)</strong> •
          Küçük düz sayısal kayıt/rapor → <strong>TXT</strong>.
        </div>
      `
    }
  ]
});
