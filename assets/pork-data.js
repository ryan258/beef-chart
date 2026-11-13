(() => {
  const dailyFx = {
    rate: 1544, date: '2026-11-11', source: 'BCRA · USD',
    url: 'https://api.bcra.gob.ar/estadisticascambiarias/v1.0/Cotizaciones/USD?fechadesde=2026-11-05&fechahasta=2026-11-11&limit=30&offset=0'
  };
  const octoberFx = {
    rate: 1524.642857142857, date: '2026-10', source: 'BCRA · USD',
    url: 'https://api.bcra.gob.ar/estadisticascambiarias/v1.0/Cotizaciones/USD?fechadesde=2026-09-01&fechahasta=2026-10-31&limit=1000&offset=0'
  };
  const argentineCuts = {
    name: 'Argentina · Nomenclador de cortes porcinos',
    url: 'https://www.magyp.gob.ar/new/0-0/programas/dma/nomenclador/cap_2.php'
  };
  const porkManual = {
    name: 'CIAP · Manual de producción porcina',
    url: 'https://www.ciap.org.ar/Sitio/Archivos/000000ManualdeProduccPorcina.pdf'
  };
  const usPork = {
    name: 'USDA AMS · IMPS 400, Fresh Pork',
    url: 'https://www.ams.usda.gov/sites/default/files/media/IMPS_400_Fresh_Pork%5B1%5D.pdf'
  };
  const reyesList = {
    name: 'Reyes del Cerdo · Lista minorista',
    url: 'https://reyesdelcerdo.com.ar/lista-de-precios-minoristas/'
  };
  const texasList = {
    name: 'J&J Packing Company · Fresh Pork',
    url: 'https://pork2go.com/fresh-pork-2/'
  };
  const bilingual = (es, en) => ({es, en});

  const reyes = (amount, es, en) => ({
    amount, period: '2026-11-12', source: 'Reyes del Cerdo',
    url: 'https://reyesdelcerdo.com.ar/lista-de-precios-minoristas/',
    kind: 'observed', fx: dailyFx,
    detail: {es: `${es} Lista minorista de Morón, Buenos Aires.`, en: `${en} Retail price list from Morón, Buenos Aires.`}
  });
  const usda = (amount, page, es, en) => ({
    amount, period: '2026-11-06', source: 'USDA AMS',
    url: `https://mymarketnews.ams.usda.gov/filerepo/sites/default/files/2868/2026-10-31/1363857/ams_2868_00350.pdf#page=${page}`,
    kind: 'observed', window: {start: '2026-10-31', end: '2026-11-12'},
    detail: {
      es: `${es} Promedio nacional de ofertas minoristas ponderado por cantidad de locales.`,
      en: `${en} National retail ad average weighted by number of stores.`
    }
  });
  const texas = (amount, es, en) => ({
    amount, period: '2026-11-12', source: 'J&J Packing Company', url: texasList.url,
    kind: 'observed',
    detail: bilingual(`${es} Precio minorista para retiro en Brookshire, Texas.`, `${en} Retail pickup price in Brookshire, Texas.`)
  });

  globalThis.BeefChartPork = [
    {
      id: 'bondiola', es: 'Bondiola', en: 'Pork collar',
      aliases: ['bondiola fresca', 'coppa', 'pork neck', 'pork collar roast'],
      method: {es: 'Parrilla u horno', en: 'Grill or roast'},
      description: {
        es: 'Mirá esas vetas. La bondiola sale del cuello y de arriba de la paleta. En bifes gorditos va a la parrilla. Entera y a fuego bajo, se desmecha sola.',
        en: 'See the fat running through that collar? It comes from where the neck meets the shoulder. Cut it thick for the grill or leave it whole to cook low and pull.'
      },
      reference: {
        region: bilingual('Cuello y parte alta de la paleta', 'Neck and upper shoulder'),
        buying: bilingual('Pedí bondiola fresca, deshuesada. Entera para el horno, en bifes gruesos para la parrilla. Si te tentó la coppa o la bondiola curada, eso lo despachan en la fiambrería.', 'Ask me for fresh boneless collar. Tell me if you want a roast or a couple of thick steaks. The cured collar and coppa are over at the deli counter.'),
        cooking: bilingual('Dorá los bifes y, si son gruesos, correlos al costado de las brasas. ¿La querés desmechada? Pieza entera, olla tapada y paciencia hasta que ceda al tenedor.', 'Give the steaks a good sear, then slide the thick ones to the cool side to finish. For pulled pork, leave the collar whole and cook it covered until a fork goes in easy.'),
        sources: [argentineCuts, {name: 'Fischer Farms · Boneless Pork Collar', url: 'https://ffnatural.com/store/product/pork-collar'}]
      },
      prices: {
        ar: reyes(9500, 'Bondiola de la sección de carnes frescas.', 'Collar from the fresh meat section.'),
        us: {
          amount: 7.24, period: '2026-11-11', source: 'Fischer Farms',
          url: 'https://ffnatural.com/store/product/pork-collar', kind: 'observed',
          detail: {es: 'Bondiola Duroc entera y deshuesada. Precio publicado por libra.', en: 'Whole boneless Duroc pork collar. Listed price per pound.'}
        }
      }
    },
    {
      id: 'carre', es: 'Carré', en: 'Pork loin',
      aliases: ['cinta de lomo', 'carré deshuesado', 'chuleta', 'costeleta', 'boneless loin roast', 'loin chop'],
      method: {es: 'Horno o sartén', en: 'Roast or pan-sear'},
      description: {
        es: 'El carré es el lomo magro. Con hueso lo vas a ver como carré y, deshuesado, como cinta de lomo. Entero va al horno y en bifes da para la plancha.',
        en: 'This is the lean roast from along the back. You can buy it bone-in or boneless, leave it whole for the oven, or have it cut into chops.'
      },
      reference: {
        region: bilingual('Lomo dorsal', 'Loin'),
        buying: bilingual('Si lo querés deshuesado, pedí cinta de lomo. Para un carré entero, averiguá si trae costillas y solomillo. Si vas por bifes, marcá el grosor con los dedos.', 'If you see cinta de lomo, that’s a boneless loin roast. For a whole bone-in loin, ask how much rib and tenderloin they’ve left on. If you want chops, show me the thickness with your fingers.'),
        cooking: bilingual('Secalo bien, doralo y terminalo al horno. Y aguantá un cacho antes de sacar el cuchillo. Después del reposo lo cortás en fetas finas sin hacer un enchastre.', 'Dry the outside before you brown it. Finish it in the oven, then leave it on the board to rest while you get the platter out. It’ll slice thin and clean.'),
        sources: [porkManual, usPork]
      },
      prices: {
        ar: reyes(9500, 'Cinta de lomo, el carré deshuesado.', 'Cinta de lomo, the boneless pork loin.'),
        us: usda(2.24, 2, 'Carré deshuesado fresco convencional.', 'Fresh conventional boneless pork loin roast.')
      }
    },
    {
      id: 'solomillo', es: 'Solomillo', en: 'Pork tenderloin',
      aliases: ['lomo de cerdo', 'filet de cerdo', 'tenderloin', 'pork filet', 'pork fillet'],
      method: {es: 'Sartén u horno', en: 'Pan-sear or roast'},
      description: {
        es: 'Este músculo angosto está del lado de adentro del lomo y es una manteca. Doralo entero y rematalo al horno, o hacé medallones a la sartén.',
        en: 'That little tapered muscle from inside the loin is the tenderloin. Brown it whole and finish it in the oven, or cut it into medallions for the skillet.'
      },
      reference: {
        region: bilingual('Cara interna del lomo', 'Inner loin'),
        buying: bilingual('Pedí solomillo fresco, entero y sin marinar. Fijate que sea angosto y termine en punta. Decí «solomillo» en el mostrador, que «lomo» solo se presta a confusión.', 'Say pork tenderloin when you order. You want a whole, fresh, unseasoned piece that narrows to a point at one end.'),
        cooking: bilingual('Sacale la telita plateada. Para el horno, escondé la punta finita debajo de la pieza así te queda del mismo grosor. En la sartén, el mismo truco es cortar todos los medallones parejos.', 'Trim that silvery skin off. If you’re roasting it whole, tuck the skinny end underneath so it cooks at the same pace as the rest. For the skillet, cut the medallions to the same thickness.'),
        sources: [argentineCuts, usPork]
      },
      prices: {
        ar: reyes(9500, 'Solomillo fresco al precio regular por kilo.', 'Fresh pork tenderloin at the standard per-kilo price.'),
        us: usda(2.73, 3, 'Solomillo fresco convencional sin marinar.', 'Fresh conventional unseasoned pork tenderloin.')
      }
    },
    {
      id: 'costillas', es: 'Pechito', en: 'Pork spareribs',
      aliases: ['costillas', 'costillar', 'pechito con manta', 'pechito sin manta', 'spare ribs', 'pork ribs'],
      method: {es: 'Parrilla lenta', en: 'Slow grill'},
      description: {
        es: 'El pechito sale de la parte baja de las costillas y puede venir con manta. De esa zona sacan las spareribs los gringos. A cualquiera de las dos dale tiempo al costado de las brasas.',
        en: 'Pechito comes off the lower ribs and sometimes still has the belly flap. Spareribs come from that same neighborhood. Give either one the cool side of the grill and a little time.'
      },
      reference: {
        region: bilingual('Costillas bajas y pecho', 'Lower ribs and breast'),
        buying: bilingual('Preguntá si viene con manta y si te lo dan entero o en porciones. Para spareribs, pedí el costillar entero o decí «St. Louis» si lo querés bien rectangular.', 'Find out if the pechito still has the flap and whether they’ll sell you the whole rack. Over here you can ask for full spareribs, or say St. Louis if you want that squared-off rack.'),
        cooking: bilingual('Levantá el costillar de una punta. Cuando se doble y la carne ceda, está. Hasta entonces, calor indirecto. Si la salsa es dulce, guardá el pincel para el final.', 'Cook the rack over indirect heat. Pick it up by one end to see how easily it bends. Keep the sweet sauce and the brush handy for the last few minutes so the glaze doesn’t burn.'),
        sources: [argentineCuts, usPork]
      },
      prices: {
        ar: {
          amount: 9391, period: '2026-10', source: 'IPCVA',
          url: 'https://web-strapi.sfo3.cdn.digitaloceanspaces.com/ipcva/Informe%20Mensual%20de%20Precios%20OCT26_compressed.pdf#page=10',
          kind: 'observed', fx: octoberFx,
          detail: {
            es: 'Pechito de cerdo, promedio minorista del AMBA de la tabla 3. Tipo de cambio promedio de 21 cotizaciones del BCRA en octubre.',
            en: 'Pechito de cerdo, Greater Buenos Aires retail average in table 3. Conversion uses the mean of 21 BCRA quotes in October.'
          }
        },
        us: usda(3.07, 3, 'Spareribs frescas convencionales. El recorte puede diferir del pechito.', 'Fresh conventional spareribs. Trim can differ from pechito.')
      }
    },
    {
      id: 'panceta', es: 'Panceta fresca', en: 'Fresh pork belly',
      aliases: ['panceta cruda', 'panceta', 'pork belly', 'uncured pork belly'],
      method: {es: 'Horno lento', en: 'Slow roast'},
      description: {
        es: 'Panza de cerdo, con carne y grasa en capas. Horno tranqui para que largue la grasa y un golpe de calor al final para dorarla. Ahí está la gracia.',
        en: 'That’s belly. See the layers of meat between the fat? Give it a slow roast to render the fat, then turn up the heat for a good brown finish.'
      },
      reference: {
        region: bilingual('Vientre', 'Belly'),
        buying: bilingual('Pedí panceta cruda, de grosor parejo. Con cuero si querés que cruja, sin cuero si la vas a cubetear. Pegale una mirada de abajo y preguntá si trae costillas.', 'Pick an even slab of uncured belly. Leave the skin on for crackling or have it taken off if you’re cutting cubes. Flip the slab over and check whether the ribs are still on it.'),
        cooking: bilingual('Ponela sobre una rejilla para que escurra la grasa. Si tiene cuero, secalo bien y subí el horno al final. Si el cuero cruje cuando lo cortás, hiciste todo bien.', 'Set it on a rack over a pan so the fat has somewhere to go. If you kept the skin, dry it well first and turn the heat up at the end. You should hear it when you cut it.'),
        sources: [porkManual, usPork]
      },
      prices: {
        ar: reyes(9000, 'Panceta cruda o fresca.', 'Raw fresh pork belly.'),
        us: usda(4.35, 1, 'Panceta fresca convencional.', 'Fresh conventional pork belly.')
      }
    },
    {
      id: 'paleta', es: 'Paleta', en: 'Picnic shoulder',
      aliases: ['paleta entera', 'paleta con hueso', 'pork shoulder', 'picnic roast', 'arm picnic'],
      method: {es: 'Braseado', en: 'Braise'},
      description: {
        es: 'Abajo de la bondiola, en la pata delantera, está la paleta. Dale olla tapada y un fuego manso hasta que la carne se separe sola.',
        en: 'The picnic comes off the front leg below the collar. There’s good eating in it if you give it a covered pot and enough time to pull apart.'
      },
      reference: {
        region: bilingual('Paleta y parte alta de la pata delantera', 'Shoulder and upper foreleg'),
        buying: bilingual('Para brasear, pedí la paleta entera y preguntá si trae hueso y cuero. La «paleta en pulpa» viene deshuesada. En Estados Unidos, picnic shoulder te lleva a la parte de abajo.', 'For the braising pot, ask for a whole paleta and find out what’s left on it. Paleta en pulpa comes boneless. At a U.S. counter, picnic shoulder gets you the lower part of the shoulder. Ask about the skin, too.'),
        cooking: bilingual('Dorala, agregá cebolla y un chorrito de líquido y tapá la olla. Cuando puedas sacar el hueso, desmechá la carne y mezclala con el jugo reducido. Ese juguito vale el laburo.', 'Brown the shoulder first, then add onions and a splash of liquid and put the lid on. When the bone comes free, pull the meat and toss it with the reduced juices. That’s the part worth saving.'),
        sources: [porkManual, usPork]
      },
      prices: {
        ar: reyes(4500, 'Oferta de paleta entera.', 'Advertised offer for the whole front shoulder.'),
        us: usda(1.92, 3, 'Picnic fresco convencional con hueso.', 'Fresh conventional bone-in picnic shoulder.')
      }
    },
    {
      id: 'pierna', es: 'Pernil / jamón fresco', en: 'Fresh pork leg',
      aliases: ['pierna', 'jamón entero', 'jamon fresco', 'pata trasera', 'fresh ham', 'uncured ham', 'pork leg'],
      method: {es: 'Horno', en: 'Roast'},
      description: {
        es: 'La pata de atrás es el pernil, también llamado jamón fresco. Asala entera. El primer día la servís en fetas y, si queda algo, mañana hay sanguchitos.',
        en: 'Here’s the hind leg. Ask for fresh ham or raw pork leg. Roast it whole for supper and cut the leftovers thin for sandwiches.'
      },
      reference: {
        region: bilingual('Pata trasera', 'Hind leg'),
        buying: bilingual('Decí «jamón fresco, sin curar» y preguntá si viene con hueso, cuero y codillo. Si andás corto de horno, que te la deshuesen o te la partan en dos.', 'Say fresh and uncured when you order a ham like this. Ask if the bone, skin, and shank are still on it. If the oven’s tight, have me bone it out or cut it in half.'),
        cooking: bilingual('Secá la superficie y condimentala antes de asar. Si la pieza es grande, dejala descansar antes de filetearla. Llevá las fetas a la mesa con el jugo del asado.', 'Dry the outside before you season and roast it. Give a big leg time to rest before carving. The juices in the pan belong on those slices.'),
        sources: [argentineCuts, usPork]
      },
      prices: {
        ar: reyes(5300, 'Oferta de jamón entero en la sección de carne cruda.', 'Advertised whole ham offer in the raw meat catalog.'),
        us: usda(1.99, 1, 'Pierna de cerdo entera fresca convencional.', 'Fresh conventional whole pork leg.')
      }
    },
    {
      id: 'matambre', es: 'Matambrito de cerdo', en: 'Pork rose meat',
      aliases: ['matambrito', 'matambre de cerdo', 'pork matambre', 'rosemeat'],
      method: {es: 'Parrilla', en: 'Grill'},
      description: {
        es: 'Fino y deshuesado, pegado por fuera a las costillas. Con limón se lo comen parados al lado de la parrilla. Con salsa y queso, hay que poner platos.',
        en: 'This thin, boneless sheet comes off the outside of the ribs. Grill it till it browns and squeeze a lemon over it, or give it the tomato-and-mozzarella treatment.'
      },
      reference: {
        region: bilingual('Capa exterior del costillar', 'Outer rib surface'),
        buying: bilingual('Pedí el matambrito de cerdo entero, sin hueso. Averiguá si viene separado del pechito y si está fresco o congelado.', 'Ask for the whole pork matambre, boneless. Check that it’s been taken off the ribs, and find out whether you’re taking it home fresh or frozen.'),
        cooking: bilingual('Estiralo sobre la parrilla para que dore de los dos lados. Para hacerlo a la pizza, esperá a que esté cocido para ponerle salsa y queso. Después dale apenas el tiempo de fundir.', 'Lay it flat on the grate and brown both sides. For matambre a la pizza, wait until the meat is cooked before you add the sauce and cheese. Give it just enough heat to melt the top.'),
        sources: [porkManual, {name: 'Mar y Campo · Pork Rosemeat', url: 'https://www.toasttab.com/local/order/mar-y-campo-14480-biscayne-blvd/item-pork-rosemeat_08489dc9-7afd-4a50-a2ab-45221c0951b3'}]
      },
      prices: {
        ar: reyes(13000, 'Matambre de cerdo.', 'Pork matambrito.'),
        us: {
          amount: 15.98, period: '2026-11-11', source: 'Mar y Campo',
          url: 'https://www.toasttab.com/local/order/mar-y-campo-14480-biscayne-blvd/item-pork-rosemeat_08489dc9-7afd-4a50-a2ab-45221c0951b3',
          kind: 'observed',
          detail: {es: 'Matambrito de cerdo congelado. Precio publicado por libra en North Miami Beach, Florida.', en: 'Frozen pork rose meat. Listed per-pound price in North Miami Beach, Florida.'}
        }
      }
    },
    {
      id: 'chuleta-jamon', es: 'Chuleta de jamón', en: 'Fresh pork leg steak',
      aliases: ['bife de jamón fresco', 'chuleta de pernil', 'pork leg slice', 'fresh ham steak'],
      method: bilingual('Plancha o parrilla', 'Pan-sear or grill'),
      description: bilingual('Es una rodaja de jamón fresco, de la pata de atrás. Suele tener menos grasa que un bife de bondiola. Conviene saberlo antes de mandarla a la plancha.', 'That’s a steak cut from the fresh hind leg. It usually carries less fat than a collar steak, which is worth remembering when the griddle gets hot.'),
      reference: {
        region: bilingual('Pata trasera', 'Hind leg'),
        buying: bilingual('Pedí una rodaja de pernil crudo, sin curar. Elegí el grosor y fijate si trae hueso. Si comprás en Estados Unidos, decí fresh pork leg steak y te ahorrás el malentendido del jamón curado.', 'Ask for a raw, uncured pork leg steak. Show me how thick you want it and tell me if you want the bone. At a U.S. shop, ham steak on its own often gets you cured ham.'),
        cooking: bilingual('Secala y dorala de los dos lados en la plancha bien caliente. Si es gruesa, aflojale al fuego después del dorado para que termine pareja.', 'Dry the surface and brown both sides on a hot griddle. If it’s a thick steak, back off the heat after it browns so it can finish cooking through evenly.'),
        sources: [usPork, {name: 'Reyes del Cerdo · Chuleta de jamón', url: 'https://reyesdelcerdo.com.ar/producto/chuleta-de-jamon/'}]
      },
      prices: {ar: reyes(7500, 'Chuleta de jamón de la sección Carnes, al kilo.', 'Fresh pork leg steak from the meat section, listed per kilogram.'), us: null}
    },
    {
      id: 'codillo', es: 'Codillo', en: 'Pork hock',
      aliases: ['garrón de cerdo', 'codillo delantero', 'codillo trasero', 'pork knuckle', 'fresh ham hock'],
      method: bilingual('Braseado o guiso', 'Braise or stew'),
      description: bilingual('Está en la parte baja de la pata, un poquito arriba de la patita. Hueso, cuero y tejido conectivo. A la olla le da todo eso que una carne magra se guarda.', 'The hock sits just above the foot. It comes with bone, skin, and plenty of connective tissue. That’s where it earns its keep in the braising pot.'),
      reference: {
        region: bilingual('Tramo inferior de la pata', 'Lower leg'),
        buying: bilingual('Pedilo fresco y separado de la patita. Preguntá de qué pata viene y si conserva el cuero. Si elegís uno curado o ahumado, ojo con la sal del guiso.', 'Order a fresh hock with the foot taken off. Ask if it came off the front or back leg and whether the skin is still on. If you pick a cured or smoked hock, go easy on salting the pot.'),
        cooking: bilingual('Brasealo con cebolla y caldo, con la olla tapada, hasta que la carne se desprenda del hueso. Si querés dorar el cuero, secalo y dale unos minutos de horno fuerte.', 'Braise it covered with onions and stock until the meat pulls off the bone. Want the skin crisp? Dry it and give it a short turn in a hot oven.'),
        sources: [porkManual, usPork]
      },
      prices: {
        ar: reyes(6000, 'Codillo de la sección Carnes. La lista no precisa si es delantero o trasero.', 'Hock from the meat section. The list leaves front or hind unspecified.'),
        us: texas(2.19, 'Codillo delantero fresco, sin patita.', 'Fresh front hock without the foot.')
      }
    },
    {
      id: 'papada', es: 'Papada', en: 'Fresh pork jowl',
      aliases: ['papada de cerdo', 'pork jowl', 'raw jowl', 'uncured jowl'],
      method: bilingual('Sartén u horno', 'Pan-sear or roast'),
      description: bilingual('Ahí abajo de la mandíbula tenés grasa con vetitas de carne. Curada se convierte en guanciale. Fresca, te hace la segunda en la sartén.', 'Jowl is the fatty piece under the jaw. Look close and you’ll see streaks of meat through it. Cured, it’s used for guanciale. Fresh, it can get a skillet going.'),
      reference: {
        region: bilingual('Bajo la mandíbula', 'Under the jaw'),
        buying: bilingual('Pedí papada fresca y averiguá si trae cuero. Si te ofrecen churrascos de papada, mirá el recorte. Si dice guanciale, ya viene curada.', 'Say fresh jowl and ask if the skin’s still on. If the tray says jowl steaks, have a look at how they’re trimmed. Guanciale has already been cured.'),
        cooking: bilingual('En fetas o en cubitos, arrancá con fuego suave para que largue grasa. Cuando la sartén ya tenga su propia grasita, subí el calor y dorá.', 'Slice it or cut it into cubes and start with gentle heat. Let it give up some fat, then turn the heat up to brown the pieces.'),
        sources: [usPork, {name: 'Reyes del Cerdo · Papada', url: 'https://reyesdelcerdo.com.ar/producto/papada/'}]
      },
      prices: {
        ar: reyes(3600, 'Papada de la sección Carnes.', 'Jowl from the fresh meat section.'),
        us: texas(1.29, 'Papada de cerdo fresca.', 'Fresh pork jowl.')
      }
    },
    {
      id: 'cuero', es: 'Cuero de cerdo', en: 'Raw pork skin',
      aliases: ['piel de cerdo', 'cuero crudo', 'pork rind raw', 'pig skin'],
      method: bilingual('Horno o fritura', 'Roast or fry'),
      description: bilingual('Es el cuero separado del corte. Según quién lo recorte, te puede venir con más o menos grasa pegada. Para los cueritos, ese detalle te cambia el laburo.', 'This is skin taken off the cut. Turn the sheet over and see how much fat the butcher left on it. That trim matters when you’re making cracklings.'),
      reference: {
        region: bilingual('Piel', 'Skin'),
        buying: bilingual('Pedí cuero crudo y limpio. Para cueritos crocantes, que venga con poca grasa. Preguntá si lo tienen en una sola plancha.', 'For cracklings, ask for clean, raw skin with very little fat still attached. If they’ve got it in one sheet, take a look at that piece.'),
        cooking: bilingual('Primero cocinalo hasta que afloje. Después raspá la grasa y secalo a conciencia antes de dorarlo al horno o freírlo. El crocante se juega en ese secado.', 'Cook the skin until it bends, then scrape off the fat and dry it well. The drying is worth the trouble, whether you finish it in the oven or fry it.'),
        sources: [{name: 'Argentina · Productos y subproductos porcinos', url: 'https://www.argentina.gob.ar/node/106214'}, texasList]
      },
      prices: {
        ar: reyes(2000, 'Cuero crudo de la sección Carnes.', 'Raw skin from the meat section.'),
        us: texas(1.45, 'Cuero fresco sin fraccionar.', 'Fresh pork skin. The shop sells it uncut.')
      }
    },
    {
      id: 'rinon', es: 'Riñón de cerdo', en: 'Pork kidney',
      aliases: ['riñones de cerdo', 'riñon', 'achuras de cerdo', 'pig kidney'],
      method: bilingual('Sartén o guiso', 'Pan-sear or stew'),
      description: bilingual('Una achura con carácter. Abrila y vas a ver el centro blanco. Sacáselo junto con la grasa que tenga pegada y recién ahí va al fuego.', 'Kidney has a strong flavor. Open one up and you’ll see the white core. Trim that out along with the fat before cooking.'),
      reference: {
        region: bilingual('Vísceras abdominales', 'Abdominal offal'),
        buying: bilingual('Pedí riñón de cerdo y preguntá si ya lo limpiaron. Si hay una oferta por peso mínimo, comparala con el precio por kilo del riñón suelto antes de llevarte achuras para todo el barrio.', 'Ask if the pork kidneys come whole or already trimmed. If you only need a little, check the loose price against any minimum-weight deal before you order.'),
        cooking: bilingual('Abrilo a lo largo, sacá el centro blanco y cortalo parejo. Doralo en tandas con cebolla para que la sartén no pierda calor. Si hay guiso con salsa, también tiene lugar ahí.', 'Split the kidney the long way and take out the white core. Keep the pieces even and brown them with onion a batch at a time. It’ll also do well in a stew with plenty of sauce.'),
        sources: [reyesList, {name: 'J&J Packing Company · Pork Kidneys', url: 'https://pork2go.com/product/pork-kidneys/'}]
      },
      prices: {
        ar: reyes(4800, 'Riñón de la sección Carnes al precio regular por kilo.', 'Pork kidney from the meat section at the regular per-kilogram price.'),
        us: texas(2.19, 'Riñones frescos de cerdo. El producto en línea indica un pedido mínimo de 5 lb.', 'Fresh pork kidneys. The online product lists a 5 lb minimum order.')
      }
    },
    {
      id: 'lengua', es: 'Lengua de cerdo', en: 'Pork tongue',
      aliases: ['lenguas de cerdo', 'achuras de cerdo', 'pig tongue', 'uncured pork tongue'],
      method: bilingual('Hervido suave o braseado', 'Simmer or braise'),
      description: bilingual('Es un músculo entero de la boca. Con hervor suave se pone tierno y sale en fetas. Hay gente que lo descubre recién cuando ya repitió.', 'Tongue is one whole muscle. A long, moist cook gets it tender enough to slice, and there’s good eating in those slices.'),
      reference: {
        region: bilingual('Boca', 'Mouth'),
        buying: bilingual('Pedí lengua de cerdo cruda y entera. Averiguá si te la entregan limpia y si te piden un peso mínimo.', 'Ask for a whole raw pork tongue and find out how much trimming they’ve done. Check the minimum order if one tongue is all you need.'),
        cooking: bilingual('Dale hervor suave con aromáticos hasta que esté tierna. Pelala todavía tibia, que ahí sale mejor la capa de afuera. Fetas, vinagreta y guardame un par.', 'Simmer it with aromatics until it’s tender. Here’s the part that saves you work. Peel the outer layer while it’s still warm, then slice it and dress it with vinaigrette.'),
        sources: [reyesList, texasList]
      },
      prices: {
        ar: reyes(6500, 'Lengua de la sección Carnes.', 'Pork tongue from the meat section.'),
        us: texas(2.19, 'Lenguas frescas de cerdo.', 'Fresh pork tongues.')
      }
    },
    {
      id: 'patitas', es: 'Patitas de cerdo', en: 'Pork trotters',
      aliases: ['patas de cerdo', 'manitas de cerdo', 'pie de cerdo', 'pig feet', 'pork feet'],
      method: bilingual('Braseado o guiso', 'Braise or stew'),
      description: bilingual('La punta de la pata, con piel y tejido conectivo a lo loco. Ahí tenés el cuerpo de un buen caldo o guiso. Entre nosotros, suele pasar de largo en el mostrador.', 'Trotters are the feet. All that skin and connective tissue gives stock and stew some body.'),
      reference: {
        region: bilingual('Pies', 'Feet'),
        buying: bilingual('Pedilas limpias, enteras o partidas a lo largo. Confirmá si son delanteras o traseras y cuánto tenés que comprar. Si te muestran el codillo, ese va más arriba.', 'Ask for cleaned pork feet and say whether you want them whole or split down the middle. Check front or back and the minimum weight. If they show you the cut above the foot, that’s the hock.'),
        cooking: bilingual('Agua, aromáticos y fuego bajo hasta que la piel afloje. Después colá el líquido y guardalo para el próximo guiso. Tirar ese caldo sí que sería un pecado.', 'Give the feet a gentle simmer with aromatics until the skin softens. Strain the pot and keep that liquid. It’s a good start for the next stew.'),
        sources: [usPork, reyesList, texasList]
      },
      prices: {
        ar: reyes(2250, 'Oferta por kilo con compra de 2 kg de patitas.', 'Advertised per-kilogram price for a 2 kg purchase of trotters.'),
        us: texas(1.29, 'Patitas frescas sin cortar. El corte se cobra aparte.', 'Fresh uncut feet. The shop lists a separate cutting charge.')
      }
    },
    {
      id: 'chorizo', es: 'Chorizo parrillero de cerdo', en: 'Argentine-style fresh pork sausage',
      aliases: ['chorizo criollo', 'chorizo fresco', 'chorizo solo cerdo', 'choripán', 'argentine pork sausage'],
      method: bilingual('Parrilla o sartén', 'Grill or pan-sear'),
      description: bilingual('Carne y grasa picadas, condimento y tripa. Fresco, como corresponde para un choripán. El que sabe por qué vino al asado ya lo está buscando.', 'This is the fresh sausage that goes in choripán. It’s ground meat and fat, seasoned and stuffed in a casing for the grill.'),
      reference: {
        region: bilingual('Embutidos frescos', 'Fresh sausages'),
        buying: bilingual('Pedí chorizo fresco parrillero. Averiguá si es puro cerdo o mezcla con vacuno, de qué grosor es el picado y cuánto pesa lo que te llevás.', 'Ask for fresh Argentine grilling sausage. Find out if it’s all pork or a pork and beef blend, then check the grind and how much you’re getting in the pack.'),
        cooking: bilingual('Mandalo entero a fuego medio y andá girándolo para dorarlo parejo. Cuando esté cocido, abrilo a lo largo y metelo en pan con chimichurri. Ahora sí, servime un tinto.', 'Grill the links whole over medium heat and keep turning them so they brown evenly. Once they’re cooked, split them lengthwise for choripán and get out the bread and chimichurri.'),
        sources: [{name: 'Argentina · Productos y subproductos porcinos', url: 'https://www.argentina.gob.ar/node/106214'}, {name: 'Reyes del Cerdo · Chorizo tradicional solo cerdo', url: 'https://reyesdelcerdo.com.ar/producto/chorizo-tradicional-x-3-kilos/'}]
      },
      prices: {ar: reyes(6500, 'Chorizo tradicional solo cerdo. Precio por kilo con compra de 3 kg.', 'All-pork traditional grilling sausage. Per-kilogram price for a 3 kg purchase.'), us: null}
    }
  ];
})();
