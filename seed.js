require('dotenv').config()
const mongoose = require('mongoose')
const MenuItem = require('./models/MenuItem')

const menuItems = [
  // ── STARTERS ─────────────────────────────────────────────
  {
    name: 'Xiao Long Bao', price: 14, category: 'starters',
    origin: 'Shanghai, China', flag: '🇨🇳',
    desc: 'Handcrafted soup dumplings filled with pork & rich ginger-scallion broth. Served with Chinkiang vinegar & ginger threads.',
    img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80',
    tag: "Chef's Favorite",
  },
  {
    name: 'Fattoush & Labneh', price: 12, category: 'starters',
    origin: 'Beirut, Lebanon', flag: '🇱🇧',
    desc: 'Crispy sumac-dusted pita, heirloom tomatoes, cucumber, radish, pomegranate molasses. Served with whipped labneh.',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80',
    tag: null,
  },
  {
    name: 'Lamb Kofta Skewers', price: 15, category: 'starters',
    origin: 'Marrakesh, Morocco', flag: '🇲🇦',
    desc: 'Spiced ground lamb with cumin, harissa, pine nuts. Served on charred flatbread with tahini & preserved lemon.',
    img: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80',
    tag: null,
  },
  {
    name: 'Tom Kha Gai', price: 11, category: 'starters',
    origin: 'Bangkok, Thailand', flag: '🇹🇭',
    desc: 'Silky coconut milk broth, galangal, lemongrass, kaffir lime, mushroom, and free-range chicken. Warming and fragrant.',
    img: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=80',
    tag: 'Dairy Free',
  },
  {
    name: 'Burrata con Tartufo', price: 18, category: 'starters',
    origin: 'Puglia, Italy', flag: '🇮🇹',
    desc: 'Pillowy house-made burrata, black truffle shavings, heirloom tomato, Sicilian sea salt & aged balsamic.',
    img: 'https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=600&q=80',
    tag: 'Vegetarian',
  },
  // ── MAINS ─────────────────────────────────────────────────
  {
    name: 'Lamb Rogan Josh', price: 28, category: 'mains',
    origin: 'Kashmir, India', flag: '🇮🇳',
    desc: 'Slow-braised lamb shoulder in a deep Kashmiri red chili & aromatic spice gravy. Served with saffron basmati and raita.',
    img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80',
    tag: "Chef's Favorite",
  },
  {
    name: 'Tagliatelle al Ragù', price: 24, category: 'mains',
    origin: 'Bologna, Italy', flag: '🇮🇹',
    desc: 'House-rolled egg pasta with a 6-hour Bolognese of pork, veal, beef, San Marzano tomatoes, and Parmigiano-Reggiano.',
    img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&q=80',
    tag: null,
  },
  {
    name: 'Miso-Glazed Black Cod', price: 32, category: 'mains',
    origin: 'Tokyo, Japan', flag: '🇯🇵',
    desc: 'Wild black cod marinated 72 hours in white miso and mirin. Pan-seared, served over dashi broth with wakame and yuzu.',
    img: 'https://images.unsplash.com/photo-1706468238744-6af411063336?w=600&q=80',
    tag: 'Gluten Free',
  },
  {
    name: 'Chicken Yassa', price: 26, category: 'mains',
    origin: 'Dakar, Senegal', flag: '🇸🇳',
    desc: 'Caramelized onion and Dijon-marinated chicken slowly simmered with olives, lemon, Scotch bonnets. Served over jollof rice.',
    img: 'https://images.unsplash.com/photo-1708782344490-9026aaa5eec7?w=600&q=80',
    tag: null,
  },
  {
    name: 'Cochinita Pibil Tacos', price: 22, category: 'mains',
    origin: 'Yucatán, Mexico', flag: '🇲🇽',
    desc: 'Achiote-marinated slow-roasted pork, habanero-pickled onions, handmade blue corn tortillas. Three tacos per order.',
    img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80',
    tag: 'Signature',
  },
  // ── DESSERTS ───────────────────────────────────────────────
  {
    name: 'Sakura Blossom Macaron', price: 11, category: 'desserts',
    origin: 'Franco-Japanese Fusion', flag: '🇫🇷🇯🇵',
    desc: 'Classic French macarons infused with sakura blossom extract, baked to perfection.',
    img: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=600&q=80',
    tag: null,
  },
  {
    name: 'Tres Leches', price: 10, category: 'desserts',
    origin: 'Mexico City, Mexico', flag: '🇲🇽',
    desc: 'Ultra-moist sponge soaked in three milks, topped with cinnamon-laced whipped cream and fresh strawberries.',
    img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80',
    tag: null,
  },
  {
    name: 'Gulab Jamun Samosas', price: 8, category: 'desserts',
    origin: 'Mumbai, India', flag: '🇮🇳',
    desc: 'Fried milk-solid dumplings soaked in rose-cardamom syrup, wrapped and fried again. Served warm with pistachio kulfi.',
    img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
    tag: null,
  },
  // ── DRINKS ────────────────────────────────────────────────
  {
    name: 'Masala Chai', price: 6, category: 'drinks',
    origin: 'India', flag: '🇮🇳',
    desc: 'House-blend black tea with cardamom, ginger, cinnamon, clove, and whole milk. Served hot or iced.',
    img: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&q=80',
    tag: null,
  },
  {
    name: 'Passionfruit Caipirinha', price: 14, category: 'drinks',
    origin: 'Brazil', flag: '🇧🇷',
    desc: "Cachaça, fresh passionfruit, muddled lime, raw cane sugar. Brazil's national cocktail with a tropical twist.",
    img: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=600&q=80',
    tag: null,
  },
  {
    name: 'Brown Sugar Boba', price: 7, category: 'drinks',
    origin: 'Taipei, Taiwan', flag: '🇹🇼',
    desc: 'Tiger-striped brown sugar syrup, fresh milk, hand-rolled tapioca pearls. The original, done right.',
    img: 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=600&q=80',
    tag: null,
  },
  {
    name: 'Natural Wine (Glass)', price: 12, category: 'drinks',
    origin: 'Global Selection', flag: '🌍',
    desc: "Rotating biodynamic and natural wines curated by our sommelier. Ask your server for tonight's pairings.",
    img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80',
    tag: null,
  },
]

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅  MongoDB connected')

    await MenuItem.deleteMany({})
    console.log('🗑   Cleared existing menu items')

    const inserted = await MenuItem.insertMany(menuItems)
    console.log(`🌱  Seeded ${inserted.length} menu items`)

    await mongoose.disconnect()
    console.log('✅  Done — disconnected')
    process.exit(0)
  } catch (err) {
    console.error('❌  Seed error:', err.message)
    process.exit(1)
  }
}

seed()
