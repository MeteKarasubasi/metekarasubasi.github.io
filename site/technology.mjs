// Slug, name, and optional mark from the local SVG sprite.
export const groups = {
  'Diller': [
    ['typescript','TypeScript'], ['javascript','JavaScript'], ['python','Python'], ['csharp','C#','cs'],
    ['php','PHP'], ['kotlin','Kotlin'], ['sql','SQL','db']
  ],
  'Arayüz': [
    ['react','React'], ['nextjs','Next.js','nextdotjs'], ['vue','Vue.js','vuedotjs'],
    ['tailwind','Tailwind CSS','tailwindcss'], ['bootstrap','Bootstrap'], ['vite','Vite'],
    ['inertia','Inertia.js'], ['html','HTML','html5'], ['css','CSS','css3'], ['pwa','PWA']
  ],
  'Sunucu': [
    ['dotnet','.NET'], ['aspnet','ASP.NET Core','dotnet'], ['node','Node.js','nodedotjs'],
    ['express','Express.js'], ['django','Django'], ['drf','Django REST Framework','django'],
    ['fastapi','FastAPI'], ['flask','Flask'], ['laravel','Laravel'],
    ['websocket','WebSocket','connection'], ['signalr','SignalR','connection'], ['jwt','JWT','jsonwebtokens']
  ],
  'Veri ve bulut': [
    ['postgresql','PostgreSQL'], ['sqlserver','SQL Server','db'], ['sqlite','SQLite'],
    ['ef','Entity Framework Core','dotnet'], ['prisma','Prisma'], ['neo4j','Neo4j'], ['supabase','Supabase'],
    ['firebase','Firebase'], ['workers','Cloudflare Workers','cloudflareworkers'], ['docker','Docker']
  ],
  'Mobil ve masaüstü': [
    ['react-native','React Native','react'], ['expo','Expo'], ['android','Android'], ['compose','Jetpack Compose','jetpackcompose'],
    ['room','Room','db'], ['electron','Electron'], ['pyqt','PyQt5','qt']
  ],
  'Yapay zekâ ve grafik': [
    ['pytorch','PyTorch'], ['opencv','OpenCV'], ['bert','BERT','model'], ['ollama','Ollama'],
    ['rag','RAG','model'], ['opengl','OpenGL'], ['three','Three.js','threedotjs'], ['r3f','React Three Fiber','react']
  ]
};

// Each entry describes a specific part of the project, including local-only versions.
export const usage = {
 'langame-laravel': [
  ['laravel php', 'Laravel, yanıtları değerlendirip kelimelerin bir sonraki tekrar tarihini hesaplıyor.'],
  ['vue inertia tailwind', 'Vue bileşenleri sözlük, kelime kartları ve okuma ekranlarını oluşturuyor. Inertia.js bu ekranlara Laravel verilerini taşıyor.'],
  ['sqlite sql', 'Yerel sürümde kullanıcı ilerlemesi ve alıştırma sonuçları SQLite veritabanına kaydediliyor.']
 ],
 blog: [
  ['django python', 'Django yazı taslaklarını, yayın durumlarını ve editör onayını yönetiyor.'],
  ['html css bootstrap', 'Yazı sayfaları ve yönetim paneli Django şablonlarıyla oluşturuluyor. Yerleşim küçük ekranlara uyarlanıyor.'],
  ['sqlite sql', 'Yazılar, etiketler ve yorumlar yerel veritabanında birbiriyle ilişkilendiriliyor.']
 ],
 orbita: [
  ['python', 'Simülasyon motoru, su ve besin döngülerindeki değişikliklerin bitki gelişimine etkisini hesaplıyor.'],
  ['pyqt', 'Görev kontrol paneli, sensör grafikleri ve senaryo zaman çizelgesi aynı masaüstü penceresinde çalışıyor.'],
  ['opengl', 'Kabin, tanklar ve boru hatları üç boyutlu çiziliyor. Farklı kamera açılarıyla her parça ayrı ayrı incelenebiliyor.']
 ],
 okey: [
  ['typescript react-native expo', 'Oyun masası, taş dizimi ve lobi için mobil ve web sürümlerinde ortak bileşenler kullanılıyor.'],
  ['websocket workers', 'Cloudflare Durable Objects her masanın durumunu ayrı tutuyor. Hamleler sunucuda doğrulanıp oyunculara iletiliyor.'],
  ['supabase', 'Supabase kullanıcı oturumlarını, profilleri ve sosyal özelliklere ait verileri yönetiyor.']
 ],
 sentiment: [
  ['python bert', 'Türkçe mesajların duygu sınıfını belirleyen Python servisi üzerinde çalıştım. Model BERT tabanlı, galeri etiketleri ise yerel test verilerinden geliyor.'],
  ['react vite', 'Rumuz seçimi, oda listesi ve mesaj ekranı React bileşenlerinden oluşuyor. Vite web uygulamasını derliyor.'],
  ['csharp dotnet aspnet ef sqlite', 'Sohbet servisleri oda ve mesaj verilerini Entity Framework Core üzerinden SQLite’a yazıyor.']
 ],
 kayra: [
  ['nextjs react typescript', 'Galerideki sürümde ürün sayfaları, fotoğraf galerileri ve yönetim paneli aynı Next.js uygulamasında yer alıyor.'],
  ['prisma postgresql sql', 'Prisma, katalog kayıtlarıyla teklif taleplerini PostgreSQL üzerinden yönetiyor.'],
  ['aspnet csharp dotnet sqlserver ef jwt', 'Alternatif .NET sürümünde katalog ve yönetim paneli aynı servise bağlı. Yönetici işlemleri JWT ile yetkilendiriliyor.']
 ],
 artofly: [
  ['react typescript', 'Eser, sanatçı ve dönem sayfaları ortak bileşenler üzerinden birbirine bağlanıyor.'],
  ['vite', 'Yaklaşık 1.500 eserin arşiv dizinini ayrı bir pakete ayırdım. Tarayıcı bu kodu arşiv açıldığında yüklüyor.'],
  ['supabase', 'Üye oturumları ve kullanıcıya ait koleksiyon verileri Supabase üzerinden yönetiliyor.']
 ],
 wordlab: [
  ['javascript', 'Sözlük, tekrar kartları ve denemeler tek kelime havuzundan besleniyor. İlerleme tarayıcıda saklanıyor.'],
  ['html css', 'Alıştırmalar, kelime kartları ve sınav ekranları farklı ekran boyutlarına göre düzenleniyor.'],
  ['pwa', 'Service Worker çalışma dosyalarını önbelleğe alıyor. Önceden yüklenmiş alıştırmalar bağlantı olmadan da açılabiliyor.']
 ],
 revenant: [
  ['electron typescript react vite', 'Masaüstü kabuğu sohbet ekranını ve asistan seçimini bir araya getiriyor. Arayüz Vite ile derleniyor.'],
  ['three r3f', 'React Three Fiber, merkezdeki üç boyutlu göstergeyi Three.js sahnesinde çiziyor.'],
  ['python ollama', 'Asistanın metin üretimi yerel model üzerinden çalışıyor. Yardımcı görevleri Python bileşenleri üstleniyor.']
 ],
 articlehub: [
  ['csharp dotnet aspnet', 'ASP.NET Core MVC, okuyucuya açık makaleleri ve editör işlemlerini ayrı görünümlerle sunuyor.'],
  ['ef sqlserver sql', 'Yazar, makale ve favori kayıtlarının ilişkileri Entity Framework Core ile tanımlanıyor.'],
  ['docker', 'Docker Compose uygulamayı ve SQL Server veritabanını birlikte başlatıyor.']
 ],
 notiva: [
  ['kotlin android', 'Android bildirimleri, zamanı gelen görevler için hatırlatma gösteriyor.'],
  ['compose', 'Not düzenleyici, sıralama seçenekleri ve tarih seçimi Jetpack Compose ile oluşturuldu.'],
  ['room sqlite', 'Room, notları ve görevleri Android cihazındaki SQLite veritabanında saklıyor.']
 ],
 ticket: [
  ['aspnet csharp dotnet', 'Destek taleplerinin atanması ve durum değişiklikleri servis katmanında yönetiliyor.'],
  ['signalr', 'Talep atandığında veya durumu değiştiğinde ilgili kullanıcıya anlık bildirim gönderiliyor.'],
  ['ef sqlserver sql', 'Raporlar, talep ve kullanıcı kayıtlarını SQL Server üzerinden sorguluyor.']
 ],
 glasssoft: [
  ['csharp dotnet aspnet', 'MVC ekranları müşteri, sipariş ve üretim işlemlerini aynı yönetim panelinde sunuyor.'],
  ['ef sqlserver sql', 'Müşteri kayıtları ve rapor sorguları Entity Framework Core üzerinden SQL Server’a bağlanıyor.']
 ],
 'yol-arkadasim': [
  ['python django', 'Seçilen aracın batarya kapasitesi ve hedef doluluk oranı kullanılarak şarj maliyeti hesaplanıyor.'],
  ['drf jwt', 'Araç ve rota servislerinde oturum doğrulama için Django REST Framework ile JWT kullanılıyor.'],
  ['postgresql sql', 'Ekip sürümünde araçlar ve kullanıcı tercihleri PostgreSQL’de tutuluyor.']
 ],
 langame: [
  ['react typescript vite', 'Öğrenme yolu, cümle dizme ve sözlük alıştırmaları React ekranlarında çalışıyor. Vite istemci kodunu derliyor.'],
  ['node express', 'Express uygulaması web istemcisinin isteklerini karşılıyor. Kişisel sözlük ayrıca tarayıcıda saklanıyor.']
 ],
 axolotl: [
  ['nextjs react typescript', 'Koleksiyon sayfası ve eser ön izlemeleri Next.js bileşenleriyle oluşturuluyor.'],
  ['tailwind', 'Eser ızgarası ve ayrıntı penceresi dar ekranlara göre yeniden düzenleniyor.']
 ],
 healtree: [
  ['react typescript vite', 'Kayıt dizini, arama ve ilişki grafiği aynı web arayüzünde yer alıyor.'],
  ['python flask', 'Flask, arama terimlerini ve kayıt ayrıntısı isteklerini karşılıyor.'],
  ['neo4j', 'Cypher sorguları, hastalıklar ve ilaçlar arasındaki bağlantıları graf veritabanından getiriyor.']
 ],
 'ai-melanoma': [
  ['nextjs react typescript', 'Kayıt formu, hekim dizini ve randevu ekranları aynı web uygulamasında çalışıyor.'],
  ['firebase', 'Kullanıcı oturumları ve randevular, Auth ve Firestore emülatörlerinde örnek hesaplarla denendi.'],
  ['python fastapi opencv pytorch', 'Görüntü işleme servisi OpenCV ve PyTorch için hazırlandı. Model ağırlıkları olmadan tanı çıktısı doğrulanmadı.']
 ],
 dermatology: [
  ['nextjs react typescript tailwind', 'Hastane seçimi ve hasta paneli Next.js sayfalarıyla sunuluyor. Tailwind CSS form yerleşimini düzenliyor.'],
  ['firebase', 'Kayıt ve randevu adımları Firebase emülatörlerinde denendi. Kaydedilen randevu sayfa yenilendiğinde korunuyor.'],
  ['python fastapi pytorch', 'Görüntü analizi için ayrı bir FastAPI servisi bulunuyor. Galeri yalnızca test edilen hasta işlemlerini gösteriyor.']
 ],
 'cilt-kanseri-tespiti': [
  ['flask python', 'Flask dosya yükleme, ön izleme ve kaldırma işlemlerini yönetiyor.'],
  ['pytorch', 'Araştırma kodunda model yükleme ve sınıflandırma için PyTorch kullanılıyor. Galerideki desen bir tanı sonucu değil.']
 ],
 'lgs-soru': [
  ['html css javascript', 'Konu seçimi, soru formu ve geçmiş sekmeleri tarayıcıda çalışıyor.'],
  ['python fastapi', 'Sunucu kodu konu analizi ve soru üretimi isteklerini ayrı görevler olarak ele alıyor.'],
  ['rag', 'Müfredat ve ders notları, sorulara bağlam sağlamak için taranıyor. Galeride model çıktısı yerine form akışı gösteriliyor.']
 ],
 consolesoft: [
  ['aspnet dotnet csharp', 'Razor sayfaları, ürünleri abonelik politikalarıyla birlikte salt okunur bir katalogda sunuyor.'],
  ['ef sqlserver sql', 'Etkin ürünler ve ilgili modüller Entity Framework Core sorgularıyla SQL Server’dan okunuyor.']
 ]
};
