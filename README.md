# Advanced Python Programming (ENG3050 — İnteraktif Çalışma Rehberi)

Dr. Aysun Soysal’ın **ENG3050: Advanced Python Programming** dersine ait **7 PDF’in (toplam 272 slayt)** tamamını kapsayan, sıfırdan yalın Türkçe ("mala anlatır gibi") anlatımlı ve boşluk doldurmalı interaktif çalışma platformu.

## Canlı Görünüm (Live Demo)

[Çalışma rehberini aç](https://akifbegtas.github.io/advanced-python-programming/)

## Kapsanan PDF'ler (Course Content)

1. **PDF 1 — Week 2 & 3: Software Development Process (57 Slayt)**
   - SDLC aşamaları, gereksinim mühendisliği, 4 analiz modeli, Monolith vs Microservices, V-Model, Deployment (Big-bang, Blue-green, Canary, Rolling), 4 bakım türü ve **5 Mühendislik Probleminin** tamamı.
2. **PDF 2 — Week 4: Python Errors (27 Slayt)**
   - `SyntaxError`, `Runtime Error`, `Logic Error` ayrımı, slaytlardaki **26 Python hatasının tam tablosu** ve **4 Problemin** tamamı.
3. **PDF 3 — Week 5: Detecting and Diagnosing Problems (55 Slayt)**
   - `isinstance` vs Type Hints, `bool` alt sınıf tuzağı, girdi ve birim doğrulama, `try / except / else` ve istisna hiyerarşisi (`OSError` vs `FileNotFoundError`), `pdb` komutları (`n, s, c, p, l, w, q`), `logging` ve **14 Problemin** tamamı.
4. **PDF 4 — Week 6: Reading and Writing Data (34 Slayt)**
   - `pathlib.Path`, dosya kipleri (`r, w, a, x, r+, w+, a+, rb, wb`), `os.replace` ile güvenli güncelleme, TXT, CSV (`reader` vs `DictReader`), `np.genfromtxt` & `np.nanmean`, Pandas (`errors="coerce"`, `between`, `chunksize`), Pickle, JSON, HDF5 (`h5py`) ve sayısal hassasiyet (`%.17g`, `np.allclose`).
5. **PDF 5 — Week 7: Applications (24 Slayt — Özel Derin Anlatım)**
   - Klasik sınav sorularının 2 parçalı altın şablonu (`(a)` SDLC + `(b)` JSON + CSV/HDF5 → Doğrulama → Hesaplama → `report.txt` yazıp tekrar okuma + çoklu `except`) ve **5 Uçtan Uca Mühendislik Uygulamasının** tamamı.
6. **PDF 6 — Week 9: Function Structure and Behavior (23 Slayt — Özel Derin Anlatım)**
   - 6 parametre biçimi (`/`, normal, default, `*args`, `*` keyword-only, `**kwargs`), hepsini tek imzada birleştirme kuralı, `lambda` ve `sorted` / `map` / `filter` callback'leri ve **4 Sorunun** tamamı.
7. **PDF 7 — Week 10 & 11: Data Visualization with Python (52 Slayt — Özel Derin Anlatım)**
   - 1D/2D/3D veri boyutu kavramı, Pyplot (`plt`) vs Object-Oriented (`fig, ax`) çeviri tablosu, Line Plot, Histogram, Box Plot, Vertical & Horizontal Bar (`plt.bar` vs `plt.barh`) ve PDF'teki **12 grafik örneğinin tamamı** (birebir çizilmiş SVG grafikleriyle birlikte).

## İnteraktif Özellikler

- **Boşluk Doldurmalı Kod Blokları:** PDF'lerdeki tüm kod örneklerinde o an anlatılan anahtar kısımlar boş bırakılmıştır. Cevabını yazıp **Kontrol Et** ile anında doğrulayabilir, takılırsan **Cevabı Göster** ile doğru kodu ve detaylı açıklamasını açabilir veya **Tam Kodu Kopyala** ile tek tıkla alabilirsin.
- **Canlı Mühendislik Simülatörleri:** Week 7 canlı JSON+CSV→TXT hata/rapor simülatörü, Week 9 parametre kapıları test aracı ve Week 10&11 canlı Matplotlib grafik + kod üreteci.
- **Tekrar Kartları & 21 Soruluk Sınav Testi:** Tüm PDF'leri tarayan flip kartlar ve açıklamalı çoktan seçmeli sınav testi.
- **Çevrimdışı Çalışma & Yerel İlerleme Kaydı:** `index.html` dosyasını doğrudan tarayıcıda çift tıklayarak açman yeterlidir (`file://` ve GitHub Pages uyumlu). Tamamladığın kod blokları `localStorage`'da saklanır.
