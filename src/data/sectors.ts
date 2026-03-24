import type { Sector } from '@/types'

export const defaultSectors: Sector[] = [
  {
    id: 'sector-retail',
    name: 'Retail',
    competencies: [
      {
        id: 'comp-1',
        name: "Leadership d'équipe",
        description: "Capacité à inspirer, motiver et guider les membres de l'équipe vers les objectifs communs",
        questions: [
          { id: 'q-1-1', label: "Fixe une vision claire et la communique à l'équipe" },
          { id: 'q-1-2', label: 'Délègue efficacement les responsabilités' },
          { id: 'q-1-3', label: "Motive et encourage l'équipe au quotidien" },
        ],
      },
      {
        id: 'comp-2',
        name: 'Gestion de la performance',
        description: 'Aptitude à définir des objectifs clairs, suivre les indicateurs clés et améliorer les résultats',
        questions: [
          { id: 'q-2-1', label: 'Définit des objectifs SMART pour chaque collaborateur' },
          { id: 'q-2-2', label: 'Suit régulièrement les indicateurs de performance' },
          { id: 'q-2-3', label: 'Donne un feedback constructif et régulier' },
        ],
      },
      {
        id: 'comp-3',
        name: 'Communication',
        description: "Qualité des échanges avec l'équipe, la hiérarchie et les partenaires commerciaux",
        questions: [
          { id: 'q-3-1', label: "Communique clairement les consignes et attentes" },
          { id: 'q-3-2', label: "Pratique l'écoute active avec ses collaborateurs" },
          { id: 'q-3-3', label: "Adapte sa communication selon les interlocuteurs" },
          { id: 'q-3-4', label: "Anime efficacement les réunions d'équipe" },
        ],
      },
      {
        id: 'comp-4',
        name: 'Orientation client',
        description: "Focus sur la satisfaction client et la qualité de l'expérience en point de vente",
        questions: [
          { id: 'q-4-1', label: "Place la satisfaction client au cœur des décisions" },
          { id: 'q-4-2', label: "Traite les réclamations avec professionnalisme" },
          { id: 'q-4-3', label: "Forme l'équipe aux standards de service client" },
        ],
      },
      {
        id: 'comp-5',
        name: 'Gestion opérationnelle',
        description: 'Maîtrise des opérations quotidiennes : logistique, stocks, planification des équipes',
        questions: [
          { id: 'q-5-1', label: 'Organise efficacement le planning des équipes' },
          { id: 'q-5-2', label: 'Gère les stocks et approvisionnements de manière optimale' },
          { id: 'q-5-3', label: "Assure le bon fonctionnement quotidien du point de vente" },
        ],
      },
      {
        id: 'comp-6',
        name: 'Développement des talents',
        description: 'Capacité à former, accompagner et faire progresser les collaborateurs',
        questions: [
          { id: 'q-6-1', label: "Identifie les besoins en formation de chaque collaborateur" },
          { id: 'q-6-2', label: "Accompagne la montée en compétences de l'équipe" },
          { id: 'q-6-3', label: "Favorise l'autonomie et la prise d'initiative" },
        ],
      },
      {
        id: 'comp-7',
        name: 'Prise de décision',
        description: 'Aptitude à analyser les situations et prendre des décisions adaptées rapidement',
        questions: [
          { id: 'q-7-1', label: "Analyse les situations avant d'agir" },
          { id: 'q-7-2', label: 'Prend des décisions adaptées en situation de pression' },
          { id: 'q-7-3', label: 'Assume la responsabilité de ses décisions' },
        ],
      },
      {
        id: 'comp-8',
        name: 'Adaptabilité',
        description: "Capacité à s'ajuster aux changements, gérer l'incertitude et innover dans les pratiques",
        questions: [
          { id: 'q-8-1', label: "S'adapte rapidement aux changements d'organisation" },
          { id: 'q-8-2', label: 'Gère efficacement les imprévus' },
          { id: 'q-8-3', label: "Propose des améliorations et des idées nouvelles" },
        ],
      },
    ],
  },
  {
    id: 'sector-restauration',
    name: 'Restauration',
    competencies: [
      {
        id: 'comp-r-1',
        name: 'Gestion de cuisine',
        description: "Organisation et supervision de la production culinaire",
        questions: [
          { id: 'q-r1-1', label: "Organise le travail en cuisine de manière efficace" },
          { id: 'q-r1-2', label: "Veille à la qualité et à la régularité des plats" },
          { id: 'q-r1-3', label: "Gère les temps de préparation et le service en simultané" },
        ],
      },
      {
        id: 'comp-r-2',
        name: 'Hygiène & HACCP',
        description: "Respect des normes d'hygiène et de sécurité alimentaire",
        questions: [
          { id: 'q-r2-1', label: "Applique rigoureusement les protocoles HACCP" },
          { id: 'q-r2-2', label: "Contrôle la chaîne du froid et les températures" },
          { id: 'q-r2-3', label: "Forme l'équipe aux bonnes pratiques d'hygiène" },
        ],
      },
      {
        id: 'comp-r-3',
        name: 'Service en salle',
        description: "Qualité de l'accueil et du service aux clients",
        questions: [
          { id: 'q-r3-1', label: "Assure un accueil chaleureux et professionnel" },
          { id: 'q-r3-2', label: "Coordonne le service entre salle et cuisine" },
          { id: 'q-r3-3', label: "Gère les demandes spéciales et les allergies" },
        ],
      },
      {
        id: 'comp-r-4',
        name: 'Gestion des stocks',
        description: "Maîtrise des approvisionnements et réduction des pertes",
        questions: [
          { id: 'q-r4-1', label: "Passe les commandes fournisseurs de manière anticipée" },
          { id: 'q-r4-2', label: "Contrôle les livraisons et les DLC" },
          { id: 'q-r4-3', label: "Minimise le gaspillage alimentaire" },
        ],
      },
      {
        id: 'comp-r-5',
        name: 'Management de brigade',
        description: "Encadrement et animation de l'équipe de restauration",
        questions: [
          { id: 'q-r5-1', label: "Répartit les postes en fonction des compétences" },
          { id: 'q-r5-2', label: "Maintient la cohésion d'équipe sous pression" },
          { id: 'q-r5-3', label: "Gère les conflits au sein de la brigade" },
        ],
      },
      {
        id: 'comp-r-6',
        name: 'Relation client',
        description: "Capacité à fidéliser et satisfaire la clientèle",
        questions: [
          { id: 'q-r6-1', label: "Personnalise l'expérience pour les clients réguliers" },
          { id: 'q-r6-2', label: "Gère les réclamations avec diplomatie" },
          { id: 'q-r6-3', label: "Recueille et exploite les retours clients" },
        ],
      },
      {
        id: 'comp-r-7',
        name: 'Gestion financière',
        description: "Pilotage des coûts et de la rentabilité",
        questions: [
          { id: 'q-r7-1', label: "Maîtrise le ratio matières premières / chiffre d'affaires" },
          { id: 'q-r7-2', label: "Optimise la carte en fonction de la rentabilité" },
          { id: 'q-r7-3', label: "Suit le budget et les objectifs financiers" },
        ],
      },
      {
        id: 'comp-r-8',
        name: 'Adaptabilité',
        description: "Capacité à gérer les imprévus et adapter l'offre",
        questions: [
          { id: 'q-r8-1', label: "Réagit efficacement aux coups de feu en service" },
          { id: 'q-r8-2', label: "Adapte le menu en fonction des disponibilités" },
          { id: 'q-r8-3', label: "Gère les variations de fréquentation" },
        ],
      },
    ],
  },
  {
    id: 'sector-hotellerie',
    name: 'Hôtellerie',
    competencies: [
      {
        id: 'comp-h-1',
        name: 'Accueil & Réception',
        description: "Qualité de l'accueil, du check-in au check-out",
        questions: [
          { id: 'q-h1-1', label: "Accueille les clients avec professionnalisme et chaleur" },
          { id: 'q-h1-2', label: "Gère efficacement les procédures de check-in/check-out" },
          { id: 'q-h1-3', label: "Traite les demandes et requêtes avec réactivité" },
        ],
      },
      {
        id: 'comp-h-2',
        name: 'Housekeeping',
        description: "Gestion de la propreté et de l'entretien des chambres",
        questions: [
          { id: 'q-h2-1', label: "Maintient des standards de propreté élevés" },
          { id: 'q-h2-2', label: "Organise et planifie le travail des équipes d'étage" },
          { id: 'q-h2-3', label: "Contrôle la qualité des chambres avant mise en service" },
        ],
      },
      {
        id: 'comp-h-3',
        name: 'Revenue Management',
        description: "Optimisation du taux d'occupation et des revenus",
        questions: [
          { id: 'q-h3-1', label: "Adapte la politique tarifaire selon la demande" },
          { id: 'q-h3-2', label: "Analyse les taux d'occupation et les tendances" },
          { id: 'q-h3-3', label: "Optimise la distribution sur les différents canaux" },
        ],
      },
      {
        id: 'comp-h-4',
        name: 'Expérience client',
        description: "Création d'une expérience mémorable pour les hôtes",
        questions: [
          { id: 'q-h4-1', label: "Anticipe les besoins des clients" },
          { id: 'q-h4-2', label: "Personnalise le séjour des clients fidèles" },
          { id: 'q-h4-3', label: "Gère les situations délicates avec professionnalisme" },
          { id: 'q-h4-4', label: "Exploite les avis clients pour améliorer le service" },
        ],
      },
      {
        id: 'comp-h-5',
        name: "Management d'équipe",
        description: "Animation et coordination des différents services",
        questions: [
          { id: 'q-h5-1', label: "Coordonne les équipes entre les différents services" },
          { id: 'q-h5-2', label: "Planifie les effectifs en fonction de l'activité" },
          { id: 'q-h5-3', label: "Développe les compétences de son équipe" },
        ],
      },
      {
        id: 'comp-h-6',
        name: 'Communication multilingue',
        description: "Capacité à communiquer avec une clientèle internationale",
        questions: [
          { id: 'q-h6-1', label: "Communique efficacement en plusieurs langues" },
          { id: 'q-h6-2', label: "Adapte sa communication aux cultures différentes" },
          { id: 'q-h6-3', label: "Maîtrise le vocabulaire professionnel hôtelier" },
        ],
      },
      {
        id: 'comp-h-7',
        name: 'Gestion opérationnelle',
        description: "Pilotage des opérations quotidiennes de l'établissement",
        questions: [
          { id: 'q-h7-1', label: "Assure le bon fonctionnement des installations" },
          { id: 'q-h7-2', label: "Gère les prestataires et fournisseurs externes" },
          { id: 'q-h7-3', label: "Respecte les normes de sécurité et réglementation" },
        ],
      },
      {
        id: 'comp-h-8',
        name: 'Qualité & Standards',
        description: "Maintien et amélioration des standards de qualité",
        questions: [
          { id: 'q-h8-1', label: "Applique et fait respecter les standards de l'établissement" },
          { id: 'q-h8-2', label: "Met en place des processus d'amélioration continue" },
          { id: 'q-h8-3', label: "Prépare et accompagne les audits qualité" },
        ],
      },
    ],
  },
]
