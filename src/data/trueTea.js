const trueTea = [
  {
    id: "pu-erh",
    name: "Pu-erh",
    origin: "Yunnan, China",
    category: "Fermented Tea",
    description:
      "A distinctive tea traditionally aged and fermented, known for its deep, earthy character and complex flavour.",
    notes: ["Earthy", "Woody", "Rich"],
    caffeine: "High",
    brewing: {
      "temperature": "95–100°C",
      "steepTime": "2–4 minutes",
      "quantity": "3–5 g per 200 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "Named for the historic trading town of Pu’er in Yunnan, this tea was transported along caravan routes and is prized for traditions of aging.",
  },
  {
    id: "silver-needle",
    name: "Silver Needle",
    origin: "Fujian, China",
    category: "White Tea",
    description:
      "A delicate white tea made from young tea buds, prized for its soft sweetness and subtle floral character.",
    notes: ["Delicate", "Sweet", "Floral"],
    caffeine: "Low",
    brewing: {
      "temperature": "80–90°C",
      "steepTime": "3–5 minutes",
      "quantity": "3–4 g per 200 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "Baihao Yinzhen became celebrated in Fujian for its delicate bud-only picking standard and its place among fine Chinese white teas.",
  },
  {
    id: "jasmine-tea",
    name: "Jasmine Tea",
    origin: "China",
    category: "Scented Green Tea",
    description:
      "Tea leaves scented repeatedly with jasmine blossoms, creating a fragrant and gently sweet cup.",
    notes: ["Floral", "Sweet", "Fragrant"],
    caffeine: "Medium",
    brewing: {
      "temperature": "75–90°C",
      "steepTime": "1–3 minutes",
      "quantity": "2–3 g per 200 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "Jasmine-scented tea has a long history in China; repeated contact with fresh blossoms became an intricate tea-making craft.",
  },
  {
    id: "longjing",
    name: "Longjing",
    origin: "Hangzhou, China",
    category: "Green Tea",
    description:
      "One of China's most celebrated green teas, recognizable for its flat leaves and fresh, chestnut-like flavour.",
    notes: ["Fresh", "Nutty", "Vegetal"],
    caffeine: "Medium",
    brewing: {
      "temperature": "75–90°C",
      "steepTime": "1–3 minutes",
      "quantity": "2–3 g per 200 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "Dragon Well tea is closely associated with Hangzhou and West Lake, and has long been celebrated in Chinese tea culture.",
  },
  {
    id: "oolong",
    name: "Oolong",
    origin: "China & Taiwan",
    category: "Partially Oxidized Tea",
    description:
      "A broad family of partially oxidized teas ranging from light and floral to dark and roasted.",
    notes: ["Floral", "Roasted", "Complex"],
    caffeine: "Medium",
    brewing: {
      "temperature": "85–95°C",
      "steepTime": "2–4 minutes",
      "quantity": "2–3 g per 200 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "Oolong traditions developed especially in Fujian and Taiwan, where skilled makers refined complex oxidation and roasting techniques.",
  },
  {
    id: "black-tea",
    name: "Black Tea",
    origin: "Worldwide",
    category: "Fully Oxidized Tea",
    description:
      "Fully oxidized tea with a bold character, forming the foundation of many classic tea traditions.",
    notes: ["Bold", "Malty", "Robust"],
    caffeine: "High",
    brewing: {
      "temperature": "85–95°C",
      "steepTime": "2–4 minutes",
      "quantity": "2–3 g per 200 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "Black tea became central to international tea trade, from Chinese exports to the tea cultures of Britain, India and beyond.",
  },
  {
    id: "white-tea",
    name: "White Tea",
    origin: "China",
    category: "Tea",
    description:
      "One of the least processed forms of tea, known for its gentle flavour and naturally delicate character.",
    notes: ["Light", "Sweet", "Delicate"],
    caffeine: "Low",
    brewing: {
      "temperature": "85–95°C",
      "steepTime": "2–4 minutes",
      "quantity": "2–3 g per 200 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "White tea is strongly associated with Fujian, where minimally processed buds and leaves became a distinctive regional tradition.",
  },
  {
    id: "green-tea",
    name: "Green Tea",
    origin: "East Asia",
    category: "Tea",
    description:
      "Tea leaves that are minimally oxidized, producing a fresh, grassy and often vegetal cup.",
    notes: ["Fresh", "Grassy", "Vegetal"],
    caffeine: "Medium",
    brewing: {
      "temperature": "85–95°C",
      "steepTime": "2–4 minutes",
      "quantity": "2–3 g per 200 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "Green tea has been enjoyed in China for centuries and later became central to everyday tea culture in Japan and elsewhere.",
  },
  {
    id: "darjeeling",
    name: "Darjeeling",
    origin: "Darjeeling, India",
    category: "Black Tea",
    description:
      "A high-altitude Indian tea famous for its elegant aroma and distinctive muscatel character.",
    notes: ["Floral", "Fruity", "Muscatel"],
    caffeine: "High",
    brewing: {
      "temperature": "90–100°C",
      "steepTime": "3–5 minutes",
      "quantity": "2–3 g per 200 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "Tea cultivation expanded in Darjeeling during the nineteenth century; its mountain-grown teas became internationally renowned.",
  },
  {
    id: "assam",
    name: "Assam",
    origin: "Assam, India",
    category: "Black Tea",
    description:
      "A bold tea from India's Assam region, often characterized by a rich body and malty flavour.",
    notes: ["Malty", "Bold", "Rich"],
    caffeine: "High",
    brewing: {
      "temperature": "90–100°C",
      "steepTime": "3–5 minutes",
      "quantity": "2–3 g per 200 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "The development of tea plantations in Assam during the nineteenth century transformed the region into a major tea-producing center.",
  },
  {
    id: "nilgiri",
    name: "Nilgiri",
    origin: "Nilgiri Hills, India",
    category: "Black Tea",
    description:
      "A fragrant South Indian tea with a clean, bright character and refreshing finish.",
    notes: ["Fragrant", "Bright", "Crisp"],
    caffeine: "High",
    brewing: {
      "temperature": "90–100°C",
      "steepTime": "3–5 minutes",
      "quantity": "2–3 g per 200 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "Tea gardens in the Nilgiri hills became an important part of South India’s tea industry, known for fragrant highland teas.",
  },
  {
    id: "matcha",
    name: "Matcha",
    origin: "Japan",
    category: "Powdered Green Tea",
    description:
      "Finely ground green tea consumed whole, creating an intensely vegetal flavour and vibrant character.",
    notes: ["Umami", "Vegetal", "Rich"],
    caffeine: "High",
    brewing: {
      "temperature": "70–80°C",
      "steepTime": "Not steeped",
      "quantity": "1–2 g per 60–80 ml",
      "instructions": "Sift matcha, add warm water and whisk until smooth or frothy."
    },
    culturalNote: "Powdered tea practices traveled from China to Japan and became deeply associated with Zen practice and the Japanese tea ceremony.",
  },
  {
    id: "sencha",
    name: "Sencha",
    origin: "Japan",
    category: "Green Tea",
    description:
      "Japan's classic everyday green tea, celebrated for its fresh aroma and balanced vegetal flavour.",
    notes: ["Fresh", "Vegetal", "Umami"],
    caffeine: "Medium",
    brewing: {
      "temperature": "75–90°C",
      "steepTime": "1–3 minutes",
      "quantity": "2–3 g per 200 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "Sencha spread in Japan during the Edo period and became a defining style of everyday Japanese loose-leaf tea.",
  },
  {
    id: "hojicha",
    name: "Hojicha",
    origin: "Japan",
    category: "Roasted Green Tea",
    description:
      "Green tea roasted at high temperatures, producing a warm, nutty aroma and remarkably smooth cup.",
    notes: ["Roasted", "Nutty", "Toasty"],
    caffeine: "Low",
    brewing: {
      "temperature": "90–100°C",
      "steepTime": "30–90 seconds",
      "quantity": "3–4 g per 200 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "Hojicha is generally traced to early twentieth-century Japan, where roasting green tea created a comforting, aromatic style.",
  },
  {
    id: "genmaicha",
    name: "Genmaicha",
    origin: "Japan",
    category: "Green Tea",
    description:
      "Green tea blended with roasted rice, giving it a comforting toasted aroma and savoury character.",
    notes: ["Toasty", "Nutty", "Savory"],
    caffeine: "Low",
    brewing: {
      "temperature": "75–90°C",
      "steepTime": "1–3 minutes",
      "quantity": "2–3 g per 200 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "The pairing of green tea and toasted rice became a familiar Japanese tea style, valued for its distinctive roasted aroma.",
  },
  {
    id: "gyokuro",
    name: "Gyokuro",
    origin: "Japan",
    category: "Shaded Green Tea",
    description:
      "A carefully shaded Japanese green tea prized for its intense umami and rich, silky character.",
    notes: ["Umami", "Sweet", "Vegetal"],
    caffeine: "High",
    brewing: {
      "temperature": "50–65°C",
      "steepTime": "1.5–2.5 minutes",
      "quantity": "4–6 g per 100 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "Gyokuro emerged in nineteenth-century Japan and is associated with careful shade cultivation and refined tea preparation.",
  },
  {
    id: "tieguanyin",
    name: "Tieguanyin",
    origin: "Fujian, China",
    category: "Oolong Tea",
    description:
      "A famous Chinese oolong known for its floral fragrance and beautifully layered flavour.",
    notes: ["Floral", "Creamy", "Fragrant"],
    caffeine: "Medium",
    brewing: {
      "temperature": "75–90°C",
      "steepTime": "1–3 minutes",
      "quantity": "2–3 g per 200 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "Tieguanyin is linked to Anxi in Fujian and to local legends about the bodhisattva Guanyin, reflected in its name.",
  },
  {
    id: "da-hong-pao",
    name: "Da Hong Pao",
    origin: "Fujian, China",
    category: "Oolong Tea",
    description:
      "A legendary Wuyi oolong with a deep roasted character and mineral complexity.",
    notes: ["Roasted", "Mineral", "Woody"],
    caffeine: "Medium",
    brewing: {
      "temperature": "75–90°C",
      "steepTime": "1–3 minutes",
      "quantity": "2–3 g per 200 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "Da Hong Pao is a celebrated Wuyi rock tea surrounded by legends and a long tradition of prized cliff-grown oolongs.",
  },
  {
    id: "lapsang-souchong",
    name: "Lapsang Souchong",
    origin: "Fujian, China",
    category: "Smoked Black Tea",
    description:
      "A distinctive black tea traditionally smoked over pinewood, giving it its famous smoky aroma.",
    notes: ["Smoky", "Woody", "Bold"],
    caffeine: "High",
    brewing: {
      "temperature": "90–100°C",
      "steepTime": "3–5 minutes",
      "quantity": "2–3 g per 200 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "This tea is associated with the Wuyi region of Fujian and the distinctive tradition of pine-smoked black tea.",
  },
  {
    id: "keemun",
    name: "Keemun",
    origin: "Anhui, China",
    category: "Black Tea",
    description:
      "A refined Chinese black tea with a smooth body and subtle fruity and wine-like character.",
    notes: ["Fruity", "Smooth", "Wine-like"],
    caffeine: "High",
    brewing: {
      "temperature": "90–100°C",
      "steepTime": "3–5 minutes",
      "quantity": "2–3 g per 200 ml",
      "instructions": "Steep to taste; adjust strength and time for the particular blend."
    },
    culturalNote: "Keemun black tea originated in Qimen, Anhui, in the nineteenth century and became a notable export tea.",
  },
{
  id: "earl-grey",
  name: "Earl Grey",
  origin: "Britain",
  category: "Flavoured Black Tea",
  description:
    "A classic black tea scented with bergamot, known for its distinctive citrusy aroma.",
  notes: ["Citrusy", "Floral", "Bold"],
  caffeine: "High",
  brewing: {
    temperature: "90–100°C",
    steepTime: "3–5 minutes",
    quantity: "2–3 g per 200 ml",
    instructions: "Steep to taste; adjust strength and time for the particular tea.",
  },
  culturalNote: "The blend bears the name of British prime minister Charles Grey, though stories about its exact invention remain disputed.",
},
{
  id: "fermented-tea",
  name: "Fermented Tea",
  origin: "East Asia",
  category: "Fermented Tea",
  description:
    "Tea that undergoes microbial fermentation or post-fermentation, developing deeper and more complex flavours over time.",
  notes: ["Earthy", "Complex", "Rich"],
  caffeine: "Varies",
  brewing: {
    temperature: "95–100°C",
    steepTime: "2–4 minutes",
    quantity: "3–5 g per 200 ml",
    instructions: "Steep to taste; adjust strength and time for the particular tea.",
  },
  culturalNote: "Post-fermented teas have histories across East Asia; microbial transformation and storage traditions vary considerably by region.",
},
];

export default trueTea;