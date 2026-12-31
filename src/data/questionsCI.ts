  export interface Question {
  id: string;
  categorie: string;
  question: string;
  options: string[];
  bonne_reponse: number;
  explication: string;
}

export const CATEGORIES = [
  "Histoire de la Côte d'Ivoire",
  'Géographie ivoirienne',
  'Peuples et régions de Côte d\'Ivoire',
  'Gastronomie ivoirienne',
  'Culture et traditions',
  'Éducation et sciences',
  'Français et anglais',
  'Sport ivoirien',
  'Actualités et connaissances générales',
  'Personnalités et patrimoine ivoirien',
];

export const QUESTIONS_LOCALES: Question[] = [
  // --- GASTRONOMIE IVOIRIENNE ---
  {
    id: '1',
    categorie: 'Gastronomie ivoirienne',
    question: "À base de quel tubercule prépare-t-on l'attiéké ?",
    options: ["L'igname", 'Le manioc', 'La banane plantain', 'Le taro'],
    bonne_reponse: 1,
    explication: "L'attiéké est une semoule de manioc fermentée, spécialité emblématique de la Côte d'Ivoire.",
  },
  {
    id: '2',
    categorie: 'Gastronomie ivoirienne',
    question: "De quoi est principalement composé le garba ?",
    options: ["Riz et sauce arachide", "Attiéké et thon frit", "Foutou et sauce graine", "Alloco et œufs"],
    bonne_reponse: 1,
    explication: "Le garba associe de l'attiéké avec des morceaux de thon frit, accompagnés de piment frais, oignons et tomates.",
  },
  {
    id: '3',
    categorie: 'Gastronomie ivoirienne',
    question: "Qu'est-ce que l'alloco en Côte d'Ivoire ?",
    options: ["De la banane plantain mûre frite", "Une soupe de poisson", "Une boisson au gingembre", "Une pâte de maïs"],
    bonne_reponse: 0,
    explication: "L'alloco est préparé à base de bananes plantains mûres coupées et frites dans l'huile.",
  },
  {
    id: '4',
    categorie: 'Gastronomie ivoirienne',
    question: "Avec quel fruit du palmier prépare-t-on la célèbre sauce graine ?",
    options: ["La noix de coco", "Les graines de palme", "Le karité", "La noix de cajou"],
    bonne_reponse: 1,
    explication: "La sauce graine est obtenue à partir de la pulpe des graines de palme pilées et filtrées.",
  },
  {
    id: '5',
    categorie: 'Gastronomie ivoirienne',
    question: "Quel plat traditionnel est préparé en pilant de la banane plantain ou de l'igname bouillie ?",
    options: ["Le placali", "Le foutou", "Le kabato", "Le tchep"],
    bonne_reponse: 1,
    explication: "Le foutou banane ou igname est obtenu en pilant au mortier les tubercules ou bananes cuits.",
  },
  // --- PEUPLES ET RÉGIONS ---
  {
    id: '6',
    categorie: "Peuples et régions de Côte d'Ivoire",
    question: "Combien de grands groupes ethnolinguistiques composent principalement la Côte d'Ivoire ?",
    options: ["2 groupes", "4 grands groupes", "6 groupes", "10 groupes"],
    bonne_reponse: 1,
    explication: "La Côte d'Ivoire compte 4 grands groupes : Akan, Krou, Mandé (Nord et Sud) et Gour (Voltaïque).",
  },
  {
    id: '7',
    categorie: "Peuples et régions de Côte d'Ivoire",
    question: "Dans quelle partie de la Côte d'Ivoire vit principalement le peuple Sénoufo ?",
    options: ["Au Sud-Est", "Au Nord (Korhogo)", "À l'Ouest (Man)", "Au Sud-Ouest (San-Pédro)"],
    bonne_reponse: 1,
    explication: "Le peuple Sénoufo est établi principalement dans le nord du pays, autour de Korhogo et Boundiali.",
  },
  {
    id: '8',
    categorie: "Peuples et régions de Côte d'Ivoire",
    question: "À quel grand groupe appartiennent les peuples Baoulé, Agni et Ébrié ?",
    options: ["Le groupe Gour", "Le groupe Krou", "Le groupe Akan", "Le groupe Mandé"],
    bonne_reponse: 2,
    explication: "Les Baoulé, Agni, Ébrié, Abouré et N'zima font partie du grand groupe Akan.",
  },
  {
    id: '9',
    categorie: "Peuples et régions de Côte d'Ivoire",
    question: "Dans quelle région de la Côte d'Ivoire vit majoritairement le peuple Yacouba (Dan) ?",
    options: ["La région du Tonkpi (Man)", "Le Sud-Comoé", "Le Poro", "Le Moronou"],
    bonne_reponse: 0,
    explication: "Le peuple Yacouba (ou Dan) vit dans la région montagneuse de l'Ouest, notamment autour de Man et Danané.",
  },
  {
    id: '10',
    categorie: "Peuples et régions de Côte d'Ivoire",
    question: "À quel grand groupe appartiennent les Bété, Dida et Guéré ?",
    options: ["Le groupe Krou", "Le groupe Akan", "Le groupe Gour", "Le groupe Mandé"],
    bonne_reponse: 0,
    explication: "Les Bété, Dida, Guéré, Wobè et Kroumen appartiennent au groupe Krou, à l'Ouest et au Sud-Ouest.",
  },
  // --- HISTOIRE & GÉOGRAPHIE ---
  {
    id: '11',
    categorie: "Histoire de la Côte d'Ivoire",
    question: "En quelle année la Côte d'Ivoire a-t-elle accédé à l'indépendance ?",
    options: ["1958", "1960", "1962", "1965"],
    bonne_reponse: 1,
    explication: "L'indépendance de la Côte d'Ivoire a été proclamée le 7 août 1960.",
  },
  {
    id: '12',
    categorie: "Histoire de la Côte d'Ivoire",
    question: "Qui fut le premier Président de la République de Côte d'Ivoire ?",
    options: ["Henri Konan Bédié", "Félix Houphouët-Boigny", "Laurent Gbagbo", "Alassane Ouattara"],
    bonne_reponse: 1,
    explication: "Félix Houphouët-Boigny a dirigé le pays de 1960 à 1993.",
  },
  {
    id: '13',
    categorie: 'Géographie ivoirienne',
    question: "Quelle est la capitale politique et administrative de la Côte d'Ivoire ?",
    options: ["Abidjan", "Bouaké", "Yamoussoukro", "Korhogo"],
    bonne_reponse: 2,
    explication: "Yamoussoukro est la capitale politique et administrative depuis 1983.",
  },
  {
    id: '14',
    categorie: 'Géographie ivoirienne',
    question: "Quel est le plus long fleuve qui traverse la Côte d'Ivoire ?",
    options: ["Le Cavally", "Le Sassandra", "Le Bandama", "La Comoé"],
    bonne_reponse: 2,
    explication: "Le Bandama est le plus long fleuve entièrement ivoirien (environ 1 050 km).",
  },
  {
    id: '15',
    categorie: 'Géographie ivoirienne',
    question: "Quel est le point culminant de la Côte d'Ivoire ?",
    options: ["Le Mont Tonkoui", "Le Mont Nimba", "La Dent de Man", "Le Mont Korhogo"],
    bonne_reponse: 1,
    explication: "Le Mont Nimba culmine à 1 752 mètres d'altitude à la frontière ouest.",
  },
  // --- CULTURE, SPORT, SCIENCES, LANGUES ---
  {
    id: '16',
    categorie: 'Culture et traditions',
    question: "Quelle danse traditionnelle des Gouro est inscrite au patrimoine immatériel de l'UNESCO ?",
    options: ["Le Zaouli", "Le Boloye", "Le Temate", "L'Abissa"],
    bonne_reponse: 0,
    explication: "Le Zaouli est une danse populaire et masque emblématique du peuple Gouro (centre-ouest).",
  },
  {
    id: '17',
    categorie: 'Sport ivoirien',
    question: "Combien de Coupes d'Afrique des Nations (CAN) les Éléphants ont-ils remportées ?",
    options: ["1", "2", "3", "4"],
    bonne_reponse: 2,
    explication: "La Côte d'Ivoire a remporté la CAN en 1992, 2015 et 2023.",
  },
  {
    id: '18',
    categorie: 'Éducation et sciences',
    question: "Quelle est la planète la plus proche du Soleil ?",
    options: ["Vénus", "Mercure", "Mars", "La Terre"],
    bonne_reponse: 1,
    explication: "Mercure est la première planète du système solaire.",
  },
  {
    id: '19',
    categorie: 'Français et anglais',
    question: "Comment dit-on « Bonjour, comment vas-tu ? » en anglais ?",
    options: ["Goodbye, see you", "Hello, how are you?", "Thank you very much", "Where are you going?"],
    bonne_reponse: 1,
    explication: "« Hello, how are you? » signifie « Bonjour, comment vas-tu ? ».",
  },
  {
    id: '20',
    categorie: 'Personnalités et patrimoine ivoirien',
    question: "Quel célèbre artiste ivoirien est surnommé « Le Roi du Reggae africain » ?",
    options: ["Tiken Jah Fakoly", "Alpha Blondy", "Meiway", "Magic System"],
    bonne_reponse: 1,
    explication: "Alpha Blondy (Seydou Koné) est mondialement reconnu comme une légende du reggae africain.",
  },
];
