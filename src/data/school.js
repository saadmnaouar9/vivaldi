/**
 * Single source of truth for school information.
 *
 * RULE: only put VERIFIED facts here. Anything `null` / empty is simply not
 * rendered (or shows a graceful empty state) – nothing is invented.
 * To go live, fill in the fields marked TODO and the site updates everywhere.
 */
export const school = {
  name: 'Groupe Scolaire Galilée – Vivaldi – Jean Mermoz',
  short: 'Galilée · Vivaldi · Jean Mermoz',
  // Wording taken from the school's existing website (vivaldi-galilee-jm.com)
  tagline: 'Entre inspiration, savoir et créativité',
  pillars: ['Art', 'Science', 'Transmission'],
  website: 'https://vivaldi-galilee-jm.com/',
  facebook: { url: null }, // TODO: official Facebook page URL (enables the Facebook button)
  instagram: {
    url: 'https://www.instagram.com/galileevivaldijm/',
    handle: '@galileevivaldijm',
    // Public profile figures read from the profile page on 5 Dec 2026
    posts: 151,
    followers: 2517,
  },
  // TODO: fill from official sources. While null, the UI hides them.
  contact: {
    address: null, // e.g. '12 rue …, 69000 Lyon'
    phone: null, // e.g. '+33 4 00 00 00 00'
    email: null, // enables the contact & pre-registration forms (mailto)
    hours: null,
    whatsapp: null, // digits only with country code, e.g. '212600000000' (enables the WhatsApp button)
  },
}

/**
 * TODO: confirm with the school which cycles are really offered.
 * Remove an entry here and its page, nav link and card disappear.
 * Descriptions are deliberately generic (educational aims, no programme claims).
 */
export const cycles = [
  {
    slug: 'maternelle',
    name: 'Maternelle',
    ages: 'Les premiers pas',
    short: 'Éveiller la curiosité, le langage et l’autonomie dans un cadre rassurant et bienveillant.',
    intro: 'La maternelle est le premier chapitre de la scolarité : on y découvre le plaisir d’apprendre, la vie en groupe et la confiance en soi.',
    points: ['Découverte du langage et des premiers apprentissages', 'Éveil artistique, musical et sensoriel', 'Autonomie et vie en collectivité', 'Dialogue régulier avec les familles'],
  },
  {
    slug: 'primaire',
    name: 'Primaire',
    ages: 'Les fondamentaux',
    short: 'Installer solidement la lecture, l’écriture et le calcul, tout en cultivant la curiosité de chacun.',
    intro: 'L’école primaire pose les fondations : maîtrise des savoirs fondamentaux, goût de l’effort et ouverture sur le monde.',
    points: ['Lecture, écriture et mathématiques', 'Découverte des sciences et des arts', 'Méthode de travail et prise de parole', 'Suivi attentif de chaque élève'],
  },
  {
    slug: 'college',
    name: 'Collège',
    ages: 'Grandir et s’affirmer',
    short: 'Consolider les acquis, développer l’esprit critique et accompagner la construction de la personnalité.',
    intro: 'Le collège accompagne un âge charnière : approfondissement des disciplines, méthode, esprit critique et premières réflexions d’orientation.',
    points: ['Approfondissement des disciplines', 'Méthodologie et autonomie de travail', 'Projets collectifs et ouverture culturelle', 'Accompagnement à l’orientation'],
  },
  {
    slug: 'lycee',
    name: 'Lycée',
    ages: 'Préparer l’avenir',
    short: 'Préparer les examens et construire un projet d’études ambitieux, avec exigence et accompagnement.',
    intro: 'Le lycée prépare à la réussite aux examens et à la poursuite d’études, avec un accompagnement dans les choix qui comptent.',
    points: ['Préparation aux examens', 'Accompagnement des choix d’orientation', 'Travail en autonomie et esprit de synthèse', 'Préparation à l’enseignement supérieur'],
  },
]

/**
 * TODO: real school news. Each item:
 * { slug, title, date: '2026-09-01', category: 'Vie scolaire', excerpt, image: '/images/…', body: ['paragraph', …] }
 * While empty, the UI shows an Instagram call-to-action instead of fake articles.
 */
export const news = []

/** Authentic media currently available (from the school's website). */
export const photos = {
  classroom: { src: '/images/classroom.jpg', sm: '/images/classroom-sm.jpg', alt: 'Une salle de classe lumineuse où une enseignante présente à des élèves équipés d’ordinateurs', w: 1600, h: 896 },
  teacher: { src: '/images/teacher.jpg', sm: '/images/teacher-sm.jpg', alt: 'Une enseignante accompagnant deux élèves penchées sur un livre', w: 683, h: 1024 },
  music: { src: '/images/music.jpg', sm: '/images/music-sm.jpg', alt: 'Illustration d’un cours de piano : un enfant et sa professeure sourient devant la partition', w: 1200, h: 672 },
  students: { src: '/images/students.jpg', sm: '/images/students-sm.jpg', alt: 'Des élèves travaillent ensemble autour d’une table, ordinateur et livres ouverts', w: 1200, h: 672 },
  tablet: { src: '/images/tablet.jpg', sm: '/images/tablet-sm.jpg', alt: 'Une élève consulte une tablette dans une lumière douce', w: 1200, h: 672 },
  collab: { src: '/images/collab.jpg', sm: '/images/collab-sm.jpg', alt: 'Des élèves en uniforme échangent autour d’une table de travail', w: 1264, h: 848 },
  digital: { src: '/images/digital.jpg', sm: '/images/digital-sm.jpg', alt: 'Des élèves travaillent sur ordinateur et tablette pendant qu’un camarade présente une carte au tableau numérique', w: 1264, h: 848 },
  arts: { src: '/images/arts.jpg', sm: '/images/arts-sm.jpg', alt: 'Un atelier de musique et de peinture : guitare, piano et chevalets', w: 1264, h: 848 },
  artsSlide: { src: '/images/arts-slide.jpg', sm: '/images/arts-slide-sm.jpg', alt: 'Des élèves en atelier musique et arts : percussions, peinture sur chevalet et piano, avec leur enseignante', w: 1672, h: 941 },
  collabSlide: { src: '/images/collab-slide.jpg', sm: '/images/collab-slide-sm.jpg', alt: 'Des élèves travaillent ensemble autour d’une grande table, accompagnés par leur enseignante', w: 1672, h: 941 },
  lessonSlide: { src: '/images/lesson-slide.jpg', sm: '/images/lesson-slide-sm.jpg', alt: 'Une enseignante présente un cours devant un écran interactif pendant que des élèves lèvent la main', w: 1672, h: 941 },
  digitalSlide: { src: '/images/digital-slide.jpg', sm: '/images/digital-slide-sm.jpg', alt: 'Un enseignant accompagne deux élèves devant un ordinateur portable, pendant que d’autres travaillent sur tablette', w: 1672, h: 941 },
  approach: { src: '/images/approach.jpg', sm: '/images/approach-sm.jpg', alt: 'Une enseignante souriante accompagne une élève qui écrit, dans une salle de classe lumineuse', w: 1672, h: 941 },
  formSide: { src: '/images/form-side.jpg', sm: '/images/form-side-sm.jpg', alt: 'Une enseignante souriante aide un jeune garçon qui écrit dans son cahier', w: 1254, h: 1254 },
  maternelle: { src: '/images/maternelle.jpg', sm: '/images/maternelle-sm.jpg', alt: 'Une enseignante et de jeunes enfants jouent avec des blocs de bois dans une salle de maternelle lumineuse', w: 1672, h: 941 },
  primaire: { src: '/images/primaire.jpg', sm: '/images/primaire-sm.jpg', alt: 'Une enseignante accompagne un élève pendant que d’autres travaillent avec des livres et du matériel de manipulation', w: 1672, h: 941 },
  college: { src: '/images/college.jpg', sm: '/images/college-sm.jpg', alt: 'Des collégiens en blouse de protection réalisent une expérience de chimie avec leur enseignante', w: 1672, h: 941 },
  lycee: { src: '/images/lycee.jpg', sm: '/images/lycee-sm.jpg', alt: 'Une enseignante échange avec des lycéens autour d’un ordinateur dans une salle lumineuse', w: 1672, h: 941 },
  artsGallery: { src: '/images/arts-gallery.jpg', sm: '/images/arts-gallery-sm.jpg', alt: 'Des élèves peignent, jouent de la guitare, du violon et du piano dans un atelier artistique lumineux', w: 1672, h: 941 },
  collabGallery: { src: '/images/collab-gallery.jpg', sm: '/images/collab-gallery-sm.jpg', alt: 'Des lycéens échangent et travaillent ensemble autour d’une table avec un ordinateur', w: 1672, h: 941 },
  teacherGallery: { src: '/images/teacher-gallery.jpg', sm: '/images/teacher-gallery-sm.jpg', alt: 'Une enseignante souriante accompagne un élève qui écrit dans son cahier', w: 1672, h: 941 },
  digitalGallery: { src: '/images/digital-gallery.jpg', sm: '/images/digital-gallery-sm.jpg', alt: 'Des lycéens travaillent sur un ordinateur et une tablette avec leur enseignante', w: 1671, h: 941 },
  campusNew: { src: '/images/campus-new.jpg', sm: '/images/campus-new-sm.jpg', alt: 'Des élèves et une enseignante marchent vers l’entrée lumineuse du bâtiment de l’école', w: 1672, h: 941 },
  events: { src: '/images/events.jpg', sm: '/images/events-sm.jpg', alt: 'Des élèves et une enseignante en fête à l’école : jeux d’adresse, ballons et stands colorés', w: 1672, h: 941 },
  sport: { src: '/images/sport.jpg', sm: '/images/sport-sm.jpg', alt: 'Des élèves jouent au football sur un terrain, encouragés par leur professeur de sport', w: 1672, h: 941 },
  digitalLife: { src: '/images/digital-life.jpg', sm: '/images/digital-life-sm.jpg', alt: 'Des élèves programment sur ordinateur et tablette dans une classe équipée, avec un petit robot sur la table', w: 1671, h: 941 },
  artsLife: { src: '/images/arts-life.jpg', sm: '/images/arts-life-sm.jpg', alt: 'Un atelier de musique et de peinture : piano, tambourin, guitare et chevalet, avec leur enseignante', w: 1672, h: 941 },
  collabLife: { src: '/images/collab-life.jpg', sm: '/images/collab-life-sm.jpg', alt: 'Des élèves construisent ensemble des maquettes en carton autour d’une grande table, guidés par leur enseignante', w: 1672, h: 941 },
  campus: { src: '/images/campus.jpg', sm: '/images/campus-sm.jpg', alt: 'Des élèves en uniforme marchent avec une enseignante devant le bâtiment de l’école', w: 792, h: 990 },
  lesson: { src: '/images/lesson-new.jpg', sm: '/images/lesson-new-sm.jpg', alt: 'Des lycéens suivent un cours, certains lèvent la main, face à leur enseignante souriante', w: 1672, h: 941 },
}

export const nav = [
  { label: 'Accueil', to: '/' },
  { label: 'Notre Établissement', to: '/etablissement' },
  { label: 'Nos Cycles', to: '/cycles', children: true },
  { label: 'Vie Scolaire', to: '/vie-scolaire' },
  { label: 'Activités', to: '/activites' },
  { label: 'Actualités', to: '/actualites' },
  { label: 'Contact', to: '/contact' },
]
