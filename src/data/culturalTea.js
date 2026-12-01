const culturalTea = [
  {
    id: "masala-chai",
    name: "Masala Chai",
    origin: "India",
    category: "Spiced Tea",
    description:
      "A richly spiced tea traditionally prepared with black tea, milk, spices and sweetness.",
    notes: ["Spiced", "Creamy", "Warming"],
    caffeine: "Medium",
    brewing: {
      "temperature": "Varies by recipe",
      "steepTime": "Varies by recipe",
      "quantity": "To taste",
      "instructions": "Simmer black tea with water and spices; add milk and sweetener and simmer briefly before straining."
    },
    culturalNote: "Masala chai is woven into everyday Indian life; chai stalls are important places for conversation, travel breaks and hospitality.",
  },
  {
    id: "kashmiri-pink-tea",
    name: "Kashmiri Pink Tea",
    origin: "Kashmir, India",
    category: "Traditional Tea",
    description:
      "A distinctive pink tea traditionally prepared with green tea, milk, salt and spices.",
    notes: ["Creamy", "Savory", "Spiced"],
    caffeine: "Medium",
    brewing: {
      "temperature": "Varies by recipe",
      "steepTime": "Varies by recipe",
      "quantity": "To taste",
      "instructions": "Traditionally simmer green tea with baking soda, aerate and dilute as needed, then add milk and salt; preparation varies by household."
    },
    culturalNote: "Known as noon chai in Kashmir, this distinctive salty tea is part of Kashmiri home and hospitality traditions.",
  },
  {
    id: "irani-chai",
    name: "Irani Chai",
    origin: "Iranian tea culture",
    category: "Milk Tea",
    description:
      "A strong, creamy tea associated with Irani cafés and the distinctive café culture of South Asia.",
    notes: ["Strong", "Creamy", "Rich"],
    caffeine: "High",
    brewing: {
      "temperature": "Varies by recipe",
      "steepTime": "Varies by recipe",
      "quantity": "To taste",
      "instructions": "Prepare a strong tea decoction separately and combine with rich hot milk, sweetening to taste."
    },
    culturalNote: "Irani chai is closely associated with the Irani cafés of Indian cities such as Hyderabad and Mumbai, often enjoyed with biscuits.",
  },
  {
    id: "turkish-tea",
    name: "Turkish Tea",
    origin: "Turkey",
    category: "Black Tea",
    description:
      "A strong black tea traditionally served in small tulip-shaped glasses and central to Turkish social life.",
    notes: ["Strong", "Bold", "Malty"],
    caffeine: "High",
    brewing: {
      "temperature": "Varies by recipe",
      "steepTime": "Varies by recipe",
      "quantity": "To taste",
      "instructions": "Brew concentrated black tea in the upper pot of a double teapot; dilute in glasses with hot water to taste."
    },
    culturalNote: "Tea served in tulip-shaped glasses is central to social visits and hospitality in Türkiye, commonly brewed using a double teapot.",
  },
  {
    id: "moroccan-mint-tea",
    name: "Moroccan Mint Tea",
    origin: "Morocco",
    category: "Mint Tea",
    description:
      "A fragrant combination of green tea, fresh mint and generous sweetness deeply woven into Moroccan hospitality.",
    notes: ["Minty", "Sweet", "Fresh"],
    caffeine: "Medium",
    brewing: {
      "temperature": "Varies by recipe",
      "steepTime": "Varies by recipe",
      "quantity": "To taste",
      "instructions": "Infuse green tea with fresh spearmint and sugar, then pour into small glasses."
    },
    culturalNote: "Mint tea is a celebrated expression of Moroccan hospitality, traditionally poured into small glasses from a height.",
  },
  {
    id: "yerba-mate",
    name: "Yerba Mate",
    origin: "South America",
    category: "Herbal Infusion",
    description:
      "A stimulating South American infusion traditionally prepared from yerba mate leaves and shared from a gourd.",
    notes: ["Earthy", "Herbal", "Bitter"],
    caffeine: "High",
    brewing: {
      "temperature": "Varies by recipe",
      "steepTime": "Varies by recipe",
      "quantity": "To taste",
      "instructions": "Fill a gourd partly with yerba, moisten, insert a bombilla and replenish with warm water for repeated servings."
    },
    culturalNote: "Sharing mate from a gourd through a metal straw is an important social custom in Argentina, Uruguay, Paraguay and neighboring regions.",
  },
  {
    id: "tibetan-butter-tea",
    name: "Tibetan Butter Tea",
    origin: "Tibet",
    category: "Traditional Tea",
    description:
      "A rich traditional tea made with tea leaves, butter and salt, designed for the high-altitude Himalayan environment.",
    notes: ["Savory", "Rich", "Salty"],
    caffeine: "Medium",
    brewing: {
      "temperature": "Varies by recipe",
      "steepTime": "Varies by recipe",
      "quantity": "To taste",
      "instructions": "Prepare strong tea, then churn or blend with butter and salt; regional recipes vary."
    },
    culturalNote: "Butter tea is closely connected to Tibetan high-altitude life and hospitality, traditionally made with tea, salt and butter.",
  },
  {
    id: "thai-tea",
    name: "Thai Tea",
    origin: "Thailand",
    category: "Iced Tea",
    description:
      "A sweet and aromatic Thai tea preparation commonly served chilled with milk.",
    notes: ["Sweet", "Creamy", "Spiced"],
    caffeine: "Medium",
    brewing: {
      "temperature": "Varies by recipe",
      "steepTime": "Varies by recipe",
      "quantity": "To taste",
      "instructions": "Brew strong Thai tea, sweeten and serve over ice with milk as desired."
    },
    culturalNote: "Sweet Thai iced tea is a familiar drink in Thailand’s street-food and café culture, with recipes varying by vendor.",
  },
  {
    id: "thai-milk-tea",
    name: "Thai Milk Tea",
    origin: "Thailand",
    category: "Milk Tea",
    description:
      "A rich, sweet tea served with condensed or evaporated milk and its characteristic warm spices.",
    notes: ["Creamy", "Sweet", "Spiced"],
    caffeine: "Medium",
    brewing: {
      "temperature": "Varies by recipe",
      "steepTime": "Varies by recipe",
      "quantity": "To taste",
      "instructions": "Brew a strong tea base, sweeten with condensed milk and serve with milk and ice."
    },
    culturalNote: "Thai milk tea is associated with sweet, creamy street drinks and café preparations; ingredients and color vary by recipe.",
  },
  {
    id: "hong-kong-milk-tea",
    name: "Hong Kong Milk Tea",
    origin: "Hong Kong",
    category: "Milk Tea",
    description:
      "A smooth, strong tea traditionally strained through a cloth filter and combined with evaporated milk.",
    notes: ["Strong", "Creamy", "Smooth"],
    caffeine: "High",
    brewing: {
      "temperature": "Varies by recipe",
      "steepTime": "Varies by recipe",
      "quantity": "To taste",
      "instructions": "Brew a strong black tea blend, strain carefully and add evaporated milk."
    },
    culturalNote: "Hong Kong-style milk tea is a hallmark of cha chaan teng café culture and is famous for its strong tea and cloth-straining technique.",
  },
  {
    id: "russian-caravan-tea",
    name: "Russian Caravan Tea",
    origin: "Russian & Central Asian tea culture",
    category: "Blended Tea",
    description:
      "A traditional style of blended tea associated with historic overland tea routes between China and Russia.",
    notes: ["Smoky", "Malty", "Rich"],
    caffeine: "High",
    brewing: {
      "temperature": "Varies by recipe",
      "steepTime": "Varies by recipe",
      "quantity": "To taste",
      "instructions": "Steep the black tea blend and serve plain or with additions to taste."
    },
    culturalNote: "Russian Caravan blends evoke historic overland tea trade between China and Russia, though modern recipes vary widely.",
  },
  {
    id: "english-breakfast-tea",
    name: "English Breakfast Tea",
    origin: "British tea culture",
    category: "Black Tea Blend",
    description:
      "A robust black tea blend traditionally enjoyed as a strong morning tea.",
    notes: ["Bold", "Malty", "Robust"],
    caffeine: "High",
    brewing: {
      "temperature": "Varies by recipe",
      "steepTime": "Varies by recipe",
      "quantity": "To taste",
      "instructions": "Steep black tea and serve plain or with milk."
    },
    culturalNote: "English Breakfast became a familiar name for robust black tea blends served with the British morning meal.",
  },
  {
    id: "afternoon-tea",
    name: "Afternoon Tea",
    origin: "Britain",
    category: "Tea Tradition",
    description:
      "A social tea tradition built around tea, small savoury foods, sandwiches and sweet pastries.",
    notes: ["Elegant", "Social", "Traditional"],
    caffeine: "Varies",
    brewing: {
      "temperature": "Varies by recipe",
      "steepTime": "Varies by recipe",
      "quantity": "To taste",
      "instructions": "Brew a tea of choice and serve alongside light sandwiches, scones or pastries."
    },
    culturalNote: "Afternoon tea became fashionable in nineteenth-century Britain and developed into a social occasion with tea and light food.",
  },

{
  id: "kashmiri-kahwa",
  name: "Kashmiri Kahwa",
  origin: "Kashmir",
  category: "Traditional Spiced Green Tea",
  description:
    "A fragrant golden green tea infused with saffron, cardamom and cinnamon, traditionally served with slivered almonds. Its delicate sweetness and warming spices make it a distinctive part of Kashmiri tea culture.",
  notes: ["Saffron", "Aromatic", "Nutty", "Spiced"],
  caffeine: "Varies",
  brewing: {
    temperature: "80–85°C",
    steepTime: "2–3 minutes",
    quantity: "1 tsp green tea per 200ml",
    instructions:
      "Simmer cinnamon and crushed cardamom in water for a few minutes. Remove from heat, allow the water to cool slightly, and add green tea and saffron. Steep, strain and serve with slivered almonds. Sweeten to taste.",
  },
  culturalNote:
    "Kahwa is deeply associated with Kashmiri hospitality and is traditionally served to welcome guests, celebrate weddings and provide warmth during cold winters. It is often prepared in a traditional samovar, a metal vessel used for heating and serving tea.",
},
];

export default culturalTea;