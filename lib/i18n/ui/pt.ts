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
    drop1: "Solte um vídeo aqui",
    dropMany: "Solte vídeos aqui",
    choose1: "Escolher vídeo",
    chooseMany: "Escolher vídeos",
    wrongMessage: "Esse arquivo não é um vídeo.",
    wrongHint: "Escolha um vídeo, como um MP4 ou MOV.",
    cannotOpen: "Não foi possível abrir este vídeo.",
  },
  PDF: {
    drop1: "Solte um PDF aqui",
    dropMany: "Solte arquivos PDF aqui",
    choose1: "Escolher PDF",
    chooseMany: "Escolher arquivos PDF",
    wrongMessage: "Esse arquivo não é um PDF.",
    wrongHint: "Escolha um documento .pdf.",
    cannotOpen: "Não foi possível abrir este PDF.",
  },
  image: {
    drop1: "Solte uma imagem aqui",
    dropMany: "Solte imagens aqui",
    choose1: "Escolher imagem",
    chooseMany: "Escolher imagens",
    wrongMessage: "Esse arquivo não é uma imagem.",
    wrongHint: "Escolha uma foto JPG ou PNG.",
    cannotOpen: "Não foi possível abrir esta imagem.",
  },
  "HEIC photo": {
    drop1: "Solte uma foto HEIC aqui",
    dropMany: "Solte fotos HEIC aqui",
    choose1: "Escolher foto HEIC",
    chooseMany: "Escolher fotos HEIC",
    wrongMessage: "Esse arquivo não é uma foto HEIC.",
    wrongHint: "Escolha uma foto .heic de um iPhone.",
    cannotOpen: "Não foi possível abrir esta foto HEIC.",
  },
};

const fallback: NounText = {
  drop1: "Solte um arquivo aqui",
  dropMany: "Solte arquivos aqui",
  choose1: "Escolher arquivo",
  chooseMany: "Escolher arquivos",
  wrongMessage: "Esse arquivo não é do tipo certo.",
  wrongHint: "Escolha outro arquivo.",
  cannotOpen: "Não foi possível abrir este arquivo.",
};

const pt: UiText = {
  promise: "Seus arquivos nunca saem do seu dispositivo.",
  searchTools: "Buscar ferramentas",
  homeSearchPlaceholder: "Busque ferramentas, como discord ou heic",
  noToolsMatchHome: "Nenhuma ferramenta corresponde a essa busca. Tente uma palavra mais curta.",
  noToolsMatch: "Nenhuma ferramenta corresponde. Tente uma palavra mais curta.",
  toolsMatch: (count) =>
    `${count} ${count === 1 ? "ferramenta corresponde" : "ferramentas correspondem"}.`,
  openMenu: "Abrir menu",
  menu: "Menu",
  closeMenu: "Fechar menu",
  toolsHeading: "Ferramentas",
  recent: "Recentes",
  clear: "Limpar",
  allInCategory: (label) => `Todas as ferramentas de ${label.toLowerCase()}`,
  lightTheme: "Tema claro",
  darkTheme: "Tema escuro",
  allTools: "Todas as ferramentas",
  fileSizeLimits: "Limites de tamanho de arquivo",
  about: "Sobre",
  privacy: "Privacidade",
  advertise: "Anuncie",
  madeBy: "Feito por",
  language: "Idioma",
  allToolsInEnglish: (count) => `Todas as ${count} ferramentas em inglês`,
  categories: {
    video: "Vídeo",
    audio: "Áudio",
    image: "Imagem",
    pdf: "PDF",
    text: "Texto",
    developer: "Desenvolvedor",
    utility: "Utilidades",
  },
  howItWorks: "Como funciona",
  facts: "Dados",
  questions: "Perguntas",
  relatedTools: "Ferramentas relacionadas",
  source: "Fonte",
  alsoIn: "Esta página em",
  startWith: "Comece com",
  limitsOf: (platform) => `Limites de ${platform}`,
  what: "O que",
  limit: "Limite",
  officialPage: "Página oficial",
  checked: "Verificado",
  ifTooBig: "Se o seu arquivo for grande demais",
  otherLimits: "Outros limites de plataformas",
  gaugeLimit: (limit) => `Limite ${limit}`,
  gaugeNoFile: (limit) => `Limite ${limit}. Nenhum arquivo escolhido ainda.`,
  gaugeOver: (size, limit) => `${size}. Acima do limite de ${limit}.`,
  gaugeFits: (size, limit) => `${size}. Dentro do limite de ${limit}.`,
  dropPrompt: "Solte qualquer arquivo aqui para ver as ferramentas que funcionam com ele.",
  dropStays: "Ele fica no seu dispositivo.",
  chooseFile: "Escolher arquivo",
  shortcutOpen: "Atalho: Ctrl O, ou Cmd O em um Mac",
  dropFiles: (count, size) => `${count} arquivos, ${size}`,
  dropToolsWork: (tools, files) =>
    `${tools} ${tools === 1 ? "ferramenta funciona" : "ferramentas funcionam"} com ${files === 1 ? "este arquivo" : "estes arquivos"}. Escolha uma e ${files === 1 ? "o arquivo abre" : "os arquivos abrem"} nela.`,
  dropNoneTogether:
    "Nenhuma ferramenta aqui aceita estes arquivos juntos. Solte um arquivo por vez para ver as ferramentas de cada um.",
  dropNoneFor: (kinds) =>
    `Nenhuma ferramenta aqui funciona com ${kinds ? `arquivos de ${kinds}` : "este arquivo"} ainda. Tente um arquivo de vídeo, áudio, imagem ou PDF.`,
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
    message: "Esse arquivo está vazio. Ele tem 0 bytes.",
    hint: "Talvez o download ou o salvamento não tenha terminado. Escolha outro arquivo.",
  },
  tooBig: (size, cap, phone) => ({
    message: `Esse arquivo tem ${size}. Esta ferramenta aceita arquivos de até ${cap}${phone ? " em um celular" : ""}.`,
    hint: phone
      ? "Arquivos maiores demoram demais em um celular, e o navegador pode fechar a aba. Use um computador para este arquivo ou escolha um menor."
      : "Arquivos maiores demoram demais para processar no navegador. Escolha um arquivo menor.",
  }),
  tooMany: (count, max) => ({
    message: `São ${count} arquivos. Esta ferramenta aceita até ${max} de cada vez.`,
    hint: `Escolha ${max} ou menos e processe o resto em um segundo lote.`,
  }),
  seconds: (seconds) => {
    if (seconds < 1.5) return "1 segundo";
    if (seconds < 60) return `${Math.round(seconds)} segundos`;
    const minutes = Math.floor(seconds / 60);
    return `${minutes} min ${Math.round(seconds - minutes * 60)} s`;
  },
  imageOf: (index, total) => `Imagem ${index} de ${total}`,
  cancelledOne: "Cancelado. Seu arquivo não foi alterado.",
  cancelledMany: "Cancelado. Seus arquivos não foram alterados.",
  noneProcessed: {
    message: "Nenhuma das imagens pôde ser processada.",
    hint: "Os arquivos podem estar danificados ou em um formato que este navegador não abre. Tente salvá-los como JPG ou PNG primeiro.",
  },
  batchDone: (done, total) => `${done} de ${total} imagens prontas, em um ZIP.`,
  couldNotOpen: (names, more) =>
    `Não foi possível abrir ${names}${more > 0 ? ` e mais ${more}` : ""}. Tente salvar esses arquivos como JPG primeiro.`,
  cannotOpenHint:
    "O arquivo pode estar danificado, ou pode não ter largura e altura definidas dentro dele.",
  somethingWrong: {
    message: "Algo deu errado ao processar seu arquivo.",
    hint: "Tente de novo. Se continuar falhando, recarregue a página.",
  },
  pickedMany: (count, size) => `${count} arquivos escolhidos. ${size}.`,
  pickedOne: (name, size) => `${name} escolhido. ${size}.`,
  working: "Processando",
  doneStatus: (size) => `Pronto. O resultado tem ${size}.`,
  or: "ou",
  capsMany: (maxFiles, max, phoneMax) =>
    `Até ${maxFiles} arquivos de cada vez. Cada um pode ter até ${max} em um computador${phoneMax !== undefined ? ` e ${phoneMax} em um celular` : ""}, porque o seu dispositivo faz o trabalho.`,
  capsPhone: (max, phoneMax) =>
    `Até ${max} em um computador e ${phoneMax} em um celular, porque o seu dispositivo faz o trabalho. Você também pode colar um arquivo.`,
  caps: (max) =>
    `Até ${max}, porque o seu dispositivo faz o trabalho. Você também pode colar um arquivo.`,
  filesCount: (count) => `${count} arquivos`,
  fileFallback: "Arquivo",
  targetSize: (unit) => `Tamanho-alvo em ${unit}`,
  targetInvalid: "Digite um número maior que 0, por exemplo 10.",
  moveUp: (name) => `Mover ${name} para cima`,
  moveDown: (name) => `Mover ${name} para baixo`,
  removeNamed: (name) => `Remover ${name}`,
  up: "Para cima",
  down: "Para baixo",
  remove: "Remover",
  addMore: "Adicionar mais arquivos",
  addAtLeast: (count) =>
    `Adicione pelo menos ${count} ${count === 1 ? "arquivo a mais" : "arquivos a mais"} para continuar.`,
  everyImageFits: "Todas as imagens já cabem no alvo.",
  imagesOver: (over, total) => `${over} de ${total} imagens estão acima do alvo.`,
  fileOverBy: (size) => `Este arquivo está ${size} acima do alvo.`,
  fileFits: "Este arquivo já cabe no alvo.",
  changeFile: "Trocar arquivo",
  progress: "Progresso",
  cancel: "Cancelar",
  resultPreview: "Prévia do resultado",
  original: "Original",
  target: "Alvo",
  perImage: " por imagem",
  result: "Resultado",
  batchAllFit: "Todas as imagens cabem dentro do alvo.",
  batchOver: (over, done) =>
    `${over} de ${done} imagens ainda estão acima do alvo. Tente um alvo maior para elas.`,
  resultFits: "O resultado cabe dentro do alvo.",
  stillOver: (size) =>
    `Ainda ${size} acima do alvo. Tente um alvo maior ou um arquivo mais curto.`,
  testEngine: "Motor de teste: espera 3 segundos e devolve o mesmo arquivo.",
  took: (time) => `Levou ${time}.`,
  downloadZip: "Baixar ZIP",
  downloadFile: "Baixar arquivo",
  startOver: "Começar de novo",
  tryAgain: "Tentar de novo",
  chooseDifferent: "Escolher outro arquivo",
  resizePreviewFailed:
    "Este navegador não consegue mostrar uma prévia desta imagem. Digite a largura e a altura que você quer.",
  resizePreviewAlt: "Prévia da sua imagem",
  resizeOriginal: (width, height) => `Tamanho original: ${width} por ${height} pixels.`,
  resizeReading: "Lendo o tamanho da imagem.",
  widthPx: "Largura em pixels",
  heightPx: "Altura em pixels",
  keepProportions: "Manter proporções",
  halfSize: "Metade do tamanho",
  quarterSize: "Um quarto do tamanho",
  resizeInvalid: (max) => `Digite números inteiros de 1 a ${max} para os dois lados.`,
};

export default pt;
