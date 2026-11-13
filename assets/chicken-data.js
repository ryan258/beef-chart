(() => {
  const dailyFx = {
    rate: 1544, date: '2026-11-11', source: 'BCRA · USD',
    url: 'https://api.bcra.gob.ar/estadisticascambiarias/v1.0/Cotizaciones/USD?fechadesde=2026-11-05&fechahasta=2026-11-11&limit=30&offset=0'
  };
  const octoberFx = {
    rate: 1524.642857142857, date: '2026-10', source: 'BCRA · USD',
    url: 'https://api.bcra.gob.ar/estadisticascambiarias/v1.0/Cotizaciones/USD?fechadesde=2026-09-01&fechahasta=2026-10-31&limit=1000&offset=0'
  };
  const bls = (amount, series, es, en) => ({
    amount, period: '2026-10', source: 'BLS',
    url: `https://fred.stlouisfed.org/series/${series}`,
    kind: 'observed',
    detail: {es: `${es} Promedio minorista de ciudades de EE. UU.`, en: `${en} U.S. city average retail price.`}
  });
  const usda = (amount, page, es, en) => ({
    amount, period: '2026-11-06', source: 'USDA AMS',
    url: `https://www.ams.usda.gov/mnreports/ams_2756.pdf#page=${page}`,
    kind: 'observed', window: {start: '2026-10-31', end: '2026-11-12'},
    detail: {
      es: `${es} Promedio nacional de ofertas minoristas ponderado por cantidad de locales.`,
      en: `${en} National retail ad average weighted by number of stores.`
    }
  });
  const pollo27 = (packPrice, es, en) => ({
    amount: packPrice / 3, period: '2026-11-11', source: 'Pollo 27',
    url: 'https://pollo27.com.ar/', kind: 'observed', fx: dailyFx,
    detail: {
      es: `${es} Precio en efectivo por una bolsa de 3 kg en Rosario, dividido por el peso.`,
      en: `${en} Cash price for a 3 kg bag in Rosario, divided by weight.`
    }
  });
  const dia = (amount, product, es, en) => ({
    amount, period: '2026-11-12', source: 'Supermercados DIA',
    url: `https://diaonline.supermercadosdia.com.ar/${product}/p`,
    kind: 'observed', fx: dailyFx,
    detail: {es: `${es} Precio publicado por kilo.`, en: `${en} Listed price per kilogram.`}
  });

  const pair = (es, en) => ({es, en});
  const cutSources = [
    {name: 'Alimentos Argentinos · Manual de carnes y huevo', url: 'https://alimentosargentinos.magyp.gob.ar/HomeAlimentos/Publicaciones/documentos/calidad/bpm/BPM_Carnes_y_Huevo.pdf'},
    {name: 'UNECE · Chicken Meat: Carcases and Parts', url: 'https://unece.org/DAM/trade/agr/standard/meat/e/Chicken_355Rev.1_2013.pdf'},
  ];
  const reference = (region, buying, cooking) => ({region, buying, cooking, sources: cutSources});
  const retail = (amount, source, url, detail, market = 'ar') => ({
    amount, source, url, period: '2026-11-12', kind: 'observed', detail, ...(market === 'ar' && {fx: dailyFx}),
  });
  const camelias = (amount, slug, detail) => retail(amount, 'Las Camelias Posadas', `https://www.posadas.lascamelias.com.ar/productos/${slug}/`, detail);
  const notes = {
    entero: reference(pair('Ave entera', 'Whole bird'),
      pair('Al pollero pedile un entero eviscerado y decile si querés el cogote y la bolsita de menudos. Si va a la parrilla, que te lo abra a la mariposa. Te ahorrás el laburo y el pollo queda bien chatito.', 'Ask for a whole chicken with the insides cleaned out. Tell me if you want the neck and giblets. If you\'re grilling it, have me take out the backbone and open the bird flat.'),
      pair('Arrancá con calor indirecto y arrimalo a las brasas recién al final, para dorar la piel. La yapa viene mañana. Con la carcasa ya asada te sale un caldo oscuro.', 'Start the bird on the cooler side of the grill, then move it over the heat to crisp the skin. After dinner, hang on to the roasted bones for a darker stock.')),
    pechuga: reference(pair('Pecho', 'Breast'),
      pair('Decile «suprema cruda, sin hueso y sin piel». Si te ofrecen una preparada, preguntá si ya viene empanada. Cada pollería usa «suprema» a su manera.', 'Tell the butcher you want raw, boneless, skinless breasts. If you\'re making cutlets, say how thick you want them. That\'s an easy job to get done at the counter.'),
      pair('Emparejá el grosor antes de pasarla por el pan rallado. La puntita fina se seca mientras esperás que se haga el centro del pedazo gordo. Ahí está todo el asunto.', 'Slice or gently pound the meat to an even thickness before you bread it. You\'ll spend less time waiting on the thick end while the rest dries out.')),
    pata: reference(pair('Cuarto trasero', 'Hindquarter'),
      pair('Pedí pata y muslo juntos, con hueso y piel. Fijate cuánto espinazo les dejaron pegado. Ese hueso también pasa por la balanza, che.', 'Ask for a bone-in, skin-on leg quarter. Turn the piece over before you compare prices. The amount of back left on can change what you take home for the money.'),
      pair('Si querés porciones chicas, doblá la pata hasta encontrar la unión y cortá por la articulación. Cuando le embocás, el cuchillo pasa sin pelearte con el hueso.', 'For smaller servings, bend the leg and feel where the two pieces hinge. Put the knife through that joint and the thigh and drumstick come apart cleanly.')),
    alas: reference(pair('Ala', 'Wing'),
      pair('Pedí alitas enteras si querés llevarte las puntas. Si van directo a la picada, pedí los dos tramos carnosos, separados y sin punta.', 'Say whole wings if you want the tips. For a tray of ready-to-cook pieces, ask for party wings. That\'s the flats and drumettes, already split and trimmed.'),
      pair('Dales lugar en la fuente. Apiladas largan vapor y se te va el crocante. La salsa, al final, cuando ya las tenés doraditas.', 'Leave some daylight between the wings on the pan. They steam when you crowd them. Toss them with sauce once they\'re crisp.')),
    muslo: reference(pair('Parte superior de la pata', 'Upper leg'),
      pair('La frase en la pollería es «muslo solo, separado de la pata». Para el horno, que te dejen el hueso y la piel.', 'Ask for thighs on their own. I leave the skin and bone on for roasting. For strips or skewers, ask for them boneless.'),
      pair('Dorá primero la piel y después bajá el fuego. Si va al guiso, tirá un chorrito de caldo en la sartén y raspá lo dorado. Ese fondito va derecho a la olla.', 'Brown the skin, then turn down the heat to finish. For a stew, splash a little stock into that pan and scrape the browned bits into the pot.')),
    'pata-sola': reference(pair('Parte inferior de la pata', 'Lower leg'),
      pair('Pedí pata sola o jamoncito crudo, con hueso. Si también querés garras para el caldo, pedilas aparte y te evitás el malentendido.', 'Ask for raw bone-in drumsticks. If you\'ve also got a pot of stock in mind, order chicken feet separately.'),
      pair('Andá girándolas mientras se doran. Para saber si están hechas, clavá el termómetro en la parte más gruesa sin tocar el hueso. Con mirar el color de la piel te podés comer un garrón.', 'Keep turning the drumsticks as they brown. Put the thermometer in the thickest part and keep the tip clear of the bone.')),
  };

  globalThis.BeefChartChicken = [
    {
      id: 'entero', es: 'Pollo entero', en: 'Whole chicken',
      aliases: ['pollo completo', 'pollo fresco', 'whole fryer', 'roasting chicken'],
      method: {es: 'Horno o parrilla', en: 'Roast or grill'},
      description: {
        es: 'Con un entero tenés pechuga, alas y dos cuartos traseros. Mandalo al horno con papas o abrilo para la parrilla. Y guardate la carcasa, que ahí tenés el caldo de mañana.',
        en: 'Take home the whole bird and you\'ve got breasts, wings, and leg quarters in one buy. Roast it over potatoes or lay it flat on the grill. The bones owe you a pot of stock.'
      },
      prices: {
        ar: {
          amount: 4966, period: '2026-10', source: 'IPCVA',
          url: 'https://web-strapi.sfo3.cdn.digitaloceanspaces.com/ipcva/Informe%20Mensual%20de%20Precios%20OCT26_compressed.pdf#page=10',
          kind: 'observed', fx: octoberFx,
          detail: {
            es: 'Pollo fresco, promedio minorista del AMBA de la tabla 3. La conversión usa el promedio de 21 cotizaciones del BCRA en octubre.',
            en: 'Fresh chicken, Greater Buenos Aires retail average in table 3. Conversion uses the mean of 21 BCRA quotes in October.'
          }
        },
        us: bls(2.026, 'APU0000706111', 'Pollo fresco entero.', 'Whole fresh chicken.')
      }
    },
    {
      id: 'pechuga', es: 'Pechuga / suprema', en: 'Chicken breast',
      aliases: ['suprema', 'filet de pechuga', 'pechuga deshuesada', 'breast fillet', 'boneless breast'],
      method: {es: 'Plancha o milanesa', en: 'Pan-sear or bread'},
      description: {
        es: 'La carne magra del pecho se seca enseguida si un extremo es el doble de grueso que el otro. Para la plancha, cortá filetes parejos. Para milanesa, unos golpecitos suaves y listo.',
        en: 'Breast is lean white meat, and the skinny end cooks first. Cut even fillets for the skillet or give the thick spots a few light taps for breaded cutlets.'
      },
      prices: {
        ar: {
          amount: 9500, period: '2026-11-12', source: 'Frigorífico 25 de Mayo',
          url: 'https://frigorifico25demayo.com.ar/lista-minorista-casa-central/',
          kind: 'observed', fx: dailyFx,
          detail: {
            es: 'Supremas de pollo de la lista minorista de la sucursal de Avellaneda.',
            en: 'Chicken breast fillets from the Avellaneda branch retail list.'
          }
        },
        us: bls(4.099, 'APU0000FF1101', 'Pechuga deshuesada y sin piel.', 'Boneless, skinless chicken breast.')
      }
    },
    {
      id: 'pata', es: 'Pata y muslo', en: 'Chicken leg quarter',
      aliases: ['pata muslo', 'patamuslo', 'cuarto trasero', 'leg quarter', 'whole leg'],
      method: {es: 'Horno o parrilla', en: 'Roast or grill'},
      description: {
        es: 'Pata y muslo en una pieza, a veces con un pedazo de espinazo. Si lo asás entero, dejá la piel mirando para arriba. Dale tiempo a que se dore y después hablamos.',
        en: 'The thigh and drumstick come joined here, sometimes with a bit of backbone. Roast the quarter whole, skin up, and give that broad patch of skin room to brown.'
      },
      prices: {
        ar: pollo27(12000, 'Pata y muslo juntos.', 'Thigh and drumstick together.'),
        us: usda(1.16, 3, 'Cuarto trasero fresco convencional.', 'Fresh conventional leg quarters.')
      }
    },
    {
      id: 'alas', es: 'Alitas', en: 'Chicken wings',
      aliases: ['alas', 'alitas de pollo', 'whole wings', 'chicken wing'],
      method: {es: 'Horno o freidora de aire', en: 'Roast or air-fry'},
      description: {
        es: 'La alita viene con un tramo carnoso, uno plano y la punta. El detalle para el crocante va antes del horno. Secá bien la piel con papel y recién ahí acomodalas en la fuente.',
        en: 'Pick up a whole wing and you\'ll see the drumette, the flat, and the tip. Pat the skin dry before it goes in the oven. That\'s where the crisp starts.'
      },
      prices: {
        ar: pollo27(11000, 'Alitas de pollo.', 'Chicken wings.'),
        us: {
          amount: 2.97, period: '2026-11-12', source: 'H-E-B',
          url: 'https://www.heb.com/product-detail/hill-country-fare-chicken-wings/313264',
          kind: 'observed',
          detail: {
            es: 'Alitas crudas Hill Country Fare. Precio publicado por libra en Victoria, Texas.',
            en: 'Raw Hill Country Fare wings. Listed price per pound in Victoria, Texas.'
          }
        }
      }
    },
    {
      id: 'muslo', es: 'Muslo', en: 'Chicken thigh',
      aliases: ['muslo solo', 'muslo de pollo', 'contramuslo', 'thigh', 'bone-in thigh'],
      method: {es: 'Horno o guiso', en: 'Roast or braise'},
      description: {
        es: 'Es la parte de arriba de la pata, la más carnosa. Para el guiso, dorala primero. Ese tostado que queda en la sartén vale tanto como el muslo.',
        en: 'The thigh is the meaty upper part of the leg. If it\'s headed for a stew, brown it first. There\'s good flavor in the bits that stick to the pan.'
      },
      prices: {
        ar: {
          amount: 10200, period: '2026-11-12', source: 'CarneYA!',
          url: 'https://carneya.com.ar/producto/muslo-de-pollo/',
          kind: 'observed', fx: dailyFx,
          detail: {
            es: 'Muslo de pollo vendido por separado, con precio publicado por kilo y entrega en CABA y zonas del AMBA.',
            en: 'Chicken thighs sold separately, with a listed price per kilogram and delivery in Buenos Aires and parts of its metro area.'
          }
        },
        us: usda(1.71, 4, 'Muslo fresco convencional.', 'Fresh conventional chicken thighs.')
      }
    },
    {
      id: 'pata-sola', es: 'Pata sola', en: 'Chicken drumstick',
      aliases: ['pata de pollo', 'jamoncito', 'drumstick', 'drumsticks', 'lower leg'],
      method: {es: 'Horno o parrilla', en: 'Roast or grill'},
      description: {
        es: 'El jamoncito es la parte de abajo, entre el muslo y la garra. Al horno, ponelo sobre rejilla. A la parrilla, giralo seguido y te queda dorado de todos lados.',
        en: 'The drumstick is the meaty lower part of the leg. Set it on a rack in the oven or give it a turn now and then on the grill so all sides get a shot at the heat.'
      },
      prices: {
        ar: dia(11500, 'pata-pollo-cristal-x-kg-245479', 'Pata de pollo Cristal vendida por separado.', 'Cristal chicken drumsticks sold separately.'),
        us: usda(1.22, 3, 'Pata de pollo fresca convencional.', 'Fresh conventional chicken drumsticks.')
      }
    },
    {
      id: 'pechuga-hueso', es: 'Pechuga con hueso', en: 'Bone-in split breast',
      aliases: ['pechuga con piel', 'pechuga entera con hueso', 'split chicken breast'],
      method: pair('Horno o parrilla', 'Roast or grill'),
      description: pair('Acá el pecho viene prendido al hueso. Lo vas a ver entero o en dos mitades. La media pechuga con piel es una linda pieza para el horno.', 'This is breast meat still on the bone. You\'ll see it whole or split into two halves. A skin-on half is a handy size for roasting.'),
      reference: reference(pair('Pecho', 'Breast'),
        pair('Pedí pechuga con hueso y piel. Decile si querés media y mirá cuánto espinazo trae pegado antes de que te la pesen.', 'Ask for skin-on, bone-in breast and say if you want it split. Take a look underneath to see how much rib or back comes with it.'),
        pair('Asala con la piel para arriba. Si la querés para sánguches, sacale el hueso después de cocinarla y cortá la carne en fetas.', 'Roast it skin side up. For sandwich slices, take the breast off the bone after cooking and slice the meat on the board.')),
      prices: {
        ar: retail(10600, 'Piquimau', 'https://piquimau.com.ar/tienda/', pair('Pechuga con hueso y piel, ofrecida por kilo.', 'Skin-on bone-in breast listed per kilogram.')),
        us: usda(1.84, 4, 'Media pechuga fresca convencional con hueso, presentación regular.', 'Fresh conventional bone-in split breast, regular pack.'),
      },
    },
    {
      id: 'solomillo', es: 'Pechuguita / solomillo', en: 'Chicken tenderloin',
      aliases: ['pechuguitas', 'filet interno', 'lomo de pollo', 'breast tender', 'raw chicken tenders'],
      method: pair('Sartén u horno', 'Pan-sear or roast'),
      description: pair('Pegadito a la cara interna de la pechuga hay un músculo angosto que se despega del filet grande. Esa es la pechuguita. Mirá qué bien guardada la tenían.', 'There\'s a narrow strip of muscle tucked underneath the breast. That\'s the tenderloin, a separate little cut with a tapered end.'),
      reference: reference(pair('Cara interna del pecho', 'Inner breast'),
        pair('Pedí solomillos crudos, enteros y sin rebozar. Si te ofrecen una tira de suprema, fijate en la forma. El solomillo se afina en la punta.', 'Ask for whole, raw tenderloins without breading. A package of chicken strips might be sliced from the larger breast, so ask what went into it.'),
        pair('Sacale el tendón blanco si te molesta al morder. Cociná de a tandas, así la sartén sigue caliente y las pechuguitas se doran como corresponde.', 'Pull out the white tendon if you mind the chew. Give the tenders room in the skillet and do a second batch if you need to. A crowded pan loses its heat.')),
      prices: {
        ar: camelias(10500 / 1.2, 'pechuguita-de-pollo-precio-por-1-2-kg-d2amz', pair('Pechuguitas crudas congeladas en bloque. ARS 10.500 por 1,2 kg.', 'Raw tenders frozen in a block. ARS 10,500 per 1.2 kg.')),
        us: usda(3.44, 1, 'Solomillos frescos convencionales, presentación regular.', 'Fresh conventional breast tenders, regular pack.'),
      },
    },
    {
      id: 'carcasa', es: 'Carcasa / espinazo', en: 'Chicken back / frame',
      aliases: ['carcaza', 'esqueleto de pollo', 'huesos para caldo', 'stock bones', 'chicken backs'],
      method: pair('Caldo', 'Simmer for stock'),
      description: pair('Después del despiece quedan el espinazo, las costillas y unos recortes de carne prendidos. Con eso arrancás un caldo que le da gusto hasta al último cucharón de arroz.', 'After the main cuts come off, you\'ve got a back, a rib cage, and some scraps of meat still hanging on. That\'s a good start on a pot of stock.'),
      reference: reference(pair('Espalda y caja torácica', 'Back and rib cage'),
        pair('Pedí carcasa de pollo para caldo. Si viene en bolsa, chusmeá si trae también cogotes o garras. Vale la pena saber qué va a parar a la olla.', 'Ask me for backs or chicken frames for stock. If they\'re bagged, ask if there\'s a neck or a pair of feet in there too.'),
        pair('Si querés un fondo oscuro, asá la carcasa primero. Para un caldo claro, llevala directo a hervor suave. En los dos casos, colalo antes de usar.', 'Brown the bones in the oven first for a darker stock. For a light stock, go straight to a gentle simmer. Either way, strain the pot when you\'re done.')),
      prices: {
        ar: retail(13000 / 10, 'Pollería Entre Ríos', 'https://polleriaentrerios.com.ar/productos',
          pair('Carcasa de pollo Calisa. Caja de 10 kg a ARS 13.000 en Corrientes Capital, dividida por el peso.', 'Calisa chicken frames in a 10 kg case for ARS 13,000 in Corrientes Capital, divided by the case weight.')),
        us: retail(4.50, 'Local Pastures', 'https://www.localpastures.com/collections/all-products/products/chicken-backs-frames',
          pair('Espinazos congelados de pollo de pastura. Precio por libra sobre peso real.', 'Frozen pasture-raised chicken backs. Listed per pound and charged by actual weight.'), 'us'),
      },
    },
    {
      id: 'cogote', es: 'Cogote', en: 'Chicken neck',
      aliases: ['cuello de pollo', 'cogotes', 'chicken necks'],
      method: pair('Caldo o guiso', 'Simmer for stock or stew'),
      description: pair('Unas vértebras, un poquito de carne y mucho oficio en la olla. El cogote se vende suelto o aparece de yapa en la bolsita de menudos.', 'A chicken neck is mostly little bones with a bit of meat. It might be tucked into the giblet bag. I\'d put it straight in the stockpot.'),
      reference: reference(pair('Cuello', 'Neck'),
        pair('Si venís por cogotes, pedilos por separado y preguntá si traen piel. La bandeja de menudos te puede traer un poco de todo.', 'Order necks on their own and ask if the skin is still on. If all you\'ve got is a bag of giblets, open it up and see how many necks are in the mix.'),
        pair('Dejalos en el caldo a fuego suave para que le den cuerpo. Después pasalo por un colador fino. Esas vértebras chiquitas se escapan de la cuchara.', 'Give the necks a gentle simmer for a stock with some body. Strain it before serving so the little bones stay in the pot.')),
      prices: {
        ar: retail(6000 / 0.5, 'Cardamom Bazar Orgánico', 'https://cardamom-bazarorganico.com.ar/categoria-producto/carnes/', pair('Cogote de pollo pastoril Cocorokeen. ARS 6.000 por 500 g.', 'Cocorokeen pasture-raised chicken necks. ARS 6,000 per 500 g.')),
        us: retail(5, '7 Anubis Farms', 'https://www.7anubisfarms.com/chicken', pair('Cogote de pollo pastoril de Colorado, por libra sobre peso real.', 'Colorado pasture-raised chicken necks, per pound by actual weight.'), 'us'),
      },
    },
    {
      id: 'higado', es: 'Hígado', en: 'Chicken liver',
      aliases: ['higaditos', 'higado de pollo', 'chicken livers', 'offal'],
      method: pair('Sartén', 'Pan-sear'),
      description: pair('El higadito es blando y tiene un gusto que se hace notar. Te lo venden solo o te toca en la bolsita de menudos. Con un puñadito ya tenés para darle carácter a un paté.', 'Liver is soft and has a stronger taste than the other giblets. You\'ll find it loose at the counter or tucked into a mixed pack.'),
      reference: reference(pair('Menudencias', 'Giblets'),
        pair('Pedí higaditos solos y limpios, con la vesícula biliar ya sacada. Ese detalle te ahorra el amargor de la bilis.', 'Ask for a pack of chicken livers on their own, already cleaned with the gallbladders removed.'),
        pair('Sacales los restitos de tejido y cocinalos por completo, incluso si después los vas a licuar para paté. El dorado de afuera te cuenta solo la mitad de la historia.', 'Trim away the tough connective tissue and cook the livers through. That goes for pâté too. Do the cooking before they go in the blender.')),
      prices: {
        ar: camelias(1680, 'higado-de-pollo-precio-por-1-kg', pair('Hígado de pollo vendido por kilo en Posadas.', 'Chicken liver sold by the kilogram in Posadas.')),
        us: usda(1.99, 6, 'Hígado fresco convencional.', 'Fresh conventional chicken liver.'),
      },
    },
    {
      id: 'corazon', es: 'Corazón', en: 'Chicken heart',
      aliases: ['corazones', 'corazoncitos', 'chicken hearts', 'offal'],
      method: pair('Parrilla o sartén', 'Grill or pan-sear'),
      description: pair('El corazoncito es puro músculo, firme al morder. Es de esas achuras que mucha gente ni mira en la pollería y que desaparecen primero de la parrilla.', 'A chicken heart is a little bundle of muscle with a firmer bite than liver. A handful of them makes a fine skewer.'),
      reference: reference(pair('Menudencias', 'Giblets'),
        pair('Pedí corazoncitos enteros y por separado. Mirales la parte de arriba, que es donde suelen quedar la grasa y los vasos.', 'Ask for whole chicken hearts on their own. Look at the wide end to see how much fat and connective tissue you\'ll be trimming.'),
        pair('Recortá la grasa que sobra y ensartalos en un pincho. Cocinalos del todo sobre calor parejo. El pincho te deja darlos vuelta de una, sin andar pescando cada uno con la pinza.', 'Trim the excess fat, thread the hearts onto skewers, and cook them through over even heat. Turn the skewer and the whole row turns with it.')),
      prices: {
        ar: camelias(9800, 'corazon-de-pollo-precio-por-1-kg', pair('Corazón de pollo vendido por kilo en Posadas.', 'Chicken hearts sold by the kilogram in Posadas.')),
        us: usda(1.99, 6, 'Corazones frescos convencionales.', 'Fresh conventional chicken hearts.'),
      },
    },
    {
      id: 'molleja', es: 'Panza / molleja de pollo', en: 'Chicken gizzard',
      aliases: ['mollejas', 'estómago muscular', 'gizzards', 'offal'],
      method: pair('Guiso o braseado', 'Stew or braise'),
      description: pair('La panza es el estómago muscular del pollo. Tiene otra resistencia que el hígado. Bancala un rato más al fuego y vas a entender por qué la pedimos aparte.', 'The gizzard is the chicken\'s muscular stomach. It\'s firm to start with and wants a longer cook than a liver.'),
      reference: reference(pair('Menudencias', 'Giblets'),
        pair('En la pollería decí «panza de pollo, limpia y sin membrana». Si largás un «molleja» a secas en la carnicería, te pueden dar la de vaca, que es otra pieza.', 'Ask for cleaned chicken gizzards with the tough inner lining taken out. Be specific at the counter. Beef sweetbreads are another cut entirely.'),
        pair('Dejala en caldo a fuego bajito hasta que esté tierna. Recién ahí dorala o mandala al guiso. El dorado lleva un ratito. Ablandarla es el laburo largo.', 'Simmer them until they\'re tender. Then you can brown them in a skillet or drop them into a stew. Tender comes first, brown comes second.')),
      prices: {
        ar: retail(2700, 'Las Camelias Córdoba', 'https://www.cordoba.lascamelias.com.ar/productos/panza-de-pollo-precio-por-1-kg/',
          pair('Panza de pollo congelada. Paquete de 1 kg a ARS 2.700 en la tienda de Córdoba.', 'Frozen chicken gizzards in a 1 kg pack for ARS 2,700 at the Córdoba store.')),
        us: usda(2.27, 6, 'Panzas frescas convencionales.', 'Fresh conventional chicken gizzards.'),
      },
    },
    {
      id: 'menudos', es: 'Menudos surtidos', en: 'Mixed chicken giblets',
      aliases: ['menudencias', 'bolsa de menudos', 'giblet pack'],
      method: pair('Caldo o guiso', 'Simmer for stock or stew'),
      description: pair('En esa bolsita suelen venir hígado, corazón, panza y cogote. Abrila y acomodá las piezas por separado. Cada una tiene su punto.', 'Open a bag of giblets and you may find liver, heart, gizzard, and a neck. Lay the pieces out before you put a pan on. They work better on their own schedules.'),
      reference: reference(pair('Menudencias y cuello', 'Giblets and neck'),
        pair('Preguntá qué trae la bolsa antes de comparar el precio. Si buscás hígado para paté, la mezcla por kilo te va a rendir distinto.', 'Ask what\'s in the bag before you buy it. If you need livers for pâté, a pound of mixed giblets will get you a different amount of liver.'),
        pair('Cociná el hígado aparte. Al cogote y a la panza dales más tiempo a fuego suave. Si los cocinás todos juntos, terminás esperando a la panza con el hígado ya pasado.', 'Cook the liver separately. Let the neck and gizzard have the longer simmer they need, especially if they\'re going into gravy.')),
      prices: {
        ar: retail(1800, 'Frigorífico 25 de Mayo', 'https://frigorifico25demayo.com.ar/lista-minorista-casa-central/', pair('Renglón de menudos por kilo, sucursal Avellaneda. La lista no detalla la composición de la bolsa.', 'Giblets by the kilogram on the Avellaneda retail list. The seller does not specify the mix.')),
        us: null,
      },
    },
    {
      id: 'pies', es: 'Garras de pollo', en: 'Chicken feet',
      aliases: ['patas para caldo', 'pies de pollo', 'chicken paws', 'chicken feet'],
      method: pair('Caldo o braseado', 'Simmer for stock or braise'),
      description: pair('Abajo del jamoncito están las garras, con piel y mucho tejido conectivo. Acercate, que más de un gringo se saltea esta parte. De acá sale el cuerpo del caldo.', 'Just below the drumstick you\'ve got a foot with plenty of skin and connective tissue. If you want a stock that sets up in the fridge, that\'s the part I\'d bring home.'),
      reference: reference(pair('Pie', 'Foot'),
        pair('Pedí «garras de pollo limpias, para caldo». Si decís patitas nomás, capaz que volvés a casa con las rebozadas.', 'Ask for cleaned chicken feet or paws for stock. At an Argentine counter, say garras de pollo. Patitas can get you a bag of breaded bites.'),
        pair('Cocinalas a hervor suave y colá el fondo antes de usarlo. En la heladera vas a ver el truco. La gelatina de las garras le da al caldo esa consistencia que tiembla en la cuchara.', 'Keep the pot at a gentle simmer, then strain it. The stock may still look thin while it\'s hot. Give it a chill and you\'ll see what those feet did.')),
      prices: {
        ar: camelias(2520 / 1.5, 'garras-de-pollo-91d29', pair('Garras de pollo. ARS 2.520 por 1,5 kg.', 'Chicken feet. ARS 2,520 per 1.5 kg.')),
        us: retail(6, '7 Anubis Farms', 'https://www.7anubisfarms.com/chicken', pair('Garras de pollo pastoril de Colorado, por libra sobre peso real.', 'Colorado pasture-raised chicken feet, per pound by actual weight.'), 'us'),
      },
    },
    {
      id: 'picada-pechuga', es: 'Picada de pechuga', en: 'Ground chicken breast',
      aliases: ['carne molida de pechuga', 'pollo picado', 'minced chicken breast', 'ground breast'],
      method: pair('Sartén o guiso', 'Pan-cook or stew'),
      description: pair('Es pechuga cruda pasada por la picadora. Puede venir fina o gruesa. Para un relleno, fijate de entrada qué textura querés.', 'This is raw breast meat put through the grinder. Fine and coarse grinds give you a different bite, so think about the filling before you order.'),
      reference: reference(pair('Preparado crudo de pechuga', 'Raw breast preparation'),
        pair('Decile «picada de pechuga» y confirmá qué le pusieron. La picada de pollo a secas puede traer carne oscura y piel.', 'Ask for ground breast and confirm what went through the grinder. Ground chicken can also include dark meat or skin.'),
        pair('Va bien en rellenos y albóndigas. Si querés que queden tiernas, mezclá la pechuga con un poco de miga humedecida. Cociná la carne por completo, hasta el centro.', 'For meatballs or a filling, a little moistened bread helps keep lean breast meat tender. Cook the mixture through to the center.')),
      prices: {
        ar: camelias(5180, 'carne-picada-de-pollo-precio-por-1-kg', pair('Carne picada de pechuga vendida por kilo en Posadas.', 'Ground chicken breast sold by the kilogram in Posadas.')),
        us: usda(6.99, 5, 'Pechuga picada fresca (98–100 %) de pollo criado sin antibióticos, envases de 1 a 2 lb.', 'Fresh ground chicken breast (98–100%) raised without antibiotics, 1–2 lb packs.'),
      },
    },
  ].map(cut => cut.reference ? cut : {...cut, reference: notes[cut.id]});
})();
