// Interface text for one language: the site frame, the tool panel and the
// shared page headings. Page text lives in lib/i18n/content/.

export type InputLike = {
  noun: string;
  article: string;
  examples: string;
  multiple?: boolean;
};

export type Problem = { message: string; hint: string };

export type CategoryKey = "video" | "audio" | "image" | "pdf" | "text" | "developer" | "utility";

export type UiText = {
  promise: string;
  // Site frame
  searchTools: string;
  homeSearchPlaceholder: string;
  noToolsMatchHome: string;
  noToolsMatch: string;
  toolsMatch: (count: number) => string;
  openMenu: string;
  menu: string;
  closeMenu: string;
  toolsHeading: string;
  recent: string;
  clear: string;
  allInCategory: (label: string) => string;
  lightTheme: string;
  darkTheme: string;
  allTools: string;
  fileSizeLimits: string;
  about: string;
  privacy: string;
  advertise: string;
  madeBy: string;
  language: string;
  // Link from a translated site to the full English one.
  allToolsInEnglish: (count: number) => string;
  categories: Record<CategoryKey, string>;
  // Tool and limit pages
  howItWorks: string;
  facts: string;
  questions: string;
  relatedTools: string;
  source: string;
  alsoIn: string;
  startWith: string;
  limitsOf: (platform: string) => string;
  what: string;
  limit: string;
  officialPage: string;
  checked: string;
  ifTooBig: string;
  otherLimits: string;
  // Gauge
  gaugeLimit: (limit: string) => string;
  gaugeNoFile: (limit: string) => string;
  gaugeOver: (size: string, limit: string) => string;
  gaugeFits: (size: string, limit: string) => string;
  // Homepage drop box
  dropPrompt: string;
  dropStays: string;
  chooseFile: string;
  shortcutOpen: string;
  dropFiles: (count: number, size: string) => string;
  dropToolsWork: (tools: number, files: number) => string;
  dropNoneTogether: string;
  dropNoneFor: (kinds: string) => string;
  // Tool panel
  noun: (input: InputLike) => {
    drop: string;
    choose: string;
    wrongType: Problem;
    cannotOpen: string;
  };
  emptyFile: Problem;
  tooBig: (size: string, cap: string, phone: boolean) => Problem;
  tooMany: (count: number, max: number) => Problem;
  seconds: (seconds: number) => string;
  imageOf: (index: number, total: number) => string;
  cancelledOne: string;
  cancelledMany: string;
  noneProcessed: Problem;
  batchDone: (done: number, total: number) => string;
  couldNotOpen: (names: string, more: number) => string;
  cannotOpenHint: string;
  somethingWrong: Problem;
  pickedMany: (count: number, size: string) => string;
  pickedOne: (name: string, size: string) => string;
  working: string;
  doneStatus: (size: string) => string;
  or: string;
  capsMany: (maxFiles: number, max: string, phoneMax?: string) => string;
  capsPhone: (max: string, phoneMax: string) => string;
  caps: (max: string) => string;
  filesCount: (count: number) => string;
  fileFallback: string;
  targetSize: (unit: string) => string;
  targetInvalid: string;
  moveUp: (name: string) => string;
  moveDown: (name: string) => string;
  removeNamed: (name: string) => string;
  up: string;
  down: string;
  remove: string;
  addMore: string;
  addAtLeast: (count: number) => string;
  everyImageFits: string;
  imagesOver: (over: number, total: number) => string;
  fileOverBy: (size: string) => string;
  fileFits: string;
  changeFile: string;
  progress: string;
  cancel: string;
  resultPreview: string;
  original: string;
  target: string;
  perImage: string;
  result: string;
  batchAllFit: string;
  batchOver: (over: number, done: number) => string;
  resultFits: string;
  stillOver: (size: string) => string;
  testEngine: string;
  took: (time: string) => string;
  downloadZip: string;
  downloadFile: string;
  startOver: string;
  tryAgain: string;
  chooseDifferent: string;
  // Resize fields
  resizePreviewFailed: string;
  resizePreviewAlt: string;
  resizeOriginal: (width: number, height: number) => string;
  resizeReading: string;
  widthPx: string;
  heightPx: string;
  keepProportions: string;
  halfSize: string;
  quarterSize: string;
  resizeInvalid: (max: number) => string;
};
