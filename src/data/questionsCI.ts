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
  'Culture et traditions',
  'Éducation et sciences',
  'Français et anglais',
  'Sport ivoirien',
  'Actualités et connaissances générales',
  'Personnalités et patrimoine ivoirien',
];

export const QUESTIONS_LOCALES: Question[] = [
  {
    id: '1',
    categorie: "Histoire de la Côte d'Ivoire",
    question: "En quelle année la Côte d'Ivoire a-t-elle obtenu son indépendance ?",
    options: ['1958', '1960', '1962', '1965'],
    bonne_reponse: 1,
    explication: "La Côte d'Ivoire a accédé à l'indépendance le 7 août 1960.",
  },
  {
    id: '2',
    categorie: 'Géographie ivoirienne',
    question: "Quelle est la capitale politique et administrative de la Côte d'Ivoire ?",
    options: ['Abidjan', 'Bouaké', 'Yamoussoukro', 'Korhogo'],
    bonne_reponse: 2,
    explication: 'Yamoussoukro est la capitale politique depuis 1983.',
  },
  {
    id: '3',
    categorie: 'Culture et traditions',
    question: "Dans quelle ville célèbre-t-on traditionnellement la fête de l'Abissa ?",
    options: ['Grand-Bassam', 'Man', 'Korhogo', 'Bondoukou'],
    bonne_reponse: 0,
    explication: "L'Abissa est la grande fête culturelle du peuple N'zima à Grand-Bassam.",
  },
  {
    id: '4',
    categorie: 'Sport ivoirien',
    question: "Combien de trophées de la CAN la Côte d'Ivoire a-t-elle remportés ?",
    options: ['1', '2', '3', '4'],
    bonne_reponse: 2,
    explication: 'Les Éléphants ont remporté la CAN en 1992, 2015 et 2023.',
  },
];
