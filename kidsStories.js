export const kidsStories = [
  {
    id: 'story-1',
    title: 'Toprak Ana ve Küçük Tohum',
    subtitle: 'Bir tohumun yolculuğu',
    content: `Bir zamanlar, küçücük bir tohum varmış. Toprak Ana ona şöyle demiş:
    
"Küçük tohum, sen çok özelsin. İçinde büyük bir ağaç gizli."

Tohum sormuş: "Ama Toprak Ana, ben bu kadar küçüğüm. Nasıl büyük ağaç olabilirim?"

Toprak Ana gülümsemiş: "Sabırlı ol, güneşe ve suya güven. Ve en önemlisi, köklerini sağlam tut."

Tohum sabırla beklemiş. Güneş ona ışığını göndermiş, yağmur onu sulamış. Zamanla tohum filizlenmiş, sonra büyümüş ve güçlü bir ağaç olmuş.

Şimdi o ağaç, kuşlara yuva oluyor, insanlara gölge veriyor ve dünyayı temiz tutmak için her gün karbon emiyor.`,
    moral: 'Küçük adımlar, büyük değişimlere yol açar. Sen de doğayı koruyarak bir fark yaratabilirsin!',
    ageGroup: '4-7',
    illustration: '🌱➡️🌿➡️🌳',
    readTime: '3 dk'
  },
  {
    id: 'story-2',
    title: 'Gaia\'nın Renkleri',
    subtitle: 'Dünya nasıl renklerini kazandı',
    content: `Çok çok eskiden, dünya sadece gri renklerden oluşuyormuş. Gaia, Dünya Ana, biraz üzgünmüş bu duruma.

Bir gün, gökyüzüne bakmış ve düşünmüş: "Maviye ihtiyacım var!" Demiş ki okyanuslar doğmuş, gökyüzü masmavi olmuş.

Sonra düşünmüş: "Yeşile de ihtiyacım var!" Demiş ki ormanlar, çayırlar, yapraklar yeşermiş.

"Sarı ve turuncu da olmalı!" demiş. Güneş parlamış, çiçekler açmış.

"Beyaz olsun," demiş. Bulutlar oluşmuş, kar yağmış.

Ama en güzeli? Bütün renkler bir araya gelince gökkuşağı doğmuş!

Gaia gülümsemiş: "İşte şimdi tamam. Ama bu güzellikleri korumak hepimizin görevi."`,
    moral: 'Dünya çok renkli ve güzel. Onu korumak, renklerin solmamasını sağlar.',
    ageGroup: '4-8',
    illustration: '🌍🎨🌈',
    readTime: '3 dk'
  },
  {
    id: 'story-3',
    title: 'Arı Maya\'nın Görevi',
    subtitle: 'Küçük arının büyük işi',
    content: `Maya adında çok çalışkan bir arı varmış. Her sabah erken kalkıp çiçeklere gidermiş.

Bir gün küçük kardeşi sormuş: "Maya, neden her gün bu kadar çok çalışıyorsun?"

Maya cevap vermiş: "Ben sadece bal toplamıyorum. Her çiçeğe dokunduğumda, tozlarını taşıyorum. Bu tozlar sayesinde yeni meyveler, yeni çiçekler doğuyor!"

"Vay be!" demiş kardeşi. "Sen süper kahramansın!"

Maya gülmüş: "Hayır, ben sadece görevimi yapıyorum. Ama biliyor musun? Sen de süper kahraman olabilirsin!"

"Nasıl?" diye sormuş kardeşi.

"Çiçeklere zarar verme, çöpleri geri dönüşüme at, ağaçlara iyi bak. İşte bu kadar!"`,
    moral: 'Herkes, küçük de olsa, doğa için bir şeyler yapabilir. Senin görevin ne olsun?',
    ageGroup: '5-9',
    illustration: '🐝🌸🍎',
    readTime: '4 dk'
  },
  {
    id: 'story-4',
    title: 'Bulut Kardeşler',
    subtitle: 'Suyun sonsuz yolculuğu',
    content: `Üç bulut kardeş varmış: Pamuk, Puf ve Pırıl.

Pamuk sormuş: "Biz nereden geliyoruz?"

Anneleri Bulut Ana anlatmış: "Siz denizden geliyorsunuz, güneş sizi ısıtıyor ve yükseliyorsunuz."

Puf merak etmiş: "Peki nereye gidiyoruz?"

"Yağmur olup dünyaya döneceksiniz," demiş Anne. "Çiçekleri sulayacak, ırmakları dolduracak, çocukların içmesi için temiz su olacaksınız."

Pırıl heyecanlanmış: "Sonra ne olacak?"

"Sonra tekrar buharlaşıp gökyüzüne çıkacak ve yine bulut olacaksınız! Bu döngü hiç bitmiyor."

Üç kardeş gülümsemiş: "O zaman biz hiç kaybolmuyoruz!"

"Aynen öyle," demiş Anne. "Su her zaman var, sadece şekil değiştiriyor. O yüzden onu korumak çok önemli."`,
    moral: 'Su çok değerli ve sınırlı. Onu boşa harcamayalım, her damlası önemli!',
    ageGroup: '6-10',
    illustration: '☁️💧🌊',
    readTime: '4 dk'
  }
];

export const getStoriesByAge = (ageGroup) => {
  return kidsStories.filter(story => story.ageGroup === ageGroup);
};

export const getAllStories = () => {
  return kidsStories;
};
