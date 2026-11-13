(() => {
const checked = '2026-11-12';
const piafWhole = 'https://www.proveeduriapiaf.com.ar/producto/pato/';
const casaChina = 'https://web.archive.org/web/20260420091754id_/https://www.casachinaoficial.com/categoria-producto/carniceria/aves/';
const weeeHeads = 'https://www.weee.com/en/product/Duck-Head-7-9pcs-Frozen-1/100798/';
const rootDown = 'https://www.rootdownfarm.org/our-products';
const recentFx = {
  rate: 1544, date: '2026-11-11', source: 'BCRA (USD)',
  url: 'https://api.bcra.gob.ar/estadisticascambiarias/v1.0/Cotizaciones/USD?fechadesde=2026-11-11&fechahasta=2026-11-12&limit=30&offset=0',
};
const aprilFx = {
  rate: 1377, date: '2026-04-20', source: 'BCRA (USD)',
  url: 'https://api.bcra.gob.ar/estadisticascambiarias/v1.0/Cotizaciones/USD?fechadesde=2026-04-20&fechahasta=2026-04-20&limit=30&offset=0',
};
const estimate = ({amount, source, url, detail, evidence, period = checked, fx = recentFx}) => ({
  amount, source, url, detail, evidence, period, fx, kind: 'estimate',
});
const evidenceLink = (es, en, url) => ({label: {es, en}, url});

globalThis.BeefChartDuck = [
  {
    id: 'entero',
    es: 'Pato entero',
    en: 'Whole duck',
    aliases: ['pato pekín', 'pato pekinés', 'whole Pekin duck', 'roasting duck'],
    method: { es: 'Horno', en: 'Roast' },
    description: {
      es: 'Al pato entero ponelo sobre rejilla, así la grasa cae en la asadera y la piel queda al aire. Y guardate la carcasa. El caldo que sale de ahí es la yapa del asado.',
      en: 'Set the bird up on a rack. Duck gives off a good bit of fat, and you want it to drain into the pan. Save the bones for stock when you\'ve picked the meat.',
    },
    reference: {
      region: { es: 'Ave entera', en: 'Whole bird' },
      buying: {
        es: 'Pedí un pato entero eviscerado, para el horno. Chusmeá si trae cuello, cabeza, patas o la bolsita de menudos. Y antes de pagar, preguntá si te cobran el peso real.',
        en: 'Ask for a whole duck ready to roast. Before it gets wrapped, ask if the neck, head, feet, or giblets are included and whether you\'re paying by the bird or by actual weight.',
      },
      cooking: {
        es: 'Sacá los menudos, secá la piel y pinchá apenas la parte grasa para que escurra sobre la rejilla. Acá manda el termómetro. Buscá 74 °C en la parte más gruesa de la pechuga y en la zona interna del muslo y del ala.',
        en: 'Take out the giblet bag, blot the skin dry, and prick the fatty skin before roasting on a rack. Use a thermometer and check for at least 165°F in the thickest part of the breast and the innermost part of the thigh and wing.',
      },
      sources: [
        { name: 'UNECE · Duck Meat — Carcases and Parts', url: 'https://unece.org/sites/default/files/2024-03/Duck_2008_E.pdf' },
        { name: 'USDA · Duck and Goose from Farm to Table', url: 'https://www.govinfo.gov/content/pkg/GOVPUB-A110-PURL-gpo19088/pdf/GOVPUB-A110-PURL-gpo19088.pdf' },
      ],
    },
    prices: {
      ar: {
        amount: 29000,
        period: '2026-11-12',
        source: 'Proveeduría PIAF',
        url: 'https://www.proveeduriapiaf.com.ar/producto/pato/',
        kind: 'observed',
        detail: {
          es: 'Pato entero crudo, vendido por kilo en Buenos Aires. La ficha no indica la raza.',
          en: 'Raw whole duck sold by the kilo in Buenos Aires. The listing leaves breed unspecified.',
        },
        fx: {
          rate: 1544,
          date: '2026-11-11',
          source: 'BCRA (USD)',
          url: 'https://api.bcra.gob.ar/estadisticascambiarias/v1.0/Cotizaciones/USD?fechadesde=2026-11-11&fechahasta=2026-11-12&limit=30&offset=0',
        },
      },
      us: {
        amount: 8.50,
        period: '2026-11-12',
        source: 'Morris Hill Farm',
        url: 'https://morrishillfarm.com/store/product/duck-whole-4-5-lbs',
        kind: 'observed',
        detail: {
          es: 'Pato Pekín entero de pastura. Precio por libra de una granja de Maryland.',
          en: 'Whole pasture-raised Pekin duck. Per-pound price from a Maryland farm.',
        },
      },
    },
  },
  {
    id: 'pechuga',
    es: 'Pechuga / magret',
    en: 'Duck breast',
    aliases: ['pechuga de pato', 'magret de pato', 'skin-on duck breast', 'boneless breast'],
    method: { es: 'Sartén', en: 'Pan-sear' },
    description: {
      es: 'Con el magret te paso una fija. La sartén arranca fría y la pechuga entra del lado de la piel. Así la grasa se funde despacio y te deja el cuero finito y crocante.',
      en: 'Here\'s where a cold skillet earns its keep. Score through the skin and leave the meat whole underneath. Start skin side down and give the fat time to come out.',
    },
    reference: {
      region: { es: 'Pecho', en: 'Breast' },
      buying: {
        es: 'Pedí pechuga deshuesada con piel y fijate si te venden una pieza o la doble. Si en el cartel dice magret, mirá el canto. El grosor de esa capa de grasa te cuenta más que el cartelito.',
        en: 'Ask for boneless duck breast with the skin on. Check whether you\'re buying one breast or both. If you\'re after magret, take a look at the fat cap before I wrap it.',
      },
      cooking: {
        es: 'Marcá rombos en la piel con la punta del cuchillo, apenas, sin llegar a la carne. Arrancá con la piel contra la sartén fría, sacá la grasa a medida que se funde y recién al final dala vuelta para terminar la cocción.',
        en: 'Crosshatch the skin with shallow cuts that stop short of the meat. Set it skin side down in a cold skillet and pour off the fat as it renders. Turn the breast to finish cooking once the skin is crisp.',
      },
      sources: [
        { name: 'Maple Leaf Farms · How to Cook Duck Breast', url: 'https://www.mapleleaffarms.com/blogs/blog/tips-and-tricks-how-to-cook-duck-breast' },
        { name: 'Olivier’s Butchery · Boneless Duck Breast', url: 'https://oliviersbutchery.com/products/duck-breast' },
      ],
    },
    prices: {
      ar: {
        amount: 79900,
        period: '2026-11-12',
        source: 'Proveeduría PIAF',
        url: 'https://www.proveeduriapiaf.com.ar/producto/magret-pato/',
        kind: 'observed',
        detail: {
          es: 'Magret de pato congelado, vendido por kilo en Buenos Aires.',
          en: 'Frozen duck breast listed as magret and sold by the kilo in Buenos Aires.',
        },
        fx: {
          rate: 1544,
          date: '2026-11-11',
          source: 'BCRA (USD)',
          url: 'https://api.bcra.gob.ar/estadisticascambiarias/v1.0/Cotizaciones/USD?fechadesde=2026-11-11&fechahasta=2026-11-12&limit=30&offset=0',
        },
      },
      us: {
        amount: 19.99,
        period: '2026-11-12',
        source: 'Olivier’s Butchery',
        url: 'https://oliviersbutchery.com/products/duck-breast',
        kind: 'observed',
        detail: {
          es: 'Pechuga deshuesada con piel. Precio por libra para retirar en San Francisco.',
          en: 'Boneless skin-on breast. Per-pound price for pickup in San Francisco.',
        },
      },
    },
  },
  {
    id: 'pata',
    es: 'Pata y muslo',
    en: 'Whole duck leg',
    aliases: ['pata muslo', 'pata de pato', 'muslo de pato', 'duck legs', 'duck leg quarter'],
    method: { es: 'Braseado o confit', en: 'Braise or confit' },
    description: {
      es: 'Pata y muslo, todo en una pieza. A este corte dale tiempo. Cuando la carne afloja, un golpe de horno te deja la piel como para pellizcarla antes de servir.',
      en: 'A whole leg gives you the thigh and drumstick on the same bone-in piece. Give the meat a slow cook and save the last blast of heat for the skin.',
    },
    reference: {
      region: { es: 'Pata trasera', en: 'Hind leg' },
      buying: {
        es: 'Al mostrador pedí pata y muslo crudos, unidos, con hueso y piel. Mirá si hay dos piezas en el paquete y que sean piernas completas. Esa cuenta hacela ahí, con la bolsa a la vista.',
        en: 'Say raw whole duck legs, bone in and skin on. I should be able to show you the thigh and drumstick joined together. Count the pieces before you buy.',
      },
      cooking: {
        es: 'Primero dorá la piel. Después, un fondo de caldo, tapa y fuego bajito hasta que la carne empiece a largar el hueso. Destapá y dale horno fuerte al final para que vuelva el crocante.',
        en: 'Brown the skin, then cover the pan and braise the legs in a shallow layer of stock until the meat loosens from the bone. Finish uncovered in a hot oven to bring back the crisp.',
      },
      sources: [
        { name: 'UNECE · Duck Meat — Carcases and Parts', url: 'https://unece.org/sites/default/files/2024-03/Duck_2008_E.pdf' },
        { name: 'Wild Fork · Culver Duck Farms Duck Legs', url: 'https://wildforkfoods.com/products/duck-legs-culver-duck-farms/' },
      ],
    },
    prices: {
      ar: {
        amount: 30000,
        period: '2026-11-12',
        source: 'PIAF / Los Prados',
        url: 'https://www.proveeduriapiaf.com.ar/producto/pato/',
        kind: 'estimate',
        detail: {
          es: 'El 12/11/2026, el pato entero de PIAF figuraba a ARS 29.000/kg. Aplicamos la proporción de la lista de Los Prados del 24/06/2021: ARS 900/kg por pata con hueso y ARS 860/kg por pato entero. Redondeamos a ARS 30.000/kg. La ficha actual de Los Prados ronda los ARS 29.000/kg, figura agotada y tiene una descripción contradictoria.',
          en: 'On Nov 12, 2026, PIAF listed whole duck at ARS 29,000/kg. We applied the ratio in Los Prados’ June 24, 2021 list: ARS 900/kg for bone-in leg and ARS 860/kg for whole duck. We rounded to ARS 30,000/kg. The current Los Prados page lists roughly ARS 29,000/kg, with no stock and a conflicting description.',
        },
        evidence: [
          { label: 'Los Prados · 24/06/2021', url: 'https://es.scribd.com/document/523886867/Lista-Amigos-de-Los-Prados-24-06-21' },
          { label: 'Los Prados · 12/11/2026', url: 'https://lospradosonline.com.ar/product/pata-y-muslo-de-pato-peking/' },
        ],
        fx: {
          rate: 1544,
          date: '2026-11-11',
          source: 'BCRA (USD)',
          url: 'https://api.bcra.gob.ar/estadisticascambiarias/v1.0/Cotizaciones/USD?fechadesde=2026-11-11&fechahasta=2026-11-12&limit=30&offset=0',
        },
      },
      us: {
        amount: 10.89,
        period: '2026-11-12',
        source: 'Wild Fork',
        url: 'https://wildforkfoods.com/products/duck-legs-culver-duck-farms/',
        kind: 'observed',
        detail: {
          es: 'Patas enteras crudas de pato Pekín de Culver Duck Farms. El paquete contiene dos piezas.',
          en: 'Raw whole Pekin duck legs from Culver Duck Farms. The pack contains two pieces.',
        },
      },
    },
  },
  {
    id: 'alas',
    es: 'Alitas de pato',
    en: 'Duck wings',
    aliases: ['alas', 'ala', 'alas de pato', 'duck wing', 'alitas'],
    method: { es: 'Braseado y horno', en: 'Braise and roast' },
    description: {
      es: 'Las alitas de pato piden un poco de líquido y fuego manso antes del horno. Mientras se doran, ya podés tener las puntas haciendo su laburo en el caldo.',
      en: 'A duck wing takes a little time in a covered pan before it\'s ready to brown. The meaty pieces are worth the wait. The tips go in the stockpot.',
    },
    reference: {
      region: { es: 'Ala', en: 'Wing' },
      buying: {
        es: 'Pedí alitas crudas con piel. Averiguá si te venden el ala entera, partida o solo el primer tramo carnoso. Si pagás por kilo, que te digan cuánto pesan de verdad.',
        en: 'Ask for raw, skin-on duck wings. Whole, split, and drumettes-only packs buy you different pieces, so have a look. With a variable-weight pack, check what yours actually weighs.',
      },
      cooking: {
        es: 'Si vienen enteras, doblalas y cortá por las articulaciones. Puntas al caldo y tramos carnosos al braseado hasta que estén tiernos. El horno queda para el remate dorado.',
        en: 'Bend a whole wing at the joints and let the knife find those gaps. Put the tips aside for stock. Braise the meatier pieces until tender, then give them a spell in the oven to brown.',
      },
      sources: [
        { name: 'UNECE · Duck Meat — Carcases and Parts', url: 'https://unece.org/sites/default/files/2024-03/Duck_2008_E.pdf' },
        { name: 'Philly Foodworks · Gobblers Ridge Duck Wings', url: 'https://www.phillyfoodworks.com/shop/meat-seafood/poultry/duck-wings-pastured' },
      ],
    },
    prices: {
      ar: {
        amount: 9500,
        period: '2026-11-12',
        source: 'PIAF / Casa China',
        url: 'https://www.proveeduriapiaf.com.ar/producto/pato/',
        kind: 'estimate',
        detail: {
          es: 'Aplicamos al pato entero de PIAF (ARS 29.000/kg el 12/11/2026) la proporción del catálogo de Casa China archivado el 20/04/2026. El comercio listaba las alas a ARS 9.100/kg y el pato macho entero a ARS 28.000/kg. Eso da ARS 9.425/kg, redondeado a ARS 9.500/kg. Con el precio del pato Pekín sin cabeza del mismo catálogo, el cálculo da cerca de ARS 14.000/kg.',
          en: 'We applied the ratio from Casa China’s catalog, archived Apr 20, 2026, to PIAF’s whole duck (ARS 29,000/kg on Nov 12, 2026). The store listed wings at ARS 9,100/kg and whole male duck at ARS 28,000/kg. That gives ARS 9,425/kg, rounded to ARS 9,500/kg. Using the catalog’s headless Pekin price gives about ARS 14,000/kg.',
        },
        evidence: [
          {
            label: { es: 'Catálogo archivado de Casa China · 20/04/2026', en: 'Archived Casa China catalog · Apr 20, 2026' },
            url: 'https://web.archive.org/web/20260420091754id_/https://www.casachinaoficial.com/categoria-producto/carniceria/aves/',
          },
        ],
        fx: {
          rate: 1544,
          date: '2026-11-11',
          source: 'BCRA (USD)',
          url: 'https://api.bcra.gob.ar/estadisticascambiarias/v1.0/Cotizaciones/USD?fechadesde=2026-11-11&fechahasta=2026-11-12&limit=30&offset=0',
        },
      },
      us: {
        amount: 7.50,
        period: '2026-11-12',
        source: 'Philly Foodworks',
        url: 'https://www.phillyfoodworks.com/shop/meat-seafood/poultry/duck-wings-pastured',
        kind: 'observed',
        detail: {
          es: 'Alas congeladas de pato de pastura de Gobblers Ridge Farm. Se cobra el peso real.',
          en: 'Frozen pasture-raised duck wings from Gobblers Ridge Farm. Sold by actual weight.',
        },
      },
    },
  },
  {
    id: 'molleja',
    es: 'Molleja de pato',
    en: 'Duck gizzards',
    aliases: ['mollejas', 'menudos', 'menudencias', 'duck gizzard', 'duck offal'],
    method: { es: 'Estofado', en: 'Stew' },
    description: {
      es: 'Esta molleja es el estómago muscular del pato. Con fuego bajito y paciencia afloja. Después, si la querés dorada, un salto por la sartén y a la mesa.',
      en: 'The gizzard is the duck\'s muscular stomach, and it has the chew to prove it. Simmer it until tender and the skillet can do the quick work at the end.',
    },
    reference: {
      region: { es: 'Menudos · Estómago muscular', en: 'Giblets · Muscular stomach' },
      buying: {
        es: 'Pedí mollejas de pato crudas, limpias y sin la membrana de adentro. Abrí bien los ojos con la bolsa. Si dice «menudos», averiguá cuánto trae de cada cosa.',
        en: 'Ask for raw, cleaned duck gizzards with the tough inner lining taken out. Check the bag. Mixed giblets can leave you short on the cut you came for.',
      },
      cooking: {
        es: 'Dejalas en caldo a hervor suave hasta que entre el tenedor sin hacer fuerza. Escurrilas, cortalas finitas y doralas en sartén. O mandalas al guiso, que ahí también se lucen.',
        en: 'Simmer them gently in stock until a fork goes in easily. Drain and slice them. Then brown the slices in a skillet or slip them into a stew.',
      },
      sources: [
        { name: 'UNECE · Duck Meat — Carcases and Parts', url: 'https://unece.org/sites/default/files/2024-03/Duck_2008_E.pdf' },
        { name: 'Bella Bella Gourmet · LaBelle Farm Duck Gizzard', url: 'https://bellabellagourmet.com/products/labelle-farm-s-duck-gizzard' },
      ],
    },
    prices: {
      ar: {
        amount: 18000,
        period: '2026-11-12',
        source: 'PIAF / Root Down Farm',
        url: 'https://www.proveeduriapiaf.com.ar/producto/pato/',
        kind: 'estimate',
        detail: {
          es: 'Partimos del pato entero de PIAF (ARS 29.000/kg el 12/11/2026). El 12/11/2026, Root Down Farm, en California, listaba las mollejas de pato Pekín a US$5/lb y el pato entero a US$8,25/lb. Aplicamos esa proporción y redondeamos a ARS 18.000/kg. Es un valor orientativo para Argentina.',
          en: 'We started from PIAF’s whole duck (ARS 29,000/kg on Nov 12, 2026). On Nov 12, 2026, California’s Root Down Farm listed Pekin duck gizzards at US$5/lb and whole duck at US$8.25/lb. We applied that ratio and rounded to ARS 18,000/kg. This is a rough estimate for Argentina.',
        },
        evidence: [
          { label: 'Root Down Farm · 12/11/2026', url: 'https://www.rootdownfarm.org/our-products' },
        ],
        fx: {
          rate: 1544,
          date: '2026-11-11',
          source: 'BCRA (USD)',
          url: 'https://api.bcra.gob.ar/estadisticascambiarias/v1.0/Cotizaciones/USD?fechadesde=2026-11-11&fechahasta=2026-11-12&limit=30&offset=0',
        },
      },
      us: {
        amount: 19.80,
        period: '2026-11-12',
        source: 'Bella Bella Gourmet',
        url: 'https://bellabellagourmet.com/products/labelle-farm-s-duck-gizzard',
        kind: 'observed',
        detail: {
          es: 'Mollejas congeladas de LaBelle Farm. El precio corresponde a un paquete de una libra.',
          en: 'Frozen LaBelle Farm gizzards. The price is for one exact 1 lb package.',
        },
      },
    },
  },
  {
    id: 'confit',
    es: 'Pata y muslo confitados',
    en: 'Duck leg confit',
    aliases: ['confit', 'confit de pato', 'muslo confitado', 'pata confitada', 'confit de canard', 'cooked duck leg'],
    method: { es: 'Horno para recalentar', en: 'Oven to reheat' },
    description: {
      es: 'Pata y muslo cocidos despacio en grasa de pato. El laburo largo ya lo hizo quien preparó el confit. A vos te queda la parte linda, que es recalentar y dorar.',
      en: 'Confit is a whole leg that\'s already had its slow cook in duck fat. Your job at supper is to warm it through and give the skin its crackle back.',
    },
    reference: {
      region: { es: 'Pata trasera · Producto cocido', en: 'Hind leg · Cooked product' },
      buying: {
        es: 'Buscá pata y muslo de pato ya confitados, listos para recalentar. Mirá el peso neto y contá cuántas patas enteras trae. Eso te dice para cuántos hay, más allá de lo que luzca el paquete.',
        en: 'Ask for fully cooked duck leg confit. Read the net weight and count the whole legs in the pack. That\'s the surest way to know how many plates you\'ve got covered.',
      },
      cooking: {
        es: 'Sacale el exceso de grasa de arriba y recalentá como dice el envase. Piel hacia arriba. Ahí se juega que te quede crocante justo cuando lo llevás a la mesa.',
        en: 'Wipe off the extra surface fat and reheat the legs as the package directs. Leave the skin facing up so it has a chance to crisp.',
      },
      sources: [
        { name: 'Wild Fork · Culver Duck Farms Duck Leg Confit', url: 'https://wildforkfoods.com/products/fully-cooked-duck-leg-confit-culver-duck-farms/' },
        { name: 'Bella Bella Gourmet · Duck Confit Leg and Thigh', url: 'https://bellabellagourmet.com/products/duck-confit-leg-and-thigh' },
      ],
    },
    prices: {
      ar: estimate({
        amount: 40000, source: 'PIAF / Los Prados / Wild Fork', url: piafWhole,
        detail: {
          es: 'El 12/11/2026 PIAF ofrecía pato entero a ARS 29.000/kg. Para estimar la pata cruda se aplica la relación del catálogo de Los Prados del 24/06/2021: ARS 900/kg de pata y muslo y ARS 860/kg de pato entero. Para el confit se aplica la relación entre los precios de Culver en Wild Fork del 12/11/2026: US$14,98/lb por el confit y US$10,91/lb por la pata cruda. El cálculo da cerca de ARS 41.700/kg, redondeado a ARS 40.000/kg. Si se usa directamente la relación entre el confit y el pato entero de Wild Fork (US$3,98/lb), el cálculo da unos ARS 109.000/kg.',
          en: 'On Nov 12, 2026 PIAF listed whole duck at ARS 29,000/kg. To estimate raw legs, apply the ratio from Los Prados’ Jun 24, 2021 price list: ARS 900/kg for leg quarters and ARS 860/kg for whole duck. For confit, apply the ratio from Wild Fork’s Nov 12, 2026 Culver listings: US$14.98/lb for cooked confit and US$10.91/lb for raw legs. This gives about ARS 41,700/kg, rounded to ARS 40,000/kg. Using Wild Fork’s confit-to-whole-duck ratio directly, with its whole duck at US$3.98/lb, gives about ARS 109,000/kg.',
        },
        evidence: [
          evidenceLink('Los Prados · Lista de precios · 24/06/2021', 'Los Prados · Price list · Jun 24, 2021', 'https://es.scribd.com/document/523886867/Lista-Amigos-de-Los-Prados-24-06-21'),
          evidenceLink('Wild Fork · Pata cruda, confit y pato entero · 12/11/2026', 'Wild Fork · Raw leg, cooked confit, and whole duck · Nov 12, 2026', 'https://wildforkfoods.com/collections/duck-specialty-meats/'),
        ],
      }),
      us: {
        amount: 14.98,
        period: '2026-11-12',
        source: 'Wild Fork',
        url: 'https://wildforkfoods.com/products/fully-cooked-duck-leg-confit-culver-duck-farms/',
        kind: 'observed',
        detail: {
          es: 'Confit cocido de Culver Duck Farms, SKU 4437. Precio general de la ficha por un paquete de dos patas y 1 lb neta.',
          en: 'Fully cooked Culver Duck Farms confit, SKU 4437. Default listing price for a two-leg package with a 1 lb net weight.',
        },
      },
    },
  },
  {
    id: 'cuello',
    es: 'Cuello de pato',
    en: 'Duck neck',
    aliases: ['cogote de pato', 'pescuezo de pato', 'cuellos de pato', 'duck neck bones', 'duck necks'],
    method: { es: 'Caldo o braseado', en: 'Stock or braise' },
    description: {
      es: 'Mucho hueso, poca carne. En el plato parece poca cosa. En el fondo de una olla, el cogote es el que te deja un caldo con cuerpo.',
      en: 'Duck necks look like a lot of bone for a little meat. In the stockpot, they\'re the part that gives a sauce some body.',
    },
    reference: {
      region: { es: 'Cuello', en: 'Neck' },
      buying: {
        es: 'Pedí cogotes de pato crudos, con hueso, para caldo. Preguntá si vienen sin piel y si te venden unos sueltos o hay que llevarse la caja.',
        en: 'Ask for raw bone-in duck necks for stock. Find out if the skin is still on and whether the shop sells them by the piece or only by the case.',
      },
      cooking: {
        es: 'Si buscás un fondo oscuro, tostá los cogotes al horno primero. Pasalos a la olla con aromáticos, cociná a hervor suave y colá antes de reducir. Esa última parte te deja el fondo limpio para la salsa.',
        en: 'Roast the necks first if you want a dark stock. Add them to a pot with aromatics and keep it at a gentle simmer. Strain the stock before you boil it down for a sauce.',
      },
      sources: [
        { name: 'UNECE · Duck Meat — Carcases and Parts', url: 'https://unece.org/sites/default/files/2024-03/Duck_2008_E.pdf' },
        { name: 'Bella Bella Gourmet · Duck Neck Bones', url: 'https://bellabellagourmet.com/products/duck-neck-bones' },
      ],
    },
    prices: {
      ar: estimate({
        amount: 9000, source: 'Casa China / Weee!', url: casaChina, period: '2026-04-20', fx: aprilFx,
        detail: {
          es: 'La base del 20/04/2026 es el precio de las cabezas de pato en Casa China, Buenos Aires, de ARS 5.600/kg. El 12/11/2026 Weee! ofrecía cuellos congelados a US$14,49 por 2,05–2,25 lb y cabezas a US$8,29 por 2 lb. La relación da unos ARS 8.700–9.550/kg sobre la base de abril. Otro paquete de cuellos de Weee!, sin stock, daba cerca de ARS 6.750/kg.',
          en: 'The Apr 20, 2026 base is ARS 5,600/kg for duck heads at Casa China in Buenos Aires. On Nov 12, 2026 Weee! offered frozen necks at US$14.49 for 2.05–2.25 lb and heads at US$8.29 for 2 lb. The ratio gives about ARS 8,700–9,550/kg on the April price basis. Another Weee! neck pack, out of stock, implied about ARS 6,750/kg.',
        },
        evidence: [
          evidenceLink('Weee! · Cuellos de 2,05–2,25 lb · 12/11/2026', 'Weee! · Necks, 2.05–2.25 lb · Nov 12, 2026', 'https://www.weee.com/en/product/Duck-Necks--Frozen/97270?checkZip=true'),
          evidenceLink('Weee! · Cabezas · 12/11/2026', 'Weee! · Heads · Nov 12, 2026', weeeHeads),
          evidenceLink('Weee! · Cuellos de 2 lb, sin stock · 12/11/2026', 'Weee! · Necks, 2 lb, out of stock · Nov 12, 2026', 'https://www.weee.com/product/view/110555'),
        ],
      }),
      us: {
        amount: 5.50,
        period: '2026-11-12',
        source: 'Bella Bella Gourmet',
        url: 'https://bellabellagourmet.com/products/duck-neck-bones',
        kind: 'observed',
        detail: {
          es: 'Cuellos con hueso congelados de LaBelle Farm. Caja de 10 lb a US$55.',
          en: 'Frozen bone-in LaBelle Farm necks. A 10 lb case costs US$55.',
        },
      },
    },
  },
  {
    id: 'corazon',
    es: 'Corazón de pato',
    en: 'Duck hearts',
    aliases: ['corazones de pato', 'corazoncito de pato', 'menudos', 'raw duck heart', 'duck giblets'],
    method: { es: 'Parrilla o sartén', en: 'Grill or pan-sear' },
    description: {
      es: 'El corazón es una achura chiquita y firme. Ensartalo para la parrilla o saltealo. Servilo de entrada y fijate cuánto dura en el plato.',
      en: 'Duck hearts are small and firm. A skewer makes them easy to handle on the grill, and a hot skillet will do the job indoors.',
    },
    reference: {
      region: { es: 'Menudos · Corazón', en: 'Giblets · Heart' },
      buying: {
        es: 'Pedí corazones de pato crudos y por separado. Fijate si ya les sacaron los vasos y la grasa de arriba. Si viene limpio, te ahorrás ese laburito.',
        en: 'Ask for raw duck hearts on their own. Look at the wide end where the vessels and extra fat sit. You can see right away how much trimming is left to do.',
      },
      cooking: {
        es: 'Sacá los vasos gruesos, secalos y partilos al medio para que se cocinen parejo. Van en pincho o directo a la sartén. En los dos casos, dejalos bien cocidos por dentro.',
        en: 'Trim the big vessels, blot the hearts dry, and split them in half so they cook evenly. Skewer or pan-sear them and cook them all the way through.',
      },
      sources: [
        { name: 'UNECE · Duck Meat — Carcases and Parts', url: 'https://unece.org/sites/default/files/2024-03/Duck_2008_E.pdf' },
        { name: 'Bella Bella Gourmet · LaBelle Farm Duck Hearts', url: 'https://bellabellagourmet.com/products/labelle-farm-s-duck-hearts?variant=39900319547552' },
      ],
    },
    prices: {
      ar: estimate({
        amount: 35000, source: 'PIAF / Root Down Farm', url: piafWhole,
        detail: {
          es: 'El 12/11/2026 PIAF ofrecía pato entero a ARS 29.000/kg. Root Down Farm listaba en EE.UU. corazones de pato Pekín a US$10/lb y pato Pekín entero a US$8,25/lb. Aplicar esa relación a PIAF da ARS 35.152/kg, redondeado a ARS 35.000/kg. Con la encuesta de USDA de septiembre de 2026, la misma base da cerca de ARS 30.000/kg.',
          en: 'On Nov 12, 2026 PIAF listed whole duck at ARS 29,000/kg. U.S. producer Root Down Farm listed Pekin hearts at US$10/lb and whole Pekin duck at US$8.25/lb. Applying that ratio gives ARS 35,152/kg, rounded to ARS 35,000/kg. The September 2026 USDA survey gives about ARS 30,000/kg with the same local anchor.',
        },
        evidence: [
          evidenceLink('Root Down Farm · Pato Pekín · 12/11/2026', 'Root Down Farm · Pekin duck · Nov 12, 2026', rootDown),
          evidenceLink('USDA AMS · Encuesta del 25/09/2026', 'USDA AMS · Sept 25, 2026 survey', 'https://www.ams.usda.gov/mnreports/pymnprpoultry.pdf'),
        ],
      }),
      us: {
        amount: 19.80,
        period: '2026-11-12',
        source: 'Bella Bella Gourmet',
        url: 'https://bellabellagourmet.com/products/labelle-farm-s-duck-hearts?variant=39900319547552',
        kind: 'observed',
        detail: {
          es: 'Corazones congelados de LaBelle Farm. Precio del paquete exacto de 1 lb.',
          en: 'Frozen LaBelle Farm hearts. Price for the exact 1 lb package.',
        },
      },
    },
  },
  {
    id: 'higado',
    es: 'Hígado de pato',
    en: 'Duck liver',
    aliases: ['higaditos de pato', 'hígado común de pato', 'hígado crudo de pato', 'plain duck liver', 'duck giblets'],
    method: { es: 'Sartén o paté', en: 'Pan-cook or pâté' },
    description: {
      es: 'El hígado común va entre las menudencias. Tiene gusto para levantar una salsa, darle carácter a un relleno o hacerse cargo de un paté entero.',
      en: 'Plain duck liver comes with the giblets or on its own. A little will give a sauce or a stuffing some backbone. It\'s right at home in pâté.',
    },
    reference: {
      region: { es: 'Menudos · Hígado', en: 'Giblets · Liver' },
      buying: {
        es: 'Pedí hígado común crudo. En la góndola, el foie gras es hígado graso y el paté ya viene hecho. Para hacerlo vos desde cero, buscá la menudencia.',
        en: 'Say plain raw duck liver at the counter. Foie gras is the fattened liver and pâté is already prepared. Check which one you\'re pricing before you compare the tags.',
      },
      cooking: {
        es: 'Sacale las membranas y los conductos que veas. Para el paté, cociná el hígado hasta 74 °C en el centro antes de licuarlo con manteca o grasa de pato. La grasa de pato le da un gusto que vale la pena probar.',
        en: 'Pull away the membranes and ducts you can see. For pâté, check that the center of the liver reaches at least 165°F before blending with butter or duck fat.',
      },
      sources: [
        { name: 'USDA · Duck and Goose from Farm to Table', url: 'https://www.govinfo.gov/content/pkg/GOVPUB-A110-PURL-gpo19088/pdf/GOVPUB-A110-PURL-gpo19088.pdf' },
        { name: 'Bella Bella Gourmet · LaBelle Farm Duck Liver', url: 'https://bellabellagourmet.com/products/labelle-farm-s-duck-liver?variant=47277860585632' },
      ],
    },
    prices: {
      ar: estimate({
        amount: 25000, source: 'PIAF / Root Down Farm', url: piafWhole,
        detail: {
          es: 'El 12/11/2026 PIAF ofrecía pato entero a ARS 29.000/kg. Root Down Farm listaba hígado común de pato Pekín a US$7/lb y pato Pekín entero a US$8,25/lb. La relación da ARS 24.606/kg, redondeado a ARS 25.000/kg. La encuesta de USDA de septiembre de 2026 da cerca de ARS 36.000/kg con la misma base. La Granja Converso lista hígado común por kilo sin publicar el precio.',
          en: 'On Nov 12, 2026 PIAF listed whole duck at ARS 29,000/kg. Root Down Farm listed plain Pekin duck liver at US$7/lb and whole Pekin duck at US$8.25/lb. The ratio gives ARS 24,606/kg, rounded to ARS 25,000/kg. The September 2026 USDA survey gives about ARS 36,000/kg with the same anchor. La Granja Converso lists plain liver by the kilogram without a posted price.',
        },
        evidence: [
          evidenceLink('Root Down Farm · Pato Pekín · 12/11/2026', 'Root Down Farm · Pekin duck · Nov 12, 2026', rootDown),
          evidenceLink('USDA AMS · Encuesta del 25/09/2026', 'USDA AMS · Sept 25, 2026 survey', 'https://www.ams.usda.gov/mnreports/pymnprpoultry.pdf'),
          evidenceLink('La Granja Converso · Hígado de pato · Consultado el 12/11/2026', 'La Granja Converso · Duck liver · Checked Nov 12, 2026', 'https://www.delicateses.ar/'),
        ],
      }),
      us: {
        amount: 16.28,
        period: '2026-11-12',
        source: 'Bella Bella Gourmet',
        url: 'https://bellabellagourmet.com/products/labelle-farm-s-duck-liver?variant=47277860585632',
        kind: 'observed',
        detail: {
          es: 'Hígado crudo congelado de pato Orvia de LaBelle Farm. Paquete de 5 lb a US$81,40.',
          en: 'Frozen raw LaBelle Farm Orvia duck liver. A 5 lb package costs US$81.40.',
        },
      },
    },
  },
  {
    id: 'pies',
    es: 'Patitas de pato deshuesadas',
    en: 'Boneless duck feet',
    aliases: ['pies de pato', 'patas de pato sin hueso', 'patitas sin hueso', 'frozen duck feet', 'duck feet'],
    method: { es: 'Braseado', en: 'Braise' },
    description: {
      es: 'Son las puntas de la pata, con piel y tendones cargados de colágeno. Deshuesadas van bárbaro al braseado. Lo lindo es cómo se ablanda la piel y se pega a la salsa.',
      en: 'There\'s plenty of collagen in the skin and tendons of a duck foot. The boneless ones come into their own in a slow braise.',
    },
    reference: {
      region: { es: 'Pie · Debajo del muslo y la pata', en: 'Foot · Below the thigh and drumstick' },
      buying: {
        es: 'Pedí patitas deshuesadas de pato, aptas para consumo humano. Mirá bien el paquete y averiguá si vienen crudas, precocidas o ya condimentadas. Eso cambia lo que hacés cuando llegás a casa.',
        en: 'Ask for boneless duck feet sold for human consumption. Check the pack for raw, precooked, or seasoned so you know what you\'re starting with.',
      },
      cooking: {
        es: 'Si están crudas, dales un hervor suave con jengibre hasta que la piel esté tierna. Después pasalas a la salsa del braseado y dejá que se impregnen ahí.',
        en: 'Give raw feet a gentle simmer with ginger until the skin is tender. Then let them finish in the braising sauce so it coats every piece.',
      },
      sources: [
        { name: 'UNECE · Duck Meat — Carcases and Parts', url: 'https://unece.org/sites/default/files/2024-03/Duck_2008_E.pdf' },
        { name: 'Weee! · Boneless Duck Feet', url: 'https://www.weee.com/en/product/Boneless-Duck-Feet--Frozen-1/1075/' },
      ],
    },
    prices: {
      ar: estimate({
        amount: 23000, source: 'Casa China / Weee!', url: casaChina, period: '2026-04-20', fx: aprilFx,
        detail: {
          es: 'Base del 20/04/2026: cabezas de pato a ARS 5.600/kg en Casa China, Buenos Aires. El 12/11/2026 Weee! listaba patitas deshuesadas congeladas a US$16,99/lb y cabezas a US$8,29 por 2 lb. La relación da ARS 22.954/kg, redondeado a ARS 23.000/kg sobre la base de abril. Es una aproximación para la presentación deshuesada.',
          en: 'Apr 20, 2026 anchor: duck heads at ARS 5,600/kg at Casa China in Buenos Aires. On Nov 12, 2026 Weee! listed frozen boneless feet at US$16.99/lb and heads at US$8.29 per 2 lb. The ratio gives ARS 22,954/kg, rounded to ARS 23,000/kg on the April price basis. The estimate is for the boneless form.',
        },
        evidence: [
          evidenceLink('Weee! · Patitas deshuesadas · 12/11/2026', 'Weee! · Boneless feet · Nov 12, 2026', 'https://www.weee.com/en/product/Boneless-Duck-Feet--Frozen-1/1075/'),
          evidenceLink('Weee! · Cabezas · 12/11/2026', 'Weee! · Heads · Nov 12, 2026', weeeHeads),
        ],
      }),
      us: {
        amount: 16.99,
        period: '2026-11-12',
        source: 'Weee!',
        url: 'https://www.weee.com/en/product/Boneless-Duck-Feet--Frozen-1/1075/',
        kind: 'observed',
        detail: {
          es: 'Patitas deshuesadas congeladas, SKU 1075. Bolsa de 1 lb. El comercio informa que el precio depende del área de entrega.',
          en: 'Frozen boneless duck feet, SKU 1075, in a 1 lb bag. The retailer says the price varies by delivery area.',
        },
      },
    },
  },
  {
    id: 'grasa',
    es: 'Grasa de pato fundida',
    en: 'Rendered duck fat',
    aliases: ['grasa de pato', 'manteca de pato', 'grasa clarificada de pato', 'graisse de canard', 'duck cooking fat'],
    method: { es: 'Grasa de cocción', en: 'Cooking fat' },
    description: {
      es: 'Te lo cuento porque ya voy por la segunda copa. Con grasa de pato fundida y colada dorás papas, salteás o hacés confit. La primera vez probala con papas y fijate quién pregunta qué les pusiste.',
      en: 'Rendered and strained duck fat earns its shelf space. It works for sautéing and confit. If you\'re new to it, start with roast potatoes.',
    },
    reference: {
      region: { es: 'Grasa · Producto fundido', en: 'Fat · Rendered product' },
      buying: {
        es: 'Pedí grasa de pato fundida, lista para cocinar. Compará el peso neto, que el tamaño del frasco engaña, y fijate si ya trae sal o condimentos.',
        en: 'Ask for rendered duck fat ready for cooking. Look at the net weight on the label and check whether it\'s salted or seasoned.',
      },
      cooking: {
        es: 'Para las papas, apenas un poco de grasa derretida y todas en una sola capa. Cuando se amontonan, el vapor te arruina el dorado. Guardá la grasa como indica el envase.',
        en: 'Give the potatoes a light coat of melted duck fat and spread them in a single layer. Crowding the pan softens those edges. Store the rest of the fat as the package directs.',
      },
      sources: [
        { name: 'Bella Bella Gourmet · Rendered Duck Fat', url: 'https://bellabellagourmet.com/products/rendered-duck-fat' },
        { name: 'D’Artagnan · Rendered Duck Fat', url: 'https://www.dartagnan.com/duck-fat/product/PENDF002-1.html' },
      ],
    },
    prices: {
      ar: estimate({
        amount: 70000, source: 'PIAF / Bella Bella Gourmet', url: piafWhole,
        detail: {
          es: 'Estimación para un pote chico. El 12/11/2026 PIAF ofrecía pato entero a ARS 29.000/kg. Bella Bella ofrecía grasa fundida a US$8 por 7 oz y pato Orvia entero a US$37,50 por 4,75–5 lb aproximadas. Con 4,875 lb como punto medio, la relación da cerca de ARS 69.000/kg. Una segunda estimación, usando el magret de PIAF a ARS 79.900/kg y los precios regulares de D’Artagnan (US$19,99 por 21 oz de grasa y US$25,99 por unas 13 oz de magret), da cerca de ARS 38.000/kg. La Granja Converso lista grasa de pato por kilo sin publicar el precio.',
          en: 'Estimate for a small tub. On Nov 12, 2026 PIAF listed whole duck at ARS 29,000/kg. Bella Bella listed rendered fat at US$8 for 7 oz and whole Orvia duck at US$37.50 for about 4.75–5 lb. Using 4.875 lb as the midpoint gives about ARS 69,000/kg. A second estimate uses PIAF’s ARS 79,900/kg magret and D’Artagnan’s regular prices (US$19.99 for 21 oz of fat and US$25.99 for about 13 oz of magret), yielding about ARS 38,000/kg. La Granja Converso lists duck fat by the kilogram without a posted price.',
        },
        evidence: [
          evidenceLink('Bella Bella · Grasa fundida · 12/11/2026', 'Bella Bella · Rendered fat · Nov 12, 2026', 'https://bellabellagourmet.com/products/rendered-duck-fat'),
          evidenceLink('Bella Bella · Pato Orvia entero · 12/11/2026', 'Bella Bella · Whole Orvia duck · Nov 12, 2026', 'https://bellabellagourmet.com/products/air-chilled-french-select-barbarie-cross-whole-duck-fresh?variant=39886455406752'),
          evidenceLink('PIAF · Magret · 12/11/2026', 'PIAF · Magret · Nov 12, 2026', 'https://www.proveeduriapiaf.com.ar/producto/magret-pato/'),
          evidenceLink('D’Artagnan · Grasa fundida · 12/11/2026', 'D’Artagnan · Rendered fat · Nov 12, 2026', 'https://www.dartagnan.com/duck-fat/product/PENDF002-1.html'),
          evidenceLink('D’Artagnan · Magret · 12/11/2026', 'D’Artagnan · Magret · Nov 12, 2026', 'https://www.dartagnan.com/moulard-magret-duck-breast/product/FDUMA006-1.html?bcgid=thanksgiving'),
          evidenceLink('La Granja Converso · Grasa de pato · Consultado el 12/11/2026', 'La Granja Converso · Duck fat · Checked Nov 12, 2026', 'https://www.delicateses.ar/'),
        ],
      }),
      us: {
        amount: 8 * 16 / 7,
        period: '2026-11-12',
        source: 'Bella Bella Gourmet',
        url: 'https://bellabellagourmet.com/products/rendered-duck-fat',
        kind: 'observed',
        detail: {
          es: 'Grasa fundida congelada. Pote de 7 oz a US$8, convertido a precio por libra.',
          en: 'Frozen rendered duck fat. US$8 for a 7 oz tub, converted to a per-pound price.',
        },
      },
    },
  },
  {
    id: 'cabeza',
    es: 'Cabeza de pato',
    en: 'Duck head',
    aliases: ['cabezas de pato', 'cabeza cruda', 'duck heads', 'frozen duck head', '鸭头'],
    method: { es: 'Braseado o caldo', en: 'Braise or stock' },
    description: {
      es: 'La cabeza entera tiene poquita carne. Hay quien la mira y sigue de largo. Probá el gusto que larga en un caldo o en un braseado con especias y después decime.',
      en: 'A whole duck head carries a little meat. It earns its place in a stock or a spiced braise by what it leaves behind in the pot.',
    },
    reference: {
      region: { es: 'Cabeza', en: 'Head' },
      buying: {
        es: 'Pedí cabezas limpias, aptas para consumo humano. Chusmeá si vienen congeladas y cuántas hay en la bolsa. Después preguntá si el precio es por kilo o por paquete.',
        en: 'Ask for cleaned duck heads sold for human consumption. Check if they\'re frozen, how many are in the bag, and whether the tag is by the pack or by weight.',
      },
      cooking: {
        es: 'Para el caldo, poné las cabezas con jengibre y cebolla a hervor manso. Andá sacando la espuma de arriba y pasá todo por el colador antes de usar el líquido.',
        en: 'Simmer the heads gently with ginger and onion. Skim the surface as you go, then strain the broth before you use it.',
      },
      sources: [
        { name: 'Casa China · Catálogo archivado', url: 'https://web.archive.org/web/20260420091754id_/https://www.casachinaoficial.com/categoria-producto/carniceria/aves/' },
        { name: 'Weee! · Frozen Duck Head', url: 'https://www.weee.com/en/product/Duck-Head-7-9pcs-Frozen-1/100798/' },
      ],
    },
    prices: {
      ar: {
        amount: 5600,
        period: '2026-04-20',
        source: 'Casa China',
        url: 'https://web.archive.org/web/20260420091754id_/https://www.casachinaoficial.com/categoria-producto/carniceria/aves/',
        kind: 'reference',
        detail: {
          es: 'Cabeza de pato por kilo, SKU 2104, en el catálogo de Buenos Aires archivado el 20/04/2026. La disponibilidad actual queda sin verificar.',
          en: 'Duck heads by the kilo, SKU 2104, from the Buenos Aires catalog captured on Apr 20, 2026. Current availability is unverified.',
        },
      },
      us: {
        amount: 8.29 / 2,
        period: '2026-11-12',
        source: 'Weee!',
        url: 'https://www.weee.com/en/product/Duck-Head-7-9pcs-Frozen-1/100798/',
        kind: 'observed',
        detail: {
          es: 'Cabezas congeladas, SKU 100798. Bolsa de 2 lb y 7–9 piezas a US$8,29. El precio depende del área de entrega.',
          en: 'Frozen duck heads, SKU 100798. A 2 lb bag with 7–9 pieces costs US$8.29. Price varies by delivery area.',
        },
      },
    },
  },
];
})();
