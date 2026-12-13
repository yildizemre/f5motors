// F5 Motors blog yazıları — yeni yazı eklemek için listeye bir nesne ekleyin.
const POSTS = [
  {
    slug: "ikinci-el-arac-alirken-dikkat-edilmesi-gerekenler",
    baslik: "İkinci el araç alırken dikkat edilmesi gereken 8 şey",
    ozet: "Ekspertizden tramer sorgusuna, test sürüşünden evrak kontrolüne: hayal kırıklığı yaşamamak için kontrol listesi.",
    tarih: "2026-12-02", img: "media/tiktok/7612209897400175893.jpg", sure: 5,
    icerik: `
<p>İkinci el araç almak doğru yapıldığında hem bütçe dostu hem de keyifli bir süreçtir. Ancak birkaç kritik noktayı atlamak, aylar sonra beklenmedik masraflarla karşılaşmanıza neden olabilir. İşte araç bakarken mutlaka kontrol etmeniz gerekenler:</p>
<h2>1. Bağımsız ekspertiz raporu</h2>
<p>Aracın boya, değişen ve mekanik durumunu ancak profesyonel bir ekspertiz net olarak gösterir. Raporu satıcıdan istemenin yanında, gerekirse kendi seçtiğiniz bir ekspertize de götürün.</p>
<h2>2. Tramer (hasar kaydı) sorgusu</h2>
<p>Aracın geçmişte sigortaya yansımış hasarlarını öğrenmek için tramer sorgusu yaptırın. Kayıt tutarı tek başına her şeyi anlatmaz; hangi parçanın etkilendiğine bakın.</p>
<h2>3. Kilometre ve bakım geçmişi</h2>
<p>Servis kayıtları, kilometre bilgisinin tutarlı olup olmadığını anlamanın en iyi yoludur. Düzenli bakım yapılmış bir araç, daha yüksek kilometrede bile daha güvenli bir tercih olabilir.</p>
<h2>4. Lastik, fren ve alt takım</h2>
<p>Lastiklerin üretim tarihi ve diş derinliği, fren disklerinin durumu ve alt takımdan gelen sesler, yakın gelecekteki masraflar hakkında fikir verir.</p>
<h2>5. Elektronik aksamlar</h2>
<p>Klima, cam kaldırma, multimedya, park sensörleri ve kamera gibi tüm donanımları tek tek deneyin.</p>
<h2>6. Ruhsat ve evrak uyumu</h2>
<p>Ruhsattaki şasi ve motor numarasının araçla eşleştiğini, üzerinde rehin veya haciz bulunmadığını kontrol edin.</p>
<h2>7. Ödeme planınızı önceden belirleyin</h2>
<p>Peşinat, kredi, senet veya takas gibi seçenekleri araç bakmaya başlamadan netleştirmek, pazarlıkta elinizi güçlendirir. Sitemizdeki vade hesaplama aracıyla aylık taksitinizi önceden görebilirsiniz.</p>
<h2>8. Güvenilir bir galeri seçin</h2>
<p>Bilgiyi şeffaf paylaşan, sorularınızı açıkça yanıtlayan ve satış sonrası da ulaşılabilen bir galeriyle çalışmak sürecin en önemli parçasıdır.</p>
<p><b>F5 Motors</b> olarak tüm araçlarımızın boya, değişen ve tramer bilgisini açıkça paylaşıyoruz. Merak ettiğiniz araç için bizi arayabilir ya da showroomumuza uğrayabilirsiniz.</p>`
  },
  {
    slug: "senetle-arac-alimi-nasil-isler",
    baslik: "Senetle araç alımı nasıl işler?",
    ozet: "Banka kredisine alternatif olarak senetli satış; süreç, dikkat edilmesi gerekenler ve sık sorulan sorular.",
    tarih: "2026-11-18", img: "media/tiktok/7716585089815121158.jpg", sure: 4,
    icerik: `
<p>Senetli araç satışı, banka kredisi kullanmak istemeyen ya da kredi sürecinde zorlanan alıcılar için galerinin doğrudan sunduğu bir ödeme seçeneğidir. Belirli bir peşinatın ardından kalan tutar, anlaşılan sayıda senede bölünerek ödenir.</p>
<h2>Süreç nasıl ilerler?</h2>
<ul>
<li>Araç ve toplam fiyat üzerinde anlaşılır.</li>
<li>Peşinat tutarı ve vade sayısı belirlenir.</li>
<li>Kalan tutar için vadeli senetler düzenlenir ve noter işlemleri yapılır.</li>
<li>Araç, anlaşmanın şartlarına göre alıcıya teslim edilir.</li>
</ul>
<h2>Nelere dikkat etmeli?</h2>
<p>Toplam geri ödeme tutarını, gecikme durumunda uygulanacak şartları ve aracın üzerinde bir rehin konulup konulmayacağını yazılı olarak netleştirin. Aylık ödemenin bütçenizi zorlamayacağından emin olun.</p>
<h2>Kimler için uygun?</h2>
<p>Düzenli geliri olan, ancak banka kredisi yerine daha esnek bir ödeme planı arayan alıcılar için iyi bir seçenek olabilir.</p>
<p>F5 Motors'ta kredi, senet, kredi kartına taksit ve takas seçeneklerini birlikte değerlendirip size en uygun planı birlikte oluşturuyoruz.</p>`
  },
  {
    slug: "ekspertiz-raporu-nasil-okunur",
    baslik: "Ekspertiz raporu nasıl okunur? Boya, değişen, lokal boya ve mikron",
    ozet: "Raporlardaki 'lokal boyalı', 'değişen' ve mikron değerleri ne anlama gelir? Kısa ve anlaşılır bir rehber.",
    tarih: "2026-11-05", img: "media/tiktok/7616036210670046485.jpg", sure: 4,
    icerik: `
<p>Ekspertiz raporları ilk bakışta karmaşık görünebilir. Ama birkaç temel terimi bildiğinizde bir aracın geçmişini çok daha iyi anlarsınız.</p>
<h2>Orijinal</h2>
<p>Parça fabrika çıkışındaki boyasını ve yerini korumaktadır.</p>
<h2>Lokal boyalı</h2>
<p>Parçanın yalnızca küçük bir bölümüne (çizik, taş izi gibi) boya uygulanmıştır. Genellikle kozmetik bir müdahaledir.</p>
<h2>Boyalı</h2>
<p>Parçanın tamamı boyanmıştır. Hangi parçanın neden boyandığını sormak önemlidir.</p>
<h2>Değişen</h2>
<p>Parça sökülüp yenisiyle değiştirilmiştir. Kaput veya kapı gibi sökülebilir parçalar ile tavan, direk gibi taşıyıcı parçalar arasındaki farkı mutlaka sorun.</p>
<h2>Mikron değeri nedir?</h2>
<p>Boya kalınlığı ölçüm cihazıyla ölçülen değerdir. Fabrika boyası genellikle belirli bir aralıkta olur; bu aralığın belirgin şekilde üzerindeki değerler, parçanın sonradan boyandığına işaret edebilir. Ölçümü mutlaka ekspertiz uzmanına yorumlatın.</p>
<p>Sitemizdeki araç sayfalarında, bilgisi olan araçlar için boya haritasını görebilirsiniz.</p>`
  },
  {
    slug: "aracinizi-takasla-degistirmenin-avantajlari",
    baslik: "Aracınızı takasla değiştirmenin avantajları",
    ozet: "Eski aracınızı satmakla uğraşmadan yeni aracınıza geçmenin en pratik yolu: takas.",
    tarih: "2026-10-22", img: "media/tiktok/7715848693559201042.jpg", sure: 3,
    icerik: `
<p>Mevcut aracınızı tek başına satmaya çalışmak; ilan vermek, telefonlara yanıt vermek ve pazarlık yapmak demektir. Takas ise bu süreci tek adımda çözer.</p>
<h2>Zaman kazanırsınız</h2>
<p>Aracınız değerlendirilir, teklif verilir ve aradaki fark üzerinden yeni aracınıza geçersiniz.</p>
<h2>Peşinat yerine geçer</h2>
<p>Eski aracınızın değeri, yeni aracınızın peşinatı olarak kullanılabilir; böylece kredi veya senet tutarı azalır.</p>
<h2>Tek muhatap, tek işlem</h2>
<p>Alış ve satış aynı yerde yapıldığı için evrak işlemleri de tek seferde tamamlanır.</p>
<p>Sitemizdeki <a href="index.html#takas" style="color:var(--red);font-weight:700">Aracını Sat / Takas</a> formundan aracınızın bilgilerini ve fotoğraflarını gönderin; size aynı gün dönüş yapalım.</p>`
  }
];
