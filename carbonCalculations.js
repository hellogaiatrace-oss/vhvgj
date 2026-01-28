// Carbon emission factors (kg CO2)
export const EMISSION_FACTORS = {
  transport: {
    car: 0.192, // per km
    bus: 0.089,
    train: 0.041,
    plane: 0.255,
    bike: 0,
    walk: 0
  },
  energy: {
    electricity: 0.527, // per kWh
    naturalGas: 2.03, // per m³
    heating: 0.24 // per kWh
  },
  food: {
    meat: 7.2, // per meal
    vegetarian: 1.9,
    vegan: 1.0,
    local: 0.5
  },
  waste: {
    general: 0.5, // per kg
    recycled: 0.1,
    compost: 0.05
  }
};

export const calculateCarbonFootprint = (activities) => {
  let total = 0;

  activities.forEach(activity => {
    const { type, category, value } = activity;
    
    if (type === 'transport') {
      total += (EMISSION_FACTORS.transport[category] || 0) * value;
    } else if (type === 'energy') {
      total += (EMISSION_FACTORS.energy[category] || 0) * value;
    } else if (type === 'food') {
      total += (EMISSION_FACTORS.food[category] || 0) * value;
    } else if (type === 'waste') {
      total += (EMISSION_FACTORS.waste[category] || 0) * value;
    }
  });

  return parseFloat(total.toFixed(2));
};

export const getEmissionLevel = (emissions) => {
  if (emissions < 5) return { level: 'low', color: '#10B981', label: 'Düşük' };
  if (emissions < 10) return { level: 'medium', color: '#F59E0B', label: 'Orta' };
  return { level: 'high', color: '#EF4444', label: 'Yüksek' };
};

export const formatCarbonValue = (value) => {
  if (value >= 1000) {
    return `${(value / 1000).toFixed(2)} ton`;
  }
  return `${value.toFixed(2)} kg`;
};

export const getGaiaMessage = (emissions, userName = 'Gezgin') => {
  const messages = {
    low: [
      `${userName}, senin yürüyüşün hafif ve nazik. Ormanlar senin adımlarından neşe duyuyor. 🌱`,
      `Toprak Ana seninle gurur duyuyor, ${userName}. İzlerin çiçek açtırıyor. 🌸`,
      `${userName}, senin gibi koruyucular sayesinde gelecek güvenli. 🌿`
    ],
    medium: [
      `${userName}, yolun dengede ama daha yeşil adımlar atabilirsin. Gaia seninle. 🍃`,
      `Doğa senin çabalarını görüyor, ${userName}. Birlikte daha iyi yapabiliriz. 🌍`,
      `${userName}, her küçük değişiklik önemli. Gaia'nın sesi seni yönlendirsin. 🌳`
    ],
    high: [
      `${userName}, Gaia senin yardımına ihtiyaç duyuyor. Yükünü hafifletme zamanı. 🌏`,
      `Toprak ağırlaşıyor, ${userName}. Ama değişim hep mümkün. Beraber başarabiliriz. 💚`,
      `${userName}, her yolculuk bir adımla başlar. Gaia seni bekliyor. 🌱`
    ]
  };

  const { level } = getEmissionLevel(emissions);
  const messageArray = messages[level];
  return messageArray[Math.floor(Math.random() * messageArray.length)];
};
