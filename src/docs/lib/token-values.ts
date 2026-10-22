import tokenCss from '../../styles/tokens.css?raw';

// Read the authored defaults for documentation, independently of browser zoom.
// This reader supports the token syntax used in tokens.css, not arbitrary CSS.
const declarations = new Map(
  [...tokenCss.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(--[\w-]+)\s*:\s*([^;{}]+);/g)]
    .map((match) => [match[1], match[2].trim()]),
);

function declaration(name: string) {
  const value = declarations.get(name);
  if (value === undefined) throw new Error(`Missing design token: ${name}`);
  return value;
}

export function tokenValue(name: string, ancestors: string[] = []): string {
  if (ancestors.includes(name)) throw new Error(`Circular design token: ${[...ancestors, name].join(' → ')}`);
  return declaration(name).replace(/var\((--[\w-]+)\)/g, (_, reference: string) => tokenValue(reference, [...ancestors, name]));
}

function numericValue(value: string) {
  const ratio = /^calc\(\s*([\d.]+)\s*\/\s*([\d.]+)\s*\)$/.exec(value);
  const result = ratio ? Number(ratio[1]) / Number(ratio[2]) : Number(value);
  if (!Number.isFinite(result)) throw new Error(`Unsupported numeric token value: ${value}`);
  return result;
}

function pixelSize(value: string) {
  const length = /^([\d.]+)(rem|px)$/.exec(value);
  if (!length) throw new Error(`Unsupported font size token: ${value}`);
  return Number(length[1]) * (length[2] === 'rem' ? 16 : 1);
}

export function typographyToken(token: string) {
  // The shared font shorthand references weight, size, leading and family.
  const font = /^var\((--[\w-]+)\)\s+var\((--[\w-]+)\)\s*\/\s*var\((--[\w-]+)\)\s+var\((--[\w-]+)\)$/.exec(declaration(token));
  if (!font) throw new Error(`Unsupported typography token: ${token}`);
  const size = pixelSize(tokenValue(font[2]));
  const fontFamily = tokenValue(font[4]);
  return {
    token,
    weight: numericValue(tokenValue(font[1])),
    size,
    lineHeight: Number((size * numericValue(tokenValue(font[3]))).toFixed(6)),
    fontFamily,
    familyName: fontFamily.split(',')[0].trim().replace(/^['"]|['"]$/g, ''),
  };
}

export function colorToken(token: string) {
  const value = tokenValue(token);
  if (!/^#[\da-f]{6}$/i.test(value)) throw new Error(`Unsupported color token: ${token} (${value})`);
  return value.toUpperCase();
}
