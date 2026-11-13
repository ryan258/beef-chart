// Each locale is written around the same product evidence. Keep the array
// order as section label, headline, body, and closing line.
const launchCopy = {
  en: ['Meat Cut Atlas', 'From the counter to the kitchen.', 'Look up meat cuts in Argentina and the United States.', 'Argentina / United States'],
  'es-ar': ['Atlas de cortes', 'De la carnicería a la cocina.', 'Buscá cortes de carne de Argentina y Estados Unidos.', 'Argentina / Estados Unidos']
};

const cutCopy = {
  en: ['La Vaca · Argentina / U.S.', 'Tri-tip', 'Find where the grain turns. Split the roast there and slice each piece across its own grain.', 'Argentine reference · Colita de cuadril'],
  'es-ar': ['La Vaca · Argentina / EE. UU.', 'Colita de cuadril', 'Mirá dónde cambia la fibra. Separá las dos partes ahí y feteá cada una a contrapelo.', 'Referencia en EE. UU. · Tri-tip']
};

const guideCopy = {
  en: ['Meat Cut Atlas', 'Find the cut. Know what to ask for.', 'Explore five animal guides, learn the names used at Argentine and U.S. counters, and take a buying or cooking note with you.', 'Look up Beef Chart · Meat Cut Atlas'],
  'es-ar': ['Atlas de cortes', 'Ubicá el corte y sabé qué pedir.', 'Explorá cinco guías, conocé los nombres que se usan en Argentina y Estados Unidos y llevate un consejo para comprar o cocinar.', 'Buscá Beef Chart · Atlas de cortes']
};

const guideSpotlights = {
  beef: ['La Vaca', 'Beef', 'Carne vacuna', 'Look up Argentine beef cuts and U.S. primals.', 'Mirá los cortes argentinos y los cortes primarios de Estados Unidos.'],
  pork: ['El Cerdo', 'Pork', 'Cerdo', 'Find the pork cut and check how it’s sold.', 'Ubicá el corte de cerdo y fijate cómo se vende.'],
  duck: ['El Pato', 'Duck', 'Pato', 'Find the duck cut and take a prep note into the kitchen.', 'Buscá el corte de pato y llevate un consejo para cocinarlo.'],
  chicken: ['El Pollo', 'Chicken', 'Pollo', 'Look up chicken cuts by the names used at both counters.', 'Buscá los cortes de pollo por el nombre que conocés.'],
  lamb: ['El Cordero', 'Lamb', 'Cordero', 'Find a lamb cut and see what to ask about at the counter.', 'Mirá los cortes de cordero y qué podés preguntar en la carnicería.']
};

const formats = {
  share: { size: [1200, 630], art: 'at-the-counter.webp', alt: ['A butcher folds paper around an order.', 'Una persona envuelve un pedido en papel de carnicería.'], copy: launchCopy },
  square: { size: [1080, 1080], art: 'field-guide.webp', alt: ['An open atlas beside a pencil and ruler.', 'Un atlas abierto junto a un lápiz y una regla.'], copy: launchCopy },
  'cut-card': { size: [1080, 1350], art: 'colita-editorial.webp', alt: ['Illustration of a triangular beef cut.', 'Ilustración de un corte vacuno triangular.'], copy: cutCopy },
  story: { size: [1080, 1920], art: 'from-the-kitchen.webp', alt: ['Hands arrange slices of cooked meat on a plate.', 'Unas manos acomodan fetas de carne cocida en un plato.'], copy: guideCopy },
  banner: { size: [1200, 480], art: 'field-guide.webp', alt: ['An open atlas beside a pencil and ruler.', 'Un atlas abierto junto a un lápiz y una regla.'], copy: launchCopy },
  spotlight: { size: [1080, 1080] },
  letter: { size: [816, 1056], art: 'at-the-counter.webp', alt: ['A butcher folds paper around an order.', 'Una persona envuelve un pedido en papel de carnicería.'], copy: guideCopy, paper: 'Letter' },
  a4: { size: [794, 1123], art: 'at-the-counter.webp', alt: ['A butcher folds paper around an order.', 'Una persona envuelve un pedido en papel de carnicería.'], copy: guideCopy, paper: 'A4' }
};
