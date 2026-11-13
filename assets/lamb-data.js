(() => {
  const checked = '2026-11-12';
  const exchange = {
    rate: 1544, date: '2026-11-11', source: 'BCRA · USD',
    url: 'https://api.bcra.gob.ar/estadisticascambiarias/v1.0/Cotizaciones/USD?fechadesde=2026-11-11&fechahasta=2026-11-12&limit=30&offset=0'
  };
  const losPrados = (amount, product, es, en) => ({
    amount, period: checked, source: 'Los Prados', kind: 'observed', fx: exchange,
    url: `https://lospradosonline.com.ar/product/${product}/`,
    detail: {es: `${es} Precio publicado por kilo en Escobar, Buenos Aires.`, en: `${en} Price listed per kilogram in Escobar, Buenos Aires.`}
  });
  const usda = (amount, es, en) => ({
    amount, period: '2026-11-06', source: 'USDA AMS', kind: 'observed',
    url: 'https://www.ams.usda.gov/mnreports/ams_3229.pdf#page=1',
    window: {start: '2026-10-31', end: '2026-11-12'},
    detail: {es: `${es} Promedio de ofertas ponderado por cantidad de locales.`, en: `${en} Advertised price average weighted by store count.`}
  });
  const bilingual = (es, en) => ({es, en});
  const argentinaCuts = {
    name: 'Argentina · Nomenclador de cortes ovinos',
    url: 'https://www.argentina.gob.ar/sites/default/files/cordero-argentino-nomenclador_de_cortes_de_carne_y_menudencias_ovinas_2023.pdf'
  };
  const usdaCuts = {
    name: 'USDA AMS · IMPS 200',
    url: 'https://www.ams.usda.gov/sites/default/files/media/IMPS_200_Fresh_Lamb_and_Mutton%5B1%5D.pdf'
  };
  const cutReference = (region, buying, cooking, sources = [argentinaCuts, usdaCuts]) => ({region, buying, cooking, sources});
  const retail = (amount, source, url, detail) => ({amount, period: checked, source, url, kind: 'observed', detail});
  const estimate = (amount, source, url, detail, evidence) => ({
    amount, period: checked, source, url, kind: 'estimate', fx: exchange, detail, evidence,
  });
  const datedEvidence = (es, en, url) => ({label: bilingual(`${es} · 12/11/2026`, `${en} · Nov 12, 2026`), url});
  const koshcoLamb = 'https://shopkoshco.com/product-category/butcher/lamb/';
  const losPradosShoulder = 'https://lospradosonline.com.ar/product/paleta-de-cordero-c-hueso/';

  globalThis.BeefChartLamb = [
    {
      id: 'entero', es: 'Cordero entero', en: 'Whole lamb',
      aliases: ['carcasa de cordero', 'canal', 'cordero a la cruz', 'whole lamb carcass', 'dressed lamb'],
      method: {es: 'A la cruz u horno', en: 'Open-fire roast or oven'},
      description: {
        es: 'Paletas, costillar, lomo y piernas, todo en la misma pieza. A la cruz, dale tiempo y calor parejo. Si el horno te queda chico, pedí que te lo trocen.',
        en: 'A whole lamb gets you shoulders, ribs, loin, and legs in one piece. Give it steady heat and time on a spit or a frame. If it won’t fit the oven, say so at the counter and we’ll break it down.'
      },
      reference: cutReference(
        bilingual('Carcasa completa', 'Whole carcass'),
        bilingual('Preguntá cuánto pesa la carcasa lista para cocinar. Decí si la querés entera o trozada, fijate qué partes trae y averiguá si viene fresca o congelada.',
          'Ask what it weighs dressed and ready to cook. Tell me if you want the whole lamb or portions, then check which parts are included and whether it’s fresh or frozen.'),
        bilingual('Con brasas parejas, regulá el calor acercando o alejando la cruz. Poné las piernas y las paletas del lado más caliente. La picardía está en acomodar la pieza antes de andar moviendo brasas a lo pavote.',
          'Get a steady bed of embers going and put the legs and shoulders toward the hotter part. You can move the frame in or out to adjust the heat as it cooks.')
      ),
      prices: {
        ar: losPrados(22054, 'cordero-entero', 'Cordero chico entero de aproximadamente 12 kg.', 'Small whole lamb weighing approximately 12 kg.'),
        us: {
          amount: 9.49, period: checked, source: 'Halalway', kind: 'observed',
          url: 'https://www.halalway.us/halal-meat',
          detail: {es: 'Cordero halal entero fresco por encargo, en Fairfax, Virginia.', en: 'Fresh whole halal lamb by advance order in Fairfax, Virginia.'}
        }
      }
    },
    {
      id: 'pierna', es: 'Pierna con hueso', en: 'Bone-in leg of lamb',
      aliases: ['gigot con hueso', 'pierna trasera', 'pernil de cordero', 'bone-in lamb leg', 'hind leg'],
      method: {es: 'Horno o parrilla', en: 'Roast or grill'},
      description: {
        es: 'La pierna de atrás, o gigot si querés ponerte elegante. Entera al horno con romero y ajo. Después cortala en fetas y dejá que cada uno se sirva.',
        en: 'The back leg is the gigot. Leave it whole and roast it with rosemary and garlic. Then bring it to the board and carve it for the table.'
      },
      reference: cutReference(
        bilingual('Cuarto trasero · Pierna', 'Hindquarter · Leg'),
        bilingual('Pedí el gigot entero y con hueso. Avisá si querés que le dejen el garrón y la parte de la cadera. Así los dos saben de qué pieza están hablando.',
          'Say whole bone-in leg when you order. Tell me if you want the shank and the rump end left on so we’re both picturing the same roast.'),
        bilingual('Asala entera y dejala reposar. Acercate un cachito y mirá por dónde se juntan los músculos. Separalos por esas uniones y cortá cada uno contra su propia fibra.',
          'Here’s a carving trick for a rested roast. Slip your knife into the seams between the muscles, then turn each piece so you’re slicing across its own grain.')
      ),
      prices: {
        ar: losPrados(16301, 'pierna-de-cordero-con-hueso', 'Gigot con hueso.', 'Bone-in gigot.'),
        us: usda(8.99, 'Pierna fresca convencional con hueso, anunciada en 38 locales del noreste.', 'Fresh conventional bone-in leg, advertised at 38 Northeast stores.')
      }
    },
    {
      id: 'paleta', es: 'Paleta con hueso', en: 'Bone-in lamb shoulder',
      aliases: ['paleta entera', 'espaldilla de cordero', 'bone-in shoulder roast', 'lamb shoulder'],
      method: {es: 'Horno lento o braseado', en: 'Slow roast or braise'},
      description: {
        es: 'La paleta delantera con hueso tiene tejido conectivo de sobra. Con un poco de caldo, tapada y sin apuro, llega un punto en que la carne se separa sola.',
        en: 'The bone-in shoulder comes off the front quarter. It has connective tissue to spare, so give it a little stock and a covered pot. It’ll pull away nicely once it’s tender.'
      },
      reference: cutReference(
        bilingual('Cuarto delantero · Hombro', 'Forequarter · Shoulder'),
        bilingual('Pedí paleta entera con hueso y preguntá si trae el brazuelo. Si lo que querés son porciones, las chuletas de paleta salen del mismo sector.',
          'Ask for the whole bone-in shoulder and see if the foreshank is still attached. If you want individual portions, ask for chops cut from that shoulder.'),
        bilingual('Dorala primero y seguí con la olla tapada a fuego bajo. Al final, destapala para dorar la superficie. Ese último rato te da lo mejor de la olla y lo mejor del asado.',
          'Brown it first, then keep it covered over low heat till the meat gives. Take the lid off at the end so you can brown the surface again before serving.')
      ),
      prices: {
        ar: losPrados(15054, 'paleta-de-cordero-c-hueso', 'Paleta de cordero con hueso.', 'Bone-in lamb shoulder.'),
        us: {
          amount: 16.99, period: checked, source: 'Hasselmann Family Farm', kind: 'observed',
          url: 'https://hasselmannfarm.com/products/bone-in-lamb-shoulder-roast',
          detail: {es: 'Paleta de cordero con hueso para asar. El comercio publica el precio por libra.', en: 'Bone-in lamb shoulder roast. The farm shop lists the price per pound.'}
        }
      }
    },
    {
      id: 'costillar', es: 'Costillar / rack', en: 'Rack of lamb',
      aliases: ['rack de cordero', 'carré con hueso', 'costillar de ocho costillas', 'lamb rib rack', 'frenched rack'],
      method: {es: 'Horno o parrilla', en: 'Roast or grill'},
      description: {
        es: 'El rack sale de la parte alta del costillar. Doralo entero, terminalo al horno y recién entonces separá las costillas para servir.',
        en: 'The rack is the upper part of the ribs. Give it a good sear as one piece, finish it in the oven, then run your knife between the ribs at the table.'
      },
      reference: cutReference(
        bilingual('Costillar alto · Región dorsal', 'Upper ribs · Rack'),
        bilingual('Marcá cuántas costillas querés y averiguá si conserva la columna. Si te gusta la presentación francesa, pedí que le pelen los huesos.',
          'Tell me how many ribs you want and ask if the backbone is still there. If you want the rib tips bare, ask for it Frenched.'),
        bilingual('Primero dorá el lado de la grasa. Después va al horno y, antes de cortar entre las costillas, dejalo descansar. Podés ir sirviendo el vino.',
          'Lay the fat side down first and give it time to brown. Then finish it in the oven and let it rest on the board before you cut between the ribs.')
      ),
      prices: {
        ar: losPrados(23590, 'rack-de-cordero-x8-costillas', 'Rack de ocho costillas con parte de la columna.', 'Eight-rib rack with part of the backbone attached.'),
        us: usda(12.99, 'Rack fresco convencional, anunciado en 275 locales del medio oeste. El informe no detalla el recorte.', 'Fresh conventional rib rack, advertised at 275 Midwest stores. The report leaves the trim unspecified.')
      }
    },
    {
      id: 'lomo', es: 'Costeleta de lomo', en: 'Lamb loin chop',
      aliases: ['chuleta de lomo', 'T-bone de cordero', 'costeleta con solomillo', 'lamb T-bone', 'loin chops'],
      method: {es: 'Parrilla o plancha', en: 'Grill or pan-sear'},
      description: {
        es: 'Sale del lomo, atrás del costillar. Si es tipo T-bone, el hueso en T te deja lomo de un lado y solomillo del otro. A esa costeleta le gusta el fuego fuerte.',
        en: 'Loin chops come from behind the rack. The little T-bone tells you where to look. The loin sits on one side and the tenderloin on the other. Get the pan hot for these.'
      },
      reference: cutReference(
        bilingual('Lomo · Región lumbar', 'Loin · Lumbar region'),
        bilingual('Pedí costeletas de lomo parejas de grosor. Si te venden un T-bone, buscá carne a los dos lados de la T. De un lado va el lomo y del otro el solomillo.',
          'Pick chops that are the same thickness. If you’re buying T-bones, look for meat on both sides. You should see the loin on one side and the tenderloin on the other.'),
        bilingual('Secá las caras y doralas en la plancha caliente. Te paso una que a los gringos se les escapa. Parala un instante sobre el borde de grasa y dorá eso también.',
          'Dry the chops and sear both faces. Before you pull them, stand each chop on its fat edge for a moment. Give that edge a chance to brown, too.')
      ),
      prices: {
        ar: losPrados(23062, 't-bone-de-cordero', 'Costeleta de lomo tipo T-bone, con lomo y solomillo.', 'T-bone loin chop with loin and tenderloin.'),
        us: usda(10.99, 'Costeletas de lomo frescas de cordero criado sin antibióticos, anunciadas en 2.624 locales.', 'Fresh loin chops from lamb raised without antibiotics, advertised at 2,624 stores.')
      }
    },
    {
      id: 'garron', es: 'Garrón de cordero', en: 'Lamb hind shank',
      aliases: ['garrón trasero', 'jarrete trasero', 'osobuco de cordero', 'lamb hindshank', 'hind leg shank'],
      method: {es: 'Braseado', en: 'Braise'},
      description: {
        es: 'La parte de abajo de la pierna trasera. Dorala y dale olla tapada, con caldo o vino, hasta que afloje. Acá el reloj lo pone la carne.',
        en: 'This is the bottom of the back leg. Get some color on it, then settle it into stock or wine for a long braise. Give the meat time to loosen up.'
      },
      reference: cutReference(
        bilingual('Cuarto trasero · Extremo inferior de la pierna', 'Hindquarter · Lower leg'),
        bilingual('Pedí garrón trasero con hueso. Decí si lo querés entero o en rodajas para osobuco, que te lo preparan distinto.',
          'Ask for hind shank with the bone in. Tell me if you want the whole thing or rounds sawn across the bone for osso buco.'),
        bilingual('Doralo y brasealo con líquido hasta que ceda al tenedor. Colá el jugo y usalo de salsa. El que se lleva ese fondo en el plato entendió todo.',
          'Brown it and braise it in liquid until a fork slides in easily. Run the cooking liquid through a strainer and spoon it over the meat. That sauce is half the reason to cook a shank.')
      ),
      prices: {
        ar: {
          amount: 19765 / 0.6, period: checked, source: 'Sabores La Lucinda', kind: 'observed', fx: exchange,
          url: 'https://www.saboreslalucinda.com.ar/productos/garron-de-cordero-x-unidad-de-600-grs/',
          detail: {
            es: 'Garrón con hueso. Precio regular de ARS 19.765 por una pieza de 600 g, convertido a precio por kilo. Villa Martelli, Buenos Aires.',
            en: 'Bone-in shank. Regular price of ARS 19,765 for a 600 g piece, converted to a per-kilogram price. Villa Martelli, Buenos Aires.'
          }
        },
        us: {
          amount: 18.99, period: checked, source: 'The Blind Butcher', kind: 'observed',
          url: 'https://toast.app/r/the-blind-butcher/order',
          detail: {es: 'Garrón trasero con hueso, de cordero de pastura de Oregón. Precio por libra para retirar en Bainbridge Island, Washington.', en: 'Bone-in hind shank from Oregon pasture-raised lamb. Per-pound price for pickup on Bainbridge Island, Washington.'}
        }
      }
    },
    {
      id: 'pierna-sin-hueso', es: 'Pierna deshuesada', en: 'Boneless leg of lamb',
      aliases: ['gigot deshuesado', 'pierna sin hueso', 'pernil deshuesado', 'boneless lamb leg', 'butterflied leg'],
      method: bilingual('Horno o parrilla', 'Roast or grill'),
      description: bilingual('El gigot del cuarto trasero, sin hueso. Atalo para que conserve forma de asado o abrilo para la parrilla. La misma pierna te resuelve dos comidas bien distintas.',
        'Take the bone out of the back leg and you’ve got two good ways to go. Roll it for the oven, or open it out flat for the grill.'),
      reference: cutReference(
        bilingual('Cuarto trasero · Pierna', 'Hindquarter · Leg'),
        bilingual('Pedí pierna totalmente deshuesada. Decí «abierta en mariposa» para la parrilla o «enrollada y atada» para el horno.',
          'Ask for the leg fully boned out. Say butterflied if it’s headed to the grill, or ask me to roll and tie it if it’s headed to the oven.'),
        bilingual('Para el horno, atala a intervalos parejos. Para la parrilla en mariposa, corré las puntas finas hacia el borde. Así les das tiempo a las partes gruesas sin pasarte con las otras.',
          'For the oven, space the ties evenly so the roast holds its shape. If you’ve butterflied it for the grill, point the skinny ends toward the edge where they’ll cook a little slower.')
      ),
      prices: {
        ar: losPrados(21764, 'pierna-de-cordero-s-hueso', 'Gigot deshuesado de aproximadamente 3 kg.', 'Boneless gigot weighing about 3 kg.'),
        us: usda(8.99, 'Pierna deshuesada fresca convencional, anunciada en 275 locales del medio oeste.',
          'Fresh conventional boneless leg, advertised at 275 Midwest stores.')
      }
    },
    {
      id: 'paleta-sin-hueso', es: 'Paleta deshuesada', en: 'Boneless lamb shoulder',
      aliases: ['paleta sin hueso', 'espaldilla deshuesada', 'boneless lamb shoulder roast', 'boneless shoulder'],
      method: bilingual('Horno lento o braseado', 'Slow roast or braise'),
      description: bilingual('A la paleta delantera deshuesada le quedan grasa entre los músculos y tejido conectivo. Con tiempo se ablanda todo. Ahí tenés el secreto de una carne que se desmecha fácil.',
        'A boneless front shoulder still has seams of fat and connective tissue running through it. A slow cook softens those seams. That’s a shoulder I’d pull apart for supper.'),
      reference: cutReference(
        bilingual('Cuarto delantero · Hombro', 'Forequarter · Shoulder'),
        bilingual('Pedila entera para asar o en cubos para guiso. Si la vas a querer atada, arreglalo en el mostrador y te ahorrás el laburo en casa.',
          'Ask for a whole boneless shoulder if you’re roasting it. For stew, have it cut into even cubes. If you want the roast tied, say so while you’re at the counter.'),
        bilingual('Primero dorala. Después cocinala tapada, despacito, hasta que la puedas desmechar con dos tenedores. Si todavía se te resiste, dale un rato más.',
          'Get some brown on it first, then cover the pot and let it go slowly. Test it with two forks. If you still have to tug, give it a little more time.')
      ),
      prices: {
        ar: losPrados(18239, 'paleta-de-cordero-s-hueso', 'Paleta deshuesada de aproximadamente 2 kg.', 'Boneless shoulder weighing about 2 kg.'),
        us: retail(22.99, 'Koshco Superstore', koshcoLamb,
          bilingual('Paleta entera deshuesada, según la lista de carnicería del comercio en California.',
            'Whole boneless shoulder from the California retailer’s butcher catalog.'))
      }
    },
    {
      id: 'pechito', es: 'Pechito de cordero', en: 'Lamb breast',
      aliases: ['pecho de cordero', 'costillas bajas', 'lamb breast', 'breast of lamb'],
      method: bilingual('Horno lento o parrilla', 'Slow roast or grill'),
      description: bilingual('Abajo del pecho hay capas de carne y grasa. Es el pechito. Si lo apurás te perdés lo mejor, que es lo tierno que queda con tiempo.',
        'The breast comes off the lower chest in layers of meat and fat. Give it a slow cook and those layers get good and tender.'),
      reference: cutReference(
        bilingual('Cuarto delantero · Pecho y costillas bajas', 'Forequarter · Breast and lower ribs'),
        bilingual('Preguntá si trae costillas o si viene deshuesado. Si te ofrecen pechito con vacío, llevás también un poco del flanco.',
          'Tell me if you want lamb breast with the ribs attached or boned out. If you see breast and flap on the label, there’s a little flank in there, too.'),
        bilingual('Cocinalo tapado hasta que esté tierno. Recién ahí sacá la tapa y subí el calor para dorar la grasa. Ese orden te evita pelearte con el corte.',
          'Keep it covered until it’s tender. Then lift the lid and turn up the heat to crisp the fat. That’s the order you want with this cut.')
      ),
      prices: {
        ar: losPrados(10836, 'pechito-de-cordero', 'Pechito de cordero de aproximadamente 2,2 kg.', 'Lamb breast weighing about 2.2 kg.'),
        us: retail(8.99, 'Food Bazaar', 'https://shop.foodbazaar.com/store/food-bazaar/products/20159339-lamb-breast-per-lb',
          bilingual('Pechito de cordero por libra. La ficha no especifica el recorte ni el local.',
            'Lamb breast sold per pound. The listing does not specify the trim or store.'))
      }
    },
    {
      id: 'picada', es: 'Carne picada de cordero', en: 'Ground lamb',
      aliases: ['cordero molido', 'carne molida de cordero', 'picada de cordero', 'lamb mince', 'ground lamb'],
      method: bilingual('Sartén o parrilla', 'Pan-sear or grill'),
      description: bilingual('Es cordero deshuesado pasado por la picadora. Va para hamburguesas, rellenos o unas koftas con comino. Si lo comprás puro, el condimento lo decidís vos.',
        'This is boneless lamb through the grinder. It’ll make a good burger, hold together in kofta, or take whatever seasoning you’ve got planned for a filling.'),
      reference: cutReference(
        bilingual('Preparados · Carne picada', 'Prepared cuts · Ground meat'),
        bilingual('Pedí cordero picado puro y sin condimentar. Si lo querés más magro, preguntá cuánta grasa le ponen antes de que arranque la máquina.',
          'Ask for plain, unseasoned ground lamb. If you want a leaner grind, ask about the fat percentage before they wrap it up.'),
        bilingual('Armá los medallones con mano liviana, sin apretarlos de más. Medí en el centro y cocinalos hasta que alcancen 71,1 °C.',
          'Shape patties with just enough pressure to hold them together. Use a thermometer and cook until the center reaches 160 °F (71.1 °C).'),
        [usdaCuts, {name: 'USDA FSIS · Temperaturas de cocción', url: 'https://ask.fsis.usda.gov/article/What-is-a-safe-internal-temperature-for-cooking-meat-and-poultry'}]
      ),
      prices: {
        ar: {
          ...retail(23900, 'Proveeduría PIAF', 'https://www.proveeduriapiaf.com.ar/producto/picada-cordero/',
            bilingual('Carne picada de cordero congelada en Buenos Aires. Precio publicado por kilo.', 'Frozen ground lamb in Buenos Aires. Listed price per kilogram.')),
          fx: exchange,
        },
        us: {
          ...usda(7.99, 'Carne picada fresca de cordero criado sin antibióticos en paquetes de una a dos libras, anunciada en 2.624 locales.',
            'Fresh antibiotic-free ground lamb in one- to two-pound packs, advertised at 2,624 stores.'),
          url: 'https://www.ams.usda.gov/mnreports/ams_3229.pdf#page=2'
        }
      }
    },
    {
      id: 'cogote', es: 'Cogote de cordero', en: 'Lamb neck',
      aliases: ['cuello de cordero', 'rodajas de cogote', 'lamb neck slices', 'bone-in neck'],
      method: bilingual('Braseado o guiso', 'Braise or stew'),
      description: bilingual('Cuello, vértebras y tejido conectivo. Al cogote dale cocción húmeda y te devuelve un caldo con cuerpo. Esa te la cuento bajito porque después todos quieren llevarse el cogote.',
        'The neck comes with vertebrae and connective tissue. It’s the cut I’d put in a slow-simmering pot when I want the broth to have some body.'),
      reference: cutReference(
        bilingual('Cuarto delantero · Cuello', 'Forequarter · Neck'),
        bilingual('Pedí cogote con hueso. En rodajas gruesas para el guiso. Entero si lo querés desmechar después.',
          'For stew, have the bone-in neck sawn into thick rounds. If you’re going to shred the meat, ask me to leave the neck whole.'),
        bilingual('Dorá las rodajas primero. Después, al caldo con fuego bajo hasta que la carne se suelte de las vértebras. Ahí sí vale la pena sacar los huesos.',
          'Brown the rounds first, then simmer them gently in stock. They’re ready when you can ease the meat off the bones without a fight.')
      ),
      prices: {
        ar: estimate(13000, 'Los Prados / Koshco', losPradosShoulder, bilingual(
          'El 12/11/2026 Los Prados ofrecía paleta de cordero con hueso a ARS 15.054/kg en Escobar. Ese día, Koshco (EE. UU.) listaba cogote con hueso a US$14,99/lb y paleta entera con hueso a US$16,99/lb. Aplicar esa relación al precio local da ARS 13.282/kg, redondeado a ARS 13.000/kg.',
          'On Nov 12, 2026 Los Prados listed bone-in lamb shoulder at ARS 15,054/kg in Escobar. On the same day, Koshco (U.S.) listed bone-in neck at US$14.99/lb and whole bone-in shoulder at US$16.99/lb. Applying that ratio to the local price gives ARS 13,282/kg, rounded to ARS 13,000/kg.'
        ), [datedEvidence('Koshco · Cogote y paleta con hueso', 'Koshco · Bone-in neck and shoulder', koshcoLamb)]),
        us: retail(14.99, 'Koshco Superstore', koshcoLamb,
          bilingual('Cogote con hueso para guiso, vendido por libra en la carnicería del comercio en California.',
            'Bone-in neck for stew, priced per pound in the California retailer’s butcher catalog.'))
      }
    },
    {
      id: 'garron-delantero', es: 'Brazuelo / garrón delantero', en: 'Lamb foreshank',
      aliases: ['brazuelo de cordero', 'jarrete delantero', 'garrón delantero', 'lamb fore shank', 'front leg shank'],
      method: bilingual('Braseado', 'Braise'),
      description: bilingual('El brazuelo está abajo de la paleta, en la pata de adelante. Tiene tejido conectivo para rato. La cocción lenta es la que lo pone tierno.',
        'The foreshank sits below the shoulder on the front leg. Give the connective tissue time in a braise and it’ll soften right up.'),
      reference: cutReference(
        bilingual('Cuarto delantero · Antebrazo', 'Forequarter · Lower front leg'),
        bilingual('Pedí brazuelo de cordero con hueso. Decí que lo querés delantero, porque en algunos mostradores le dicen garrón a los dos.',
          'Ask for bone-in foreshank. If the label just says shank, tell me you want the front leg so you get the piece you came for.'),
        bilingual('Dorá las piezas y mandalas a la olla tapada con caldo y verduras. Cuando la carne se despegue del hueso con facilidad, podés llamar a la mesa.',
          'Brown the shanks, then tuck them into stock and vegetables with the lid on. When the meat gives at the bone, you know the braise has done its job.')
      ),
      prices: {
        ar: estimate(29000, 'Sabores La Lucinda / Readfield', 'https://www.saboreslalucinda.com.ar/productos/garron-de-cordero-x-unidad-de-600-grs/', bilingual(
          'El 12/11/2026 Sabores La Lucinda ofrecía garrón de cordero a ARS 19.765 por 600 g. El comercio lo llama «garrón» sin indicar la pata. El cálculo lo toma como trasero siguiendo el nomenclador argentino. Ese día, Readfield (EE. UU.) listaba el brazuelo a US$13,46/lb y el garrón trasero a US$15,53/lb. La relación da ARS 28.551/kg, redondeado a ARS 29.000/kg. Con la pierna con hueso de Los Prados (ARS 16.301/kg) y la pierna con hueso de Readfield (US$11,39/lb), la estimación alternativa da cerca de ARS 19.000/kg.',
          'On Nov 12, 2026 Sabores La Lucinda listed lamb shank at ARS 19,765 for 600 g. The seller calls it “garrón” without specifying the leg. The calculation treats it as hindshank based on the Argentine cut standard. On the same day, Readfield (U.S.) listed foreshank at US$13.46/lb and hindshank at US$15.53/lb. The ratio gives ARS 28,551/kg, rounded to ARS 29,000/kg. Using Los Prados bone-in leg (ARS 16,301/kg) and Readfield bone-in leg (US$11.39/lb) gives about ARS 19,000/kg as an alternate estimate.'
        ), [
          datedEvidence('Readfield · Brazuelo, garrón y pierna con hueso', 'Readfield · Foreshank, hindshank, and bone-in leg', 'https://readfieldmeats.com/store/lamb'),
          datedEvidence('Los Prados · Pierna con hueso', 'Los Prados · Bone-in leg', 'https://lospradosonline.com.ar/product/pierna-de-cordero-con-hueso/'),
          {label: bilingual('Argentina · Nomenclador de cortes 3104 y 3208', 'Argentina · Cut standard codes 3104 and 3208'), url: argentinaCuts.url},
        ]),
        us: retail(13.46, 'Readfield Meats and Deli', 'https://readfieldmeats.com/store/product/lamb-foreshank-tamu',
          bilingual('Brazuelo identificado como foreshank. Se usó el precio por libra publicado por el comercio.',
            'Listed as lamb foreshank. The comparison uses the seller’s explicit per-pound price.'))
      }
    },
    {
      id: 'costeleta-paleta', es: 'Chuleta de paleta', en: 'Lamb shoulder blade chop',
      aliases: ['costeleta de paleta', 'bife de paleta', 'lamb shoulder chop', 'blade chop'],
      method: bilingual('Plancha o braseado', 'Pan-sear or braise'),
      description: bilingual('Es la paleta cortada a través del hueso. En una sola chuleta tenés varios músculos y más tejido conectivo que en la costeleta de lomo. Acordate de eso cuando prendas la hornalla.',
        'See the different muscles around the bone? That’s a chop cut across the shoulder. It has more connective tissue than a loin chop and can take a little more time.'),
      reference: cutReference(
        bilingual('Cuarto delantero · Hombro', 'Forequarter · Shoulder'),
        bilingual('Pedí chuletas de paleta con hueso y de grosor parejo. Si querés la variante con escápula, decí «escápula». Mostrando el grosor con la mano ya tenés media compra hecha.',
          'Have the bone-in shoulder chops cut to the same thickness. If it’s blade chops you’re after, say shoulder blade when you order.'),
        bilingual('Dorá las dos caras. Si es gruesa o tiene mucho tejido conectivo, terminala tapada con un poco de caldo. El dorado lo hacés rápido y lo tierno lo conseguís sin apuro.',
          'Get both faces brown. If the chop is thick or has a lot of connective tissue, add a splash of stock and finish with the lid on.')
      ),
      prices: {
        ar: estimate(18000, 'Los Prados / Koshco', losPradosShoulder, bilingual(
          'El 12/11/2026 Los Prados ofrecía paleta de cordero con hueso a ARS 15.054/kg. Ese día, Koshco (EE. UU.) listaba chuletas de paleta a US$19,99/lb sin identificar el hueso específico y paleta entera con hueso a US$16,99/lb. La relación da ARS 17.712/kg, redondeado a ARS 18.000/kg. Los precios regulares de Emporio Austral (Chile) para chuletas de paleta (CLP 18.900/kg) y paleta entera (CLP 13.900/kg), ambas sin stock, dan unos ARS 20.000/kg.',
          'On Nov 12, 2026 Los Prados listed bone-in lamb shoulder at ARS 15,054/kg. On the same day, Koshco (U.S.) listed shoulder chops at US$19.99/lb without specifying the bone and whole bone-in shoulder at US$16.99/lb. The ratio gives ARS 17,712/kg, rounded to ARS 18,000/kg. Emporio Austral’s (Chile) regular prices for shoulder chops (CLP 18,900/kg) and whole shoulder (CLP 13,900/kg), both out of stock, imply about ARS 20,000/kg.'
        ), [
          datedEvidence('Koshco · Chuletas de paleta y paleta con hueso', 'Koshco · Shoulder chops and bone-in shoulder', koshcoLamb),
          datedEvidence('Emporio Austral · Chuletas de paleta', 'Emporio Austral · Shoulder chops', 'https://emporioaustral.cl/producto/chuleta-paleta-cordero-kg-2/'),
          datedEvidence('Emporio Austral · Paleta entera', 'Emporio Austral · Whole shoulder', 'https://emporioaustral.cl/producto/paleta-cordero-kg-2/'),
        ]),
        us: usda(7.99, 'Chuletas de paleta frescas de cordero de pastura criado sin antibióticos, anunciadas en 189 locales del medio oeste.',
          'Fresh shoulder blade chops from grass-fed, antibiotic-free lamb, advertised at 189 Midwest stores.')
      }
    },
    {
      id: 'rinon', es: 'Riñoncitos de cordero', en: 'Lamb kidneys',
      aliases: ['riñón de cordero', 'riñoncitos', 'achuras', 'lamb kidney', 'lamb offal'],
      method: bilingual('Plancha o parrilla', 'Pan-sear or grill'),
      description: bilingual('Chiquito y con sabor a achura en serio. El riñoncito de cordero te lo venden entero o ya limpio y abierto.',
        'Kidneys are small and full-flavored. Some shops leave them whole and others split and trim them, so take a look before they’re wrapped.'),
      reference: cutReference(
        bilingual('Menudencias · Riñón', 'Offal · Kidney'),
        bilingual('Pedí riñoncitos crudos de cordero. Antes de pagar, averiguá si ya les sacaron la grasa y la membrana.',
          'Ask for raw lamb kidneys. Check if the outer fat and the membrane have already been peeled off. If they’re still on, you’ve got a little trimming to do.'),
        bilingual('Abrilos a lo largo y sacales el centro blanco. Doralos en sartén hasta que el interior alcance 71,1 °C. El termómetro te canta la justa.',
          'Split them the long way and cut out the white core. Pan-sear them and use a thermometer to check that the center reaches 160 °F (71.1 °C).'),
        [argentinaCuts, {name: 'USDA FSIS · Cocción de vísceras', url: 'https://ask.fsis.usda.gov/article/Cual-es-la-temperatura-adecuada-para-cocer-las-visceras'}]
      ),
      prices: {
        ar: {
          ...retail(15400, 'Sabores La Lucinda', 'https://www.saboreslalucinda.com.ar/productos/rinoncito-de-cordero/',
            bilingual('Precio regular de un paquete de 1 kg en Villa Martelli, Buenos Aires.',
              'Regular price for a 1 kg package in Villa Martelli, Buenos Aires.')),
          fx: exchange
        },
        us: retail(8, 'Clatter Ridge Farm', 'https://clatterridge.eatfromfarms.com/product/grass-fed-lamb-organ-meat-kidney',
          bilingual('Riñón de cordero de pastura, precio por libra en Farmington, Connecticut.',
            'Grass-fed lamb kidney, priced per pound in Farmington, Connecticut.'))
      }
    }
  ];
})();
