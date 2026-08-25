import { MenuItem, PromoOffer } from '../types';

export const BRAND_ASSETS = {
  logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbn-LSQs8yTDevRu0fBCwLLFjzr9J1iVoqQlYh48PTtiI3pJ0jgvDe94-Lpv96VwgdvcdZHtLNsya7lsVCdJFc2TsOi14qEOJqonmt_J1I39idUW5Ss5-s74WBclPsZVDIeX-Wqyh5e8QjGhpxplAMaUdK3iuY8SV9XIbAt54pup6Mi9VJzoRqLo2wKXEiuM1SQGmvHos8Mvg2v9Hsybud8vebQrveFmzyNOtFReOUfgw1DxgDzwU0FY8MpgSya0S4bQ',
  heroPizzaBg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDy5Q4Ubl7C9Z7SkihK9qBqB6Vs1XSXPDijE2xg7ERcME14U37e7AD0fbJ2B32VqUmkDJikplv5cGCHWavqnIcGzsPynp_oXZ-q8ToS_7cNni-61s1ZcA2DinR35AJ7jcT3z3pZ37vpTmdtTGsX4PxTtkZ7Dmi40qn7sCj8xWb7gnXpzGqADXTdE2x24Oz5_5ZGNu9xlHtP7xJox4YmXZSJNoKhCg6lTnaC_1wp8NA4gmTkYVhhWcA6',
  footerLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOE1aUmXKAYqlDu5FRpsQxwR4iRFAMDvFfqV_yQoPDtL4sXtUPp8qYcqqLYvjF_yD4NrTdAelPCcXvVsjvUKxvlkhay_JDOv2O8Q72syzf0mz7vDptPe-f97SgKmu2WetUBff2tAOlmJzw75lMr0eeIXWttyuLF8iHqoo1ZBTNV4o5qc2O6tUJZJiJ0i2qyNGBf9RzDW2HxLuBPJZFSDimlu0s0cDc-tXzAG_I5ZfEPrR3lEAkzELxkgAbbWL5l4o2Vg',
  whatsappNumber: '+34910000000',
  address: 'Calle Serrano 88, Barrio de Salamanca, Madrid',
  phone: '+34 912 345 678',
  email: 'reservas@munecapizzeria.com',
  hours: 'Lun - Dom: 13:30 - 16:30 | 20:00 - 00:30'
};

export const COMMON_EXTRAS = [
  { id: 'extra_burrata', name: 'Burrata di Puglia Fresca Entera (125g)', price: 6.5 },
  { id: 'extra_tartufo', name: 'Trufa Negra Fresca Rallada', price: 7.0 },
  { id: 'extra_prosciutto', name: 'Prosciutto di Parma Reserva 24M', price: 5.5 },
  { id: 'extra_aceite_trufa', name: 'Aceite de Oliva Virgen Extra con Trufa Blanca', price: 2.5 },
  { id: 'extra_pistacho', name: 'Pistacho Siciliano Tostado de Bronte', price: 3.0 }
];

export const MENU_ITEMS: MenuItem[] = [
  // PIZZAS ARTESANALES
  {
    id: 'pizza-tartufo-parma',
    categoryId: 'pizzas',
    name: 'Tartufo & Prosciutto di Parma',
    italianName: 'Pizza al Tartufo e Crudo di Parma 24 Mesi',
    description: 'Crema de trufa negra melanosporum, fior di latte ahumado, finas lonchas de Prosciutto di Parma D.O.P. 24 meses, virutas de Parmigiano Reggiano 36 meses y rúcula selvática.',
    price: 24.50,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    badge: 'Firma de la Casa',
    dopCertified: true,
    isChefSpecial: true,
    ingredients: ['Fior di latte', 'Crema de trufa negra', 'Prosciutto di Parma 24M D.O.P.', 'Parmigiano Reggiano 36M', 'Rúcula selvática', 'Aceite de oliva virgen extra'],
    allergens: ['Gluten', 'Lácteos'],
    pairingWine: 'Chianti Classico Riserva DOCG',
    availableExtras: COMMON_EXTRAS
  },
  {
    id: 'pizza-burrata-pistacchio',
    categoryId: 'pizzas',
    name: 'Burrata Reale & Pistacchio Siciliano',
    italianName: 'Burrata di Puglia e Crema di Pistacchio',
    description: 'Base blanca con mozzarella fior di latte, generosa burrata fresca de Puglia en el centro, pesto artesanal de pistachos de Bronte, mortadella di Bologna I.G.P. crujiente y ralladura de limón de Sorrento.',
    price: 23.00,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    badge: 'Más Popular',
    dopCertified: true,
    ingredients: ['Burrata de Puglia D.O.P.', 'Mortadella di Bologna I.G.P.', 'Pesto de pistacho de Bronte', 'Mozzarella fior di latte', 'Ralladura de limón'],
    allergens: ['Gluten', 'Lácteos', 'Frutos de cáscara'],
    pairingWine: 'Franciacorta Brut DOCG',
    availableExtras: COMMON_EXTRAS
  },
  {
    id: 'pizza-margherita-dop',
    categoryId: 'pizzas',
    name: 'Margherita Verace D.O.P.',
    italianName: 'Regina Margherita di San Marzano',
    description: 'La máxima expresión de la tradición napolitana. Tomate San Marzano D.O.P. del Vesubio, mozzarella de búfala campana D.O.P., albahaca fresca del huerto y aceite de oliva virgen extra monocultivar.',
    price: 17.50,
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80',
    badge: 'Auténtica D.O.P.',
    dopCertified: true,
    isVegetarian: true,
    ingredients: ['Tomate San Marzano D.O.P.', 'Mozzarella di Bufala Campana D.O.P.', 'Albahaca fresca', 'Aceite AOVE monocultivar'],
    allergens: ['Gluten', 'Lácteos'],
    pairingWine: 'Greco di Tufo DOCG',
    availableExtras: COMMON_EXTRAS
  },
  {
    id: 'pizza-diavola-calabra',
    categoryId: 'pizzas',
    name: 'Diavola Calabra Piccante',
    italianName: 'Diavola con Nduja di Spilinga e Spianata',
    description: 'Tomate San Marzano, fior di latte, auténtica nduja artesanal de Spilinga, spianata calabra curada picante, cebolla morada de Tropea caramelizada y miel infusionada en chiles.',
    price: 20.50,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80',
    badge: 'Picante Gourmet',
    isSpicy: true,
    ingredients: ['Tomate San Marzano', 'Fior di latte', 'Nduja de Spilinga', 'Spianata calabra', 'Cebolla de Tropea', 'Miel picante de flores'],
    allergens: ['Gluten', 'Lácteos'],
    pairingWine: 'Primitivo di Manduria DOC',
    availableExtras: COMMON_EXTRAS
  },
  {
    id: 'pizza-quattro-formaggi-nobili',
    categoryId: 'pizzas',
    name: 'Quattro Formaggi Nobili con Miele al Tartufo',
    italianName: 'Quattro Formaggi con Miele al Tartufo Bianco',
    description: 'Selección de quesos nobles: Gorgonzola Dolce D.O.P., Taleggio artesanal de Lombardía, Fontina d’Aosta y Parmigiano 36 meses con lluvia de nueces pecanas y miel de acacia al aroma de trufa blanca.',
    price: 22.00,
    image: 'https://images.unsplash.com/photo-1573821663912-569905455b1c?auto=format&fit=crop&w=800&q=80',
    dopCertified: true,
    isVegetarian: true,
    ingredients: ['Gorgonzola Dolce D.O.P.', 'Taleggio', 'Fontina d’Aosta', 'Parmigiano Reggiano 36M', 'Nueces', 'Miel de trufa blanca'],
    allergens: ['Gluten', 'Lácteos', 'Frutos de cáscara'],
    pairingWine: 'Barolo DOCG',
    availableExtras: COMMON_EXTRAS
  },
  {
    id: 'pizza-iberico-higo',
    categoryId: 'pizzas',
    name: 'Bellota Ibérico & Higo Confitado',
    italianName: 'Jamón de Bellota 100% e Fichi Caramellati',
    description: 'Una fusión italo-ibérica única. Fior di latte, queso de cabra curado al romero, higos caramelizados al Pedro Ximénez, láminas de jamón 100% ibérico de bellota y reducción balsámica de Módena Tradizionale.',
    price: 26.00,
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=80',
    badge: 'Edición Limitada',
    isChefSpecial: true,
    ingredients: ['Fior di latte', 'Jamón 100% Ibérico de Bellota', 'Queso de cabra curado', 'Higos confitados', 'Aceto Balsamico Tradizionale di Modena'],
    allergens: ['Gluten', 'Lácteos'],
    pairingWine: 'Amarone della Valpolicella DOCG',
    availableExtras: COMMON_EXTRAS
  },

  // ANTIPASTI & ENTRADAS
  {
    id: 'antipasti-burrata-puglia',
    categoryId: 'antipasti',
    name: 'Burrata di Puglia Gran Riserva (250g)',
    italianName: 'Burrata con Pomodorini Confit e Olio al Basilico',
    description: 'Esfera de burrata fresca con corazón cremoso stracciatella, tomates datterini confitados a baja temperatura, polvo de aceituna taggiasca y focaccia crujiente de masa madre recién horneada.',
    price: 18.50,
    image: 'https://images.unsplash.com/photo-1592417817098-8f3d6910985b?auto=format&fit=crop&w=800&q=80',
    badge: 'D.O.P. Puglia',
    dopCertified: true,
    isVegetarian: true,
    ingredients: ['Burrata de Puglia D.O.P.', 'Tomates datterini confitados', 'Pesto de albahaca genovesa', 'Aceituna taggiasca', 'Focaccia al romero'],
    allergens: ['Lácteos', 'Gluten'],
    pairingWine: 'Pinot Grigio delle Venezie DOC'
  },
  {
    id: 'antipasti-carpaccio-tartufo',
    categoryId: 'antipasti',
    name: 'Carpaccio di Manzo con Tartufo Fresco',
    italianName: 'Carpaccio di Filetto Black Angus e Tartufo',
    description: 'Finas láminas de solomillo Black Angus marinado, lascas de Parmigiano 36 meses, alcaparras baby de Pantelleria, mayonesa ligera de trufa negra y perlas de aceite de oliva.',
    price: 19.50,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    badge: 'Recomendación Sommelier',
    ingredients: ['Solomillo Black Angus', 'Trufa negra fresca', 'Parmigiano Reggiano 36M', 'Alcaparras de Pantelleria', 'Rúcula selvática'],
    allergens: ['Lácteos', 'Huevo'],
    pairingWine: 'Brunello di Montalcino DOCG'
  },
  {
    id: 'antipasti-tagliere-reale',
    categoryId: 'antipasti',
    name: 'Gran Tagliere di Salumi e Formaggi',
    italianName: 'Tabla de Embutidos Nobles & Quesos Italianos',
    description: 'Prosciutto di San Daniele 20M, Bresaola della Valtellina I.G.P., Salame di Felino, Pecorino Romano Trufado, Gorgonzola Piccante, mermelada de higos y grisines artesanales hechos en casa.',
    price: 27.00,
    image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80',
    ingredients: ['San Daniele 20M', 'Bresaola I.G.P.', 'Salame de Felino', 'Pecorino Trufado', 'Gorgonzola Piccante', 'Grisines'],
    allergens: ['Gluten', 'Lácteos'],
    pairingWine: 'Valpolicella Ripasso DOC'
  },

  // PASTAS & ESPECIALIDADES
  {
    id: 'pasta-ravioli-tartufo',
    categoryId: 'pastas',
    name: 'Ravioloni di Ricotta e Tartufo Nero',
    italianName: 'Ravioli Artigianali al Tartufo e Burro Nocciola',
    description: 'Pasta fresca hecha a mano rellena de ricotta fresca di pecora y trufa negra, emulsionada en mantequilla noisette de Normandía con salvia crujiente y parmesano fundente.',
    price: 23.50,
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
    badge: 'Pasta Fresca Fatta a Mano',
    isVegetarian: true,
    ingredients: ['Pasta al huevo fresca', 'Ricotta di pecora', 'Trufa negra', 'Mantequilla noisette', 'Salvia fresca', 'Parmigiano 36M'],
    allergens: ['Gluten', 'Huevo', 'Lácteos'],
    pairingWine: 'Barbaresco DOCG'
  },
  {
    id: 'pasta-gnocchi-gamberi-pistacchio',
    categoryId: 'pastas',
    name: 'Gnocchi di Patate al Pesto e Gamberi Rossi',
    italianName: 'Gnocchi Soffici con Pistacchio di Bronte e Gambero Rosso',
    description: 'Ñoquis artesanos de patata de montaña, salteados con carabineros / gamba roja salvaje, crema de pistachos sicilianos y crujiente de speck del Alto Adige.',
    price: 25.00,
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=800&q=80',
    ingredients: ['Gnocchi de patata artesanos', 'Gamba roja', 'Pesto de pistacho de Bronte', 'Speck crujiente', 'Tomate cherry'],
    allergens: ['Gluten', 'Crustáceos', 'Frutos de cáscara', 'Lácteos'],
    pairingWine: 'Vermentino di Sardegna DOC'
  },

  // VINOS & CAVA
  {
    id: 'vino-brunello-montalcino',
    categoryId: 'vinos',
    name: 'Brunello di Montalcino DOCG',
    italianName: 'Castello Banfi - Sangiovese Grosso 100%',
    description: 'Crianza de 24 meses en barrica de roble esloveno. Notas de ciruela madura, cuero fino, tabaco y un fondo balsámico aterciopelado. La joya de la Toscana.',
    price: 78.00,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
    badge: 'Gran Reserva',
    ingredients: ['100% Sangiovese', '14.5% Alc.', 'Toscana, Italia'],
    allergens: ['Sulfitos']
  },
  {
    id: 'vino-chianti-classico',
    categoryId: 'vinos',
    name: 'Chianti Classico Riserva DOCG',
    italianName: 'Marchesi Antinori - Badia a Passignano',
    description: 'Elegante y estructurado, con aromas a cerezas silvestres, violetas y especias nobles. Maridaje perfecto para nuestras pizzas de masa madre y carnes curadas.',
    price: 48.00,
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80',
    ingredients: ['Sangiovese', 'Cabernet Sauvignon', 'Toscana'],
    allergens: ['Sulfitos']
  },
  {
    id: 'vino-prosecco-valdobbiadene',
    categoryId: 'vinos',
    name: 'Prosecco Superiore di Valdobbiadene DOCG',
    italianName: 'Bisol 1542 Crede Brut',
    description: 'Burbuja fina, vivaz y sedosa. Aromas florales de acacia y manzana verde con una acidez fresca y un final mineral sumamente refrescante.',
    price: 36.00,
    image: 'https://images.unsplash.com/photo-1568213816046-0ee1c42bd559?auto=format&fit=crop&w=800&q=80',
    ingredients: ['Glera', 'Veneto, Italia'],
    allergens: ['Sulfitos']
  },

  // COCTELERÍA DE AUTOR
  {
    id: 'coctel-negroni-affumicato',
    categoryId: 'cocteles',
    name: 'Negroni Muñeca Affumicato',
    italianName: 'Negroni Ahumado con Madera de Roble y Romero',
    description: 'Gin premium italiano infundido con pieles de naranja de Sicilia, Campari bitter clásico, Vermouth di Torino rosso y ahumado en campana con virutas de roble de nuestros hornos.',
    price: 14.50,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    badge: 'Firma Coctelera',
    ingredients: ['Gin artesanal', 'Campari', 'Vermouth di Torino', 'Romero quemado', 'Bitter de naranja'],
    allergens: []
  },
  {
    id: 'coctel-aperol-royale',
    categoryId: 'cocteles',
    name: 'Aperol Spritz Royale con Oro',
    italianName: 'Aperol, Prosecco Superiore e Lamina Dorata',
    description: 'Aperol infusionado con pomelo rosado, Prosecco DOCG, soda de flor de saúco, rodaja de naranja deshidratada y un destello de polvo de oro comestible de 24k.',
    price: 13.50,
    image: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&w=800&q=80',
    badge: 'Luxury Spritz',
    ingredients: ['Aperol', 'Prosecco Superiore', 'Flor de saúco', 'Polvo de oro 24k', 'Naranja'],
    allergens: ['Sulfitos']
  },

  // POSTRES DOLCI
  {
    id: 'postre-tiramisu-tradizionale',
    categoryId: 'postres',
    name: 'Tiramisú Tradizionale Muñeca',
    italianName: 'Savoiardi al Caffè Espresso e Mascarpone Nobile',
    description: 'Bizcochos Savoiardi italianos empapados en espresso arábica tostado al momento y licor Amaretto di Saronno, capas de crema de mascarpone Santa Teresa y cacao amargo Valrhona 100%.',
    price: 9.50,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    badge: 'Receta Secreta',
    isVegetarian: true,
    ingredients: ['Mascarpone artesano', 'Savoiardi', 'Espresso Illy', 'Amaretto di Saronno', 'Cacao Valrhona'],
    allergens: ['Gluten', 'Huevo', 'Lácteos']
  },
  {
    id: 'postre-calzone-nutella-pistacchio',
    categoryId: 'postres',
    name: 'Calzone Dolce di Nutella & Pistacchio',
    italianName: 'Calzoncino caldo con Cioccolato e Nocciole',
    description: 'Mini calzone horneado a la leña relleno de Nutella cremosa, pistachos de Bronte tostados y servido con una bola de helado artesano de fior di latte.',
    price: 11.00,
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80',
    ingredients: ['Masa de pizza al horno', 'Nutella', 'Pistachos de Bronte', 'Helado de Fior di Latte'],
    allergens: ['Gluten', 'Lácteos', 'Frutos de cáscara', 'Soja']
  }
];

export const PROMOTIONS: PromoOffer[] = [
  {
    id: 'promo-maridaje',
    title: 'Noche de Maridaje & Jazz',
    subtitle: 'Cada Jueves a partir de las 20:30h',
    description: 'Una velada íntima con trío de jazz en vivo mientras disfrutas de una selección de 3 pizzas artesanales individuales maridadas con 3 copas de vinos italianos de denominación de origen seleccionados por nuestro sommelier.',
    priceTag: '49€ / persona',
    daysActive: 'Jueves y Viernes',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    includes: [
      'Copa de bienvenida Prosecco Superiore DOCG',
      'Degustación de 3 pizzas gourmet de autor',
      'Maridaje guiado con vinos de la Toscana y Piamonte',
      'Música de jazz acústico en directo',
      'Postre clásico Tiramisú o Cannoli'
    ]
  },
  {
    id: 'promo-chefs-table',
    title: "Chef's Table & Experiencia Horno de Leña",
    subtitle: 'Exclusivo para mesas de 4 a 8 personas',
    description: 'Mesa privada frente al majestuoso horno de piedra volcánica donde el Maestro Pizzaiolo elabora un menú degustación de 5 tiempos explicando los secretos de la fermentación y los ingredientes.',
    priceTag: '65€ / persona',
    daysActive: 'Viernes a Domingo',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    includes: [
      'Antipasti de bienvenida con embutidos D.O.P.',
      'Showcooking interactivo frente al horno de leña',
      '3 pizzas exclusivas fuera de carta',
      'Selección de vinos de reserva ilimitados durante el servicio',
      'Degustación de coctelería y limoncello casero'
    ]
  },
  {
    id: 'promo-aperitivo-italiano',
    title: 'Aperitivo Italiano & Pizza Gourmet',
    subtitle: 'De Lunes a Miércoles de 19:30h a 21:00h',
    description: 'La auténtica tradición del aperitivo milanés en Madrid. Disfruta de un cóctel de autor o spritz acompañado de una tabla de focaccia artesanal, aceitunas marinadas y degustación de pizza al taglio.',
    priceTag: '19€ / persona',
    daysActive: 'Lunes a Miércoles',
    image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=80',
    includes: [
      '1 Cóctel de autor o Aperol Spritz Royale',
      'Tabla de antipasti y focaccia de masa madre',
      'Porción de pizza gourmet del día',
      'Ambiente chill-out con iluminación tenue'
    ]
  }
];
