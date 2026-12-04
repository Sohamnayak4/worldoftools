import type { UiText } from "./types";

// Lookup for the nouns the tool panel uses. Keys are the English nouns.
type NounText = {
  drop1: string;
  dropMany: string;
  choose1: string;
  chooseMany: string;
  wrongMessage: string;
  wrongHint: string;
  cannotOpen: string;
};

const nouns: Record<string, NounText> = {
  video: {
    drop1: "Déposez une vidéo ici",
    dropMany: "Déposez des vidéos ici",
    choose1: "Choisir une vidéo",
    chooseMany: "Choisir des vidéos",
    wrongMessage: "Ce fichier n'est pas une vidéo.",
    wrongHint: "Choisissez une vidéo, comme un MP4 ou un MOV.",
    cannotOpen: "Cette vidéo n'a pas pu être ouverte.",
  },
  PDF: {
    drop1: "Déposez un PDF ici",
    dropMany: "Déposez des fichiers PDF ici",
    choose1: "Choisir un PDF",
    chooseMany: "Choisir des fichiers PDF",
    wrongMessage: "Ce fichier n'est pas un PDF.",
    wrongHint: "Choisissez un document .pdf.",
    cannotOpen: "Ce PDF n'a pas pu être ouvert.",
  },
  image: {
    drop1: "Déposez une image ici",
    dropMany: "Déposez des images ici",
    choose1: "Choisir une image",
    chooseMany: "Choisir des images",
    wrongMessage: "Ce fichier n'est pas une image.",
    wrongHint: "Choisissez une photo JPG ou PNG.",
    cannotOpen: "Cette image n'a pas pu être ouverte.",
  },
  "HEIC photo": {
    drop1: "Déposez une photo HEIC ici",
    dropMany: "Déposez des photos HEIC ici",
    choose1: "Choisir une photo HEIC",
    chooseMany: "Choisir des photos HEIC",
    wrongMessage: "Ce fichier n'est pas une photo HEIC.",
    wrongHint: "Choisissez une photo .heic prise avec un iPhone.",
    cannotOpen: "Cette photo HEIC n'a pas pu être ouverte.",
  },
};

const fallback: NounText = {
  drop1: "Déposez un fichier ici",
  dropMany: "Déposez des fichiers ici",
  choose1: "Choisir un fichier",
  chooseMany: "Choisir des fichiers",
  wrongMessage: "Ce fichier n'est pas du bon type.",
  wrongHint: "Choisissez un autre fichier.",
  cannotOpen: "Ce fichier n'a pas pu être ouvert.",
};

const fr: UiText = {
  promise: "Vos fichiers ne quittent jamais votre appareil.",
  searchTools: "Rechercher des outils",
  homeSearchPlaceholder: "Rechercher des outils, par exemple discord ou heic",
  noToolsMatchHome: "Aucun outil ne correspond à cette recherche. Essayez un mot plus court.",
  noToolsMatch: "Aucun outil ne correspond. Essayez un mot plus court.",
  toolsMatch: (count) =>
    `${count} ${count === 1 ? "outil correspond" : "outils correspondent"}.`,
  openMenu: "Ouvrir le menu",
  menu: "Menu",
  closeMenu: "Fermer le menu",
  toolsHeading: "Outils",
  recent: "Récents",
  clear: "Effacer",
  allInCategory: (label) => `Tous les outils ${label.toLowerCase()}`,
  lightTheme: "Thème clair",
  darkTheme: "Thème sombre",
  allTools: "Tous les outils",
  fileSizeLimits: "Limites de taille des fichiers",
  about: "À propos",
  privacy: "Confidentialité",
  advertise: "Publicité",
  madeBy: "Réalisé par",
  language: "Langue",
  allToolsInEnglish: (count) => `Les ${count} outils en anglais`,
  categories: {
    video: "Vidéo",
    audio: "Audio",
    image: "Image",
    pdf: "PDF",
    text: "Texte",
    developer: "Développement",
    utility: "Utilitaires",
  },
  howItWorks: "Comment ça marche",
  facts: "Repères",
  questions: "Questions",
  relatedTools: "Outils associés",
  source: "Source",
  alsoIn: "Cette page en",
  startWith: "Commencer avec",
  limitsOf: (platform) => `Limites de ${platform}`,
  what: "Quoi",
  limit: "Limite",
  officialPage: "Page officielle",
  checked: "Vérifié",
  ifTooBig: "Si votre fichier est trop volumineux",
  otherLimits: "Autres limites de plateformes",
  gaugeLimit: (limit) => `Limite ${limit}`,
  gaugeNoFile: (limit) => `Limite ${limit}. Aucun fichier choisi pour le moment.`,
  gaugeOver: (size, limit) => `${size}. Dépasse la limite de ${limit}.`,
  gaugeFits: (size, limit) => `${size}. Respecte la limite de ${limit}.`,
  dropPrompt: "Déposez ici un fichier pour voir les outils compatibles.",
  dropStays: "Il reste sur votre appareil.",
  chooseFile: "Choisir un fichier",
  shortcutOpen: "Raccourci : Ctrl O, ou Cmd O sur un Mac",
  dropFiles: (count, size) => `${count} fichiers, ${size}`,
  dropToolsWork: (tools, files) =>
    `${tools} ${tools === 1 ? "outil fonctionne" : "outils fonctionnent"} avec ${files === 1 ? "ce fichier" : "ces fichiers"}. Choisissez-en un : ${files === 1 ? "le fichier s'ouvre" : "les fichiers s'ouvrent"} dedans.`,
  dropNoneTogether:
    "Aucun outil ici ne prend ces fichiers ensemble. Déposez un fichier à la fois pour voir les outils de chacun.",
  dropNoneFor: (kinds) =>
    `Aucun outil ici ne fonctionne encore avec ${kinds ? `des fichiers ${kinds}` : "ce fichier"}. Essayez un fichier vidéo, audio, image ou PDF.`,
  noun: (input) => {
    const t = nouns[input.noun] ?? fallback;
    return {
      drop: input.multiple ? t.dropMany : t.drop1,
      choose: input.multiple ? t.chooseMany : t.choose1,
      wrongType: { message: t.wrongMessage, hint: t.wrongHint },
      cannotOpen: t.cannotOpen,
    };
  },
  emptyFile: {
    message: "Ce fichier est vide. Il fait 0 octet.",
    hint: "Il n'a peut-être pas fini d'être téléchargé ou enregistré. Choisissez un autre fichier.",
  },
  tooBig: (size, cap, phone) => ({
    message: `Ce fichier fait ${size}. Cet outil accepte les fichiers jusqu'à ${cap}${phone ? " sur un téléphone" : ""}.`,
    hint: phone
      ? "Les gros fichiers prennent trop de temps sur un téléphone, et le navigateur peut fermer l'onglet. Utilisez un ordinateur pour ce fichier ou choisissez un fichier plus petit."
      : "Les gros fichiers prennent trop de temps à être traités dans un navigateur. Choisissez un fichier plus petit.",
  }),
  tooMany: (count, max) => ({
    message: `Vous avez ${count} fichiers. Cet outil accepte jusqu'à ${max} à la fois.`,
    hint: `Choisissez ${max} fichiers ou moins, puis traitez le reste en second lot.`,
  }),
  seconds: (seconds) => {
    if (seconds < 1.5) return "1 seconde";
    if (seconds < 60) return `${Math.round(seconds)} secondes`;
    const minutes = Math.floor(seconds / 60);
    return `${minutes} min ${Math.round(seconds - minutes * 60)} s`;
  },
  imageOf: (index, total) => `Image ${index} sur ${total}`,
  cancelledOne: "Annulé. Votre fichier n'a pas été modifié.",
  cancelledMany: "Annulé. Vos fichiers n'ont pas été modifiés.",
  noneProcessed: {
    message: "Aucune des images n'a pu être traitée.",
    hint: "Les fichiers sont peut-être endommagés ou dans un format que ce navigateur ne peut pas ouvrir. Essayez d'abord de les enregistrer en JPG ou PNG.",
  },
  batchDone: (done, total) => `${done} images sur ${total} prêtes, dans un ZIP.`,
  couldNotOpen: (names, more) =>
    `Impossible d'ouvrir ${names}${more > 0 ? ` et ${more} de plus` : ""}. Essayez d'abord d'enregistrer ces fichiers en JPG.`,
  cannotOpenHint:
    "Le fichier est peut-être endommagé, ou il n'a pas de largeur ni de hauteur définies.",
  somethingWrong: {
    message: "Une erreur s'est produite pendant le traitement de votre fichier.",
    hint: "Réessayez. Si le problème persiste, rechargez la page.",
  },
  pickedMany: (count, size) => `${count} fichiers choisis. ${size}.`,
  pickedOne: (name, size) => `${name} choisi. ${size}.`,
  working: "Traitement en cours",
  doneStatus: (size) => `Terminé. Le résultat fait ${size}.`,
  or: "ou",
  capsMany: (maxFiles, max, phoneMax) =>
    `Jusqu'à ${maxFiles} fichiers à la fois. Chacun peut aller jusqu'à ${max} sur un ordinateur${phoneMax !== undefined ? ` et ${phoneMax} sur un téléphone` : ""}, car votre appareil fait le travail.`,
  capsPhone: (max, phoneMax) =>
    `Jusqu'à ${max} sur un ordinateur et ${phoneMax} sur un téléphone, car votre appareil fait le travail. Vous pouvez aussi coller un fichier.`,
  caps: (max) =>
    `Jusqu'à ${max}, car votre appareil fait le travail. Vous pouvez aussi coller un fichier.`,
  filesCount: (count) => `${count} fichiers`,
  fileFallback: "Fichier",
  targetSize: (unit) => `Taille cible en ${unit}`,
  targetInvalid: "Saisissez un nombre supérieur à 0, par exemple 10.",
  moveUp: (name) => `Monter ${name}`,
  moveDown: (name) => `Descendre ${name}`,
  removeNamed: (name) => `Retirer ${name}`,
  up: "Monter",
  down: "Descendre",
  remove: "Retirer",
  addMore: "Ajouter d'autres fichiers",
  addAtLeast: (count) =>
    `Ajoutez au moins ${count} ${count === 1 ? "fichier de plus" : "fichiers de plus"} pour continuer.`,
  everyImageFits: "Toutes les images respectent déjà la cible.",
  imagesOver: (over, total) => `${over} images sur ${total} dépassent la cible.`,
  fileOverBy: (size) => `Ce fichier dépasse la cible de ${size}.`,
  fileFits: "Ce fichier respecte déjà la cible.",
  changeFile: "Changer de fichier",
  progress: "Progression",
  cancel: "Annuler",
  resultPreview: "Aperçu du résultat",
  original: "Original",
  target: "Cible",
  perImage: " par image",
  result: "Résultat",
  batchAllFit: "Toutes les images respectent la cible.",
  batchOver: (over, done) =>
    `${over} images sur ${done} dépassent encore la cible. Essayez une cible plus grande pour celles-ci.`,
  resultFits: "Le résultat respecte la cible.",
  stillOver: (size) =>
    `Encore ${size} au-dessus de la cible. Essayez une cible plus grande ou un fichier plus court.`,
  testEngine: "Moteur de test : il attend 3 secondes et renvoie le même fichier.",
  took: (time) => `Durée : ${time}.`,
  downloadZip: "Télécharger le ZIP",
  downloadFile: "Télécharger le fichier",
  startOver: "Recommencer",
  tryAgain: "Réessayer",
  chooseDifferent: "Choisir un autre fichier",
  resizePreviewFailed:
    "Ce navigateur ne peut pas afficher un aperçu de cette image. Saisissez la largeur et la hauteur souhaitées.",
  resizePreviewAlt: "Aperçu de votre image",
  resizeOriginal: (width, height) => `Taille d'origine : ${width} sur ${height} pixels.`,
  resizeReading: "Lecture de la taille de l'image.",
  widthPx: "Largeur en pixels",
  heightPx: "Hauteur en pixels",
  keepProportions: "Garder les proportions",
  halfSize: "Moitié de la taille",
  quarterSize: "Quart de la taille",
  resizeInvalid: (max) => `Saisissez des nombres entiers de 1 à ${max} pour les deux côtés.`,
};

export default fr;
