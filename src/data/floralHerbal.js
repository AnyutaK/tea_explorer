const floralHerbal = [
  {
    id: "chamomile",
    name: "Chamomile",
    origin: "Europe & Western Asia",
    category: "Herbal Infusion",
    description:
      "A gentle floral infusion made from chamomile flowers, appreciated for its soft apple-like aroma.",
    notes: ["Floral", "Soft", "Apple-like"],
    caffeine: "None",
    brewing: {
      "temperature": "95–100°C",
      "steepTime": "5–8 minutes",
      "quantity": "1–2 tsp per 200 ml",
      "instructions": "Infuse the dried botanicals, then strain. Adjust the quantity to taste."
    },
    culturalNote: "Chamomile has been used in herbal preparations in Europe and western Asia for generations and remains a familiar evening infusion.",
  },
  {
    id: "hibiscus",
    name: "Hibiscus",
    origin: "Tropical regions",
    category: "Floral Infusion",
    description:
      "A vibrant crimson infusion with a naturally tart and refreshing flavour.",
    notes: ["Tart", "Fruity", "Refreshing"],
    caffeine: "None",
    brewing: {
      "temperature": "95–100°C",
      "steepTime": "5–8 minutes",
      "quantity": "1–2 tsp per 200 ml",
      "instructions": "Infuse the dried botanicals, then strain. Adjust the quantity to taste."
    },
    culturalNote: "Hibiscus drinks are important in several cultures, including karkadeh in Egypt and sorrel drinks in the Caribbean.",
  },
  {
    id: "butterfly-pea",
    name: "Butterfly Pea",
    origin: "Southeast Asia",
    category: "Floral Infusion",
    description:
      "A striking blue herbal infusion made from butterfly pea flowers, famous for its colour-changing qualities.",
    notes: ["Earthy", "Floral", "Mild"],
    caffeine: "None",
    brewing: {
      "temperature": "95–100°C",
      "steepTime": "5–8 minutes",
      "quantity": "1–2 tsp per 200 ml",
      "instructions": "Infuse the dried botanicals, then strain. Adjust the quantity to taste."
    },
    culturalNote: "Butterfly pea flowers have long been used in Southeast Asian foods and drinks, including naturally blue infusions.",
  },
  {
    id: "peppermint",
    name: "Peppermint",
    origin: "Europe & Middle East",
    category: "Herbal Infusion",
    description:
      "A cooling herbal infusion with a bright mint aroma and refreshing finish.",
    notes: ["Minty", "Cooling", "Fresh"],
    caffeine: "None",
    brewing: {
      "temperature": "95–100°C",
      "steepTime": "5–8 minutes",
      "quantity": "1–2 tsp per 200 ml",
      "instructions": "Infuse the dried botanicals, then strain. Adjust the quantity to taste."
    },
    culturalNote: "Mint infusions have a long place in household herbal traditions, and mint is also central to hospitality tea customs in North Africa.",
  },
  {
    id: "rose",
    name: "Rose",
    origin: "Middle East & Asia",
    category: "Floral Infusion",
    description:
      "A fragrant floral infusion with the delicate perfume of rose petals.",
    notes: ["Floral", "Fragrant", "Sweet"],
    caffeine: "None",
    brewing: {
      "temperature": "95–100°C",
      "steepTime": "5–8 minutes",
      "quantity": "1–2 tsp per 200 ml",
      "instructions": "Infuse the dried botanicals, then strain. Adjust the quantity to taste."
    },
    culturalNote: "Rose petals and rosewater have featured in culinary and aromatic traditions across the Middle East and South Asia for centuries.",
  },
  {
    id: "lavender-tea",
    name: "Lavender Tea",
    origin: "Mediterranean",
    category: "Floral Infusion",
    description:
      "An aromatic infusion made with lavender flowers, carrying a distinctive floral and herbaceous character.",
    notes: ["Floral", "Herbaceous", "Aromatic"],
    caffeine: "None",
    brewing: {
      "temperature": "95–100°C",
      "steepTime": "5–8 minutes",
      "quantity": "1–2 tsp per 200 ml",
      "instructions": "Infuse the dried botanicals, then strain. Adjust the quantity to taste."
    },
    culturalNote: "Lavender has long been cultivated around the Mediterranean for fragrance and household herbal preparations.",
  },
  {
    id: "cherry-blossom-tea",
    name: "Cherry Blossom Tea",
    origin: "Japan",
    category: "Floral Infusion",
    description:
      "A delicate Japanese floral preparation inspired by the fragrance and symbolism of cherry blossoms.",
    notes: ["Floral", "Delicate", "Subtle"],
    caffeine: "None",
    brewing: {
      "temperature": "95–100°C",
      "steepTime": "5–8 minutes",
      "quantity": "1–2 tsp per 200 ml",
      "instructions": "Infuse the dried botanicals, then strain. Adjust the quantity to taste."
    },
    culturalNote: "Sakurayu, made with preserved cherry blossoms, is traditionally served at celebratory occasions in Japan, including weddings.",
  },
  {
    id: "jasmine-blossom-infusion",
    name: "Jasmine Blossom Infusion",
    origin: "East Asia",
    category: "Floral Infusion",
    description:
      "An aromatic infusion made primarily from jasmine blossoms, with a soft and intensely floral fragrance.",
    notes: ["Floral", "Sweet", "Aromatic"],
    caffeine: "None",
    brewing: {
      "temperature": "95–100°C",
      "steepTime": "5–8 minutes",
      "quantity": "1–2 tsp per 200 ml",
      "instructions": "Infuse the dried botanicals, then strain. Adjust the quantity to taste."
    },
    culturalNote: "Jasmine flowers are prized for their scent in many Asian traditions, although blossom-only infusions differ from jasmine-scented leaf tea.",
  },
  {
    id: "chrysanthemum-tea",
    name: "Chrysanthemum Tea",
    origin: "China & East Asia",
    category: "Floral Infusion",
    description:
      "A golden floral infusion made from chrysanthemum flowers, traditionally enjoyed across East Asia.",
    notes: ["Floral", "Honey-like", "Light"],
    caffeine: "None",
    brewing: {
      "temperature": "95–100°C",
      "steepTime": "5–8 minutes",
      "quantity": "1–2 tsp per 200 ml",
      "instructions": "Infuse the dried botanicals, then strain. Adjust the quantity to taste."
    },
    culturalNote: "Chrysanthemum infusions are a familiar part of Chinese tea-house and home-drinking traditions.",
  },
  {
    id: "lemongrass-tea",
    name: "Lemongrass Tea",
    origin: "South & Southeast Asia",
    category: "Herbal Infusion",
    description:
      "A bright herbal infusion with a naturally citrusy aroma and clean, refreshing flavour.",
    notes: ["Citrusy", "Fresh", "Herbal"],
    caffeine: "None",
    brewing: {
      "temperature": "95–100°C",
      "steepTime": "5–8 minutes",
      "quantity": "1–2 tsp per 200 ml",
      "instructions": "Infuse the dried botanicals, then strain. Adjust the quantity to taste."
    },
    culturalNote: "Lemongrass is widely used in South and Southeast Asian cooking and household herbal drinks.",
  },
  {
    id: "ginger-tea",
    name: "Ginger Tea",
    origin: "Asia",
    category: "Herbal Infusion",
    description:
      "A warming infusion made from ginger root, known for its spicy aroma and lively heat.",
    notes: ["Spicy", "Warm", "Citrusy"],
    caffeine: "None",
    brewing: {
      "temperature": "95–100°C",
      "steepTime": "5–8 minutes",
      "quantity": "1–2 tsp per 200 ml",
      "instructions": "Infuse the dried botanicals, then strain. Adjust the quantity to taste."
    },
    culturalNote: "Ginger infusions are part of longstanding warming-drink traditions across Asia, with many regional recipes.",
  },
  {
    id: "lemon-balm",
    name: "Lemon Balm",
    origin: "Europe & Mediterranean",
    category: "Herbal Infusion",
    description:
      "A gentle herbal infusion with a subtle lemon fragrance and soft, refreshing character.",
    notes: ["Lemony", "Fresh", "Herbal"],
    caffeine: "None",
    brewing: {
      "temperature": "95–100°C",
      "steepTime": "5–8 minutes",
      "quantity": "1–2 tsp per 200 ml",
      "instructions": "Infuse the dried botanicals, then strain. Adjust the quantity to taste."
    },
    culturalNote: "Lemon balm has a long history in European herb gardens and domestic herbal preparations.",
  },
  {
    id: "elderflower-tea",
    name: "Elderflower Tea",
    origin: "Europe",
    category: "Floral Infusion",
    description:
      "A delicate floral infusion with a light, fragrant character reminiscent of spring gardens.",
    notes: ["Floral", "Sweet", "Light"],
    caffeine: "None",
    brewing: {
      "temperature": "95–100°C",
      "steepTime": "5–8 minutes",
      "quantity": "1–2 tsp per 200 ml",
      "instructions": "Infuse the dried botanicals, then strain. Adjust the quantity to taste."
    },
    culturalNote: "Elderflowers have traditionally been gathered for seasonal drinks and cordials in parts of Europe.",
  },
  {
    id: "strawberry-tea",
    name: "Strawberry Tea",
    origin: "Worldwide",
    category: "Fruit Infusion",
    description:
      "A sweet, fruity infusion inspired by the bright flavour and aroma of ripe strawberries.",
    notes: ["Fruity", "Sweet", "Bright"],
    caffeine: "None",
    brewing: {
      "temperature": "95–100°C",
      "steepTime": "5–8 minutes",
      "quantity": "1–2 tsp per 200 ml",
      "instructions": "Infuse the dried botanicals, then strain. Adjust the quantity to taste."
    },
    culturalNote: "Strawberry-flavored teas reflect the broader tradition of blending fruits and fragrant botanicals with tea or herbal infusions.",
  },
  {
    id: "raspberry-leaf-tea",
    name: "Raspberry Leaf Tea",
    origin: "Europe & North America",
    category: "Herbal Infusion",
    description:
      "A gentle herbal infusion made from raspberry leaves, with a mild earthy and fruity character.",
    notes: ["Earthy", "Herbal", "Mild"],
    caffeine: "None",
    brewing: {
      "temperature": "95–100°C",
      "steepTime": "5–8 minutes",
      "quantity": "1–2 tsp per 200 ml",
      "instructions": "Infuse the dried botanicals, then strain. Adjust the quantity to taste."
    },
    culturalNote: "Raspberry leaves have a history in European and North American herbal traditions, separate from fruit-flavored raspberry tea.",
  },
  {
    id: "rooibos",
    name: "Rooibos",
    origin: "South Africa",
    category: "Herbal Infusion",
    description:
      "A naturally caffeine-free infusion made from the South African rooibos plant, known for its mellow sweetness.",
    notes: ["Nutty", "Sweet", "Earthy"],
    caffeine: "None",
    brewing: {
      "temperature": "95–100°C",
      "steepTime": "5–8 minutes",
      "quantity": "1–2 tsp per 200 ml",
      "instructions": "Infuse the dried botanicals, then strain. Adjust the quantity to taste."
    },
    culturalNote: "Rooibos is rooted in South Africa’s Cederberg region and became a widely enjoyed regional infusion before spreading internationally.",
  },
];
  
export default floralHerbal;