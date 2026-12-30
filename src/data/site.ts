export const site = {
  name: 'La mère Simone',
  tagline: 'Batchcooking à domicile à Lille',
  description: 'Des repas faits maison, cuisinés chez vous par une chef.',
  url: 'https://lameresimone.fr',
  secteur: 'Métropole lilloise',
};

export const contact = {
  email: 'bonjour@lameresimone.fr',
  instagram: '@batchcooking_lameresimone',
  instagramUrl: 'https://instagram.com/batchcooking_lameresimone',
  siret: '98938305400016',
};

/** Lien direct vers le formulaire d'avis Google (bouton "Partager mon expérience", footer). */
export const googleReviewUrl = 'https://g.page/r/CSrq7YebIdUYEBI/review';

/** Villes desservies, ordre alphabétique (bloc "zone d'intervention" de l'accueil + JSON-LD LocalBusiness). */
export const villesIntervention = [
  'Bondues',
  'Croix',
  'La Madeleine',
  'Lambersart',
  'Lille',
  'Marcq-en-Barœul',
  'Marquette-lez-Lille',
  'Mouvaux',
  'Saint-André-lez-Lille',
  "Villeneuve-d'Ascq",
  'Wambrechies',
  'Wasquehal',
];

/**
 * JSON-LD LocalBusiness partagé, combiné avec le schéma propre à chaque page via le
 * support multi-schémas de BaseLayout (prop `jsonLd` acceptant un tableau).
 */
export const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://lameresimone.fr/#business',
  name: 'La mère Simone',
  alternateName: 'La mère Simone – Batchcooking à domicile',
  description:
    "Service de batchcooking à domicile à Lille et dans la métropole : Lola, chef à domicile, cuisine chez vous, en une session, tous les repas de votre semaine. Service à la personne, 50 % de crédit d'impôt.",
  url: 'https://lameresimone.fr',
  logo: 'https://lameresimone.fr/images/logo.png',
  image: 'https://lameresimone.fr/images/photo-hero-landscape.webp',
  telephone: '+33620814118',
  email: 'bonjour@lameresimone.fr',
  priceRange: '€€',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'La Madeleine',
    postalCode: '59110',
    addressRegion: 'Hauts-de-France',
    addressCountry: 'FR',
  },
  areaServed: villesIntervention.map((name) => ({ '@type': 'City', name })),
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
  sameAs: [
    'https://www.instagram.com/batchcooking_lameresimone/',
    'https://www.facebook.com/profile.php?id=61596747005564',
    'https://g.page/r/CSrq7YebIdUYEBI',
  ],
};

export const nav = [
  { label: 'Accueil', href: '/' },
  { label: "L'offre", href: '/offre' },
  { label: 'Qui suis-je', href: '/qui-suis-je' },
  { label: 'Régimes alimentaires', href: '/regimes-alimentaires' },
  { label: "Crédit d'impôt", href: '/credit-impot' },
  { label: 'Bon cadeau', href: '/bon-cadeau' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const navCta = { label: 'Demander mon devis', href: '/contact' };

/** Message ponctuel affiché dans le bandeau du haut (promo, annonce...). Laisser vide si aucun message actif. */
export const brandBarMessage = '';

export const footerSiteLinks = [
  { label: 'Accueil', href: '/' },
  { label: "L'offre", href: '/offre' },
  { label: 'Qui suis-je', href: '/qui-suis-je' },
  { label: 'Régimes alimentaires', href: '/regimes-alimentaires' },
  { label: "Crédit d'impôt", href: '/credit-impot' },
  { label: 'Bon cadeau', href: '/bon-cadeau' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Blog', href: '/blog' },
];

export const footerLegalLinks = [
  { label: 'Mentions légales', href: '/mentions-legales' },
  { label: 'CGV', href: '/cgv' },
  { label: 'Politique de confidentialité', href: '/politique-confidentialite' },
];

export const creditImpot = {
  taux: 50,
  label: "de crédit d'impôt sur la prestation",
  plafond:
    "Plafond annuel de dépenses ouvrant droit au crédit d'impôt : 12 000€ par foyer fiscal (montant pouvant être majoré selon votre situation, à voir avec l'Urssaf).",
};

export const creditImpotEtapes = [
  {
    titre: 'Je vous inscris au service',
    texte:
      "Une fois vos conditions d'éligibilité vérifiées, vous recevez un mail de l'Urssaf pour activer votre compte sur particulier.urssaf.fr.",
  },
  {
    titre: 'Après chaque prestation',
    texte:
      "J'émets une demande de paiement sur laquelle votre avance de 50% est automatiquement déduite. Vous la validez en ligne (ou elle l'est automatiquement sous 48h).",
  },
  {
    titre: "L'Urssaf gère le règlement",
    texte:
      "Elle prélève votre reste à charge sur votre compte, puis me verse directement l'intégralité de la prestation. Rien à déclarer de votre côté.",
  },
];

export const creditImpotFaq = [
  {
    question: 'Faut-il être imposable pour en bénéficier ?',
    reponse:
      "Non. Il s'agit d'un crédit d'impôt, pas d'une simple réduction : il s'applique que vous soyez imposable ou non. Si vous n'êtes pas imposable, l'avantage vous est tout de même remboursé lors de votre déclaration de revenus.",
  },
  {
    question: 'Quelles conditions dois-je remplir ?',
    reponse:
      "Résider en France, disposer d'un numéro fiscal et avoir déjà effectué au moins une déclaration de revenus.",
  },
  {
    question: 'Puis-je cumuler avec un autre membre de mon foyer qui utilise déjà l\'avance immédiate ?',
    reponse:
      "L'avance immédiate sera bientôt disponible. Un seul membre du foyer fiscal peut y recourir à la fois pour des services à la personne.",
  },
  {
    question: "Puis-je en bénéficier si je perçois déjà l'APA ou la PCH ?",
    reponse:
      "L'avance immédiate sera bientôt disponible. Elle n'est pas cumulable avec une prise en charge financière par un tiers, comme l'aide personnalisée d'autonomie (APA) ou la prestation de compensation du handicap (PCH).",
  },
  {
    question: "Comment j'active le service ?",
    reponse:
      "L'avance immédiate sera bientôt disponible. Je m'occupe alors de votre inscription auprès de l'Urssaf : une fois vos conditions vérifiées, vous recevez un mail pour activer votre compte sur particulier.urssaf.fr. En attendant, le crédit d'impôt de 50%* s'obtient via votre déclaration de revenus.",
  },
  {
    question: "Et si je ne souhaite pas utiliser l'avance immédiate ?",
    reponse:
      "C'est possible, le service est optionnel. Vous réglez alors la prestation au prix réel, et vous obtenez votre crédit d'impôt dans votre déclaration de revenus de l'année suivante.",
  },
];

export const faqGroups = [
  {
    titre: 'Le service',
    items: [
      {
        question: 'Comment se déroule une prestation de batchcooking ?',
        reponse:
          "Après un premier échange sur vos goûts, intolérances et habitudes alimentaires, vous sélectionnez vos recettes parmi la carte du moment, ou vous me laissez carte blanche. Je peux faire vos courses si vous le souhaitez, puis je viens cuisiner directement chez vous. À la fin de la prestation, vous retrouvez 4 à 5 plats faits maison dans votre frigo et une cuisine propre et rangée.",
      },
      {
        question: 'Comment choisir mes plats ?',
        reponse:
          "Vous sélectionnez vos recettes parmi la carte du moment. Les cartes changent à chaque saison et proposent de nombreux types de plats : mijotés, gratinés, healthy, express, sans gluten, veggie... Vous pouvez aussi me laisser carte blanche. Les options petit-déjeuner et goûter sont disponibles si besoin.",
      },
      {
        question: 'Combien de temps dure une prestation ?',
        reponse: 'La prestation dure environ 3h, selon le nombre et le type de plats sélectionnés.',
      },
      {
        question: "Combien de temps à l'avance dois-je réserver ?",
        reponse:
          'Contactez-moi dès que possible : nous échangeons sur vos besoins et je vous confirme mes disponibilités.',
      },
      {
        question: 'Dans quelles villes intervenez-vous ?',
        reponse:
          "J'interviens dans la métropole lilloise : La Madeleine, Marcq-en-Barœul, Saint-André-lez-Lille, Marquette-lez-Lille, Bondues, Croix, Mouvaux, Lille... Il n'y a pas de frais de déplacement dans un rayon d'environ 10 km autour de mon domicile. Au-delà, des frais kilométriques de 0,50€ par km s'appliquent. Si vous avez un doute sur votre secteur, contactez-moi directement.",
      },
      {
        question: 'Que se passe-t-il si je ne suis pas chez moi pendant la prestation ?',
        reponse:
          "Il suffit de me laisser un accès à votre domicile (clé, digicode, boîte à clés...) le temps de la prestation. Nous en discutons ensemble en amont pour que tout se passe simplement.",
      },
      {
        question: 'Accompagnez-vous les jeunes parents (pré et post-partum) ?',
        reponse:
          "Oui. Les semaines autour de la naissance sont intenses : je cuisine chez vous des repas faits maison et équilibrés pour prendre soin de la maman et des jeunes parents, avec du temps gagné et la charge mentale du « qu'est-ce qu'on mange ? » en moins.",
        lien: { texte: 'Détail sur la page', label: "L'offre", href: '/offre' },
      },
    ],
  },
  {
    titre: 'Régimes & allergies',
    items: [
      {
        question: 'Prenez-vous en compte les allergies et intolérances ?',
        reponse:
          "Oui, c'est même l'un des points abordés dès notre premier échange. Je m'adapte à vos allergies, intolérances et préférences alimentaires, avec une vraie spécialité pour les recettes sans gluten.",
      },
      {
        question: 'Proposez-vous des plats sans gluten, végétariens ou vegan ?',
        reponse:
          'Oui. Le sans gluten est ma spécialité, et je cuisine aussi sans lactose, végétarien et flexitarien, à index glycémique bas ou vegan.',
        lien: { texte: 'Retrouvez le détail sur la page', label: 'Régimes alimentaires', href: '/regimes-alimentaires' },
      },
      {
        question: "Travaillez-vous dans le respect des normes d'hygiène ?",
        reponse:
          "Oui, je suis formée HACCP (normes d'hygiène alimentaire professionnelles) et je travaille chez vous exactement comme en cuisine professionnelle.",
      },
    ],
  },
  {
    titre: 'Tarifs & engagement',
    items: [
      {
        question: 'Quelles sont les formules proposées ?',
        reponse:
          "Deux formules : Confort (4 plats cuisinés, à partir de 170 €, soit 85 € après crédit d'impôt*) et Sérénité (5 plats cuisinés, à partir de 198 €, soit 99 € après crédit d'impôt*). Les deux incluent une cuisine propre et rangée en fin de prestation.",
        lien: { texte: 'Détail complet sur la page', label: "L'offre", href: '/offre' },
      },
      {
        question: 'Le prix affiché inclut-il les courses ?',
        reponse:
          "Non, le tarif affiché concerne uniquement la prestation de cuisine. Vous pouvez faire vos courses vous-même en amont, ou choisir l'option « je fais vos courses » (+40 €, soit 20 € après crédit d'impôt*). Les courses elles-mêmes ne sont pas éligibles au crédit d'impôt.",
      },
      {
        question: 'Pour combien de personnes sont prévus les plats ?',
        reponse:
          "Les plats sont généreux et pensés pour 4 personnes. Si vous êtes moins nombreux, vous en profitez sur plusieurs repas. Si vous êtes plus nombreux, la préparation demande plus de temps : un supplément de 20 € par personne en plus s'applique au-delà de 4 personnes, soit 10 € après crédit d'impôt*.",
      },
      {
        question: "Puis-je m'abonner pour bénéficier d'une réduction ?",
        reponse:
          "Oui : -8 € par séance sur un rythme de 2 prestations par mois, et -12 € par séance sur un rythme de 4 prestations par mois. Le sans engagement reste possible si vous préférez tester ponctuellement.",
      },
      {
        question: "Comment fonctionne le crédit d'impôt de 50% ?",
        reponse:
          "En tant que prestataire déclarée services à la personne, mes prestations ouvrent droit à un crédit d'impôt de 50%*. Avec l'avance immédiate de l'Urssaf, il est déduit directement du paiement : vous n'avez pas à avancer la somme ni à attendre votre déclaration de revenus.",
        lien: { texte: 'Tous les détails sur la page', label: "Crédit d'impôt", href: '/credit-impot' },
      },
      {
        question: 'Comment obtenir un devis ?',
        reponse: 'Il suffit de me contacter via le bouton « Demander mon devis » ou la',
        lien: { texte: 'page', label: 'Contact', href: '/contact' },
        lienApres: ' Je vous réponds sous 48h.',
      },
      {
        question: 'Puis-je offrir une prestation en bon cadeau ?',
        reponse:
          'Oui, vous pouvez offrir une prestation avec un bon cadeau, par exemple à de futurs parents. Retrouvez toutes les informations sur la',
        lien: { texte: 'page', label: 'Bon cadeau', href: '/bon-cadeau' },
      },
    ],
  },
  {
    titre: 'Pratique',
    items: [
      {
        question: 'Dois-je fournir du matériel de cuisine particulier ?',
        reponse:
          "Non, je m'adapte à votre équipement habituel. Si un ustensile précis venait à manquer pour une recette, nous en discutons en amont.",
      },
      {
        question: 'Que dois-je prévoir avant votre arrivée ?',
        reponse:
          "Prévoyez simplement de la place dans votre réfrigérateur et votre congélateur pour ranger les plats une fois cuisinés. Si vous avez fait vos courses, sortez les produits secs sur le plan de travail et laissez les produits frais au frigo. À la fin, la cuisine est rangée.",
      },
      {
        question: 'Comment sont conservés les plats préparés ?',
        reponse:
          "Les plats sont conditionnés dans des contenants adaptés. Certains sont à consommer dans les premiers jours suivant la prestation, les autres sont à congeler pour être dégustés plus tard. Je vous indique pour chaque plat ce qu'il en est. Je recommande aussi l'achat de contenants en verre avec système de mise sous vide, pour une meilleure conservation.",
      },
      {
        question: 'Comment consommer et réchauffer les plats ?',
        reponse:
          "Vous recevez une fiche avec les indications de consommation de chaque plat. Un plat décongelé ne doit pas être recongelé.",
      },
    ],
  },
];

export const regimes = [
  {
    titre: 'Sans gluten',
    texte:
      "C'est le régime que je pratique moi-même au quotidien. Je connais les bonnes alternatives, les pièges à éviter, et je cuisine des plats sans gluten aussi gourmands que les autres, sans jamais donner l'impression d'un régime de contrainte.",
    icone: 'M5.6 5.6 18.4 18.4',
    iconeCercle: true,
    badge: 'Ma spécialité',
  },
  {
    titre: 'Sans lactose',
    texte:
      "Je m'adapte avec des alternatives végétales et des recettes pensées sans produits laitiers, sans perdre en gourmandise.",
    icone: 'M8 2v4M16 2v4M3 10h18M5 6h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z',
  },
  {
    titre: 'Végétarien & flexitarien',
    texte:
      "Des repas riches en protéines végétales, savoureux et équilibrés, que vous soyez végétarien au quotidien ou simplement en réduction de viande.",
    icone: 'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 3 17 3s.5 5-3 10c0 0 5-2 7-8 0 0 3 12-10 15Z',
  },
  {
    titre: 'Vegan',
    texte:
      "Des repas 100% vegan, pensés pour rester complets et équilibrés, sans aucun produit d'origine animale.",
    icone: 'M12 2 3 7v6c0 5 4 8.5 9 9 5-.5 9-4 9-9V7l-9-5Z',
  },
];

export const regimeClassique = {
  titre: 'Pas de régime particulier ? Aucun problème.',
  texte:
    'Je cuisine aussi une cuisine classique, familiale et gourmande, avec des produits frais et de saison : mijotés, gratinés, plats healthy ou express. Vous choisissez dans la carte du moment, ou vous me laissez carte blanche.',
  icone: 'M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 9.18 0A4 4 0 0 1 18 13.87V21H6Z M6 17h12',
};

export const trustItems = [
  { titre: 'Produits frais', sousTitre: 'de saison' },
  { titre: 'Fait maison', sousTitre: 'avec amour' },
  { titre: 'Sur mesure', sousTitre: 'selon vos goûts' },
];

export const trustMini = [
  'Services à la personne',
  "50% de crédit d'impôt",
  'Formée HACCP',
];

export const beneficesOffre = [
  'Cuisine maison — produits frais et de saison',
  'Plus de temps pour vous, en famille...',
  "Des recettes qui s'adaptent à vos envies",
  "Pas envie de faire les courses ? Je m'en occupe",
];

export const etapesCommentCaMarche = [
  {
    numero: '01',
    titre: 'On fait connaissance',
    texte:
      'Vous remplissez un questionnaire sur vos préférences alimentaires et intolérances puis vous choisissez vos 4 à 5 plats de la semaine dans la carte, avec les options petit-déjeuner et goûter si besoin.',
  },
  {
    numero: '02',
    titre: 'Je prépare tout',
    texte:
      "Je prépare la liste de courses (je peux même m'occuper des courses !) et je viens cuisiner chez vous tous vos repas de la semaine.",
  },
  {
    numero: '03',
    titre: 'Vous profitez',
    texte: '4 à 5 plats faits maison prêts à être dégustés. La semaine est réglée, adieu la charge mentale !',
  },
];

export const advantageItems = [
  {
    titre: '5h de temps retrouvé',
    soustitre: 'pour vous, pour votre famille',
    icone: 'M12 2c-4 3-7 7-7 11a7 7 0 0 0 14 0c0-4-3-8-7-11Z M8 15c1 2 3 3 4 3',
  },
  {
    titre: 'Fini la charge mentale',
    soustitre: 'adieu le "on mange quoi ce soir ?"',
    icone:
      'M9.5 2A5.5 5.5 0 0 0 4 7.5v.379a5.5 5.5 0 0 0 0 8.242V16.5A5.5 5.5 0 0 0 9.5 22h.5v-2.5 M14.5 2A5.5 5.5 0 0 1 20 7.5v.379a5.5 5.5 0 0 1 0 8.242V16.5A5.5 5.5 0 0 1 14.5 22H14v-2.5 M10 19.5h4',
  },
  {
    titre: "50% de crédit d'impôt",
    soustitre: 'sur vos repas',
    icone: 'M19 5 5 19 M6.5 6.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z M17.5 17.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  },
  {
    titre: 'Repas sains et gourmands',
    soustitre: 'qui s\'adaptent à vos préférences',
    icone:
      'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z',
  },
];

export const profilsOffre = [
  {
    titre: 'Familles',
    pain: 'Le soir, vous passez en moyenne 1h à cuisiner : du temps pris sur celui avec vos enfants.',
    solutionAvant: 'Avec La mère Simone, plus besoin de cuisiner : vous réchauffez, vous mangez, et vous profitez ',
    solutionStrong: 'en famille',
    solutionApres: '.',
    icone: 'M3 21V10l9-6 9 6v11 M9 21v-6h6v6',
  },
  {
    titre: 'Entrepreneurs & actifs',
    pain: "Journées à mille à l'heure, beaucoup de travail : le soir, vous voulez enfin souffler.",
    solutionAvant: "Je m'occupe de vos repas de la semaine pour que vous ",
    solutionStrong: 'gagniez du temps pour vous',
    solutionApres: ', sans sacrifier une alimentation saine.',
    icone: 'M2 7h20v14H2z M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16',
  },
  {
    titre: 'Personnes âgées',
    pain: "Des difficultés à préparer vos repas, ou simplement l'envie d'une présence pour papoter ?",
    solutionAvant: 'Je viens cuisiner chez vous avec plaisir, et je peux aussi ',
    solutionStrong: 'faire vos courses',
    solutionApres: ' si besoin.',
    icone: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z',
  },
];

export const profilBonCadeau = {
  titre: 'Bon cadeau',
  texte:
    "Offrez une prestation de batchcooking à domicile pour une naissance, un anniversaire, ou simplement pour le plaisir d'offrir. Je cuisine chez la personne que vous gâtez : elle profite de repas faits maison et de temps gagné. Un cadeau qui convient notamment aux futurs et jeunes parents, avant ou après la naissance.",
};

export const engagementModes = [
  { id: 'ponctuel', label: 'Sans engagement', remise: null },
  { id: 'mensuel2', label: '2x / mois', remise: '-8 €/séance' },
  { id: 'mensuel4', label: '4x / mois', remise: '-12 €/séance' },
] as const;

export const engagementSavingsLabel: Record<string, string> = {
  mensuel2: 'Engagement 2 séances/mois',
  mensuel4: 'Engagement 4 séances/mois — meilleur prix',
};

export const formules = [
  {
    id: 'confort',
    nom: 'Formule Confort',
    nbPlats: 4,
    nbPortions: 4,
    prix: { ponctuel: { client: 85, avant: 170 }, mensuel2: { client: 81, avant: 162 }, mensuel4: { client: 79, avant: 158 } },
    avantages: ['4 plats cuisinés, 4 portions chacun', 'Une cuisine propre et rangée'],
  },
  {
    id: 'serenite',
    nom: 'Formule Sérénité',
    nbPlats: 5,
    nbPortions: 4,
    prix: { ponctuel: { client: 99, avant: 198 }, mensuel2: { client: 95, avant: 190 }, mensuel4: { client: 93, avant: 186 } },
    avantages: ['5 plats cuisinés, 4 portions chacun', 'Une cuisine propre et rangée'],
  },
] as const;

export const optionsFormules = [
  { label: 'Je fais vos courses', prix: "+40 €, soit 20 € après crédit d'impôt*" },
  { label: 'Goûter, petit-déjeuner', prix: "+15 € par recette, soit 7,50 € après crédit d'impôt*" },
];

export const parcours = [
  {
    titre: 'CAP Cuisine, Major de Promo',
    soustitre: 'Ecole Hôtelière de Cannes',
    icone: '/images/icons/cap.png',
  },
  {
    titre: 'Formation HACCP',
    soustitre: "Normes d'hygiène alimentaire professionnelles",
    icone: '/images/icons/spray.png',
  },
  {
    titre: 'Restaurants gastronomiques + traiteur',
    soustitre: 'Expérience en cuisine professionnelle',
    icone: '/images/icons/chefhat.png',
  },
  {
    titre: 'Chef de produit culinaire',
    soustitre: 'Box de recettes à domicile',
    icone: '/images/icons/bowl.png',
  },
  {
    titre: 'Créatrice de contenu culinaire',
    soustitre: 'Magazine de cuisine',
    icone: '/images/icons/newspaper.png',
  },
];

export const valeursCuisine = [
  {
    titre: 'Fait avec amour',
    texte: "J'adore faire plaisir et rendre service. Chez vous, je cuisine comme je le ferais pour ma propre famille.",
    icone: 'M12 21s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.4-7 10-7 10Z',
  },
  {
    titre: 'Bon pour le corps',
    texte: 'Produits frais, de saison, cuisinés sans superflu. Et une vraie spécialité pour les recettes sans gluten.',
    icone: 'M4 11h16a8 8 0 0 1-7 8h-2a8 8 0 0 1-7-8Z M8 11c0-3 1.5-5 2-6M12 11c0-3.5.5-5.5 1.5-7M16 11c0-2.5-.5-4-1.5-5.5',
  },
  {
    titre: 'Bon pour la tête',
    texte: "Manger bien sans y penser, c'est un luxe que vous méritez. Je m'occupe de tout pour que vous profitiez.",
    icone: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.5.5.8 1 .9 1.7l.1.8h6l.1-.8c.1-.7.4-1.2.9-1.7A6 6 0 0 0 12 3Z',
  },
];

export const blogArticles = [
  {
    tag: 'Astuces batchcooking',
    title: '5 astuces pour réussir son batchcooking du dimanche',
    excerpt:
      'Planification, courses, cuisson, conservation : les bons réflexes pour cuisiner efficacement et sans stress.',
    date: '4 septembre 2026',
    dateIso: '2026-09-04',
    readTime: '5 min',
    slug: '5-astuces-batchcooking-dimanche',
  },
];
