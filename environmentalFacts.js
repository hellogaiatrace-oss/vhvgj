export const environmentalFacts = [
  {
    id: 'fact-1',
    title: 'Ormanların Nefesi',
    fact: 'Bir ağaç, yılda ortalama 21 kg CO2 emer ve 118 kg oksijen üretir.',
    icon: '🌳',
    category: 'forests',
    impact: 'high'
  },
  {
    id: 'fact-2',
    title: 'Okyanusların Gücü',
    fact: 'Okyanuslar, dünya\'nın ürettiği CO2\'nin %30\'unu emer ve iklimi dengeler.',
    icon: '🌊',
    category: 'oceans',
    impact: 'high'
  },
  {
    id: 'fact-3',
    title: 'Geri Dönüşümün Katkısı',
    fact: 'Bir ton kağıdı geri dönüştürmek, 17 ağacın kesilmesini önler.',
    icon: '♻️',
    category: 'recycling',
    impact: 'medium'
  },
  {
    id: 'fact-4',
    title: 'Yerel Gıdanın Değeri',
    fact: 'Yerel gıda tüketmek, taşıma emisyonlarını %90\'a kadar azaltabilir.',
    icon: '🥬',
    category: 'food',
    impact: 'medium'
  },
  {
    id: 'fact-5',
    title: 'Bisikletin Mucizesi',
    fact: 'Günde 10 km bisiklete binmek, yılda 700 kg CO2 tasarrufu sağlar.',
    icon: '🚴',
    category: 'transport',
    impact: 'high'
  },
  {
    id: 'fact-6',
    title: 'LED\'in Işığı',
    fact: 'LED ampuller, geleneksel ampullere göre %75 daha az enerji harcar.',
    icon: '💡',
    category: 'energy',
    impact: 'low'
  },
  {
    id: 'fact-7',
    title: 'Suyun Değeri',
    fact: 'Bir damla suyun ısınması, soğuması ve buharlaşması enerji döngüsüdür.',
    icon: '💧',
    category: 'water',
    impact: 'medium'
  },
  {
    id: 'fact-8',
    title: 'Bitkisel Beslenme',
    fact: 'Haftada bir gün et yememek, yılda 180 kg CO2 tasarrufu sağlar.',
    icon: '🌱',
    category: 'food',
    impact: 'high'
  },
  {
    id: 'fact-9',
    title: 'Güneşin Armağanı',
    fact: 'Güneş enerjisi, fosil yakıtlara göre %95 daha temiz bir enerji kaynağıdır.',
    icon: '☀️',
    category: 'energy',
    impact: 'high'
  },
  {
    id: 'fact-10',
    title: 'Arıların Dansı',
    fact: 'Arılar, dünya gıda üretiminin %75\'ini tozlaşma yoluyla destekler.',
    icon: '🐝',
    category: 'biodiversity',
    impact: 'high'
  },
  {
    id: 'fact-11',
    title: 'Toprak Ana',
    fact: 'Sağlıklı toprak, karbon depolamanın en önemli doğal yollarından biridir.',
    icon: '🪴',
    category: 'soil',
    impact: 'high'
  },
  {
    id: 'fact-12',
    title: 'Elektronik Atıklar',
    fact: 'Yılda 50 milyon ton e-atık üretiliyor, sadece %20\'si geri dönüştürülüyor.',
    icon: '📱',
    category: 'waste',
    impact: 'medium'
  }
];

export const getRandomFacts = (count = 3) => {
  const shuffled = [...environmentalFacts].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

export const getFactsByCategory = (category) => {
  return environmentalFacts.filter(fact => fact.category === category);
};
