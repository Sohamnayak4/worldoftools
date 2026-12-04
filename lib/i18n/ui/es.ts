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
    drop1: "Suelta un video aquí",
    dropMany: "Suelta videos aquí",
    choose1: "Elegir video",
    chooseMany: "Elegir videos",
    wrongMessage: "Ese archivo no es un video.",
    wrongHint: "Elige un video, como un MP4 o MOV.",
    cannotOpen: "No se pudo abrir este video.",
  },
  PDF: {
    drop1: "Suelta un PDF aquí",
    dropMany: "Suelta archivos PDF aquí",
    choose1: "Elegir PDF",
    chooseMany: "Elegir archivos PDF",
    wrongMessage: "Ese archivo no es un PDF.",
    wrongHint: "Elige un documento .pdf.",
    cannotOpen: "No se pudo abrir este PDF.",
  },
  image: {
    drop1: "Suelta una imagen aquí",
    dropMany: "Suelta imágenes aquí",
    choose1: "Elegir imagen",
    chooseMany: "Elegir imágenes",
    wrongMessage: "Ese archivo no es una imagen.",
    wrongHint: "Elige una foto JPG o PNG.",
    cannotOpen: "No se pudo abrir esta imagen.",
  },
  "HEIC photo": {
    drop1: "Suelta una foto HEIC aquí",
    dropMany: "Suelta fotos HEIC aquí",
    choose1: "Elegir foto HEIC",
    chooseMany: "Elegir fotos HEIC",
    wrongMessage: "Ese archivo no es una foto HEIC.",
    wrongHint: "Elige una foto .heic de un iPhone.",
    cannotOpen: "No se pudo abrir esta foto HEIC.",
  },
};

const fallback: NounText = {
  drop1: "Suelta un archivo aquí",
  dropMany: "Suelta archivos aquí",
  choose1: "Elegir archivo",
  chooseMany: "Elegir archivos",
  wrongMessage: "Ese archivo no es del tipo correcto.",
  wrongHint: "Elige otro archivo.",
  cannotOpen: "No se pudo abrir este archivo.",
};

const es: UiText = {
  promise: "Tus archivos nunca salen de tu dispositivo.",
  searchTools: "Buscar herramientas",
  homeSearchPlaceholder: "Busca herramientas, como discord o heic",
  noToolsMatchHome: "Ninguna herramienta coincide con esa búsqueda. Prueba con una palabra más corta.",
  noToolsMatch: "Ninguna herramienta coincide. Prueba con una palabra más corta.",
  toolsMatch: (count) =>
    `${count} ${count === 1 ? "herramienta coincide" : "herramientas coinciden"}.`,
  openMenu: "Abrir menú",
  menu: "Menú",
  closeMenu: "Cerrar menú",
  toolsHeading: "Herramientas",
  recent: "Recientes",
  clear: "Borrar",
  allInCategory: (label) => `Todas las herramientas de ${label.toLowerCase()}`,
  lightTheme: "Tema claro",
  darkTheme: "Tema oscuro",
  allTools: "Todas las herramientas",
  fileSizeLimits: "Límites de tamaño de archivo",
  about: "Acerca de",
  privacy: "Privacidad",
  advertise: "Anunciar",
  madeBy: "Hecho por",
  language: "Idioma",
  allToolsInEnglish: (count) => `Las ${count} herramientas en inglés`,
  categories: {
    video: "Video",
    audio: "Audio",
    image: "Imagen",
    pdf: "PDF",
    text: "Texto",
    developer: "Desarrollo",
    utility: "Utilidades",
  },
  howItWorks: "Cómo funciona",
  facts: "Datos",
  questions: "Preguntas",
  relatedTools: "Herramientas relacionadas",
  source: "Fuente",
  alsoIn: "Esta página en",
  startWith: "Empieza con",
  limitsOf: (platform) => `Límites de ${platform}`,
  what: "Qué",
  limit: "Límite",
  officialPage: "Página oficial",
  checked: "Revisado",
  ifTooBig: "Si tu archivo es demasiado grande",
  otherLimits: "Otros límites de plataformas",
  gaugeLimit: (limit) => `Límite ${limit}`,
  gaugeNoFile: (limit) => `Límite ${limit}. Todavía no elegiste un archivo.`,
  gaugeOver: (size, limit) => `${size}. Supera el límite de ${limit}.`,
  gaugeFits: (size, limit) => `${size}. Cabe dentro del límite de ${limit}.`,
  dropPrompt: "Suelta aquí cualquier archivo para ver las herramientas que funcionan con él.",
  dropStays: "Se queda en tu dispositivo.",
  chooseFile: "Elegir archivo",
  shortcutOpen: "Atajo: Ctrl O, o Cmd O en un Mac",
  dropFiles: (count, size) => `${count} archivos, ${size}`,
  dropToolsWork: (tools, files) =>
    `${tools} ${tools === 1 ? "herramienta funciona" : "herramientas funcionan"} con ${files === 1 ? "este archivo" : "estos archivos"}. Elige una y ${files === 1 ? "el archivo se abre" : "los archivos se abren"} en ella.`,
  dropNoneTogether:
    "Ninguna herramienta de aquí acepta estos archivos juntos. Suelta un archivo a la vez para ver las herramientas de cada uno.",
  dropNoneFor: (kinds) =>
    `Todavía no hay herramientas para ${kinds ? `archivos de ${kinds}` : "este archivo"}. Prueba con un archivo de video, audio, imagen o PDF.`,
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
    message: "Ese archivo está vacío. Pesa 0 bytes.",
    hint: "Puede que no haya terminado de descargarse o guardarse. Elige otro archivo.",
  },
  tooBig: (size, cap, phone) => ({
    message: `Ese archivo pesa ${size}. Esta herramienta acepta archivos de hasta ${cap}${phone ? " en un teléfono" : ""}.`,
    hint: phone
      ? "Los archivos grandes tardan mucho en un teléfono y el navegador puede cerrar la pestaña. Usa una computadora para este archivo o elige uno más pequeño."
      : "Los archivos grandes tardan mucho en procesarse en el navegador. Elige un archivo más pequeño.",
  }),
  tooMany: (count, max) => ({
    message: `Son ${count} archivos. Esta herramienta acepta hasta ${max} a la vez.`,
    hint: `Elige ${max} o menos y procesa el resto en un segundo lote.`,
  }),
  seconds: (seconds) => {
    if (seconds < 1.5) return "1 segundo";
    if (seconds < 60) return `${Math.round(seconds)} segundos`;
    const minutes = Math.floor(seconds / 60);
    return `${minutes} min ${Math.round(seconds - minutes * 60)} s`;
  },
  imageOf: (index, total) => `Imagen ${index} de ${total}`,
  cancelledOne: "Cancelado. Tu archivo no cambió.",
  cancelledMany: "Cancelado. Tus archivos no cambiaron.",
  noneProcessed: {
    message: "Ninguna de las imágenes se pudo procesar.",
    hint: "Los archivos pueden estar dañados o en un formato que este navegador no puede abrir. Prueba guardarlos primero como JPG o PNG.",
  },
  batchDone: (done, total) => `${done} de ${total} imágenes listas, en un ZIP.`,
  couldNotOpen: (names, more) =>
    `No se pudo abrir ${names}${more > 0 ? ` y ${more} más` : ""}. Prueba guardar esos archivos como JPG primero.`,
  cannotOpenHint:
    "El archivo puede estar dañado, o puede no tener ancho y alto definidos dentro.",
  somethingWrong: {
    message: "Algo salió mal al procesar tu archivo.",
    hint: "Prueba de nuevo. Si sigue fallando, recarga la página.",
  },
  pickedMany: (count, size) => `${count} archivos elegidos. ${size}.`,
  pickedOne: (name, size) => `${name} elegido. ${size}.`,
  working: "Procesando",
  doneStatus: (size) => `Listo. El resultado pesa ${size}.`,
  or: "o",
  capsMany: (maxFiles, max, phoneMax) =>
    `Hasta ${maxFiles} archivos a la vez. Cada uno puede pesar hasta ${max} en una computadora${phoneMax !== undefined ? ` y ${phoneMax} en un teléfono` : ""}, porque tu dispositivo hace el trabajo.`,
  capsPhone: (max, phoneMax) =>
    `Hasta ${max} en una computadora y ${phoneMax} en un teléfono, porque tu dispositivo hace el trabajo. También puedes pegar un archivo.`,
  caps: (max) =>
    `Hasta ${max}, porque tu dispositivo hace el trabajo. También puedes pegar un archivo.`,
  filesCount: (count) => `${count} archivos`,
  fileFallback: "Archivo",
  targetSize: (unit) => `Tamaño objetivo en ${unit}`,
  targetInvalid: "Escribe un número mayor que 0, por ejemplo 10.",
  moveUp: (name) => `Subir ${name}`,
  moveDown: (name) => `Bajar ${name}`,
  removeNamed: (name) => `Quitar ${name}`,
  up: "Subir",
  down: "Bajar",
  remove: "Quitar",
  addMore: "Agregar más archivos",
  addAtLeast: (count) =>
    `Agrega al menos ${count} ${count === 1 ? "archivo más" : "archivos más"} para continuar.`,
  everyImageFits: "Todas las imágenes ya caben en el objetivo.",
  imagesOver: (over, total) => `${over} de ${total} imágenes superan el objetivo.`,
  fileOverBy: (size) => `Este archivo supera el objetivo por ${size}.`,
  fileFits: "Este archivo ya cabe en el objetivo.",
  changeFile: "Cambiar archivo",
  progress: "Progreso",
  cancel: "Cancelar",
  resultPreview: "Vista previa del resultado",
  original: "Original",
  target: "Objetivo",
  perImage: " por imagen",
  result: "Resultado",
  batchAllFit: "Todas las imágenes caben dentro del objetivo.",
  batchOver: (over, done) =>
    `${over} de ${done} imágenes siguen superando el objetivo. Prueba con un objetivo más grande para esas.`,
  resultFits: "El resultado cabe dentro del objetivo.",
  stillOver: (size) =>
    `Todavía supera el objetivo por ${size}. Prueba con un objetivo más grande o con un archivo más corto.`,
  testEngine: "Motor de prueba: espera 3 segundos y devuelve el mismo archivo.",
  took: (time) => `Tardó ${time}.`,
  downloadZip: "Descargar ZIP",
  downloadFile: "Descargar archivo",
  startOver: "Empezar de nuevo",
  tryAgain: "Intentar de nuevo",
  chooseDifferent: "Elegir otro archivo",
  resizePreviewFailed:
    "Este navegador no puede mostrar una vista previa de esta imagen. Escribe el ancho y el alto que quieres.",
  resizePreviewAlt: "Vista previa de tu imagen",
  resizeOriginal: (width, height) => `Tamaño original: ${width} por ${height} píxeles.`,
  resizeReading: "Leyendo el tamaño de la imagen.",
  widthPx: "Ancho en píxeles",
  heightPx: "Alto en píxeles",
  keepProportions: "Mantener proporciones",
  halfSize: "Mitad del tamaño",
  quarterSize: "Cuarto del tamaño",
  resizeInvalid: (max) => `Escribe números enteros del 1 al ${max} para ambos lados.`,
};

export default es;
