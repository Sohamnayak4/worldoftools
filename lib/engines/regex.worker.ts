// Runs a regular expression over a text in a Web Worker, so a slow pattern
// cannot freeze the page. The page terminates this worker if it takes too long.

export type RegexRequest = {
  pattern: string;
  flags: string;
  text: string;
  replacement?: string;
};

export type RegexMatch = {
  index: number;
  length: number;
  text: string;
  groups: (string | null)[];
  named: Record<string, string | null> | null;
};

export type RegexSuccess = {
  ok: true;
  matches: RegexMatch[];
  truncated: boolean;
  replaced?: string;
};

export type RegexFailure = { ok: false; message: string };

export type RegexResult = RegexSuccess | RegexFailure;

const MAX_MATCHES = 1000;

const post = (result: RegexResult) => self.postMessage(result);

function toMatch(match: RegExpMatchArray | RegExpExecArray): RegexMatch {
  return {
    index: match.index ?? 0,
    length: match[0].length,
    text: match[0],
    groups: match.slice(1).map((value) => value ?? null),
    named: match.groups
      ? Object.fromEntries(Object.entries(match.groups).map(([name, value]) => [name, value ?? null]))
      : null,
  };
}

self.onmessage = (event: MessageEvent<RegexRequest>) => {
  const { pattern, flags, text, replacement } = event.data;

  let regex: RegExp;
  try {
    regex = new RegExp(pattern, flags);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    post({ ok: false, message: `Not a valid pattern. ${error.message}` });
    return;
  }

  const matches: RegexMatch[] = [];
  let truncated = false;
  if (regex.global) {
    for (const match of text.matchAll(regex)) {
      if (matches.length === MAX_MATCHES) {
        truncated = true;
        break;
      }
      matches.push(toMatch(match));
    }
  } else {
    const match = regex.exec(text);
    if (match) matches.push(toMatch(match));
  }

  const response: RegexSuccess = { ok: true, matches, truncated };
  if (typeof replacement === "string") {
    response.replaced = text.replace(regex, replacement);
  }
  post(response);
};

export {};
