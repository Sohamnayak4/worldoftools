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
    drop1: "Lege hier ein Video ab",
    dropMany: "Lege hier Videos ab",
    choose1: "Video auswählen",
    chooseMany: "Videos auswählen",
    wrongMessage: "Diese Datei ist kein Video.",
    wrongHint: "Wähle ein Video, zum Beispiel eine MP4 oder MOV.",
    cannotOpen: "Dieses Video konnte nicht geöffnet werden.",
  },
  PDF: {
    drop1: "Lege hier ein PDF ab",
    dropMany: "Lege hier PDF-Dateien ab",
    choose1: "PDF auswählen",
    chooseMany: "PDF-Dateien auswählen",
    wrongMessage: "Diese Datei ist kein PDF.",
    wrongHint: "Wähle ein Dokument mit der Endung .pdf.",
    cannotOpen: "Dieses PDF konnte nicht geöffnet werden.",
  },
  image: {
    drop1: "Lege hier ein Bild ab",
    dropMany: "Lege hier Bilder ab",
    choose1: "Bild auswählen",
    chooseMany: "Bilder auswählen",
    wrongMessage: "Diese Datei ist kein Bild.",
    wrongHint: "Wähle ein Foto als JPG oder PNG.",
    cannotOpen: "Dieses Bild konnte nicht geöffnet werden.",
  },
  "HEIC photo": {
    drop1: "Lege hier ein HEIC-Foto ab",
    dropMany: "Lege hier HEIC-Fotos ab",
    choose1: "HEIC-Foto auswählen",
    chooseMany: "HEIC-Fotos auswählen",
    wrongMessage: "Diese Datei ist kein HEIC-Foto.",
    wrongHint: "Wähle ein .heic-Foto von einem iPhone.",
    cannotOpen: "Dieses HEIC-Foto konnte nicht geöffnet werden.",
  },
};

const fallback: NounText = {
  drop1: "Lege hier eine Datei ab",
  dropMany: "Lege hier Dateien ab",
  choose1: "Datei auswählen",
  chooseMany: "Dateien auswählen",
  wrongMessage: "Diese Datei hat nicht den richtigen Typ.",
  wrongHint: "Wähle eine andere Datei.",
  cannotOpen: "Diese Datei konnte nicht geöffnet werden.",
};

const de: UiText = {
  promise: "Deine Dateien verlassen nie dein Gerät.",
  searchTools: "Tools suchen",
  homeSearchPlaceholder: "Tools suchen, zum Beispiel discord oder heic",
  noToolsMatchHome: "Kein Tool passt zu dieser Suche. Versuch es mit einem kürzeren Wort.",
  noToolsMatch: "Kein Tool passt. Versuch es mit einem kürzeren Wort.",
  toolsMatch: (count) => `${count} ${count === 1 ? "Tool passt" : "Tools passen"}.`,
  openMenu: "Menü öffnen",
  menu: "Menü",
  closeMenu: "Menü schließen",
  toolsHeading: "Tools",
  recent: "Zuletzt verwendet",
  clear: "Leeren",
  allInCategory: (label) => `Alle ${label}-Tools`,
  lightTheme: "Helles Design",
  darkTheme: "Dunkles Design",
  allTools: "Alle Tools",
  fileSizeLimits: "Dateigrößen-Limits",
  about: "Über",
  privacy: "Datenschutz",
  advertise: "Werben",
  madeBy: "Erstellt von",
  language: "Sprache",
  allToolsInEnglish: (count) => `Alle ${count} Tools auf Englisch`,
  categories: {
    video: "Video",
    audio: "Audio",
    image: "Bild",
    pdf: "PDF",
    text: "Text",
    developer: "Entwickler",
    utility: "Dienstprogramme",
  },
  howItWorks: "So funktioniert es",
  facts: "Fakten",
  questions: "Fragen",
  relatedTools: "Ähnliche Tools",
  source: "Quelle",
  alsoIn: "Diese Seite auf",
  startWith: "Beginne mit",
  limitsOf: (platform) => `${platform}-Limits`,
  what: "Was",
  limit: "Limit",
  officialPage: "Offizielle Seite",
  checked: "Geprüft",
  ifTooBig: "Wenn deine Datei zu groß ist",
  otherLimits: "Weitere Plattform-Limits",
  gaugeLimit: (limit) => `Limit ${limit}`,
  gaugeNoFile: (limit) => `Limit ${limit}. Noch keine Datei ausgewählt.`,
  gaugeOver: (size, limit) => `${size}. Über dem Limit von ${limit}.`,
  gaugeFits: (size, limit) => `${size}. Innerhalb des Limits von ${limit}.`,
  dropPrompt: "Lege hier eine beliebige Datei ab, um die passenden Tools zu sehen.",
  dropStays: "Die Datei bleibt auf deinem Gerät.",
  chooseFile: "Datei auswählen",
  shortcutOpen: "Tastenkürzel: Ctrl O, oder Cmd O auf einem Mac",
  dropFiles: (count, size) => `${count} Dateien, ${size}`,
  dropToolsWork: (tools, files) =>
    `${tools} ${tools === 1 ? "Tool funktioniert" : "Tools funktionieren"} mit ${files === 1 ? "dieser Datei" : "diesen Dateien"}. Wähle eins aus, dann ${files === 1 ? "öffnet sich die Datei" : "öffnen sich die Dateien"} darin.`,
  dropNoneTogether:
    "Kein Tool hier nimmt diese Dateien gemeinsam an. Lege eine Datei nach der anderen ab, um die Tools für jede zu sehen.",
  dropNoneFor: (kinds) =>
    `Hier gibt es noch kein Tool für ${kinds ? `${kinds}-Dateien` : "diese Datei"}. Probier es mit einer Video-, Audio-, Bild- oder PDF-Datei.`,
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
    message: "Diese Datei ist leer. Sie hat 0 Byte.",
    hint: "Vielleicht wurde sie nicht vollständig heruntergeladen oder gespeichert. Wähle eine andere Datei.",
  },
  tooBig: (size, cap, phone) => ({
    message: `Diese Datei ist ${size} groß. Dieses Tool nimmt Dateien bis ${cap}${phone ? " auf einem Handy" : ""}.`,
    hint: phone
      ? "Große Dateien brauchen auf dem Handy zu lange, und der Browser kann den Tab beenden. Nutze für diese Datei einen Computer oder wähle eine kleinere."
      : "Große Dateien brauchen im Browser zu lange. Wähle eine kleinere Datei.",
  }),
  tooMany: (count, max) => ({
    message: `Das sind ${count} Dateien. Dieses Tool nimmt bis zu ${max} auf einmal.`,
    hint: `Wähle ${max} oder weniger und verarbeite den Rest in einem zweiten Durchgang.`,
  }),
  seconds: (seconds) => {
    if (seconds < 1.5) return "1 Sekunde";
    if (seconds < 60) return `${Math.round(seconds)} Sekunden`;
    const minutes = Math.floor(seconds / 60);
    return `${minutes} Min. ${Math.round(seconds - minutes * 60)} s`;
  },
  imageOf: (index, total) => `Bild ${index} von ${total}`,
  cancelledOne: "Abgebrochen. Deine Datei wurde nicht verändert.",
  cancelledMany: "Abgebrochen. Deine Dateien wurden nicht verändert.",
  noneProcessed: {
    message: "Keines der Bilder konnte verarbeitet werden.",
    hint: "Die Dateien sind vielleicht beschädigt oder in einem Format, das dieser Browser nicht öffnen kann. Speichere sie zuerst als JPG oder PNG.",
  },
  batchDone: (done, total) => `${done} von ${total} Bildern fertig, in einer ZIP-Datei.`,
  couldNotOpen: (names, more) =>
    `Konnte ${names} nicht öffnen${more > 0 ? ` und ${more} weitere` : ""}. Speichere diese Dateien zuerst als JPG.`,
  cannotOpenHint:
    "Die Datei ist vielleicht beschädigt, oder in ihr sind keine Breite und Höhe festgelegt.",
  somethingWrong: {
    message: "Beim Verarbeiten deiner Datei ist etwas schiefgegangen.",
    hint: "Versuch es noch einmal. Wenn es weiter fehlschlägt, lade die Seite neu.",
  },
  pickedMany: (count, size) => `${count} Dateien ausgewählt. ${size}.`,
  pickedOne: (name, size) => `${name} ausgewählt. ${size}.`,
  working: "Wird verarbeitet",
  doneStatus: (size) => `Fertig. Das Ergebnis ist ${size} groß.`,
  or: "oder",
  capsMany: (maxFiles, max, phoneMax) =>
    `Bis zu ${maxFiles} Dateien auf einmal. Jede kann auf dem Computer bis zu ${max} groß sein${phoneMax !== undefined ? ` und auf dem Handy bis zu ${phoneMax}` : ""}, weil dein Gerät die Arbeit erledigt.`,
  capsPhone: (max, phoneMax) =>
    `Bis zu ${max} auf dem Computer und ${phoneMax} auf dem Handy, weil dein Gerät die Arbeit erledigt. Du kannst auch eine Datei einfügen.`,
  caps: (max) =>
    `Bis zu ${max}, weil dein Gerät die Arbeit erledigt. Du kannst auch eine Datei einfügen.`,
  filesCount: (count) => `${count} Dateien`,
  fileFallback: "Datei",
  targetSize: (unit) => `Zielgröße in ${unit}`,
  targetInvalid: "Gib eine Zahl über 0 ein, zum Beispiel 10.",
  moveUp: (name) => `${name} nach oben verschieben`,
  moveDown: (name) => `${name} nach unten verschieben`,
  removeNamed: (name) => `${name} entfernen`,
  up: "Nach oben",
  down: "Nach unten",
  remove: "Entfernen",
  addMore: "Weitere Dateien hinzufügen",
  addAtLeast: (count) =>
    `Füge mindestens ${count} ${count === 1 ? "weitere Datei" : "weitere Dateien"} hinzu, um fortzufahren.`,
  everyImageFits: "Jedes Bild entspricht bereits dem Ziel.",
  imagesOver: (over, total) => `${over} von ${total} Bildern sind größer als das Ziel.`,
  fileOverBy: (size) => `Diese Datei ist ${size} größer als das Ziel.`,
  fileFits: "Diese Datei entspricht bereits dem Ziel.",
  changeFile: "Datei ändern",
  progress: "Fortschritt",
  cancel: "Abbrechen",
  resultPreview: "Vorschau des Ergebnisses",
  original: "Original",
  target: "Ziel",
  perImage: " pro Bild",
  result: "Ergebnis",
  batchAllFit: "Jedes Bild liegt unter dem Ziel.",
  batchOver: (over, done) =>
    `${over} von ${done} Bildern liegen noch über dem Ziel. Probiere für diese ein größeres Ziel.`,
  resultFits: "Das Ergebnis liegt unter dem Ziel.",
  stillOver: (size) =>
    `Immer noch ${size} über dem Ziel. Probiere ein größeres Ziel oder eine kürzere Datei.`,
  testEngine: "Testmodus: wartet 3 Sekunden und gibt dieselbe Datei zurück.",
  took: (time) => `Dauer: ${time}.`,
  downloadZip: "ZIP herunterladen",
  downloadFile: "Datei herunterladen",
  startOver: "Neu beginnen",
  tryAgain: "Erneut versuchen",
  chooseDifferent: "Andere Datei auswählen",
  resizePreviewFailed:
    "Dieser Browser kann keine Vorschau dieses Bildes zeigen. Gib die gewünschte Breite und Höhe ein.",
  resizePreviewAlt: "Vorschau deines Bildes",
  resizeOriginal: (width, height) => `Originalgröße: ${width} mal ${height} Pixel.`,
  resizeReading: "Die Bildgröße wird gelesen.",
  widthPx: "Breite in Pixeln",
  heightPx: "Höhe in Pixeln",
  keepProportions: "Proportionen beibehalten",
  halfSize: "Halbe Größe",
  quarterSize: "Viertelgröße",
  resizeInvalid: (max) => `Gib für beide Seiten ganze Zahlen von 1 bis ${max} ein.`,
};

export default de;
